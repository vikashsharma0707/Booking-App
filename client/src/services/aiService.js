// // // client/src/services/aiService.js
// // import axios from 'axios';

// // const API = "http://localhost:5000/api/ai";

// // export const sendMessageToAI = (message, history = []) => {
// //   return axios.post(`${API}/chat`, {
// //     message,
// //     history
// //   });
// // };



// // client/src/services/aiService.js
// import axios from 'axios';

// const API = "http://localhost:5000/api/ai";

// export const sendMessageToAI = (message, history = []) => {
//   return axios.post(`${API}/chat`, {
//     message,
//     history
//   });
// };

// client/src/services/aiService.js
import axios from 'axios';

const API = "https://railway-booking-app-8p2b.onrender.com/api/ai";

export const sendMessageToAI = (message, history = []) => {
  return axios.post(`${API}/chat`, {
    message,
    history
  });
};