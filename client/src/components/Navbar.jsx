// //client/src/components/Navbar.jsx
// import React, { useState, useEffect } from "react";
// import { Sparkles, Menu, X } from "lucide-react";
// import { Link, useLocation } from "react-router-dom";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const location = useLocation();

//   // Get current path from React Router
//   const currentPath = location.pathname;

//   // Check if we're on login or signup page
//   const isLoginPage = currentPath === "/login";
//   const isSignupPage = currentPath === "/signup";

//   return (
//     <nav className="bg-slate-900/95 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50 shadow-lg shadow-purple-900/20">
//       <div className="container mx-auto px-6">
//         <div className="flex items-center justify-between h-20">
//           {/* Logo */}
//           <Link
//             to="/"
//             className="flex items-center space-x-2 cursor-pointer group"
//           >
//             <Sparkles className="w-8 h-8 text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
//             <span className="text-2xl font-bold text-white group-hover:text-purple-200 transition-colors duration-300">
//               ImageLore
//             </span>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-2">
//             <Link
//               to="/"
//               className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
//             >
//               <span className="relative z-10 group-hover:text-white transition-colors duration-300">
//                 Home
//               </span>
//               <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/40 to-purple-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
//               <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//             </Link>

//             {!isSignupPage && (
//               <Link
//                 to="/signup"
//                 className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
//               >
//                 <span className="relative z-10 group-hover:text-white transition-colors duration-300">
//                   Sign Up
//                 </span>
//                 <div className="absolute inset-0 bg-gradient-to-r from-pink-600/0 via-pink-600/40 to-pink-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
//                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//               </Link>
//             )}

//             {!isLoginPage && (
//               <Link
//                 to="/login"
//                 className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
//               >
//                 <span className="relative z-10 group-hover:text-white transition-colors duration-300">
//                   Login
//                 </span>
//                 <div className="absolute inset-0 bg-gradient-to-r from-pink-600/0 via-pink-600/40 to-pink-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
//                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
//               </Link>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="md:hidden text-slate-200 hover:text-white transition-colors duration-300"
//           >
//             {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         <div
//           className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
//             isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div className="py-4 space-y-2">
//             <Link
//               to="/"
//               className="block px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-purple-600/20 transition-all duration-300 relative overflow-hidden group"
//               onClick={() => setIsOpen(false)}
//             >
//               <span className="relative z-10">Home</span>
//               <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/30 to-purple-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
//             </Link>

//             {!isSignupPage && (
//               <Link
//                 to="/signup"
//                 className="block px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-pink-600/20 transition-all duration-300 relative overflow-hidden group"
//                 onClick={() => setIsOpen(false)}
//               >
//                 <span className="relative z-10">Sign Up</span>
//                 <div className="absolute inset-0 bg-gradient-to-r from-pink-600/0 via-pink-600/30 to-pink-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
//               </Link>
//             )}

//             {!isLoginPage && (
//               <Link
//                 to="/login"
//                 className="block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg text-center hover:from-pink-600 hover:to-purple-600 transition-all duration-300 shadow-lg shadow-purple-500/30"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Login
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

// import React, { useState, useEffect } from "react";
// import { Sparkles, Menu, X, LogOut, ChevronDown } from "lucide-react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isProfileOpen, setIsProfileOpen] = useState(false);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [userData, setUserData] = useState({
//     fullName: "",
//     email: "",
//   });
//   const location = useLocation();
//   const navigate = useNavigate();

//   const currentPath = location.pathname;
//   const isLoginPage = currentPath === "/login";
//   const isSignupPage = currentPath === "/signup";

//   // Check authentication status on mount and route change
//   useEffect(() => {
//     checkAuthStatus();
//   }, [currentPath]);

//   const checkAuthStatus = async () => {
//     try {
//       // Check if token exists in localStorage
//       const token = localStorage.getItem("token");

//       if (!token) {
//         setIsAuthenticated(false);
//         return;
//       }

//       // Verify token with backend (use auth route)
//       const response = await fetch("http://localhost:5000/api/auth/profile", {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       if (response.ok) {
//         const data = await response.json();
//         // backend may return { Person: {...} } or { user: {...} } or user object directly
//         const person = data.Person || data.user || data;
//         setUserData({
//           fullName: person.fullName || person.fullname || person.name || "User",
//           email: person.email || "",
//         });
//         setIsAuthenticated(true);
//       } else {
//         // Token invalid, clear it
//         localStorage.removeItem("token");
//         setIsAuthenticated(false);
//       }
//     } catch (error) {
//       console.error("Auth check failed:", error);
//       setIsAuthenticated(false);
//     }
//   };

//   // Generate avatar initials from first name
//   const getAvatarInitials = () => {
//     if (!userData.fullName) return "U";
//     const firstName = userData.fullName.trim().split(" ")[0];
//     return firstName.charAt(0).toUpperCase();
//   };

//   // Generate consistent color from name
//   const getAvatarColor = () => {
//     if (!userData.fullName) return "from-purple-600 to-pink-600";

//     const colors = [
//       "from-purple-600 to-pink-600",
//       "from-blue-600 to-cyan-600",
//       "from-green-600 to-emerald-600",
//       "from-orange-600 to-red-600",
//       "from-indigo-600 to-purple-600",
//       "from-pink-600 to-rose-600",
//       "from-teal-600 to-green-600",
//       "from-violet-600 to-fuchsia-600",
//     ];

//     let hash = 0;
//     const name = userData.fullName.split(" ")[0]; // Use first name for hash
//     for (let i = 0; i < name.length; i++) {
//       hash = name.charCodeAt(i) + ((hash << 5) - hash);
//     }
//     return colors[Math.abs(hash) % colors.length];
//   };

//   const handleLogout = () => {
//     // Clear authentication token
//     localStorage.removeItem("token");
//     setIsAuthenticated(false);
//     setUserData({ fullName: "", email: "" });
//     setIsProfileOpen(false);
//     setIsOpen(false);
//     navigate("/login");
//     toast.success("Logged out successfully");
//   };

//   return (
//     <nav className="bg-slate-900/95 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50 shadow-lg shadow-purple-900/20">
//       <div className="container mx-auto px-6">
//         <div className="flex items-center justify-between h-20">
//           {/* Logo */}
//           <Link
//             to="/"
//             className="flex items-center space-x-2 cursor-pointer group"
//           >
//             <Sparkles className="w-8 h-8 text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
//             <span className="text-2xl font-bold text-white group-hover:text-purple-200 transition-colors duration-300">
//               ImageLore
//             </span>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-2">
//             <Link
//               to="/"
//               className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
//             >
//               <span className="relative z-10 group-hover:text-white transition-colors duration-300">
//                 Home
//               </span>
//               <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/40 to-purple-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
//             </Link>

//             {isAuthenticated ? (
//               <>
//                 {/* Protected Routes */}
//                 <Link
//                   to="/imagecreation"
//                   className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
//                 >
//                   <span className="relative z-10 group-hover:text-white transition-colors duration-300">
//                     Image Generation
//                   </span>
//                   <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/40 to-purple-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
//                 </Link>

//                 <Link
//                   to="/askademia"
//                   className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
//                 >
//                   <span className="relative z-10 group-hover:text-white transition-colors duration-300">
//                     Askademia
//                   </span>
//                   <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/0 via-indigo-600/40 to-indigo-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
//                 </Link>

//                 {/* User Profile Dropdown */}
//                 <div className="relative">
//                   <button
//                     onClick={() => setIsProfileOpen(!isProfileOpen)}
//                     className="flex items-center space-x-2 px-4 py-2 rounded-full hover:bg-slate-800/50 transition-all duration-300 group"
//                   >
//                     <div
//                       className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor()} flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-105 transition-transform duration-300`}
//                     >
//                       {getAvatarInitials()}
//                     </div>
//                     <span className="text-slate-200 font-medium group-hover:text-white transition-colors">
//                       {userData.fullName.split(" ")[0]}
//                     </span>
//                     <ChevronDown
//                       className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
//                         isProfileOpen ? "rotate-180" : ""
//                       }`}
//                     />
//                   </button>

//                   {/* Dropdown Menu */}
//                   {isProfileOpen && (
//                     <div className="absolute right-0 mt-2 w-56 bg-slate-800/95 backdrop-blur-xl border border-purple-500/20 rounded-2xl shadow-2xl shadow-purple-900/20 overflow-hidden">
//                       <div className="p-4 border-b border-slate-700/50">
//                         <p className="text-white font-semibold truncate">
//                           {userData.fullName}
//                         </p>
//                         <p className="text-slate-400 text-sm truncate">
//                           {userData.email}
//                         </p>
//                       </div>
//                       <div className="py-2">
//                         <Link
//                           to="/profile"
//                           onClick={() => setIsProfileOpen(false)}
//                           className="block px-4 py-3 text-slate-200 hover:text-white hover:bg-slate-700/50 transition-all duration-200"
//                         >
//                           👤 Profile Settings
//                         </Link>
//                         <button
//                           onClick={handleLogout}
//                           className="w-full text-left px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-all duration-200 flex items-center space-x-2"
//                         >
//                           <LogOut className="w-4 h-4" />
//                           <span>Logout</span>
//                         </button>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </>
//             ) : (
//               <>
//                 {/* Public Routes */}
//                 {!isSignupPage && (
//                   <Link
//                     to="/signup"
//                     className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
//                   >
//                     <span className="relative z-10 group-hover:text-white transition-colors duration-300">
//                       Sign Up
//                     </span>
//                     <div className="absolute inset-0 bg-gradient-to-r from-pink-600/0 via-pink-600/40 to-pink-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
//                   </Link>
//                 )}

//                 {!isLoginPage && (
//                   <Link
//                     to="/login"
//                     className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
//                   >
//                     <span className="relative z-10 group-hover:text-white transition-colors duration-300">
//                       Login
//                     </span>
//                     <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/40 to-purple-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
//                   </Link>
//                 )}
//               </>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setIsOpen(!isOpen)}
//             className="md:hidden text-slate-200 hover:text-white transition-colors duration-300"
//           >
//             {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         <div
//           className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
//             isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
//           }`}
//         >
//           <div className="py-4 space-y-2">
//             <Link
//               to="/"
//               className="block px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-purple-600/20 transition-all duration-300"
//               onClick={() => setIsOpen(false)}
//             >
//               Home
//             </Link>

//             {isAuthenticated ? (
//               <>
//                 {/* User Info */}
//                 <div className="px-6 py-3 border-b border-slate-700/50 flex items-center space-x-3">
//                   <div
//                     className={`w-12 h-12 rounded-full bg-gradient-to-br ${getAvatarColor()} flex items-center justify-center text-white font-bold shadow-lg`}
//                   >
//                     {getAvatarInitials()}
//                   </div>
//                   <div>
//                     <p className="text-white font-semibold">
//                       {userData.fullName}
//                     </p>
//                     <p className="text-slate-400 text-sm truncate">
//                       {userData.email}
//                     </p>
//                   </div>
//                 </div>

//                 <Link
//                   to="/image-generation"
//                   className="block px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-purple-600/20 transition-all duration-300"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   🎨 Image Generation
//                 </Link>

//                 <Link
//                   to="/askademia"
//                   className="block px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-indigo-600/20 transition-all duration-300"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   🎓 Askademia
//                 </Link>

//                 <Link
//                   to="/profile"
//                   className="block px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-slate-700/50 transition-all duration-300"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   👤 Profile
//                 </Link>

//                 <button
//                   onClick={handleLogout}
//                   className="w-full text-left px-6 py-3 text-red-400 hover:text-red-300 font-medium rounded-lg hover:bg-red-900/20 transition-all duration-300 flex items-center space-x-2"
//                 >
//                   <LogOut className="w-4 h-4" />
//                   <span>Logout</span>
//                 </button>
//               </>
//             ) : (
//               <>
//                 {!isSignupPage && (
//                   <Link
//                     to="/signup"
//                     className="block px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-pink-600/20 transition-all duration-300"
//                     onClick={() => setIsOpen(false)}
//                   >
//                     Sign Up
//                   </Link>
//                 )}

//                 {!isLoginPage && (
//                   <Link
//                     to="/login"
//                     className="block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg text-center hover:from-pink-600 hover:to-purple-600 transition-all duration-300 shadow-lg shadow-purple-500/30"
//                     onClick={() => setIsOpen(false)}
//                   >
//                     Login
//                   </Link>
//                 )}
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from "react";
import { Sparkles, Menu, X, LogOut, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaHome,
  FaSignInAlt,
  FaUserPlus,
  FaComment,
  FaEdit,
} from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState({
    fullName: "",
    email: "",
  });
  const [sparkleAnimation, setSparkleAnimation] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = location.pathname;
  const isLoginPage = currentPath === "/login";
  const isSignupPage = currentPath === "/signup";

  // Continuous sparkle animation
  useEffect(() => {
    // Start animation
    setSparkleAnimation(true);

    // Create interval for continuous animation
    const interval = setInterval(() => {
      // Trigger animation every 45 seconds
      setSparkleAnimation(true);
      setTimeout(() => {
        setSparkleAnimation(false);
      }, 1000);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  // Check authentication status on mount and route change
  useEffect(() => {
    checkAuthStatus();
  }, [currentPath]);

  const checkAuthStatus = async () => {
    try {
      // Check if token exists in localStorage
      const token = localStorage.getItem("token");

      if (!token) {
        setIsAuthenticated(false);
        return;
      }

      // Verify token with backend (use auth route)
      const response = await fetch("http://localhost:5000/api/auth/profile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        // backend may return { Person: {...} } or { user: {...} } or user object directly
        const person = data.Person || data.user || data;
        setUserData({
          fullName: person.fullName || person.fullname || person.name || "User",
          email: person.email || "",
        });
        setIsAuthenticated(true);
      } else {
        // Token invalid, clear it
        localStorage.removeItem("token");
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      setIsAuthenticated(false);
    }
  };

  // Generate avatar initials from first name
  const getAvatarInitials = () => {
    if (!userData.fullName) return "U";
    const firstName = userData.fullName.trim().split(" ")[0];
    return firstName.charAt(0).toUpperCase();
  };

  // Generate consistent color from name
  const getAvatarColor = () => {
    if (!userData.fullName) return "from-purple-600 to-pink-600";

    const colors = [
      "from-purple-600 to-pink-600",
      "from-blue-600 to-cyan-600",
      "from-green-600 to-emerald-600",
      "from-orange-600 to-red-600",
      "from-indigo-600 to-purple-600",
      "from-pink-600 to-rose-600",
      "from-teal-600 to-green-600",
      "from-violet-600 to-fuchsia-600",
    ];

    let hash = 0;
    const name = userData.fullName.split(" ")[0]; // Use first name for hash
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  const handleLogout = () => {
    // Clear authentication token
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setUserData({ fullName: "", email: "" });
    setIsProfileOpen(false);
    setIsOpen(false);
    navigate("/login");
    toast.success("Logged out successfully");
  };

  return (
    <nav className="bg-slate-900/95 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-50 shadow-lg shadow-purple-900/20">
      {/* Add CSS animations to global or component styles */}
      <style jsx>{`
        @keyframes sparkle-twinkle {
          0%,
          100% {
            transform: scale(1) rotate(0deg);
            filter: drop-shadow(0 0 5px rgba(168, 85, 247, 0.5));
          }
          25% {
            transform: scale(1.2) rotate(12deg);
            filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.8));
          }
          50% {
            transform: scale(1.3) rotate(-12deg);
            filter: drop-shadow(0 0 15px rgba(236, 72, 153, 0.9));
          }
          75% {
            transform: scale(1.2) rotate(8deg);
            filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.8));
          }
        }

        @keyframes logo-glide {
          0% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(4px);
          }
          100% {
            transform: translateX(0);
          }
        }

        @keyframes float-subtle {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-2px);
          }
        }

        @keyframes pulse-glow {
          0%,
          100% {
            box-shadow: 0 0 10px rgba(168, 85, 247, 0.3);
          }
          50% {
            box-shadow: 0 0 20px rgba(168, 85, 247, 0.6);
          }
        }

        .animate-sparkle-twinkle {
          animation: sparkle-twinkle 1.5s ease-in-out;
        }

        .animate-logo-glide {
          animation: logo-glide 3s ease-in-out infinite;
        }

        .animate-float-subtle {
          animation: float-subtle 2s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .hover-rotate-3d {
          transition: transform 0.5s ease;
        }

        .hover-rotate-3d:hover {
          transform: rotateY(10deg) rotateX(5deg);
        }
      `}</style>

      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 cursor-pointer group hover-rotate-3d"
          >
            <div className="relative">
              <Sparkles
                className={`w-8 h-8 text-purple-400 transition-all duration-700 ${
                  sparkleAnimation ? "animate-sparkle-twinkle" : ""
                } group-hover:animate-sparkle-twinkle`}
              />
            </div>
            <span className="text-3xl font-bold text-white group-hover:text-purple-200 transition-colors duration-300 relative ">
              ImageLore
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <Link
              to="/"
              className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-300 flex items-center text-base">
                <FaHome className="mr-2" /> Home
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/40 to-purple-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
            </Link>

            {isAuthenticated ? (
              <>
                {/* Protected Routes */}
                <Link
                  to="/imagecreation"
                  className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
                >
                  <span className="relative z-10 group-hover:text-white transition-colors duration-300 flex items-center text-base">
                    <FaEdit className="mr-2" /> Image Creation
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/40 to-purple-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
                </Link>

                <Link
                  to="/askademia"
                  className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
                >
                  <span className="relative z-10 group-hover:text-white transition-colors duration-300 flex items-center text-base">
                    <FaComment className="mr-2" /> Askademia
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/0 via-indigo-600/40 to-indigo-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
                </Link>

                {/* User Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-full hover:bg-slate-800/50 transition-all duration-300 group animate-pulse-glow"
                  >
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor()} flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-105 transition-transform duration-300 relative overflow-hidden`}
                    >
                      {getAvatarInitials()}
                      {/* Animated ring */}
                      <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-white/30 transition-all duration-500"></div>
                    </div>
                    <span className="text-slate-200 font-medium group-hover:text-white transition-colors">
                      {userData.fullName.split(" ")[0]}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${
                        isProfileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-slate-800/95 backdrop-blur-xl border border-purple-500/20 rounded-2xl shadow-2xl shadow-purple-900/20 overflow-hidden animate-fade-in">
                      {/* Animated border effect */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10"></div>
                      <div className="relative p-4 border-b border-slate-700/50">
                        <p className="text-white font-semibold truncate text-base">
                          {userData.fullName}
                        </p>
                        <p className="text-slate-400 text-base truncate">
                          {userData.email}
                        </p>
                      </div>
                      <div className="relative py-2">
                        <Link
                          to="/profile"
                          onClick={() => setIsProfileOpen(false)}
                          className="block px-4 py-3 text-slate-200 hover:text-white hover:bg-slate-700/50 transition-all duration-200 hover:pl-6 group"
                        >
                          <span className="mr-2 group-hover:scale-125 transition-transform duration-300 inline-block text-base">
                            👤
                          </span>
                          <span className="text-base">Profile Settings</span>
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-all duration-200 flex items-center space-x-2 group hover:pl-6"
                        >
                          <LogOut className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                          <span className="text-base">Logout</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                {/* Public Routes */}
                {!isSignupPage && (
                  <Link
                    to="/signup"
                    className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group "
                  >
                    <span className="relative z-10 group-hover:text-white transition-colors duration-300 flex items-center text-base">
                      <FaUserPlus className="mr-2" /> Sign Up
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-600/0 via-pink-600/40 to-pink-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
                  </Link>
                )}

                {!isLoginPage && (
                  <Link
                    to="/login"
                    className="relative px-6 py-2 text-slate-200 font-medium overflow-hidden group"
                  >
                    <span className="relative z-10 group-hover:text-white transition-colors duration-300 flex items-center text-base">
                      <FaSignInAlt className="mr-2" /> Login
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-600/40 to-purple-600/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-slate-200 hover:text-white transition-all duration-300 group"
          >
            <div className="relative p-2 rounded-lg hover:bg-purple-600/20">
              {isOpen ? (
                <X className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
              ) : (
                <Menu className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
              )}
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 space-y-2">
            {/* Animated background for mobile menu */}
            <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 to-transparent pointer-events-none"></div>

            <Link
              to="/"
              className="px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-purple-600/20 transition-all duration-300 transform hover:translate-x-2 flex items-center"
              onClick={() => setIsOpen(false)}
            >
              <FaHome className="mr-2" /> Home
            </Link>

            {isAuthenticated ? (
              <>
                {/* User Info */}
                <div className="px-6 py-3 border-b border-slate-700/50 flex items-center space-x-3 animate-pulse-glow">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${getAvatarColor()} flex items-center justify-center text-white font-bold shadow-lg relative overflow-hidden`}
                  >
                    {getAvatarInitials()}
                    {/* Animated ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-transparent animate-pulse"></div>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-base">
                      {userData.fullName}
                    </p>
                    <p className="text-slate-400 text-base truncate">
                      {userData.email}
                    </p>
                  </div>
                </div>

                <Link
                  to="/imagecreation"
                  className=" px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-purple-600/20 transition-all duration-300 transform hover:translate-x-2 flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  Image Creation
                </Link>

                <Link
                  to="/askademia"
                  className="px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-indigo-600/20 transition-all duration-300 transform hover:translate-x-2 flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  Askademia
                </Link>

                <Link
                  to="/profile"
                  className="px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-slate-700/50 transition-all duration-300 transform hover:translate-x-2 flex items-center"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="mr-3 group-hover:scale-125 transition-transform duration-300 inline-block">
                    👤
                  </span>
                  Profile
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-6 py-3 text-red-400 hover:text-red-300 font-medium rounded-lg hover:bg-red-900/20 transition-all duration-300 transform hover:translate-x-2 flex items-center space-x-2"
                >
                  <LogOut className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                {!isSignupPage && (
                  <Link
                    to="/signup"
                    className="px-6 py-3 text-slate-200 hover:text-white font-medium rounded-lg hover:bg-pink-600/20 transition-all duration-300 transform hover:translate-x-2 flex items-center"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="mr-3 group-hover:rotate-12 transition-transform duration-300"></span>
                    <FaUserPlus className="mr-2" /> Sign Up
                  </Link>
                )}

                {!isLoginPage && (
                  <Link
                    to="/login"
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold rounded-lg text-center hover:from-pink-600 hover:to-purple-600 transition-all duration-300 shadow-lg shadow-purple-500/30 transform hover:scale-105 flex items-center justify-center"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="mr-2 group-hover:scale-125 transition-transform duration-300"></span>
                    <FaSignInAlt className="mr-2" /> Login
                  </Link>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
