// // // client/src/context/ChatContext.jsx
// // import { createContext, useContext, useState } from 'react';
// // import { sendMessageToAI } from '../services/aiService';

// // const ChatContext = createContext();

// // export const ChatProvider = ({ children }) => {
// //   const [messages, setMessages] = useState([
// //     { role: "assistant", content: "Namaste! Main Railway AI Assistant hoon. Kaise madad kar sakta hoon?" }
// //   ]);
// //   const [isLoading, setIsLoading] = useState(false);

// //   const sendMessage = async (userMessage) => {
// //     setMessages(prev => [...prev, { role: "user", content: userMessage }]);
// //     setIsLoading(true);

// //     try {
// //       const res = await sendMessageToAI(userMessage, messages);
// //       setMessages(prev => [...prev, { role: "assistant", content: res.data.reply }]);
// //     } catch (err) {
// //       setMessages(prev => [...prev, { 
// //         role: "assistant", 
// //         content: "Sorry bhai, abhi thoda issue hai. Thodi der baad try karo." 
// //       }]);
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   return (
// //     <ChatContext.Provider value={{ messages, sendMessage, isLoading }}>
// //       {children}
// //     </ChatContext.Provider>
// //   );
// // };

// // export const useChat = () => useContext(ChatContext);


// // client/src/context/ChatContext.jsx
// import { createContext, useContext, useState } from 'react';
// import { sendMessageToAI } from '../services/aiService';

// const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
//   const [messages, setMessages] = useState([
//     { 
//       role: "assistant", 
//       content: "Namaste! Main Railway Mitra hoon. Aapko train booking, PNR status, best trains ya kisi bhi railway query mein madad kar sakta hoon. Kaise help karun?" 
//     }
//   ]);
//   const [isLoading, setIsLoading] = useState(false);

//   const sendMessage = async (userMessage) => {
//     // Add user message
//     setMessages(prev => [...prev, { role: "user", content: userMessage }]);
//     setIsLoading(true);

//     try {
//       // Convert messages to history format for backend
//       const history = messages.map(msg => ({
//         role: msg.role,
//         content: msg.content
//       }));

//       const res = await sendMessageToAI(userMessage, history);

//       // Add AI reply
//       setMessages(prev => [...prev, { role: "assistant", content: res.data.reply }]);
//     } catch (err) {
//       setMessages(prev => [...prev, { 
//         role: "assistant", 
//         content: "Sorry bhai, abhi thoda issue hai. Thodi der baad try karo." 
//       }]);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <ChatContext.Provider value={{ messages, sendMessage, isLoading }}>
//       {children}
//     </ChatContext.Provider>
//   );
// };

// export const useChat = () => useContext(ChatContext);



// client/src/context/ChatContext.jsx
import { createContext, useContext, useState, useCallback } from 'react';
import { sendMessageToAI } from '../services/aiService';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    { 
      role: "assistant", 
      content: "Namaste! Main Railway Mitra hoon. Aapko train booking, PNR status, refund, ya journey tips mein madad kar sakta hoon. Kya madad chahiye?" 
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (userMessage) => {
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const historyForAI = messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const res = await sendMessageToAI(userMessage, historyForAI);

      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: res.data.reply 
      }]);
    } catch (err) {
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: "Sorry bhai, abhi thoda issue hai. Thodi der baad try karo." 
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  return (
    <ChatContext.Provider value={{ messages, sendMessage, isLoading }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);