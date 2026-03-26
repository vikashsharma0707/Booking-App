// src/pages/AdminDashboard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AddTrainForm from "../components/AddTrainForm";
import TrainList from "../components/TrainList";
import { getTrains } from "../services/trainService";
import "./AdminDashboard.css"

export default function AdminDashboard() {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Admin Check
  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (!userStr) {
      navigate("/login");
      return;
    }

    const user = JSON.parse(userStr);
    if (user.role !== "admin") {
      alert("Sirf Admin hi is page ko access kar sakta hai!");
      navigate("/");
    }
  }, [navigate]);

  // Fetch Trains
  const fetchTrains = async () => {
    try {
      setLoading(true);
      const res = await getTrains();
      setTrains(res.data);
    } catch (err) {
      console.error("Error fetching trains:", err);
      alert("Trains load nahi ho paaye");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrains();
  }, []);

return (
  <div className="admin-dashboard">

    <h1>👑 Admin Dashboard</h1>
    <p>Welcome Admin! Yaha se trains manage kar sakte ho.</p>

    <hr />

    {/* Add Train Form */}
    <div className="admin-card">
      <AddTrainForm refresh={fetchTrains} />
    </div>

    <hr />

    {/* Train List */}
    <h2>All Trains ({trains.length})</h2>

    <div className="admin-card">
      {loading ? (
        <p className="loading">Loading trains...</p>
      ) : trains.length === 0 ? (
        <p className="empty">No trains found. Pehle ek train add karo.</p>
      ) : (
        <TrainList trains={trains} refresh={fetchTrains} />
      )}
    </div>

  </div>
);
}