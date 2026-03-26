// // // src/components/TrainList.jsx
// // import { deleteTrain } from "../services/trainService";

// // export default function TrainList({ trains, refresh }) {
// //   const handleDelete = async (id) => {
// //     if (window.confirm("Kya aap is train ko delete karna chahte hain?")) {
// //       try {
// //         await deleteTrain(id);
// //         alert("Train Deleted");
// //         refresh();
// //       } catch (err) {
// //         alert("Failed to delete train");
// //       }
// //     }
// //   };

// //   return (
// //     <div>
// //       <h3>All Trains ({trains.length})</h3>
// //       <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
// //         <thead>
// //           <tr>
// //             <th>Train No</th>
// //             <th>Train Name</th>
// //             <th>Source</th>
// //             <th>Destination</th>
// //             <th>Dep</th>
// //             <th>Arr</th>
// //             <th>Sleeper ₹</th>
// //             <th>AC ₹</th>
// //             <th>Action</th>
// //           </tr>
// //         </thead>
// //         <tbody>
// //           {trains.map((train) => (
// //             <tr key={train._id}>
// //               <td>{train.trainNumber}</td>
// //               <td>{train.trainName}</td>
// //               <td>{train.source}</td>
// //               <td>{train.destination}</td>
// //               <td>{train.departureTime}</td>
// //               <td>{train.arrivalTime}</td>
// //               <td>{train.sleeperPrice}</td>
// //               <td>{train.acPrice}</td>
// //               <td>
// //                 <button onClick={() => handleDelete(train._id)} style={{ color: "red" }}>
// //                   Delete
// //                 </button>
// //               </td>
// //             </tr>
// //           ))}
// //         </tbody>
// //       </table>
// //     </div>
// //   );
// // }



// // src/components/TrainList.jsx
// import { deleteTrain, updateTrain } from "../services/trainService";
// import { useState } from "react";

// export default function TrainList({ trains, refresh }) {
//   const [editingId, setEditingId] = useState(null);
//   const [editForm, setEditForm] = useState({});

//   const handleDelete = async (id) => {
//     if (window.confirm("Kya aap is train ko permanently delete karna chahte hain?")) {
//       try {
//         await deleteTrain(id);
//         alert("Train Deleted Successfully");
//         refresh();
//       } catch (err) {
//         alert("Failed to delete train");
//       }
//     }
//   };

//   const startEditing = (train) => {
//     setEditingId(train._id);
//     setEditForm({ ...train });
//   };

//   const handleEditChange = (e) => {
//     setEditForm({ ...editForm, [e.target.name]: e.target.value });
//   };

//   const saveEdit = async () => {
//     try {
//       await updateTrain(editingId, editForm);
//       alert("Train Updated Successfully");
//       setEditingId(null);
//       refresh();
//     } catch (err) {
//       alert("Failed to update train");
//     }
//   };

//   return (
//     <div>
//       <h3>All Trains ({trains.length})</h3>

//       <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
//         <thead>
//           <tr>
//             <th>Train No</th>
//             <th>Train Name</th>
//             <th>Source</th>
//             <th>Destination</th>
//             <th>Departure</th>
//             <th>Arrival</th>
//             <th>Duration</th>
//             <th>Sleeper ₹</th>
//             <th>AC ₹</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {trains.map((train) => (
//             <tr key={train._id}>
//               {editingId === train._id ? (
//                 // Edit Mode
//                 <>
//                   <td><input name="trainNumber" value={editForm.trainNumber} onChange={handleEditChange} /></td>
//                   <td><input name="trainName" value={editForm.trainName} onChange={handleEditChange} /></td>
//                   <td><input name="source" value={editForm.source} onChange={handleEditChange} /></td>
//                   <td><input name="destination" value={editForm.destination} onChange={handleEditChange} /></td>
//                   <td><input name="departureTime" value={editForm.departureTime} onChange={handleEditChange} /></td>
//                   <td><input name="arrivalTime" value={editForm.arrivalTime} onChange={handleEditChange} /></td>
//                   <td><input name="duration" value={editForm.duration} onChange={handleEditChange} /></td>
//                   <td><input name="sleeperPrice" type="number" value={editForm.sleeperPrice} onChange={handleEditChange} /></td>
//                   <td><input name="acPrice" type="number" value={editForm.acPrice} onChange={handleEditChange} /></td>
//                   <td>
//                     <button onClick={saveEdit} style={{ background: "green", color: "white", marginRight: "5px" }}>Save</button>
//                     <button onClick={() => setEditingId(null)}>Cancel</button>
//                   </td>
//                 </>
//               ) : (
//                 // Normal View Mode
//                 <>
//                   <td>{train.trainNumber}</td>
//                   <td>{train.trainName}</td>
//                   <td>{train.source}</td>
//                   <td>{train.destination}</td>
//                   <td>{train.departureTime}</td>
//                   <td>{train.arrivalTime}</td>
//                   <td>{train.duration}</td>
//                   <td>₹{train.sleeperPrice}</td>
//                   <td>₹{train.acPrice}</td>
//                   <td>
//                     <button 
//                       onClick={() => startEditing(train)} 
//                       style={{ marginRight: "8px", background: "#3498db", color: "white" }}
//                     >
//                       Edit
//                     </button>
//                     <button 
//                       onClick={() => handleDelete(train._id)} 
//                       style={{ background: "#e74c3c", color: "white" }}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </>
//               )}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }






// src/components/TrainList.jsx
import { deleteTrain, updateTrain } from "../services/trainService";
import { useState } from "react";
import "./TrainList.css"

export default function TrainList({ trains, refresh }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleDelete = async (id) => {
    if (window.confirm("Kya aap is train ko permanently delete karna chahte hain?")) {
      try {
        await deleteTrain(id);
        alert("Train Deleted Successfully");
        refresh();
      } catch (err) {
        alert("Failed to delete train");
      }
    }
  };

  const startEditing = (train) => {
    setEditingId(train._id);
    setEditForm({ ...train });
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleRunningDaysEdit = (e) => {
    const value = Array.from(e.target.selectedOptions, option => option.value);
    setEditForm({ ...editForm, runningDays: value });
  };

  const saveEdit = async () => {
    try {
      await updateTrain(editingId, editForm);
      alert("Train Updated Successfully");
      setEditingId(null);
      refresh();
    } catch (err) {
      alert("Failed to update train");
    }
  };

  return (
    <div>
      

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {/* data */}
            <th>Train No</th>
            <th>Train Name</th>
            <th>Source</th>
            <th>Destination</th>
            <th>Departure</th>
            <th>Arrival</th>
            <th>Duration</th>
            <th>Running Days</th>
            <th>Sleeper ₹</th>
            <th>AC ₹</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {trains.map((train) => (
            <tr key={train._id}>
              {editingId === train._id ? (
                // Edit Mode
                <>
                  <td><input name="trainNumber" value={editForm.trainNumber || ""} onChange={handleEditChange} /></td>
                  <td><input name="trainName" value={editForm.trainName || ""} onChange={handleEditChange} /></td>
                  <td><input name="source" value={editForm.source || ""} onChange={handleEditChange} /></td>
                  <td><input name="destination" value={editForm.destination || ""} onChange={handleEditChange} /></td>
                  <td><input name="departureTime" value={editForm.departureTime || ""} onChange={handleEditChange} /></td>
                  <td><input name="arrivalTime" value={editForm.arrivalTime || ""} onChange={handleEditChange} /></td>
                  <td><input name="duration" value={editForm.duration || ""} onChange={handleEditChange} /></td>
                  
                  {/* Running Days Edit */}
                  <td>
                    <select 
                      multiple 
                      value={editForm.runningDays || []}
                      onChange={handleRunningDaysEdit}
                      style={{ height: "100px" }}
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
                  </td>

                  <td><input name="sleeperPrice" type="number" value={editForm.sleeperPrice || ""} onChange={handleEditChange} /></td>
                  <td><input name="acPrice" type="number" value={editForm.acPrice || ""} onChange={handleEditChange} /></td>
                  
                  <td>
                    <button onClick={saveEdit} style={{ background: "green", color: "white", marginRight: "5px" }}>Save</button>
                    <button onClick={() => setEditingId(null)}>Cancel</button>
                  </td>
                </>
              ) : (
                // Normal View Mode
                <>
                  <td>{train.trainNumber}</td>
                  <td>{train.trainName}</td>
                  <td>{train.source}</td>
                  <td>{train.destination}</td>
                  <td>{train.departureTime}</td>
                  <td>{train.arrivalTime}</td>
                  <td>{train.duration}</td>
                  <td>{train.runningDays ? train.runningDays.join(", ") : "Daily"}</td>
                  <td>₹{train.sleeperPrice}</td>
                  <td>₹{train.acPrice}</td>
                  <td>
                    <button 
                      onClick={() => startEditing(train)} 
                      style={{ marginRight: "8px", background: "#3498db", color: "white" }}
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(train._id)} 
                      style={{ background: "#e74c3c", color: "white" }}
                    >
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}