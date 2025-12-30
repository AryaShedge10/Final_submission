import ChatRoom from "../models/ChatRoom.js";

// 100 pre-made conversation starters
const CONVERSATION_STARTERS = [
  // Learning & Growth
  "What's the most valuable skill you've learned recently?",
  "Share a book or course that changed your perspective",
  "What's your biggest learning goal this year?",
  "Describe a challenge that helped you grow",
  "What skill would you love to master next?",

  // Technology & Innovation
  "What's the coolest tech trend you're following?",
  "Share your favorite productivity tool or app",
  "What's the most interesting project you've worked on?",
  "Which programming language fascinates you most?",
  "What's your take on AI's impact on our future?",

  // Career & Professional
  "What's the best career advice you've received?",
  "Describe your ideal work environment",
  "What motivates you to do your best work?",
  "Share a professional achievement you're proud of",
  "What's your dream job or career path?",

  // Creativity & Innovation
  "What's the most creative solution you've come up with?",
  "Share a project you're excited to start",
  "What inspires your creative thinking?",
  "Describe something you built from scratch",
  "What's your favorite way to brainstorm ideas?",

  // Problem Solving
  "What's the toughest problem you've solved recently?",
  "Share a time when you had to think outside the box",
  "What's your approach to tackling complex challenges?",
  "Describe a failure that taught you something valuable",
  "What's the best debugging or troubleshooting tip you know?",

  // Collaboration & Teamwork
  "What makes a great team member in your opinion?",
  "Share an experience of successful collaboration",
  "How do you handle disagreements in a team?",
  "What's the best team project you've been part of?",
  "How do you prefer to give and receive feedback?",

  // Personal Development
  "What habit has had the biggest positive impact on your life?",
  "Share something you're trying to improve about yourself",
  "What's your favorite way to stay motivated?",
  "Describe a personal goal you're working toward",
  "What's the best advice you'd give your younger self?",

  // Industry & Trends
  "What industry change are you most excited about?",
  "Share your thoughts on remote work culture",
  "What's an underrated tool or technology you love?",
  "Which startup or company do you admire and why?",
  "What's your prediction for the next big tech breakthrough?",

  // Learning Resources
  "What's the best online course you've taken?",
  "Share a YouTube channel or podcast you recommend",
  "What's your favorite way to stay updated in your field?",
  "Recommend a blog or newsletter worth following",
  "What's the most useful tutorial you've found recently?",

  // Work-Life Balance
  "How do you maintain work-life balance?",
  "What's your favorite way to unwind after work?",
  "Share a hobby that helps you relax",
  "What's your ideal weekend like?",
  "How do you handle stress and pressure?",

  // Networking & Community
  "What's the best networking advice you can share?",
  "Describe a mentor who influenced your career",
  "How do you prefer to connect with like-minded people?",
  "What's the most valuable professional relationship you've built?",
  "Share your experience with online communities",

  // Innovation & Ideas
  "What's an idea you wish someone would build?",
  "Share something you think needs to be reinvented",
  "What's the most innovative solution you've seen recently?",
  "Describe a problem you'd love to solve",
  "What's your process for evaluating new ideas?",

  // Skills & Expertise
  "What's something you could teach others?",
  "Share a skill you're currently developing",
  "What's the hardest skill you've had to learn?",
  "Describe your expertise in simple terms",
  "What's a skill everyone should have?",

  // Goals & Aspirations
  "What's your biggest professional goal right now?",
  "Share something you want to accomplish this year",
  "What's a project you've been putting off?",
  "Describe your five-year vision",
  "What's the next big step in your journey?",

  // Experiences & Stories
  "Share your most memorable work experience",
  "What's the biggest risk you've taken professionally?",
  "Describe a time when you had to learn something quickly",
  "What's your best 'aha moment' story?",
  "Share an experience that changed your perspective",

  // Tools & Resources
  "What's your go-to tool for staying organized?",
  "Share your favorite keyboard shortcut or productivity hack",
  "What's the best investment you've made in your career?",
  "Recommend a tool that saves you time",
  "What's your essential daily workflow?",

  // Philosophy & Mindset
  "What's your philosophy on continuous learning?",
  "How do you define success in your field?",
  "What's your approach to taking on new challenges?",
  "Share your thoughts on work-life integration",
  "What drives your passion for what you do?",

  // Future & Vision
  "Where do you see your industry in 10 years?",
  "What's a technology you're excited to learn?",
  "Share your vision for the perfect workplace",
  "What change would you like to see in your field?",
  "What's your next big learning adventure?",

  // Quick & Fun
  "What's your favorite coding or work playlist?",
  "Share your best time-saving tip",
  "What's your go-to coffee or energy drink?",
  "Describe your ideal workspace setup",
  "What's your favorite way to celebrate small wins?",
];

/**
 * Generate random conversation topic suggestions
 * @param {string} chatRoomId - Chat room ID
 * @returns {Promise<Object>} Generated topics
 */
export const generateTopicSuggestions = async (chatRoomId) => {
  try {
    // Verify chat room exists
    const chatRoom = await ChatRoom.findById(chatRoomId);
    if (!chatRoom) {
      throw new Error("Chat room not found");
    }

    // Get 3 random topics from our collection
    const randomTopics = getRandomTopics(3);

    console.log(
      `Generated ${randomTopics.length} random topic suggestions for room ${chatRoomId}`
    );

    return {
      success: true,
      topics: randomTopics,
      chatRoomId,
    };
  } catch (error) {
    console.error("Error generating topic suggestions:", error);
    throw error;
  }
};

/**
 * Get random topics from the conversation starters
 * @param {number} count - Number of topics to return
 * @returns {Array} Random topics
 */
const getRandomTopics = (count = 3) => {
  // Shuffle the array and take the first 'count' items
  const shuffled = [...CONVERSATION_STARTERS].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};
