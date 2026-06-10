import prisma from "../config/prisma.js";
import { updateProductRating } from "../utils/productRating.js";

export const getProductReviews = async (req, res) => {
  try {
    const productId = parseInt(req.params.id, 10);

    if (isNaN(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    const reviews = await prisma.review.findMany({
      where: { productId },
      include: {
        user: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ reviews });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch reviews" });
  }
};

export const createReview = async (req, res) => {
  try {
    const productId = parseInt(req.params.id, 10);
    const { rating, comment } = req.body;

    if (isNaN(productId)) {
      return res.status(400).json({ message: "Invalid product ID" });
    }

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    if (!comment || !comment.trim()) {
      return res.status(400).json({ message: "Review comment is required" });
    }

    const product = await prisma.product.findUnique({ where: { id: productId } });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const existing = await prisma.review.findUnique({
      where: {
        userId_productId: {
          userId: req.user.id,
          productId,
        },
      },
    });

    if (existing) {
      return res.status(400).json({ message: "You have already reviewed this product" });
    }

    const review = await prisma.review.create({
      data: {
        userId: req.user.id,
        productId,
        rating: parseInt(rating, 10),
        comment: comment.trim(),
      },
      include: {
        user: { select: { id: true, name: true } },
      },
    });

    await updateProductRating(productId);

    const updatedProduct = await prisma.product.findUnique({
      where: { id: productId },
      select: { rating: true, ratingCount: true },
    });

    res.status(201).json({ review, productRating: updatedProduct });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create review" });
  }
};
