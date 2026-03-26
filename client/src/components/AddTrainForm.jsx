// // src/components/AddTrainForm.jsx
// import { useState } from "react";
// import { addTrain } from "../services/trainService";

// export default function AddTrainForm({ refresh }) {
//   const [form, setForm] = useState({
//     trainNumber: "",
//     trainName: "",
//     source: "",
//     destination: "",
//     departureTime: "",
//     arrivalTime: "",
//     duration: "",
//     sleeperPrice: "",
//     acPrice: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await addTrain(form);
//       alert("Train Added Successfully 🚆");

//       // Reset form
//       setForm({
//         trainNumber: "",
//         trainName: "",
//         source: "",
//         destination: "",
//         departureTime: "",
//         arrivalTime: "",
//         duration: "",
//         sleeperPrice: "",
//         acPrice: "",
//       });

//       refresh(); // Refresh train list
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed to add train");
//     }
//   };

//   return (
//     <div className="add-train-form">
//       <h3>➕ Add New Train</h3>
//       <form onSubmit={handleSubmit}>
//         <input
//           name="trainNumber"
//           placeholder="Train Number (e.g. 12301)"
//           value={form.trainNumber}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="trainName"
//           placeholder="Train Name (e.g. Rajdhani Express)"
//           value={form.trainName}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="source"
//           placeholder="Source (e.g. NDLS)"
//           value={form.source}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="destination"
//           placeholder="Destination (e.g. HWH)"
//           value={form.destination}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="departureTime"
//           placeholder="Departure Time (e.g. 16:10)"
//           value={form.departureTime}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="arrivalTime"
//           placeholder="Arrival Time (e.g. 10:45)"
//           value={form.arrivalTime}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="duration"
//           placeholder="Duration (e.g. 18h 35m)"
//           value={form.duration}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="sleeperPrice"
//           type="number"
//           placeholder="Sleeper Price"
//           value={form.sleeperPrice}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="acPrice"
//           type="number"
//           placeholder="AC Price"
//           value={form.acPrice}
//           onChange={handleChange}
//           required
//         />

//         <button type="submit">Add Train</button>
//       </form>
//     </div>
//   );
// }





// src/components/AddTrainForm.jsx
import { useState } from "react";
import { addTrain } from "../services/trainService";
import "./AddTrainForm.css"

export default function AddTrainForm({ refresh }) {
  const [form, setForm] = useState({
    trainNumber: "",
    trainName: "",
    source: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    duration: "",
    sleeperPrice: "",
    acPrice: "",
    runningDays: ["Daily"]   // Default Daily
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRunningDaysChange = (e) => {
    const value = Array.from(e.target.selectedOptions, option => option.value);
    setForm({ ...form, runningDays: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addTrain(form);
      alert("Train Added Successfully 🚆");

      // Reset form
      setForm({
        trainNumber: "",
        trainName: "",
        source: "",
        destination: "",
        departureTime: "",
        arrivalTime: "",
        duration: "",
        sleeperPrice: "",
        acPrice: "",
        runningDays: ["Daily"]
      });

      refresh();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add train");
    }
  };

  return (
    <div className="add-train-form">
      <h3>➕ Add New Train</h3>
      <form onSubmit={handleSubmit}>
        <input
          name="trainNumber"
          placeholder="Train Number (e.g. 12301)"
          value={form.trainNumber}
          onChange={handleChange}
          required
        />
        <input
          name="trainName"
          placeholder="Train Name (e.g. Rajdhani Express)"
          value={form.trainName}
          onChange={handleChange}
          required
        />
        <input
          name="source"
          placeholder="Source (e.g. NDLS)"
          value={form.source}
          onChange={handleChange}
          required
        />
        <input
          name="destination"
          placeholder="Destination (e.g. HWH)"
          value={form.destination}
          onChange={handleChange}
          required
        />
        <input
          name="departureTime"
          placeholder="Departure Time (e.g. 16:10)"
          value={form.departureTime}
          onChange={handleChange}
          required
        />
        <input
          name="arrivalTime"
          placeholder="Arrival Time (e.g. 10:45)"
          value={form.arrivalTime}
          onChange={handleChange}
          required
        />
        <input
          name="duration"
          placeholder="Duration (e.g. 18h 35m)"
          value={form.duration}
          onChange={handleChange}
          required
        />

        {/* Running Days - Multi Select */}
        <div>
          {/* <label>Running Days (Hold Ctrl to select multiple)</label> */}
          <label className="full-width">
  Running Days (Hold Ctrl to select multiple)
</label>
          <select 
            name="runningDays" 
            multiple 
            value={form.runningDays}
            onChange={handleRunningDaysChange}
            style={{ height: "120px", width: "100%" }}
          >
            <option value="Daily">Daily</option>
            <option value="Monday">Monday</option>
            <option value="Tuesday">Tuesday</option>
            <option value="Wednesday">Wednesday</option>
            <option value="Thursday">Thursday</option>
            <option value="Friday">Friday</option>
            <option value="Saturday">Saturday</option>
            <option value="Sunday">Sunday</option>
          </select>
        </div>

        <input
          name="sleeperPrice"
          type="number"
          placeholder="Sleeper Price"
          value={form.sleeperPrice}
          onChange={handleChange}
          required
        />
        <input
          name="acPrice"
          type="number"
          placeholder="AC Price"
          value={form.acPrice}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Train</button>
      </form>
    </div>
  );
}