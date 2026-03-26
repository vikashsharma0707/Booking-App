// // // // // server/services/openRouterService.js
// // // // const axios = require('axios');
// // // // const AI_CONFIG = require('../config/aiConfig');

// // // // const openRouterService = async (userMessage, chatHistory = []) => {
// // // //   try {
// // // //     if (!AI_CONFIG.OPENROUTER_API_KEY) {
// // // //       throw new Error("OPENROUTER_API_KEY is missing in .env file");
// // // //     }

// // // //     const response = await axios.post(
// // // //       "https://openrouter.ai/api/v1/chat/completions",
// // // //       {
// // // //         model: "meta-llama/llama-3-8b-instruct",
// // // //         messages: [
// // // //           {
// // // //             role: "system",
// // // //             content: "You are a helpful Indian Railway AI Assistant. Help users with train booking, PNR status, best trains, refunds, and general railway queries. Answer in simple Hinglish or Hindi when needed. Keep answers short and useful."
// // // //           },
// // // //           ...chatHistory,
// // // //           { role: "user", content: userMessage }
// // // //         ],
// // // //         temperature: 0.7,
// // // //         max_tokens: 600
// // // //       },
// // // //       {
// // // //         headers: {
// // // //           "Authorization": `Bearer ${AI_CONFIG.OPENROUTER_API_KEY}`,
// // // //           "HTTP-Referer": AI_CONFIG.SITE_URL || "http://localhost:3000",
// // // //           "X-Title": AI_CONFIG.SITE_NAME || "Railway Booking AI",
// // // //           "Content-Type": "application/json"
// // // //         }
// // // //       }
// // // //     );

// // // //     return response.data.choices[0].message.content;

// // // //   } catch (error) {
// // // //     console.error("OpenRouter Full Error:", error.response?.data || error.message);
    
// // // //     if (error.response?.status === 401) {
// // // //       throw new Error("Invalid OpenRouter API Key. Please check your .env file.");
// // // //     }
    
// // // //     throw new Error("AI service is temporarily unavailable. Please try again later.");
// // // //   }
// // // // };

// // // // module.exports = openRouterService;

// // // // server/services/openRouterService.js
// // // const axios = require('axios');
// // // const AI_CONFIG = require('../config/aiConfig');

// // // const openRouterService = async (userMessage, chatHistory = []) => {
// // //   try {
// // //     if (!AI_CONFIG.OPENROUTER_API_KEY) {
// // //       throw new Error("OPENROUTER_API_KEY is missing in .env file. Please add it.");
// // //     }

// // //     const response = await axios.post(
// // //       "https://openrouter.ai/api/v1/chat/completions",
// // //       {
// // //         model: AI_CONFIG.MODEL,
// // //         messages: [
// // //           {
// // //             role: "system",
// // //             content: "You are a helpful Indian Railway AI Assistant. Help with trains, PNR status, booking, refunds, etc. Answer in simple Hinglish."
// // //           },
// // //           ...chatHistory,
// // //           { role: "user", content: userMessage }
// // //         ],
// // //         temperature: 0.7,
// // //       },
// // //       {
// // //         headers: {
// // //           "Authorization": `Bearer ${AI_CONFIG.OPENROUTER_API_KEY}`,
// // //           "HTTP-Referer": AI_CONFIG.SITE_URL,
// // //           "X-Title": AI_CONFIG.SITE_NAME,
// // //           "Content-Type": "application/json"
// // //         }
// // //       }
// // //     );

// // //     return response.data.choices[0].message.content;

// // //   } catch (error) {
// // //     console.error("OpenRouter Full Error:", error.response?.data || error.message);
// // //     throw new Error("AI service is temporarily unavailable. Please try again.");
// // //   }
// // // };

// // // module.exports = openRouterService;



// // // server/services/openRouterService.js
// // const axios = require('axios');
// // const AI_CONFIG = require('../config/aiConfig');
// // const SYSTEM_PROMPT = require('../utils/aiPrompts');

// // const openRouterService = async (userMessage, chatHistory = []) => {
// //   try {
// //     if (!AI_CONFIG.OPENROUTER_API_KEY) {
// //       throw new Error("OPENROUTER_API_KEY is missing in .env file");
// //     }

// //     const response = await axios.post(
// //       "https://openrouter.ai/api/v1/chat/completions",
// //       {
// //         model: AI_CONFIG.MODEL,
// //         messages: [
// //           { role: "system", content: SYSTEM_PROMPT },
// //           ...chatHistory,
// //           { role: "user", content: userMessage }
// //         ],
// //         temperature: 0.7,
// //         max_tokens: 600
// //       },
// //       {
// //         headers: {
// //           "Authorization": `Bearer ${AI_CONFIG.OPENROUTER_API_KEY}`,
// //           "HTTP-Referer": AI_CONFIG.SITE_URL,
// //           "X-Title": AI_CONFIG.SITE_NAME,
// //           "Content-Type": "application/json"
// //         }
// //       }
// //     );

// //     return response.data.choices[0].message.content;

// //   } catch (error) {
// //     console.error("OpenRouter Error:", error.response?.data || error.message);
// //     throw new Error("AI service is temporarily unavailable. Please try again later.");
// //   }
// // };

// // module.exports = openRouterService;


// // server/services/openRouterService.js
// const axios = require('axios');
// const AI_CONFIG = require('../config/aiConfig');
// const SYSTEM_PROMPT = require('../utils/aiPrompts');

// const openRouterService = async (userMessage, chatHistory = []) => {
//   try {
//     if (!AI_CONFIG.OPENROUTER_API_KEY) {
//       throw new Error("OPENROUTER_API_KEY is missing");
//     }

//     const response = await axios.post(
//       "https://openrouter.ai/api/v1/chat/completions",
//       {
//         model: "meta-llama/llama-3-8b-instruct",
//         messages: [
//           { role: "system", content: SYSTEM_PROMPT },
//           ...chatHistory,
//           { role: "user", content: userMessage }
//         ],
//         temperature: 0.7,
//       },
//       {
//         headers: {
//           "Authorization": `Bearer ${AI_CONFIG.OPENROUTER_API_KEY}`,
//           "HTTP-Referer": AI_CONFIG.SITE_URL,
//           "X-Title": AI_CONFIG.SITE_NAME,
//           "Content-Type": "application/json"
//         }
//       }
//     );

//     return response.data.choices[0].message.content;

//   } catch (error) {
//     console.error("OpenRouter Error:", error.response?.data || error.message);
//     throw new Error("AI service temporarily unavailable");
//   }
// };

// module.exports = openRouterService;



// server/services/openRouterService.js
const axios = require('axios');
const AI_CONFIG = require('../config/aiConfig');

const openRouterService = async (userMessage, chatHistory = []) => {
  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "meta-llama/llama-3-8b-instruct",
        messages: [
          { 
            role: "system", 
            content: "You are a helpful Indian Railway AI Assistant. Be polite and answer in simple Hinglish."
          },
          ...chatHistory,
          { role: "user", content: userMessage }
        ],
        temperature: 0.7,
      },
      {
        headers: {
          "Authorization": `Bearer ${AI_CONFIG.OPENROUTER_API_KEY}`,
          "HTTP-Referer": AI_CONFIG.SITE_URL,
          "X-Title": AI_CONFIG.SITE_NAME,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;

  } catch (error) {
    console.error("OpenRouter Error:", error.response?.data || error.message);
    return "Sorry bhai, abhi thoda issue hai. Thodi der baad try karo.";
  }
};

module.exports = openRouterService;