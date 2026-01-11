// import React from "react";

// import { IoMdSearch } from "react-icons/io";
// import { FaCartShopping } from "react-icons/fa6";
// import { FaCaretDown } from "react-icons/fa";
// import DarkMode from "./DarkMode";
// import { FiShoppingBag } from "react-icons/fi";

// const Menu = [
//   {
//     id: 1,
//     name: "Home",
//     link: "/#",
//   },
//   {
//     id: 2,
//     name: "About",
//     link: "/About",
//   },
//   {
//     id: 3,
//     name: "Contact",
//     link: "/Contact",
//   },
//   {
//     id: 4,
//     name: "Testimonials",
//     link: "/Testimonials",
//   },
  
// ];

// const DropdownLinks = [
//   {
//     id: 1,
//     name: "Electrician",
//     link: "/Service1",
//   },
//   {
//     id: 2,
//     name: "Plumbing",
//     link: "/#",
//   },
//   {
//     id: 3,
//     name: "Handyman",
//     link: "/#",
//   },
// ];

// const Navbar = ({ handleSignInPopup}) => {
//   return (
//     <div className="shadow-md bg-white dark:bg-slate-800 dark:text-white duration-200 relative z-40">
//       {/* upper Navbar */}
//       <div className="bg-primary/40 py-2">
//         <div className="container flex justify-between items-center">
//           <div>
//             <a href="#" className="font-bold text-xl items-center flex gap-1">
//               <FiShoppingBag size="30" />
//               SocioFix
//             </a>
//           </div>

//           {/* search bar */}
//           <div className="flex justify-between items-center gap-4">
//             <div className="relative group hidden sm:block">
//               <input
//                 type="text"
//                 placeholder="Search"
//                 className="w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-lg border border-gray-300 py-1 px-2
//                 text-sm focus:outline-none focus:border-1 focus:border-primary dark:border-gray-500 dark:bg-slate-800 "
//               />
//               <IoMdSearch className="text-slate-800 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
//             </div>

//             {/* order button */}
//             <button
//               onClick={() => handleSignInPopup()}
//               className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white  py-1 px-4 rounded-full flex items-center gap-3 group"
//             >
//               {/* <span className="group-hover:block hidden transition-all duration-200">
//                 Login
//               </span> */}
//               Sign In
//               {/* <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer" /> */}
//             </button>
//             {/* <button
//               onClick={() => handleSignUpPopup()}
//               className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white  py-1 px-4 rounded-full flex items-center gap-3 group"
//             >
//               {/* <span className="group-hover:block hidden transition-all duration-200">
//                 Login
//               </span> /}
//               Register
//               {/* <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer" /> /}
//             </button> */}


//             {/* Darkmode Switch */}
//             <div>
//               <DarkMode />
//             </div>
//           </div>
//         </div>
//       </div>
//       {/* lower Navbar */}
//       <div data-aos="zoom-in" className="flex justify-center">
//         <ul className="sm:flex hidden items-center gap-4">
//           {Menu.map((data) => (
//             <li key={data.id}>
//               <a
//                 href={data.link}
//                 className="inline-block px-4 hover:text-primary duration-200"
//               >
//                 {data.name}
//               </a>
//             </li>
//           ))}
//           {/* Simple Dropdown and Links */}
//           <li className="group relative cursor-pointer">
//             <a href="#" className="flex items-center gap-[2px] py-2">
//               Services
//               <span>
//                 <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
//               </span>
//             </a>
//             <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md">
//               <ul>
//                 {DropdownLinks.map((data) => (
//                   <li key={data.id}>
//                     <a
//                       href={data.link}
//                       className="inline-block w-full rounded-md p-2 hover:bg-primary/20 "
//                     >
//                       {data.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default Navbar;




// import React, { useState, useEffect } from "react";
// import { IoMdSearch } from "react-icons/io";
// import { FaCaretDown } from "react-icons/fa";
// import DarkMode from "./DarkMode";
// import { FiShoppingBag } from "react-icons/fi";

// const Menu = [
//   { id: 1, name: "Home", link: "/#" },
//   { id: 2, name: "About", link: "/About" },
//   { id: 3, name: "Contact", link: "/Contact" },
//   { id: 4, name: "Testimonials", link: "/Testimonials" },
// ];

// const DropdownLinks = [
//   { id: 1, name: "Electrician", link: "/Service1" },
//   { id: 2, name: "Plumbing", link: "/#" },
//   { id: 3, name: "Handyman", link: "/#" },
// ];

// const Navbar = ({ handleSignInPopup,isLoggedIn, setIsLoggedIn }) => {
//   // const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

//   useEffect(() => {
//     const checkAuth = () => setIsLoggedIn(!!localStorage.getItem("token"));
    
//     window.addEventListener("storage", checkAuth); // ✅ Listens for auth changes

//     return () => window.removeEventListener("storage", checkAuth);
//   }, [setIsLoggedIn]); // ✅ Dependency array prevents unnecessary re-renders

//   const handleSignIn = () => {
//     const role = localStorage.getItem("role");
//     const isApproved = localStorage.getItem("isApproved") === "true";
  
//     if (role === "Service Provider" && !isApproved) {
//       alert("Your account is pending approval. Please wait for admin approval.");
//       return;
//     }
  
//     handleSignInPopup(); // Open the sign-in popup
//   };

//   const handleSignOut = () => {
//     const confirmLogout = window.confirm("Do you really want to sign out?");
//     if (confirmLogout) {
//       localStorage.removeItem("token");
//       localStorage.removeItem("role");
//       setIsLoggedIn(false);
//     }
//   };

//   return (
//     <div className="shadow-md bg-white dark:bg-slate-800 text-light dark:text-dark duration-200 relative z-40">
//       {/* Upper Navbar */}
//       <div className="bg-primary/40 py-2">
//         <div className="container flex justify-between items-center">
//           <div>
//             <a href="#" className="font-bold text-xl items-center flex gap-1">
//               <FiShoppingBag size="30" />
//               SocioFix
//             </a>
//           </div>

//           {/* Search Bar and Auth Buttons */}
//           <div className="flex justify-between items-center gap-4">
//             <div className="relative group hidden sm:block">
//               <input
//                 type="text"
//                 placeholder="Search"
//                 className="w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-lg border border-gray-300 py-1 px-2 text-sm focus:outline-none focus:border-primary dark:border-gray-500 dark:bg-slate-800"
//               />
//               <IoMdSearch className="text-slate-800 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
//             </div>

//             {/* Sign In / Sign Out Button */}
//             <div>
//               {isLoggedIn ? (
//                 <button onClick={handleSignOut}className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white  py-1 px-4 rounded-full flex items-center gap-3 group">
//                   Sign Out
//                 </button>
//               ) : (
//                 <button onClick={handleSignInPopup} className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white  py-1 px-4 rounded-full flex items-center gap-3 group">
//                   Sign In
//                 </button>
//               )}
//             </div>

//             {/* Dark Mode Switch */}
//             <DarkMode />
//           </div>
//         </div>
//       </div>

//       {/* Lower Navbar */}
//       <div data-aos="zoom-in" className="flex justify-center">
//         <ul className="sm:flex hidden items-center gap-4">
//           {Menu.map((data) => (
//             <li key={data.id}>
//               <a href={data.link} className="inline-block px-4 hover:text-primary duration-200">
//                 {data.name}
//               </a>
//             </li>
//           ))}

//           {/* Services Dropdown */}
//           <li className="group relative cursor-pointer">
//             <a href="#" className="flex items-center gap-[2px] py-2">
//               Services
//               <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
//             </a>
//             <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md">
//               <ul>
//                 {DropdownLinks.map((data) => (
//                   <li key={data.id}>
//                     <a href={data.link} className="inline-block w-full rounded-md p-2 hover:bg-primary/20">
//                       {data.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


// import React, { useState, useEffect } from "react";
// import { IoMdSearch } from "react-icons/io";
// import { FaCaretDown } from "react-icons/fa";
// import DarkMode from "./DarkMode";
// import { FiShoppingBag } from "react-icons/fi";
// import jwtDecode from "jwt-decode"; // Install this package: npm install jwt-decode

// const Menu = [
//   { id: 1, name: "Home", link: "/#" },
//   { id: 2, name: "About", link: "/About" },
//   { id: 3, name: "Contact", link: "/Contact" },
//   { id: 4, name: "Testimonials", link: "/Testimonials" },
// ];

// const DropdownLinks = [
//   { id: 1, name: "Electrician", link: "/Service1" },
//   { id: 2, name: "Plumbing", link: "/#" },
//   { id: 3, name: "Handyman", link: "/#" },
// ];

// const Navbar = ({ handleSignInPopup, isLoggedIn, setIsLoggedIn }) => {
//   const [username, setUsername] = useState("");

//   useEffect(() => {
//     const fetchUserData = async () => {
//       const token = localStorage.getItem("token");
//       if (!token) return;
    
//       try {
//         const decoded = jwtDecode(token);
//         const userId = decoded.id; // Ensure this is correct
    
//         console.log(`Fetching user: http://localhost:5000/api/auth/users/${userId}`); // Debugging
    
//         const response = await fetch(`http://localhost:5000/api/auth/users/${userId}`, {
//           method: "GET",
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "application/json",
//           },
//         });
    
//         if (!response.ok) {
//           const errorResponse = await response.json();
//           throw new Error(errorResponse.message || "Failed to fetch user data");
//         }
    
//         const userData = await response.json();
//         setUsername(userData.name);
//       } catch (error) {
//         console.error("Error fetching user data:", error.message);
//       }
//     };
    
    

//     if (localStorage.getItem("token")) {
//       setIsLoggedIn(true);
//       fetchUserData();
//     }
//   }, [setIsLoggedIn]);

//   const handleSignIn = () => {
//     const role = localStorage.getItem("role");
//     const isApproved = localStorage.getItem("isApproved") === "true";

//     if (role === "Service Provider" && !isApproved) {
//       alert("Your account is pending approval. Please wait for admin approval.");
//       return;
//     }

//     handleSignInPopup();
//   };

//   const handleSignOut = () => {
//     if (window.confirm("Do you really want to sign out?")) {
//       localStorage.removeItem("token");
//       localStorage.removeItem("role");
//       setIsLoggedIn(false);
//       setUsername(""); // Reset username on logout
//     }
//   };

//   return (
//     <div className="shadow-md bg-white dark:bg-slate-800 text-light dark:text-dark duration-200 relative z-40">
//       <div className="bg-primary/40 py-2">
//         <div className="container flex justify-between items-center">
//           <div>
//             <a href="#" className="font-bold text-xl items-center flex gap-1">
//               <FiShoppingBag size="30" />
//               SocioFix
//             </a>
//           </div>

//           <div className="flex justify-between items-center gap-4">
//             {isLoggedIn && username && <span className="text-lg font-semibold">Hello, {username}</span>}

//             <div className="relative group hidden sm:block">
//               <input
//                 type="text"
//                 placeholder="Search"
//                 className="w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-lg border border-gray-300 py-1 px-2 text-sm focus:outline-none focus:border-primary dark:border-gray-500 dark:bg-slate-800"
//               />
//               <IoMdSearch className="text-slate-800 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
//             </div>

//             <div>
//               {isLoggedIn ? (
//                 <button
//                   onClick={handleSignOut}
//                   className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
//                 >
//                   Sign Out
//                 </button>
//               ) : (
//                 <button
//                   onClick={handleSignInPopup}
//                   className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
//                 >
//                   Sign In
//                 </button>
//               )}
//             </div>

//             <DarkMode />
//           </div>
//         </div>
//       </div>

//       <div data-aos="zoom-in" className="flex justify-center">
//         <ul className="sm:flex hidden items-center gap-4">
//           {Menu.map((data) => (
//             <li key={data.id}>
//               <a href={data.link} className="inline-block px-4 hover:text-primary duration-200">
//                 {data.name}
//               </a>
//             </li>
//           ))}

//           <li className="group relative cursor-pointer">
//             <a href="#" className="flex items-center gap-[2px] py-2">
//               Services
//               <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
//             </a>
//             <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md">
//               <ul>
//                 {DropdownLinks.map((data) => (
//                   <li key={data.id}>
//                     <a href={data.link} className="inline-block w-full rounded-md p-2 hover:bg-primary/20">
//                       {data.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

// import React, { useState, useEffect } from "react";
// import { IoMdSearch } from "react-icons/io";
// import { FaCaretDown } from "react-icons/fa";
// import DarkMode from "./DarkMode";
// import { FaUserCog } from "react-icons/fa";
// import jwtDecode from "jwt-decode";
// import{useNavigate} from "react-router-dom";
// import { FaTools } from "react-icons/fa";

// const Menu = [
//   { id: 1, name: "Home", link: "/#" },
//   { id: 2, name: "About", link: "/About" },
//   { id: 3, name: "Contact", link: "/Contact" },
//   { id: 4, name: "Testimonials", link: "/Testimonials" },
// ];

// const DropdownLinks = [
//   { id: 1, name: "Electrician", link: "/Electrician" },
//   { id: 2, name: "Plumbing", link: "/Plumber" },
//   { id: 3, name: "Handyman", link: "/Handyman" },
// ];

// const Navbar = ({ handleSignInPopup, isLoggedIn, setIsLoggedIn }) => {
//   const [username, setUsername] = useState("");
//   const [role,setRole]=useState("");
//   const navigate = useNavigate();

//   const fetchUserData = async () => {
//     const token = localStorage.getItem("token");
//     if (!token) return;

//     try {
//       const decoded = jwtDecode(token);
//       const userId = decoded.id;

//       const response = await fetch(`http://localhost:5000/api/auth/users/${userId}`, {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//       });

//       if (!response.ok) {
//         throw new Error("Failed to fetch user data");
//       }

//       const userData = await response.json();
//       setUsername(userData.name);
//       setRole(userData.role);
//     } catch (error) {
//       console.error("Error fetching user data:", error.message);
//     }
//   };

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const storedRole = localStorage.getItem("role");
//     if (token) {
//       setIsLoggedIn(true);
//       setRole(storedRole);  // ✅ Set role correctly
//       fetchUserData();  // ✅ Fetch from API if not found in localStorage
      
//     }
//   }, [isLoggedIn]); // ✅ Re-run when `isLoggedIn` changes

//   const handleSignIn = () => {
//     const userRole = localStorage.getItem("role");
//     const isApproved = localStorage.getItem("isApproved") === "true";

//     if (userRole === "Service Provider" && !isApproved) {
//       alert("Your account is pending approval. Please wait for admin approval.");
//       return;
//     }

//     handleSignInPopup();
//   };

//   const handleAdmin = () => {
//     const userRole = localStorage.getItem("role");
    
//     // console.log("Stored Role:", userRole); // ✅ Debugging output
//     if (userRole === "Admin") {
//       navigate("/admin");
      
//     }
//     else{
//       alert("You are not authorized to access this page.");
//       return;
//     }
    
//   };

//   const handleSignOut = () => {
//     if (window.confirm("Do you really want to sign out?")) {
//       localStorage.removeItem("user");
//       localStorage.removeItem("token");
//       localStorage.removeItem("role");
//       setIsLoggedIn(false);
//       setUsername(""); 
//       setRole("");
//       setUser(null); // Reset the user to null
//       navigate("/#"); // ✅ Redirect to Home Page after logout
//     }
//   };
  
//   return (
//     <div className="shadow-md bg-white dark:bg-slate-800 text-light dark:text-dark duration-200 relative z-40">
//       <div className="bg-primary/40 py-2">
//         <div className="container flex justify-between items-center">
//           <div>
//             <a href="#" className="font-bold text-xl items-center flex gap-1">
//               <FaUserCog size="30" />
//               <FaTools size="20"/>
//               SocioFix
//             </a>
//           </div>

//           <div className="flex justify-between items-center gap-4">
//             {isLoggedIn && username && <span className="text-lg font-semibold">Hello, {username}</span>}

        
//         <button
//           className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
//           onClick={handleAdmin}
//         >
//           Go to Admin Dashboard
//         </button>
      

//             <div className="relative group hidden sm:block">
//               <input
//                 type="text"
//                 placeholder="Search"
//                 className="w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-lg border border-gray-300 py-1 px-2 text-sm focus:outline-none focus:border-primary dark:border-gray-500 dark:bg-slate-800"
//               />
//               <IoMdSearch className="text-slate-800 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
//             </div>
//             <div>
//               {isLoggedIn ? (
//                 <button
//                   onClick={handleSignOut}
//                   className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
//                 >
//                   Sign Out
//                 </button>
//               ) : (
//                 <button
//                   onClick={handleSignIn}
//                   className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
//                 >
//                   Sign In
//                 </button>
//               )}
//             </div>

//             <DarkMode />
//           </div>
//         </div>
//       </div>

//       <div data-aos="zoom-in" className="flex justify-center">
//         <ul className="sm:flex hidden items-center gap-4">
//           {Menu.map((data) => (
//             <li key={data.id}>
//               <a href={data.link} className="inline-block px-4 hover:text-primary duration-200">
//                 {data.name}
//               </a>
//             </li>
//           ))}

//           <li className="group relative cursor-pointer">
//             <a href="#" className="flex items-center gap-[2px] py-2">
//               Services
//               <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
//             </a>
//             <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md">
//               <ul>
//                 {DropdownLinks.map((data) => (
//                   <li key={data.id}>
//                     <a href={data.link} className="inline-block w-full rounded-md p-2 hover:bg-primary/20">
//                       {data.name}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from "react";
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown } from "react-icons/fa";
import DarkMode from "./DarkMode";
import { FaUserCog } from "react-icons/fa";
import jwtDecode from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { FaTools } from "react-icons/fa";

const Menu = [
  { id: 1, name: "Home", link: "/#" },
  { id: 2, name: "About", link: "/About" },
  { id: 3, name: "Contact", link: "/Contact" },
  { id: 4, name: "Testimonials", link: "/Testimonials" },
  { id: 5, name: "View Appointments", link: "/ProviderAppointments" },
];

const DropdownLinks = [
  { id: 1, name: "Electrician", link: "/Electrician" },
  { id: 2, name: "Plumbing", link: "/Plumber" },
  { id: 3, name: "Handyman", link: "/Handyman" },
  { id: 4, name: "Common Area Issue", link: "/CommonArea"},
  { id: 5, name: "Reported Issues Status ", link: "/CommonAreaStatus"},
];

const Navbar = ({ handleSignInPopup, isLoggedIn, setIsLoggedIn }) => {
  const [username, setUsername] = useState("");
  const [userid, setUserid] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  // Fetch user data from the server if the token exists
  const fetchUserData = async () => {
    //const token = localStorage.getItem("token");
    const token = sessionStorage.getItem("token"); 
    const storedUser = JSON.parse(localStorage.getItem("user"));
    //console.log(storedUser?.role); // ✅ Now it will correctly log the role

    if (!token) return;

    try {
      const decoded = jwtDecode(token);
      const userId = decoded._id;
      console.log(userId);

      const response = await fetch(`http://localhost:5000/api/auth/users/${userId}`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }

      const userData = await response.json();
      setUsername(userData.name);
      setUserid(userData._id);
      setRole(storedUser.role);
    } catch (error) {
      console.error("Error fetching user data:", error.message);
    }
  };

  useEffect(() => {
    // const token = localStorage.getItem("token");
    const token = sessionStorage.getItem("token"); // ✅ Get token from 
    // const storedUser = JSON.parse(localStorage.getItem("user"));
    // console.log(storedUser?.role); // ✅ Now it will correctly log the role

    if (token) {
      setIsLoggedIn(true);
      fetchUserData();  // Fetch user data from API
    } else {
      setIsLoggedIn(false);
    }
  }, [isLoggedIn, setIsLoggedIn]); // Run when `isLoggedIn` changes

  const handleSignIn = () => {
    const userRole = localStorage.getItem("role");
    const isApproved = localStorage.getItem("isApproved") === "true";

    if (role === "Service Provider" && !isApproved) {
      alert("Your account is pending approval. Please wait for admin approval.");
      return;
    }

    handleSignInPopup();
  };

  const handleAdmin = () => {
    const userRole = localStorage.getItem("role");
    if (userRole === "Admin") {
      navigate("/admin");
    } else {
      alert("You are not authorized to access this page.");
    }
  };

  const handleSignOut = () => {
    if (window.confirm("Do you really want to sign out?")) {
      // Clear the localStorage
      localStorage.removeItem("user");
      sessionStorage.removeItem("token");
      localStorage.removeItem("role");
      setIsLoggedIn(false);
      setUsername(""); // Clear the username state
      setRole(""); // Clear the role state
      navigate("/#"); // Redirect to Home page after logout
    }
  };

  return (
    <div className="shadow-md bg-white dark:bg-slate-800 text-light dark:text-dark duration-200 relative z-40">
      <div className="bg-primary/40 py-2">
        <div className="container flex justify-between items-center">
          <div>
            <a href="#" className="font-bold text-xl items-center flex gap-1">
              <FaUserCog size="30" />
              <FaTools size="20" />
              SocioFix
            </a>
          </div>

          <div className="flex justify-between items-center gap-4">
            {isLoggedIn && username && <span className="text-lg font-semibold">Hello, {username}</span>}
            {/* {isLoggedIn && userid && <span className="text-lg font-semibold">Hello, {userid}</span>} */}

            {/* <button
              className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
              onClick={handleAdmin}
            >
              Go to Admin Dashboard
            </button> */}

          {isLoggedIn && role === "Admin" && (
            <button
              className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
              onClick={handleAdmin}
            >
              Go to Admin Dashboard
            </button>
          )}


            <div className="relative group hidden sm:block">
              <input
                type="text"
                placeholder="Search"
                className="w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-lg border border-gray-300 py-1 px-2 text-sm focus:outline-none focus:border-primary dark:border-gray-500 dark:bg-slate-800"
              />
              <IoMdSearch className="text-slate-800 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
            </div>

            <div>
              {isLoggedIn ? (
                <button
                  onClick={handleSignOut}
                  className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
                >
                  Sign Out
                </button>
              ) : (
                <button
                  onClick={handleSignIn}
                  className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group"
                >
                  Sign In
                </button>
              )}
            </div>

            <DarkMode />
          </div>
        </div>
      </div>

      <div data-aos="zoom-in" className="flex justify-center">
        <ul className="sm:flex hidden items-center gap-4">
          {/* {Menu.map((data) => (
            <li key={data.id}>
              <a href={data.link} className="inline-block px-4 hover:text-primary duration-200">
                {data.name}
              </a>
            </li>
          ))} */}
          {Menu.filter(item => {
            // Hide "View Appointments" if role is not "Service Provider"
            if (item.name === "View Appointments" && role !== "Service Provider") {
              return false;
            }
            return true;
          }).map((data) => (
            <li key={data.id}>
              <a href={data.link} className="inline-block px-4 hover:text-primary duration-200">
                {data.name}
              </a>
            </li>
          ))}


          <li className="group relative cursor-pointer">
            <a href="#" className="flex items-center gap-[2px] py-2">
              Services
              <FaCaretDown className="transition-all duration-200 group-hover:rotate-180" />
            </a>
            <div className="absolute z-[9999] hidden group-hover:block w-[200px] rounded-md bg-white p-2 text-black shadow-md">
              <ul>
                {/* {DropdownLinks.map((data) => (
                  <li key={data.id}>
                    <a href={data.link} className="inline-block w-full rounded-md p-2 hover:bg-primary/20">
                      {data.name}
                    </a>
                  </li>
                ))} */}
                { DropdownLinks.filter(item => {
                    if (item.name === "Reported Issues Status " && role !== "Society Member") {
                      return false;
                    }
                    return true;
                  }).map((data) => (
                    <li key={data.id}>
                      <a href={data.link} className="inline-block w-full rounded-md p-2 hover:bg-primary/20">
                        {data.name}
                      </a>
                    </li>
                  ))}

              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
