import express from "express";
import { body } from "express-validator";
import { suggestTopics } from "../controllers/topic.controller.js";
import { authenticateToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Validation for topic suggestion request
const suggestTopicsValidation = [
  body("chatRoomId").isMongoId().withMessage("Invalid chat room ID format"),
];

/**
 * @route   POST /api/topics/suggest
 * @desc    Generate conversation topic suggestions for a chat room
 * @access  Private (JWT required, must be chat participant)
 */
router.post(
  "/suggest",
  authenticateToken,
  suggestTopicsValidation,
  suggestTopics
);

export default router;
