// // // import { useState } from "react";
// // // import { login } from "../services/authService";

// // // export default function Login() {
// // //   const [form, setForm] = useState({ email: "", password: "" });

// // //   const handleSubmit = async (e) => {
// // //     e.preventDefault();
// // //     const res = await login(form);

// // //     localStorage.setItem("token", res.data.token);
// // //     localStorage.setItem("role", res.data.role);

// // //     alert(`Login as ${res.data.role}`);
// // //   };

// // //   return (
// // //     <form onSubmit={handleSubmit}>
// // //       <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})}/>
// // //       <input type="password" placeholder="Password" onChange={(e)=>setForm({...form,password:e.target.value})}/>
// // //       <button>Login</button>
// // //     </form>
// // //   );
// // // }



// // import { useState } from "react";
// // import { login } from "../services/authService";
// // import { useNavigate, Link } from "react-router-dom";

// // export default function Login() {
// //   const [form, setForm] = useState({ email: "", password: "" });
// //   const navigate = useNavigate();

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       const res = await login(form);

// //       localStorage.setItem("token", res.data.token);
// //       localStorage.setItem("role", res.data.role);

// //       alert(`Login as ${res.data.role}`);

// //       // 👉 redirect after login
// //       navigate("/");
// //     } catch (err) {
// //       alert(err.response?.data?.message || "Login failed");
// //     }
// //   };

// //   return (
// //     <div>
// //       <h2>Login</h2>

// //       <form onSubmit={handleSubmit}>
// //         <input
// //           placeholder="Email"
// //           onChange={(e) => setForm({ ...form, email: e.target.value })}
// //         />

// //         <input
// //           type="password"
// //           placeholder="Password"
// //           onChange={(e) => setForm({ ...form, password: e.target.value })}
// //         />

// //         <button type="submit">Login</button>
// //       </form>

// //       {/* ✅ Signup link */}
// //       <p>
// //         Don't have an account? <Link to="/signup">Signup</Link>
// //       </p>
// //     </div>
// //   );
// // }




// import { useState } from "react";
// import { login } from "../services/authService";
// import { useNavigate, Link } from "react-router-dom";

// export default function Login() {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await login(form);

//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role);

//       alert(`Login as ${res.data.role}`);

//       // 🔥 Role-based redirect
//       if (res.data.role === "admin") {
//         navigate("/admin");
//       } else {
//         navigate("/");
//       }

//     } catch (err) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div>
//       <h2>Login</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           placeholder="Email"
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setForm({ ...form, password: e.target.value })}
//         />

//         <button type="submit">Login</button>
//       </form>

//       <p>
//         Don't have account? <Link to="/signup">Signup</Link>
//       </p>
//     </div>
//   );
// }




// src/pages/Login.jsx
import { useState } from "react";
import { login } from "../services/authService";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css"

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await login(form);

      // ✅ Pura user data save kar rahe hain (best practice)
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data));   // ← Ye line zaroori hai

      alert(`Login successful as ${res.data.role.toUpperCase()}`);

      // Role-based redirect
      if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed! Please check email/password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Login to Railway Booking</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {loading && <p>Checking credentials...</p>}

      <p style={{ textAlign: "center", marginTop: "20px" }}>
        Don't have an account? <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}