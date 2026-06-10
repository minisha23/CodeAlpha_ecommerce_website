import express from "express";
import {
  getProducts,
  getProductById,
  getSearchSuggestions,
  getRelatedProducts,
} from "../controllers/productController.js";
import {
  getProductReviews,
  createReview,
} from "../controllers/reviewController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/suggestions", getSearchSuggestions);
router.get("/:id/reviews", getProductReviews);
router.post("/:id/reviews", protect, createReview);
router.get("/:id/related", getRelatedProducts);
router.get("/", getProducts);
router.get("/:id", getProductById);

export default router;
