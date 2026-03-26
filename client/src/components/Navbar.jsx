// // src/components/Navbar.jsx
// import { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

// const Navbar = () => {
//   const [user, setUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     // localStorage se user check karo
//     const storedUser = localStorage.getItem('user');
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user');
//     setUser(null);
//     navigate('/login');
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <Link to="/" className="logo">
//           Railway Booking 🚂
//         </Link>

//         <div className="nav-links">
//           <Link to="/">Home</Link>


//           <Link to="/trains">TrainList</Link>

//           {user ? (
//             <>
//               <Link to="/my-tickets">My Tickets</Link>
//               <span className="user-greeting">Hi, {user.name}</span>
//               <button onClick={handleLogout} className="logout-btn">
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login">Login</Link>
//               <Link to="/signup" className="signup-link">
//                 Sign Up
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



// src/components/Navbar.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "./Navbar.css"

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          Railway Booking 🚂
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/trains">Trains</Link>

          {user ? (
            <>
              <Link to="/my-tickets">My Tickets</Link>
              <span className="user-greeting">Hi, {user.name}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/my-tickets">Tickets</Link>
              <Link to="/signup" className="signup-link">
                Sign Up
              </Link>
            </>
          )}

          {/* Admin Panel sirf Admin ko dikhe */}
          {user && user.role === "admin" && (
            <Link to="/admin" className="admin-link">Admin Panel 👑</Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;