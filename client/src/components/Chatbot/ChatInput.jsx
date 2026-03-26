// src/components/Chatbot/ChatInput.jsx
import { useState } from 'react';
import { useChat } from '../../context/ChatContext';
import "./ChatUI.css"

const ChatInput = () => {
  const [input, setInput] = useState('');
  const { sendMessage, isLoading } = useChat();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="chat-input-form">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your message... (e.g. Delhi to Mumbai best train?)"
        disabled={isLoading}
      />
      <button type="submit" disabled={isLoading || !input.trim()}>
        {isLoading ? "..." : "Send"}
      </button>

    {/* code */}
    {/* code */}
    </form>
  );
};

export default ChatInput;