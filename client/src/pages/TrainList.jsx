// // src/pages/TrainList.jsx
// import { useEffect, useState } from "react";
// import { useSearchParams, Link } from "react-router-dom";
// import TrainCard from "../components/TrainCard";
// import { getTrains } from "../services/trainService";

// export default function TrainList() {
//   const [trains, setTrains] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchParams] = useSearchParams();

//   const source = searchParams.get("source");
//   const destination = searchParams.get("destination");

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         const res = await getTrains();
        
//         let filteredTrains = res.data;

//         // Client-side filtering
//         if (source && destination) {
//           filteredTrains = res.data.filter(train =>
//             train.source.toLowerCase().includes(source.toLowerCase()) &&
//             train.destination.toLowerCase().includes(destination.toLowerCase())
//           );
//         }

//         setTrains(filteredTrains);
//       } catch (error) {
//         console.error("Error loading trains:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [source, destination]);

//   return (
//     <div className="train-list-container">
//       <div className="train-list-header">
//         <h2>
//           {source && destination 
//             ? `Trains from ${source.toUpperCase()} → ${destination.toUpperCase()}` 
//             : "All Available Trains"}
//         </h2>
//         <Link to="/" className="back-btn">← Back to Home</Link>
//       </div>

//       {loading ? (
//         <h3>Loading trains...</h3>
//       ) : trains.length === 0 ? (
//         <h3>No trains found for this route. Try different cities.</h3>
//       ) : (
//         <div className="train-cards-grid">
//           {trains.map((train) => (
//             <TrainCard key={train._id} train={train} />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import TrainCard from "../components/TrainCard";
import { getTrains } from "../services/trainService";
import "./TrainList.css";

export default function TrainList() {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const source = searchParams.get("source") || "";
  const destination = searchParams.get("destination") || "";

  const [srcInput, setSrcInput] = useState(source);
  const [destInput, setDestInput] = useState(destination);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getTrains();

        let filteredTrains = res.data;

        // filtering logic
        if (source && destination) {
          filteredTrains = res.data.filter((train) =>
            train.source.toLowerCase().includes(source.toLowerCase()) &&
            train.destination.toLowerCase().includes(destination.toLowerCase())
          );
        }

        setTrains(filteredTrains);
      } catch (error) {
        console.error("Error loading trains:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [source, destination]);

  // handle search button
  const handleSearch = () => {
    setSearchParams({
      source: srcInput,
      destination: destInput,
    });
  };

  return (
    <div className="train-list-container">
      
      {/* Header */}
      <div className="train-list-header">
        <h2>
          {source && destination
            ? `Trains from ${source.toUpperCase()} → ${destination.toUpperCase()}`
            : "All Available Trains"}
        </h2>

        <Link to="/" className="back-btn">
          ← Back to Home
        </Link>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <input
          type="text"
          placeholder="Enter Source..."
          value={srcInput}
          onChange={(e) => setSrcInput(e.target.value)}
          className="filter-input"
        />

        <input
          type="text"
          placeholder="Enter Destination..."
          value={destInput}
          onChange={(e) => setDestInput(e.target.value)}
          className="filter-input"
        />

        <button className="filter-btn" onClick={handleSearch}>
          Search
        </button>
      </div>

      {/* Content */}
      {loading ? (
        <h3>🚆 Loading trains...</h3>
      ) : trains.length === 0 ? (
        <h3>❌ No trains found. Try different route.</h3>
      ) : (
        <div className="train-cards-grid">
          {trains.map((train) => (
            <TrainCard key={train._id} train={train} />
          ))}
        </div>
      )}
    </div>
  );
}