import prisma from "../config/prisma.js";

export const updateProductRating = async (productId) => {
  const stats = await prisma.review.aggregate({
    where: { productId },
    _avg: { rating: true },
    _count: { rating: true },
  });

  await prisma.product.update({
    where: { id: productId },
    data: {
      rating: stats._avg.rating || 0,
      ratingCount: stats._count.rating,
    },
  });
};
