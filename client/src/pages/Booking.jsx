// // // // // client/src/pages/Booking.jsx
// // // // import { useState, useEffect } from 'react';
// // // // import { useParams, useNavigate } from 'react-router-dom';
// // // // import { getTrainById } from '../services/trainService';
// // // // import { createBooking } from '../services/bookingService';
// // // // import PassengerForm from '../components/PassengerForm';

// // // // const Booking = () => {
// // // //   const { trainId } = useParams();
// // // //   const navigate = useNavigate();

// // // //   const [train, setTrain] = useState(null);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [selectedClass, setSelectedClass] = useState('sleeper');
// // // //   const [passengers, setPassengers] = useState([{ name: '', age: '', gender: 'Male' }]);
// // // //   const [totalFare, setTotalFare] = useState(0);

// // // //   useEffect(() => {
// // // //     const fetchTrain = async () => {
// // // //       try {
// // // //         const res = await getTrainById(trainId);
// // // //         setTrain(res.data);
// // // //       } catch (err) {
// // // //         alert("Train not found!");
// // // //         navigate('/trains');
// // // //       } finally {
// // // //         setLoading(false);
// // // //       }
// // // //     };
// // // //     fetchTrain();
// // // //   }, [trainId]);

// // // //   useEffect(() => {
// // // //     if (!train) return;
// // // //     const price = selectedClass === 'sleeper' ? train.sleeperPrice : train.acPrice;
// // // //     setTotalFare(price * passengers.length);
// // // //   }, [train, selectedClass, passengers.length]);

// // // //   const handlePassengerChange = (index, field, value) => {
// // // //     const updated = [...passengers];
// // // //     updated[index][field] = value;
// // // //     setPassengers(updated);
// // // //   };

// // // //   const addPassenger = () => {
// // // //     if (passengers.length < 6) {
// // // //       setPassengers([...passengers, { name: '', age: '', gender: 'Male' }]);
// // // //     }
// // // //   };

// // // //   const removePassenger = (index) => {
// // // //     if (passengers.length > 1) {
// // // //       setPassengers(passengers.filter((_, i) => i !== index));
// // // //     }
// // // //   };

// // // //   const handleBookTicket = async () => {
// // // //     const isValid = passengers.every(p => p.name.trim() && p.age);
// // // //     if (!isValid) {
// // // //       alert("Sab passengers ki details properly bharo!");
// // // //       return;
// // // //     }

// // // //     try {
// // // //       const res = await createBooking({
// // // //         trainId,
// // // //         selectedClass,
// // // //         passengers,
// // // //         totalFare
// // // //       });

// // // //       alert(`Ticket Booked Successfully! PNR: ${res.data.pnr}`);
// // // //       navigate('/my-tickets');
// // // //     } catch (err) {
// // // //       alert("Booking failed! " + (err.response?.data?.message || ""));
// // // //     }
// // // //   };

// // // //   if (loading) return <h2>Loading train details...</h2>;
// // // //   if (!train) return <h2>Train not found</h2>;

// // // //   return (
// // // //     <div className="booking-page">
// // // //       <h1>Book Ticket - {train.trainName}</h1>

// // // //       <div className="booking-container">
// // // //         <div className="train-info">
// // // //           <h3>{train.trainNumber} - {train.trainName}</h3>
// // // //           <p>{train.source} → {train.destination} | {train.duration}</p>
// // // //         </div>

// // // //         <div className="class-selection">
// // // //           <h3>Select Class</h3>
// // // //           <button className={selectedClass === 'sleeper' ? 'active' : ''} 
// // // //                   onClick={() => setSelectedClass('sleeper')}>
// // // //             Sleeper - ₹{train.sleeperPrice}
// // // //           </button>
// // // //           <button className={selectedClass === 'ac' ? 'active' : ''} 
// // // //                   onClick={() => setSelectedClass('ac')}>
// // // //             AC - ₹{train.acPrice}
// // // //           </button>
// // // //         </div>

// // // //         <PassengerForm 
// // // //           passengers={passengers}
// // // //           onChange={handlePassengerChange}
// // // //           onAdd={addPassenger}
// // // //           onRemove={removePassenger}
// // // //         />

// // // //         <div className="total-fare">
// // // //           <h2>Total Amount: ₹{totalFare}</h2>
// // // //         </div>

// // // //         <button onClick={handleBookTicket} className="book-ticket-btn">
// // // //           Confirm Booking & Pay
// // // //         </button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Booking;






// // // // src/pages/Booking.jsx
// // // import { useState, useEffect } from 'react';
// // // import { useParams, useNavigate } from 'react-router-dom';
// // // import { getTrainById } from '../services/trainService';
// // // import { createOrder } from '../services/paymentService';   // ← Razorpay service
// // // import PassengerForm from '../components/PassengerForm';

// // // const Booking = () => {
// // //   const { trainId } = useParams();
// // //   const navigate = useNavigate();

// // //   const [train, setTrain] = useState(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [selectedClass, setSelectedClass] = useState('sleeper');
// // //   const [passengers, setPassengers] = useState([{ name: '', age: '', gender: 'Male' }]);
// // //   const [totalFare, setTotalFare] = useState(0);
// // //   const [isProcessing, setIsProcessing] = useState(false);

// // //   // Fetch Train Details
// // //   useEffect(() => {
// // //     const fetchTrain = async () => {
// // //       try {
// // //         const res = await getTrainById(trainId);
// // //         setTrain(res.data);
// // //       } catch (err) {
// // //         alert("Train not found!");
// // //         navigate('/trains');
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };
// // //     fetchTrain();
// // //   }, [trainId, navigate]);

// // //   // Calculate Total Fare
// // //   useEffect(() => {
// // //     if (!train) return;
// // //     const price = selectedClass === 'sleeper' ? train.sleeperPrice : train.acPrice;
// // //     setTotalFare(price * passengers.length);
// // //   }, [train, selectedClass, passengers.length]);

// // //   const handlePassengerChange = (index, field, value) => {
// // //     const updated = [...passengers];
// // //     updated[index][field] = value;
// // //     setPassengers(updated);
// // //   };

// // //   const addPassenger = () => {
// // //     if (passengers.length < 6) {
// // //       setPassengers([...passengers, { name: '', age: '', gender: 'Male' }]);
// // //     } else {
// // //       alert("Maximum 6 passengers allowed");
// // //     }
// // //   };

// // //   const removePassenger = (index) => {
// // //     if (passengers.length > 1) {
// // //       setPassengers(passengers.filter((_, i) => i !== index));
// // //     }
// // //   };

// // //   // Razorpay Payment Flow
// // //   const handleProceedToPayment = async () => {
// // //     const isValid = passengers.every(p => p.name.trim() && p.age);
// // //     if (!isValid) {
// // //       alert("Sab passengers ki details properly bharo bhai!");
// // //       return;
// // //     }

// // //     setIsProcessing(true);

// // //     try {
// // //       // Save booking data temporarily
// // //       const bookingData = {
// // //         trainId,
// // //         selectedClass,
// // //         passengers,
// // //         totalFare,
// // //         train   // extra info for display
// // //       };

// // //       localStorage.setItem('currentBooking', JSON.stringify(bookingData));

// // //       // Create Razorpay Order
// // //       const orderRes = await createOrder({
// // //         amount: totalFare,
// // //         bookingData
// // //       });

// // //       const options = {
// // //         key: "rzp_test_your_key_id",           // ← Yaha apna Razorpay Test Key ID daal do
// // //         amount: orderRes.data.amount,
// // //         currency: "INR",
// // //         name: "Railway Booking",
// // //         description: `${train.trainName} - ${selectedClass.toUpperCase()}`,
// // //         order_id: orderRes.data.orderId,
// // //         handler: function (response) {
// // //           alert(`Payment Successful! 🎉\nPayment ID: ${response.razorpay_payment_id}`);
// // //           localStorage.removeItem('currentBooking');
// // //           navigate('/my-tickets');
// // //         },
// // //         prefill: {
// // //           name: "Vikash",
// // //           email: "vikash@gmail.com",
// // //           contact: "9876543210"
// // //         },
// // //         theme: {
// // //           color: "#e67e22"
// // //         }
// // //       };

// // //       const rzp = new window.Razorpay(options);
// // //       rzp.open();

// // //     } catch (err) {
// // //       console.error(err);
// // //       alert("Failed to initiate payment. Please try again.");
// // //     } finally {
// // //       setIsProcessing(false);
// // //     }
// // //   };

// // //   if (loading) return <h2>Loading train details...</h2>;
// // //   if (!train) return <h2>Train not found</h2>;

// // //   return (
// // //     <div className="booking-page">
// // //       <h1>Book Ticket - {train.trainName}</h1>

// // //       <div className="booking-container">
// // //         {/* Train Info */}
// // //         <div className="train-info">
// // //           <h3>{train.trainNumber} - {train.trainName}</h3>
// // //           <p>{train.source} → {train.destination} | {train.duration}</p>
// // //         </div>

// // //         {/* Class Selection */}
// // //         <div className="class-selection">
// // //           <h3>Select Class</h3>
// // //           <div className="class-options">
// // //             <button
// // //               className={selectedClass === 'sleeper' ? 'active' : ''}
// // //               onClick={() => setSelectedClass('sleeper')}
// // //             >
// // //               Sleeper - ₹{train.sleeperPrice}
// // //             </button>
// // //             <button
// // //               className={selectedClass === 'ac' ? 'active' : ''}
// // //               onClick={() => setSelectedClass('ac')}
// // //             >
// // //               AC - ₹{train.acPrice}
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {/* Passenger Form */}
// // //         <PassengerForm 
// // //           passengers={passengers}
// // //           onChange={handlePassengerChange}
// // //           onAdd={addPassenger}
// // //           onRemove={removePassenger}
// // //         />

// // //         {/* Total Fare */}
// // //         <div className="total-fare">
// // //           <h2>Total Amount: ₹{totalFare}</h2>
// // //         </div>

// // //         {/* Pay Button */}
// // //         <button 
// // //           onClick={handleProceedToPayment} 
// // //           disabled={isProcessing}
// // //           className="pay-now-btn"
// // //         >
// // //           {isProcessing ? "Processing..." : "Proceed to Payment"}
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Booking;



// // // src/pages/Booking.jsx
// // import { useState, useEffect } from 'react';
// // import { useParams, useNavigate } from 'react-router-dom';
// // import { getTrainById } from '../services/trainService';
// // import { createOrder } from '../services/paymentService';
// // import PassengerForm from '../components/PassengerForm';

// // const Booking = () => {
// //   const { trainId } = useParams();
// //   const navigate = useNavigate();

// //   const [train, setTrain] = useState(null);
// //   const [loading, setLoading] = useState(true);
// //   const [selectedClass, setSelectedClass] = useState('sleeper');
// //   const [passengers, setPassengers] = useState([{ name: '', age: '', gender: 'Male' }]);
// //   const [totalFare, setTotalFare] = useState(0);
// //   const [isProcessing, setIsProcessing] = useState(false);

// //   // Fetch Train Details
// //   useEffect(() => {
// //     const fetchTrain = async () => {
// //       try {
// //         const res = await getTrainById(trainId);
// //         setTrain(res.data);
// //       } catch (err) {
// //         alert("Train not found!");
// //         navigate('/trains');
// //       } finally {
// //         setLoading(false);
// //       }
// //     };
// //     fetchTrain();
// //   }, [trainId, navigate]);

// //   // Calculate Total Fare
// //   useEffect(() => {
// //     if (!train) return;
// //     const price = selectedClass === 'sleeper' ? train.sleeperPrice : train.acPrice;
// //     setTotalFare(price * passengers.length);
// //   }, [train, selectedClass, passengers.length]);

// //   const handlePassengerChange = (index, field, value) => {
// //     const updated = [...passengers];
// //     updated[index][field] = value;
// //     setPassengers(updated);
// //   };

// //   const addPassenger = () => {
// //     if (passengers.length < 6) {
// //       setPassengers([...passengers, { name: '', age: '', gender: 'Male' }]);
// //     } else {
// //       alert("Maximum 6 passengers allowed!");
// //     }
// //   };

// //   const removePassenger = (index) => {
// //     if (passengers.length > 1) {
// //       setPassengers(passengers.filter((_, i) => i !== index));
// //     }
// //   };

// //   // Razorpay Payment
// //   const handleProceedToPayment = async () => {
// //     const isValid = passengers.every(p => p.name.trim() && p.age);
// //     if (!isValid) {
// //       alert("Sab passengers ki details properly bharo bhai!");
// //       return;
// //     }

// //     setIsProcessing(true);

// //     try {
// //       const bookingData = {
// //         trainId,
// //         selectedClass,
// //         passengers,
// //         totalFare,
// //         train
// //       };

// //       localStorage.setItem('currentBooking', JSON.stringify(bookingData));

// //       const orderRes = await createOrder({
// //         amount: totalFare,
// //         bookingData
// //       });

// //       const options = {
// //         // Vite mein env variable aise access karte hain
// //         key: import.meta.env.VITE_RAZORPAY_KEY_ID,   

// //         amount: orderRes.data.amount,
// //         currency: "INR",
// //         name: "Railway Booking",
// //         description: `${train.trainName} - ${selectedClass.toUpperCase()} Class`,
// //         order_id: orderRes.data.orderId,
// //         handler: function (response) {
// //           alert(`✅ Payment Successful!\nPayment ID: ${response.razorpay_payment_id}`);
// //           localStorage.removeItem('currentBooking');
// //           navigate('/my-tickets');
// //         },
// //         prefill: {
// //           name: "Vikash",
// //           email: "vikash@gmail.com",
// //           contact: "9876543210"
// //         },
// //         theme: { color: "#e67e22" }
// //       };

// //       const rzp = new window.Razorpay(options);
// //       rzp.open();

// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to start payment. Please try again.");
// //     } finally {
// //       setIsProcessing(false);
// //     }
// //   };

// //   if (loading) return <h2>Loading train details...</h2>;
// //   if (!train) return <h2>Train not found</h2>;

// //   return (
// //     <div className="booking-page">
// //       <h1>Book Ticket - {train.trainName}</h1>

// //       <div className="booking-container">
// //         <div className="train-info">
// //           <h3>{train.trainNumber} - {train.trainName}</h3>
// //           <p>{train.source} → {train.destination}</p>
// //           <p>{train.departureTime} | {train.duration} | {train.arrivalTime}</p>
// //         </div>

// //         <div className="class-selection">
// //           <h3>Select Class</h3>
// //           <div className="class-options">
// //             <button
// //               className={selectedClass === 'sleeper' ? 'active' : ''}
// //               onClick={() => setSelectedClass('sleeper')}
// //             >
// //               Sleeper - ₹{train.sleeperPrice}
// //             </button>
// //             <button
// //               className={selectedClass === 'ac' ? 'active' : ''}
// //               onClick={() => setSelectedClass('ac')}
// //             >
// //               AC - ₹{train.acPrice}
// //             </button>
// //           </div>
// //         </div>

// //         <PassengerForm 
// //           passengers={passengers}
// //           onChange={handlePassengerChange}
// //           onAdd={addPassenger}
// //           onRemove={removePassenger}
// //         />

// //         <div className="total-fare">
// //           <h2>Total Amount: ₹{totalFare}</h2>
// //         </div>

// //         <button 
// //           onClick={handleProceedToPayment} 
// //           disabled={isProcessing}
// //           className="pay-now-btn"
// //         >
// //           {isProcessing ? "Processing..." : "Proceed to Payment"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Booking;




// // src/pages/Booking.jsx
// import { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { getTrainById } from '../services/trainService';
// import { createOrder } from '../services/paymentService';
// import PassengerForm from '../components/PassengerForm';

// const Booking = () => {
//   const { trainId } = useParams();
//   const navigate = useNavigate();

//   const [train, setTrain] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [selectedClass, setSelectedClass] = useState('sleeper');
//   const [passengers, setPassengers] = useState([{ name: '', age: '', gender: 'Male' }]);
//   const [totalFare, setTotalFare] = useState(0);
//   const [isProcessing, setIsProcessing] = useState(false);

//   useEffect(() => {
//     const fetchTrain = async () => {
//       try {
//         const res = await getTrainById(trainId);
//         setTrain(res.data);
//       } catch (err) {
//         alert("Train not found!");
//         navigate('/trains');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchTrain();
//   }, [trainId, navigate]);

//   useEffect(() => {
//     if (!train) return;
//     const price = selectedClass === 'sleeper' ? train.sleeperPrice : train.acPrice;
//     setTotalFare(price * passengers.length);
//   }, [train, selectedClass, passengers.length]);

//   const handlePassengerChange = (index, field, value) => {
//     const updated = [...passengers];
//     updated[index][field] = value;
//     setPassengers(updated);
//   };

//   const addPassenger = () => {
//     if (passengers.length < 6) {
//       setPassengers([...passengers, { name: '', age: '', gender: 'Male' }]);
//     } else {
//       alert("Maximum 6 passengers allowed!");
//     }
//   };

//   const removePassenger = (index) => {
//     if (passengers.length > 1) {
//       setPassengers(passengers.filter((_, i) => i !== index));
//     }
//   };

//   const handleProceedToPayment = async () => {
//     const isValid = passengers.every(p => p.name.trim() && p.age);
//     if (!isValid) {
//       alert("Sab passengers ki details properly bharo bhai!");
//       return;
//     }

//     // Check if key is loaded
//     const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
//     if (!razorpayKey || razorpayKey === "undefined") {
//       alert("Razorpay Key missing! Please check .env file");
//       return;
//     }

//     setIsProcessing(true);

//     try {
//       const bookingData = {
//         trainId,
//         selectedClass,
//         passengers,
//         totalFare,
//         train
//       };

//       localStorage.setItem('currentBooking', JSON.stringify(bookingData));

//       const orderRes = await createOrder({
//         amount: totalFare,
//         bookingData
//       });

//       const options = {
//         key: razorpayKey,                    // ← Safe way
//         amount: orderRes.data.amount,
//         currency: "INR",
//         name: "Railway Booking",
//         description: `${train.trainName} - ${selectedClass.toUpperCase()} Class`,
//         order_id: orderRes.data.orderId,
//         handler: function (response) {
//           alert(`✅ Payment Successful!\nPayment ID: ${response.razorpay_payment_id}`);
//           localStorage.removeItem('currentBooking');
//           navigate('/my-tickets');
//         },
//         prefill: {
//           name: "Vikash",
//           email: "vikash@gmail.com",
//           contact: "9876543210"
//         },
//         theme: { color: "#e67e22" }
//       };

//       const rzp = new window.Razorpay(options);
//       rzp.open();

//     } catch (err) {
//       console.error(err);
//       alert("Failed to start payment. Please check console for details.");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   if (loading) return <h2>Loading train details...</h2>;
//   if (!train) return <h2>Train not found</h2>;

//   return (
//     <div className="booking-page">
//       <h1>Book Ticket - {train.trainName}</h1>

//       <div className="booking-container">
//         <div className="train-info">
//           <h3>{train.trainNumber} - {train.trainName}</h3>
//           <p>{train.source} → {train.destination}</p>
//           <p>{train.departureTime} | {train.duration} | {train.arrivalTime}</p>
//         </div>

//         <div className="class-selection">
//           <h3>Select Class</h3>
//           <div className="class-options">
//             <button className={selectedClass === 'sleeper' ? 'active' : ''} 
//                     onClick={() => setSelectedClass('sleeper')}>
//               Sleeper - ₹{train.sleeperPrice}
//             </button>
//             <button className={selectedClass === 'ac' ? 'active' : ''} 
//                     onClick={() => setSelectedClass('ac')}>
//               AC - ₹{train.acPrice}
//             </button>
//           </div>
//         </div>

//         <PassengerForm 
//           passengers={passengers}
//           onChange={handlePassengerChange}
//           onAdd={addPassenger}
//           onRemove={removePassenger}
//         />

//         <div className="total-fare">
//           <h2>Total Amount: ₹{totalFare}</h2>
//         </div>

//         <button 
//           onClick={handleProceedToPayment} 
//           disabled={isProcessing}
//           className="pay-now-btn"
//         >
//           {isProcessing ? "Processing..." : "Proceed to Payment"}
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Booking;



// src/pages/Booking.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTrainById } from '../services/trainService';
import { createOrder, verifyPayment } from '../services/paymentService';
import PassengerForm from '../components/PassengerForm';
import "./Booking.css";

const Booking = () => {
  const { trainId } = useParams();
  const navigate = useNavigate();

  const [train, setTrain] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState('sleeper');
  const [passengers, setPassengers] = useState([{ name: '', age: '', gender: 'Male' }]);
  const [totalFare, setTotalFare] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const fetchTrain = async () => {
      try {
        const res = await getTrainById(trainId);
        setTrain(res.data);
      } catch (err) {
        alert("Train not found!");
        navigate('/trains');
      } finally {
        setLoading(false);
      }
    };
    fetchTrain();
  }, [trainId, navigate]);

  useEffect(() => {
    if (!train) return;
    const price = selectedClass === 'sleeper' ? train.sleeperPrice : train.acPrice;
    setTotalFare(price * passengers.length);
  }, [train, selectedClass, passengers.length]);

  const handlePassengerChange = (index, field, value) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const addPassenger = () => {
    if (passengers.length < 6) {
      setPassengers([...passengers, { name: '', age: '', gender: 'Male' }]);
    } else {
      alert("Maximum 6 passengers allowed!");
    }
  };

  const removePassenger = (index) => {
    if (passengers.length > 1) {
      setPassengers(passengers.filter((_, i) => i !== index));
    }
  };

  const handleProceedToPayment = async () => {
    const isValid = passengers.every(p => p.name.trim() && p.age);
    if (!isValid) {
      alert("Sab passengers ki details properly bharo bhai!");
      return;
    }

    setIsProcessing(true);

    try {
      const bookingData = {
        trainId,
        selectedClass,
        passengers,
        totalFare,
        train
      };

      localStorage.setItem('currentBooking', JSON.stringify(bookingData));

      const orderRes = await createOrder({
        amount: totalFare,
        bookingData
      });

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderRes.data.amount,
        currency: "INR",
        name: "Railway Booking",
        description: `${train.trainName} - ${selectedClass.toUpperCase()} Class`,
        order_id: orderRes.data.orderId,
        handler: async function (response) {
          try {
            // Backend verification call
            const verifyRes = await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              bookingData
            });

            alert(`✅ Payment Successful!\nPNR: ${verifyRes.data.pnr}`);
            localStorage.removeItem('currentBooking');
            navigate('/my-tickets');

          } catch (err) {
            console.error(err);
            alert("Payment successful but ticket confirmation failed. Contact support.");
          }
        },
        prefill: {
          name: "Vikash",
          email: "vikash@gmail.com",
          contact: "9876543210"
        },
        theme: { color: "#e67e22" }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      console.error(err);
      alert("Failed to start payment. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (loading) return <h2>Loading train details...</h2>;
  if (!train) return <h2>Train not found</h2>;

  return (
    <div className="booking-page">
      <h1>Book Ticket - {train.trainName}</h1>

      <div className="booking-container">
        <div className="train-info">
          <h3>{train.trainNumber} - {train.trainName}</h3>
          <p>{train.source} → {train.destination}</p>
          <p>{train.departureTime} | {train.duration} | {train.arrivalTime}</p>
        </div>

        <div className="class-selection">
          <h3>Select Class</h3>
          <div className="class-options">
            <button className={selectedClass === 'sleeper' ? 'active' : ''} 
                    onClick={() => setSelectedClass('sleeper')}>
              Sleeper - ₹{train.sleeperPrice}
            </button>
            <button className={selectedClass === 'ac' ? 'active' : ''} 
                    onClick={() => setSelectedClass('ac')}>
              AC - ₹{train.acPrice}
            </button>
          </div>
        </div>

        <PassengerForm 
          passengers={passengers}
          onChange={handlePassengerChange}
          onAdd={addPassenger}
          onRemove={removePassenger}
        />

        <div className="total-fare">
          <h2>Total Amount: ₹{totalFare}</h2>
        </div>

        <button 
          onClick={handleProceedToPayment} 
          disabled={isProcessing}
          className="pay-now-btn"
        >
          {isProcessing ? "Processing..." : "Proceed to Payment"}
        </button>
      </div>
    </div>
  );
};

export default Booking;