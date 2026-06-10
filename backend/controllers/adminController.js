import prisma from "../config/prisma.js";
import { updateProductRating } from "../utils/productRating.js";

export const getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalOrders, totalProducts, revenueResult] =
      await Promise.all([
        prisma.user.count(),
        prisma.order.count(),
        prisma.product.count(),
        prisma.order.aggregate({ _sum: { total: true } }),
      ]);

    res.json({
      stats: {
        totalUsers,
        totalOrders,
        totalProducts,
        totalRevenue: revenueResult._sum.total || 0,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch dashboard stats" });
  }
};

export const getDashboardCharts = async (req, res) => {
  try {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    sixMonthsAgo.setHours(0, 0, 0, 0);

    const [orders, users] = await Promise.all([
      prisma.order.findMany({
        where: { createdAt: { gte: sixMonthsAgo } },
        select: { total: true, createdAt: true },
      }),
      prisma.user.findMany({
        where: { createdAt: { gte: sixMonthsAgo } },
        select: { createdAt: true },
      }),
    ]);

    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      months.push({
        key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`,
        label: d.toLocaleString("en-US", { month: "short", year: "numeric" }),
      });
    }

    const revenue = months.map((m) => ({
      month: m.label,
      value: orders
        .filter((o) => {
          const key = `${o.createdAt.getFullYear()}-${String(o.createdAt.getMonth() + 1).padStart(2, "0")}`;
          return key === m.key;
        })
        .reduce((sum, o) => sum + o.total, 0),
    }));

    const orderCounts = months.map((m) => ({
      month: m.label,
      value: orders.filter((o) => {
        const key = `${o.createdAt.getFullYear()}-${String(o.createdAt.getMonth() + 1).padStart(2, "0")}`;
        return key === m.key;
      }).length,
    }));

    const userGrowth = months.map((m) => ({
      month: m.label,
      value: users.filter((u) => {
        const key = `${u.createdAt.getFullYear()}-${String(u.createdAt.getMonth() + 1).padStart(2, "0")}`;
        return key === m.key;
      }).length,
    }));

    res.json({ revenue, orders: orderCounts, userGrowth });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch chart data" });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, image, categoryId } = req.body;

    if (!name || !description || !price || !image || !categoryId) {
      return res.status(400).json({ message: "All product fields are required" });
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        image,
        categoryId: parseInt(categoryId, 10),
      },
      include: { category: true },
    });

    res.status(201).json({ message: "Product created", product });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create product" });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const { name, description, price, image, categoryId } = req.body;

    if (isNaN(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await prisma.product.update({
      where: { id: productId },
      data: {
        ...(name && { name }),
        ...(description && { description }),
        ...(price && { price: parseFloat(price) }),
        ...(image && { image }),
        ...(categoryId && { categoryId: parseInt(categoryId, 10) }),
      },
      include: { category: true },
    });

    res.json({ message: "Product updated", product });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(500).json({ message: "Failed to update product" });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const productId = parseInt(req.params.id, 10);

    if (isNaN(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    await prisma.review.deleteMany({ where: { productId } });
    await prisma.wishlist.deleteMany({ where: { productId } });
    await prisma.product.delete({ where: { id: productId } });

    res.json({ message: "Product deleted" });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(500).json({ message: "Failed to delete product" });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        orderItems: { include: { product: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ orders });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const orderId = parseInt(req.params.id, 10);
    const { status } = req.body;
    const validStatuses = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED"];

    if (isNaN(orderId)) {
      return res.status(400).json({ message: "Invalid order ID" });
    }

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: {
        user: { select: { id: true, name: true, email: true } },
        orderItems: { include: { product: true } },
      },
    });

    res.json({ message: "Order status updated", order });
  } catch (error) {
    console.error(error);
    if (error.code === "P2025") {
      return res.status(404).json({ message: "Order not found" });
    }
    res.status(500).json({ message: "Failed to update order status" });
  }
};
