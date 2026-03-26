// client/src/components/Chatbot/ChatUI.jsx
import { useState } from 'react';
import { useChat } from '../../context/ChatContext';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import "./ChatUI.css"

const ChatUI = () => {
  const { messages, isLoading } = useChat();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Button */}
      <button className="chat-float-btn" onClick={() => setIsOpen(!isOpen)}>
        💬 AI Assistant
      </button>

      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h3>Railway AI Assistant</h3>
            <button onClick={() => setIsOpen(false)}>✕</button>
          </div>

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <ChatMessage key={index} message={msg} />
            ))}
            {isLoading && <div className="typing">AI soch raha hai...</div>}
          </div>

          <ChatInput />
        </div>
      )}
    </>
  );
};

export default ChatUI;