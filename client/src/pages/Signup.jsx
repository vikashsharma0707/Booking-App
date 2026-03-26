// // import { useState } from "react";
// // import { signup } from "../services/authService";

// // export default function Signup() {
// //   const [form, setForm] = useState({ name: "", email: "", password: "" });

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     const res = await signup(form);
// //     localStorage.setItem("token", res.data.token);
// //     alert("Signup Success");
// //   };

// //   return (
// //     <form onSubmit={handleSubmit}>
// //       <input placeholder="Name" onChange={(e)=>setForm({...form,name:e.target.value})}/>
// //       <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})}/>
// //       <input type="password" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})}/>
// //       <button>Signup</button>
// //     </form>
// //   );
// // }



// import { useState } from "react";
// import { signup } from "../services/authService";
// import { useNavigate, Link } from "react-router-dom";

// export default function Signup() {
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await signup(form);

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       alert("Signup Success");

//       // 👉 signup ke baad login page
//       navigate("/login");
//     } catch (err) {
//       alert(err.response?.data?.message || "Signup failed");
//     }
//   };

//   return (
//     <div>
//       <h2>Signup</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           placeholder="Name"
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//         />

//         <input
//           placeholder="Email"
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//         />

//         <button type="submit">Signup</button>
//       </form>

//       {/* ✅ Login link */}
//       <p>
//         Already have an account? <Link to="/login">Login</Link>
//       </p>
//     </div>
//   );
// }



import { useState } from "react";
import { signup } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css"

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await signup(form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      alert(`Signup as ${res.data.role}`);

      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div>
      <h2>Signup</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {/* 🔥 Role Selection */}
        <select
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit">Signup</button>
      </form>

      <p>
        Already have account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}