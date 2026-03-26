// // src/components/TrainCard.jsx
// import { useNavigate } from "react-router-dom";

// export default function TrainCard({ train }) {
//   const navigate = useNavigate();

//   const handleBook = () => {
//     navigate(`/booking/${train._id}`);
//   };

//   return (
//     <div className="train-card">
//       <div className="train-header">
//         <h3>{train.trainName}</h3>
//         <span>{train.trainNumber}</span>
//       </div>

//       <div className="route">
//         <div>
//           <strong>{train.source}</strong>
//           <p>{train.departureTime}</p>
//         </div>
//         <div className="route-arrow">→</div>
//         <div>
//           <strong>{train.destination}</strong>
//           <p>{train.arrivalTime}</p>
//         </div>
//       </div>

//       <div className="duration">
//         ⏱ Duration: <strong>{train.duration}</strong>
//       </div>

//       <div className="prices">
//         <div>
//           Sleeper: <strong>₹{train.sleeperPrice}</strong>
//         </div>
//         <div>
//           AC: <strong>₹{train.acPrice}</strong>
//         </div>
//       </div>

//       <button onClick={handleBook} className="book-now-btn">
//         Book Now
//       </button>
//     </div>
//   );
// }



// src/components/TrainCard.jsx
import { useNavigate } from "react-router-dom";
import "./TrainCard.css";

export default function TrainCard({ train }) {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate(`/booking/${train._id}`);
  };

  return (
    <div className="train-card">
      <div className="train-header">
        <h3>{train.trainName}</h3>
        <span className="train-number">{train.trainNumber}</span>
      </div>

      <div className="train-route">
        <div>
          <strong>{train.source}</strong>
          <p>{train.departureTime}</p>
        </div>
        <div className="arrow">→</div>
        <div>
          <strong>{train.destination}</strong>
          <p>{train.arrivalTime}</p>
        </div>
      </div>

      <div className="train-duration">
        Duration: <strong>{train.duration}</strong>
      </div>

      <div className="price-options">
        <div className="price-box">
          <p>Sleeper</p>
          <h4>₹{train.sleeperPrice}</h4>
        </div>
        <div className="price-box">
          <p>AC</p>
          <h4>₹{train.acPrice}</h4>
        </div>
      </div>

      {/* Clear Booking Button */}
      <button onClick={handleBookNow} className="book-now-btn">
        Book Ticket Now
      </button>
    </div>
  );
}