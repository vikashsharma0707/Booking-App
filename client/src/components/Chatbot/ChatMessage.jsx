// src/components/Chatbot/ChatMessage.jsx
import "./ChatUI.css"

const ChatMessage = ({ message }) => {
  const isUser = message.role === "user";

  return (
    <div className={`chat-message ${isUser ? 'user-message' : 'ai-message'}`}>
      <div className="message-avatar">
        {isUser ? "👤" : "🤖"}
      </div>
      <div className="message-content">
        {message.content}
      </div>
    </div>
  );
};

export default ChatMessage;