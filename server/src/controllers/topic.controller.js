import { validationResult } from "express-validator";
import { generateTopicSuggestions } from "../services/geminiTopicService.js";
import ChatRoom from "../models/ChatRoom.js";
import { errorResponse, successResponse } from "../utils/response.js";

/**
 * @desc    Generate conversation topic suggestions
 * @route   POST /api/topics/suggest
 * @access  Private
 */
export const suggestTopics = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return errorResponse(res, 400, "Validation failed", errors.array());
    }

    const { chatRoomId } = req.body;
    const currentUserId = req.user._id || req.user.id;

    // Verify user is a participant in the chat room
    const chatRoom = await ChatRoom.findById(chatRoomId);
    if (!chatRoom) {
      return errorResponse(res, 404, "Chat room not found");
    }

    // Check if current user is a participant
    const isParticipant = chatRoom.participants.some(
      (participantId) => participantId.toString() === currentUserId.toString()
    );

    if (!isParticipant) {
      return errorResponse(
        res,
        403,
        "Access denied. You are not a participant in this chat room."
      );
    }

    // Generate topic suggestions
    const result = await generateTopicSuggestions(chatRoomId);

    // Return REST response
    return successResponse(
      res,
      200,
      "Topic suggestions generated successfully",
      {
        chatRoomId,
        topics: result.topics,
      }
    );
  } catch (error) {
    console.error("Error in suggestTopics controller:", error);

    // Handle specific errors
    if (error.message === "Chat room not found") {
      return errorResponse(res, 404, error.message);
    }

    if (error.message === "No valid topics generated") {
      return errorResponse(
        res,
        500,
        "Failed to generate topic suggestions. Please try again."
      );
    }

    return errorResponse(
      res,
      500,
      "Internal server error while generating topics"
    );
  }
};
