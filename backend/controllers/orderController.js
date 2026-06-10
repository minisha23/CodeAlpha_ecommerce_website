import prisma from "../config/prisma.js";

export const createOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res
        .status(400)
        .json({ message: "Order must contain at least one item" });
    }

    const productIds = items.map((item) => parseInt(item.productId, 10));
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    if (products.length !== productIds.length) {
      return res.status(400).json({ message: "One or more products not found" });
    }

    const productMap = new Map(products.map((p) => [p.id, p]));

    let total = 0;
    const orderItemsData = items.map((item) => {
      const productId = parseInt(item.productId, 10);
      const quantity = parseInt(item.quantity, 10);
      const product = productMap.get(productId);

      if (!quantity || quantity < 1) {
        throw new Error("Invalid quantity");
      }

      total += product.price * quantity;

      return {
        productId,
        quantity,
      };
    });

    const order = await prisma.order.create({
      data: {
        userId: req.user.id,
        total,
        orderItems: {
          create: orderItemsData,
        },
      },
      include: {
        orderItems: {
          include: { product: true },
        },
      },
    });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error(error);
    if (error.message === "Invalid quantity") {
      return res.status(400).json({ message: "Invalid item quantity" });
    }
    res.status(500).json({ message: "Failed to create order" });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { userId: req.user.id },
      include: {
        orderItems: {
          include: { product: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ orders });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};
