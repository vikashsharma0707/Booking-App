// // // src/pages/MyTickets.jsx
// // import { useState, useEffect } from 'react';
// // import { getMyTickets } from '../services/bookingService';
// // import { Link } from 'react-router-dom';

// // const MyTickets = () => {
// //   const [tickets, setTickets] = useState([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const fetchTickets = async () => {
// //       try {
// //         const res = await getMyTickets();
// //         setTickets(res.data);
// //       } catch (err) {
// //         console.error(err);
// //         alert("Failed to load tickets");
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchTickets();
// //   }, []);

// //   if (loading) return <h2>Loading your tickets...</h2>;

// //   return (
// //     <div className="my-tickets-page">
// //       <h1>My Tickets 🎟️</h1>

// //       {tickets.length === 0 ? (
// //         <div className="no-tickets">
// //           <h3>You haven't booked any tickets yet</h3>
// //           <Link to="/trains">Search Trains & Book Now</Link>
// //         </div>
// //       ) : (
// //         <div className="tickets-grid">
// //           {tickets.map((ticket) => (
// //             <div key={ticket._id} className="ticket-card">
// //               <div className="ticket-header">
// //                 <h3>PNR: <strong>{ticket.pnr}</strong></h3>
// //                 <span className={`status ${ticket.status.toLowerCase()}`}>
// //                   {ticket.status}
// //                 </span>
// //               </div>

// //               <div className="train-details">
// //                 <h4>{ticket.train?.trainName}</h4>
// //                 <p>{ticket.train?.trainNumber}</p>
// //                 <p>
// //                   {ticket.train?.source} → {ticket.train?.destination}
// //                 </p>
// //                 <p>
// //                   {ticket.train?.departureTime} | Duration: {ticket.train?.duration}
// //                 </p>
// //               </div>

// //               <div className="journey-info">
// //                 <p><strong>Class:</strong> {ticket.travelClass.toUpperCase()}</p>
// //                 <p><strong>Total Fare:</strong> ₹{ticket.totalFare}</p>
// //                 <p><strong>Date:</strong> {new Date(ticket.journeyDate).toLocaleDateString()}</p>
// //               </div>

// //               <div className="passengers">
// //                 <h4>Passengers ({ticket.passengers.length})</h4>
// //                 {ticket.passengers.map((p, index) => (
// //                   <div key={index} className="passenger-detail">
// //                     <span>{p.name}</span>
// //                     <span>Age: {p.age}</span>
// //                     <span>{p.gender}</span>
// //                     <span>Seat: <strong>{p.seatNumber}</strong></span>
// //                   </div>
// //                 ))}
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default MyTickets;


// // src/pages/MyTickets.jsx
// import { useState, useEffect } from 'react';
// import { getMyTickets } from '../services/bookingService';
// import { Link } from 'react-router-dom';

// const MyTickets = () => {
//   const [tickets, setTickets] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchTickets = async () => {
//       try {
//         const res = await getMyTickets();
//         setTickets(res.data);
//       } catch (err) {
//         console.error("Error fetching tickets:", err);
//         alert("Failed to load your tickets");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTickets();
//   }, []);

//   if (loading) return <h2>Loading your tickets...</h2>;

//   return (
//     <div className="my-tickets-page">
//       <h1>My Tickets 🎟️</h1>

//       {tickets.length === 0 ? (
//         <div className="no-tickets">
//           <h3>You haven't booked any tickets yet</h3>
//           <Link to="/trains">Search Trains & Book Now →</Link>
//         </div>
//       ) : (
//         <div className="tickets-grid">
//           {tickets.map((ticket) => (
//             <div key={ticket._id} className="ticket-card">
//               <div className="ticket-header">
//                 <h3>PNR: <strong>{ticket.pnr}</strong></h3>
//                 <span className={`status ${ticket.status.toLowerCase()}`}>
//                   {ticket.status}
//                 </span>
//               </div>

//               {/* Train Details */}
//               <div className="train-details">
//                 <h4>{ticket.train?.trainName || "Train Name"}</h4>
//                 <p>{ticket.train?.trainNumber || "-----"}</p>
//                 <p>
//                   <strong>{ticket.train?.source}</strong> → <strong>{ticket.train?.destination}</strong>
//                 </p>
//                 <p>
//                   {ticket.train?.departureTime} | Duration: {ticket.train?.duration || "N/A"}
//                 </p>
//               </div>

//               {/* Journey Info */}
//               <div className="journey-info">
//                 <p><strong>Class:</strong> {ticket.travelClass.toUpperCase()}</p>
//                 <p><strong>Total Fare:</strong> ₹{ticket.totalFare}</p>
//                 <p><strong>Date:</strong> {new Date(ticket.journeyDate).toLocaleDateString('en-IN')}</p>
//               </div>

//               {/* Passengers */}
//               <div className="passengers">
//                 <h4>Passengers ({ticket.passengers.length})</h4>
//                 {ticket.passengers.map((p, index) => (
//                   <div key={index} className="passenger-detail">
//                     <span><strong>{p.name}</strong></span>
//                     <span>Age: {p.age}</span>
//                     <span>{p.gender}</span>
//                     <span>Seat: <strong>{p.seatNumber}</strong></span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyTickets;


// src/pages/MyTickets.jsx
import { useState, useEffect } from 'react';
import { getMyTickets, cancelTicket, getTicketByPNR } from '../services/bookingService';
import { Link } from 'react-router-dom';
import './MyTickets.css';

const MyTickets = () => {
  const [myTickets, setMyTickets] = useState([]);
  const [searchedTicket, setSearchedTicket] = useState(null);
  const [searchPNR, setSearchPNR] = useState('');
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    fetchMyTickets();
  }, []);

  const fetchMyTickets = async () => {
    try {
      const res = await getMyTickets();
      setMyTickets(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePNRSearch = async () => {
    const pnr = searchPNR.trim();
    if (!pnr) {
      alert("PNR number daalo bhai!");
      return;
    }

    setSearchLoading(true);
    setSearchedTicket(null);

    try {
      const res = await getTicketByPNR(pnr);
      setSearchedTicket(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Invalid PNR ya ticket not found");
      setSearchedTicket(null);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleCancel = async (ticketId) => {
    const reason = prompt("Cancel reason batao (optional):") || "User requested";

    if (!window.confirm("Kya aap sach mein is ticket ko cancel karna chahte hain?")) return;

    try {
      await cancelTicket({ ticketId, reason });
      alert("Ticket cancelled successfully");
      fetchMyTickets();
      if (searchedTicket && searchedTicket._id === ticketId) {
        setSearchedTicket(null);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Cancel failed");
    }
  };

  if (loading) return <h2>Loading your tickets...</h2>;

  return (
    <div className="my-tickets-page">
      <div className="page-header">
        <h1>My Tickets 🎟️</h1>
      </div>

      {/* PNR Search */}
      <div className="pnr-search-box">
        <input
          type="text"
          placeholder="Enter PNR Number"
          value={searchPNR}
          onChange={(e) => setSearchPNR(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handlePNRSearch()}
        />
        <button onClick={handlePNRSearch} disabled={searchLoading}>
          {searchLoading ? "Searching..." : "Search"}
        </button>
      </div>

      {/* Searched Ticket */}
      {searchedTicket && (
        <div className="searched-ticket">
          <h3>PNR Search Result</h3>
          <div className="ticket-card">
            <div className="ticket-header">
              <h3>PNR: <strong>{searchedTicket.pnr}</strong></h3>
              <span className={`status ${searchedTicket.status.toLowerCase()}`}>
                {searchedTicket.status}
              </span>
            </div>

            <div className="train-details">
              <h4>{searchedTicket.train?.trainName}</h4>
              <p>{searchedTicket.train?.source} → {searchedTicket.train?.destination}</p>
              <p>Duration: {searchedTicket.train?.duration}</p>
            </div>

            <div className="passengers">
              <h5>Passengers ({searchedTicket.passengers.length})</h5>
              {searchedTicket.passengers.map((p, i) => (
                <div key={i} className="passenger">
                  {p.name} | Age: {p.age} | {p.gender} | Seat: <strong>{p.seatNumber}</strong>
                </div>
              ))}
            </div>

            <div className="ticket-footer">
              <p><strong>Total Paid:</strong> ₹{searchedTicket.totalFare}</p>
              {searchedTicket.status === 'CONFIRMED' && (
                <button onClick={() => handleCancel(searchedTicket._id)} className="cancel-btn">
                  Cancel Ticket
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* My Tickets List */}
      <h2>My Bookings ({myTickets.length})</h2>
      {myTickets.length === 0 ? (
        <div className="no-tickets">
          <h3>No tickets booked yet</h3>
          <Link to="/trains">Book Your First Ticket →</Link>
        </div>
      ) : (
        <div className="tickets-grid">
          {myTickets.map((ticket) => (
            <div key={ticket._id} className="ticket-card">
              <div className="ticket-header">
                <h3>PNR: <strong>{ticket.pnr}</strong></h3>
                <span className={`status ${ticket.status.toLowerCase()}`}>{ticket.status}</span>
              </div>

              <div className="train-details">
                <h4>{ticket.train?.trainName}</h4>
                <p>{ticket.train?.source} → {ticket.train?.destination}</p>
              </div>

              <div className="passengers">
                <h5>Passengers ({ticket.passengers.length})</h5>
                {ticket.passengers.map((p, i) => (
                  <div key={i} className="passenger">
                    {p.name} | Age: {p.age} | {p.gender} | Seat: <strong>{p.seatNumber}</strong>
                  </div>
                ))}
              </div>

              <div className="ticket-footer">
                <p><strong>Total:</strong> ₹{ticket.totalFare}</p>
                {ticket.status === 'CONFIRMED' && (
                  <button onClick={() => handleCancel(ticket._id)} className="cancel-btn">
                    Cancel Ticket
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyTickets;