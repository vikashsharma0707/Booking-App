// client/src/pages/Payment.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createOrder, verifyPayment } from '../services/paymentService';

const Payment = () => {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem('currentBooking');
    if (!data) {
      navigate('/trains');
      return;
    }
    setBookingData(JSON.parse(data));
  }, [navigate]);

  const handlePayment = async () => {
    if (!bookingData) return;

    setLoading(true);

    try {
      // Step 1: Create Order
      const orderRes = await createOrder({
        amount: bookingData.totalFare,
        bookingData
      });

      const options = {
        key: "rzp_test_your_key_id",   // ← Apna Test Key ID yaha daal do
        amount: orderRes.data.amount,
        currency: orderRes.data.currency,
        name: "Railway Booking",
        description: `Booking for ${bookingData.train.trainName}`,
        order_id: orderRes.data.orderId,
        handler: async function (response) {
          // Step 2: Verify Payment
          try {
            const verifyRes = await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              bookingData: bookingData
            });

            alert(`Payment Successful! PNR: ${verifyRes.data.pnr}`);
            localStorage.removeItem('currentBooking');
            navigate('/my-tickets');
          } catch (err) {
            alert("Payment verification failed");
          }
        },
        prefill: {
          name: "Vikash",
          email: "vikash@gmail.com",
          contact: "9999999999"
        },
        theme: { color: "#e67e22" }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      alert("Failed to initiate payment");
    } finally {
      setLoading(false);
    }
  };

  if (!bookingData) return <h2>No booking data found</h2>;

  return (
    <div className="payment-page">
      <h1>Complete Your Payment</h1>

      <div className="payment-summary">
        <h3>{bookingData.train.trainName}</h3>
        <p>{bookingData.train.source} → {bookingData.train.destination}</p>
        <p>Class: {bookingData.selectedClass.toUpperCase()}</p>
        <p>Passengers: {bookingData.passengers.length}</p>
        <h2>Total: ₹{bookingData.totalFare}</h2>
      </div>

      <button 
        onClick={handlePayment} 
        disabled={loading}
        className="pay-now-btn"
      >
        {loading ? "Processing..." : "Pay Now with Razorpay"}
      </button>
    </div>
  );
};

export default Payment;