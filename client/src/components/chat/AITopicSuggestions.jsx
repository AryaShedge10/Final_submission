import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { topicAPI } from "../../services/api";

const AITopicSuggestions = ({ roomId, onTopicSelect }) => {
  const { user } = useAuth();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showTopics, setShowTopics] = useState(false);

  const handleSuggestTopics = async () => {
    try {
      setLoading(true);
      setError("");
      setShowTopics(false);

      // Call API to generate topics
      const response = await topicAPI.suggestTopics(roomId);

      if (response.data && response.data.topics) {
        setTopics(response.data.topics);
        setShowTopics(true);
      }
    } catch (error) {
      console.error("Error requesting topic suggestions:", error);
      setError("Failed to generate topic suggestions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleTopicClick = (topic) => {
    console.log("🎯 Topic clicked:", topic);
    console.log("🔄 onTopicSelect function exists:", !!onTopicSelect);

    // Send topic as a regular chat message
    if (onTopicSelect) {
      console.log("📞 Calling onTopicSelect with topic:", topic);
      onTopicSelect(topic);
    } else {
      console.error("❌ onTopicSelect function not provided");
    }

    // Hide topics after selection
    setShowTopics(false);
    setTopics([]);
  };

  const handleDismiss = () => {
    setShowTopics(false);
    setTopics([]);
    setError("");
  };

  return (
    <div className="ai-topic-suggestions">
      {/* Suggest Topics Button */}
      {!showTopics && !loading && (
        <div className="mb-4 flex justify-center">
          <button
            onClick={handleSuggestTopics}
            disabled={loading}
            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            Need Conversation Ideas?
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="mb-4 p-4 bg-slate-800 border border-slate-700 rounded-lg">
          <div className="flex items-center justify-center gap-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-purple-500"></div>
            <span className="text-slate-300 text-sm">
              Generating conversation ideas...
            </span>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="mb-4 p-4 bg-red-900/20 border border-red-700 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-red-300 text-sm">{error}</span>
            <button
              onClick={() => setError("")}
              className="text-red-400 hover:text-red-300 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Topic Suggestions */}
      {showTopics && topics.length > 0 && (
        <div className="mb-4 p-4 bg-gradient-to-br from-slate-800 to-slate-900 border border-purple-500/30 rounded-lg shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="text-purple-300 text-sm font-medium">
                Conversation Starters
              </span>
            </div>
            <button
              onClick={handleDismiss}
              className="text-slate-400 hover:text-slate-300 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="space-y-2">
            {topics.map((topic, index) => (
              <button
                key={index}
                onClick={() => handleTopicClick(topic)}
                className="w-full text-left p-3 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 hover:border-purple-500/50 rounded-lg transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full group-hover:bg-purple-300 transition-colors"></div>
                  <span className="text-slate-200 text-sm group-hover:text-white transition-colors">
                    {topic}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-3 pt-3 border-t border-slate-700">
            <p className="text-xs text-slate-500 text-center">
              Click a topic to send it as a message
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AITopicSuggestions;
