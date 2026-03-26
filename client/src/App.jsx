// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Home from "./pages/Home";
// import AdminDashboard from "./pages/AdminDashboard";
import "./index.css";
// import TrainList from "./pages/TrainList";
// import Booking from "./pages/Booking";
// import MyTickets from "./pages/MyTickets";
// import Payment from "./pages/Payment";
// import { ChatProvider } from "./context/ChatContext";
// import ChatUI from "./components/Chatbot/ChatUi";


// function App() {
//   return (
//     <Router>
//       <ChatProvider>
//       <div className="App">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/admin" element={<AdminDashboard />} />
//           <Route path="/trains" element={<TrainList />} />

//           <Route path="/booking/:trainId" element={<Booking />} />
//           <Route path="/my-tickets" element={<MyTickets />} />
//           <Route path="/payment" element={<Payment />} />
        

          
          
          
//         </Routes>
//         <ChatUI/>
//       </div>
//       </ChatProvider>
//     </Router>
//   );
// }

// export default App;






import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import AdminDashboard from "./pages/AdminDashboard";
import TrainList from "./pages/TrainList";
import Booking from "./pages/Booking";
import MyTickets from "./pages/MyTickets";
import Payment from "./pages/Payment";
import { ChatProvider } from "./context/ChatContext";
import ChatUI from "./components/Chatbot/ChatUI";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <ChatProvider>
        <Navbar />

        <div className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/trains" element={<TrainList />} />
            <Route path="/booking/:trainId" element={<Booking />} />
            <Route path="/my-tickets" element={<MyTickets />} />
            <Route path="/payment" element={<Payment />} />
          </Routes>

          <ChatUI />
        </div>

        <Footer />
      </ChatProvider>
    </Router>
  );
}

export default App;