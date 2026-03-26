// // src/pages/Home.jsx
// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import Navbar from '../components/Navbar';

// const Home = () => {
//   const [source, setSource] = useState('');
//   const [destination, setDestination] = useState('');
//   const [date, setDate] = useState('');
//   const navigate = useNavigate();

//   const handleSearch = (e) => {
//     e.preventDefault();

//     if (!source.trim() || !destination.trim()) {
//       alert('Source aur Destination daal do bhai!');
//       return;
//     }

//     // Future me yaha date bhi use kar sakte ho (abhi ignore kar rahe)
//     // Train search page pe bhej do with query params
//     navigate(`/trains?source=${source}&destination=${destination}`);
//   };

//   return (
//     <div>
//       <Navbar />

//       <div className="hero-section">
//         <div className="hero-content">
//           <h1>Book Your Train Ticket Easily</h1>
//           <p>Fast. Secure. Affordable. India ke sabse achhe trains ab ek click me!</p>

//           <form onSubmit={handleSearch} className="search-form">
//             <div className="input-group">
//               <input
//                 type="text"
//                 placeholder="From (Source)"
//                 value={source}
//                 onChange={(e) => setSource(e.target.value)}
//                 required
//               />
//               <input
//                 type="text"
//                 placeholder="To (Destination)"
//                 value={destination}
//                 onChange={(e) => setDestination(e.target.value)}
//                 required
//               />
//               <input
//                 type="date"
//                 value={date}
//                 onChange={(e) => setDate(e.target.value)}
//               />
//             </div>

//             <button type="submit" className="search-btn">
//               Search Trains
//             </button>
//           </form>
//         </div>
//       </div>

//       {/* Optional: Kuch info ya featured trains section */}
//       <div className="features">
//         <div className="feature-card">
//           <h3>Easy Booking</h3>
//           <p>2 minute me ticket book ho jayega</p>
//         </div>
//         <div className="feature-card">
//           <h3>Secure Payment</h3>
//           <p>Razorpay ke saath 100% safe</p>
//         </div>
//         <div className="feature-card">
//           <h3>24/7 Support</h3>
//           <p>AI chatbot se turant help</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Home;



// src/pages/Home.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Home.css"
import { FaBolt, FaLock, FaHeadset } from "react-icons/fa";
;

const Home = () => {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (!source.trim() || !destination.trim()) {
      alert('Please enter both Source and Destination!');
      return;
    }

    // Navigate to TrainList page with query params
    navigate(`/trains?source=${encodeURIComponent(source)}&destination=${encodeURIComponent(destination)}`);
  };

  return (
    <div>
     

      {/* Hero Section - Tumhara Current Design */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Book Your Train Ticket Easily <span role="img" aria-label="train">🚂</span></h1>
          <p>Fast • Secure • Affordable — India ke sabse best trains ab sirf ek click mein!</p>

          <form onSubmit={handleSearch} className="search-form">
            <div className="input-group">
              <input
                type="text"
                placeholder="From (Source)"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="To (Destination)"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
              />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            <button type="submit" className="search-btn">
              Search Trains
            </button>
          </form>
        </div>
      </div>

      {/* Features Section */}
      {/* <div className="features">
        <div className="feature-card">
          <h3>Easy Booking</h3>
          <p>2 minute mein ticket book ho jayega</p>
        </div>
        <div className="feature-card">
          <h3>Secure Payment</h3>
          <p>Razorpay ke saath 100% safe</p>
        </div>
        <div className="feature-card">
          <h3>24/7 Support</h3>
          <p>AI Chatbot se turant madad</p>
        </div>
      </div> */}


      <div className="features">
  <div className="feature-card">
    <FaBolt size={30} color="#e67e22" />
    <h3>Easy Booking</h3>
    <p>2 minute mein ticket book ho jayega</p>
  </div>

  <div className="feature-card">
    <FaLock size={30} color="#27ae60" />
    <h3>Secure Payment</h3>
    <p>Razorpay ke saath 100% safe transaction</p>
  </div>

  <div className="feature-card">
    <FaHeadset size={30} color="#2980b9" />
    <h3>24/7 Support</h3>
    <p>AI Chatbot se turant madad milegi</p>
  </div>
</div>
    </div>
  );
};

export default Home;