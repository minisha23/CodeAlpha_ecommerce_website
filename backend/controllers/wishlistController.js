import prisma from "../config/prisma.js";

const wishlistInclude = {
  product: {
    include: {
      category: { select: { id: true, name: true } },
    },
  },
};

export const getWishlist = async (req, res) => {
  try {
    const wishlist = await prisma.wishlist.findMany({
      where: { userId: req.user.id },
      include: wishlistInclude,
      orderBy: { createdAt: "desc" },
    });

    res.json({
      wishlist: wishlist.map((item) => item.product),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch wishlist" });
  }
};

export const addToWishlist = async (req, res) => {
  try {
    const productId = parseInt(req.body.productId, 10);

    if (isNaN(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const existing = await prisma.wishlist.findUnique({
      where: {
        userId_productId: {
          userId: req.user.id,
          productId,
        },
      },
    });

    if (existing) {
      return res.status(400).json({ message: "Product already in wishlist" });
    }

    await prisma.wishlist.create({
      data: { userId: req.user.id, productId },
    });

    res.status(201).json({ message: "Added to wishlist" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to add to wishlist" });
  }
};

export const removeFromWishlist = async (req, res) => {
  try {
    const productId = parseInt(req.params.productId, 10);

    if (isNaN(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const item = await prisma.wishlist.findUnique({
      where: {
        userId_productId: {
          userId: req.user.id,
          productId,
        },
      },
    });

    if (!item) {
      return res.status(404).json({ message: "Product not in wishlist" });
    }

    await prisma.wishlist.delete({
      where: { id: item.id },
    });

    res.json({ message: "Removed from wishlist" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to remove from wishlist" });
  }
};
