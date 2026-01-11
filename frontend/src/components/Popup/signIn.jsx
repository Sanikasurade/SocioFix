// import React from "react";
// import { IoCloseOutline } from "react-icons/io5";


// const signIn = ({ signInPopup, setSignInPopup,setSignUpPopup, setForgetPass }) => {
//   return (
//     <>
//       {signInPopup && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[300px]">
//               {/* header */}
//               <div className="flex items-center justify-between">
//                 <div>
//                   <h1>Sign In</h1>
//                 </div>
//                 <div>
//                   <IoCloseOutline
//                     className="text-2xl cursor-pointer "
//                     onClick={() => setSignInPopup(false)}
//                   />
//                 </div>
//               </div>
//               {/* form section */}
//               <div className="mt-4">
//                 {/* <input
//                   type="text"
//                   placeholder="Name"
//                   className=" w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-4"
//                 /> */}
//                 <input
//                   type="email"
//                   placeholder="Email"
//                   className=" w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-4"
//                 />
//                  <input
//                 type="password"
//                 name="password"
//                 placeholder="Password"
//                 className=" w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-4"
//                 //required
//               />
//                 <select
//                     className="w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-2 mb-4"
//                   >
//                     <option value="" disabled selected>
//                       Select Role
//                     </option>
//                     <option value="service-provider">Service Provider</option>
//                     <option value="society-member">Society Member</option>
//                     <option value="admin">Admin</option>
//                   </select>

//                 <div className="flex justify-center">
//                   <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full ">
//                     Sign In
//                   </button>
//                   </div>
//                   <br></br>
//                   <div className="flex justify-center">
//                   <p>Don't have an account?</p>
//                   <button
//                     className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full "
//                     onClick={() => {
//                       setSignInPopup(false);
//                       setSignUpPopup(true);
//                     }}
//                   >
//                     Sign Up
//                   </button>
                  
                  
                  
//                 </div> 
//                 <div className="flex justify-center">
//                   <button
//                     className="text-primary underline"
//                     onClick={() => {
//                       setSignInPopup(false);
//                       setForgetPass(true);
//                     }}
//                   >
//                     Forgot Password?
//                   </button>
//                   </div>     
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default signIn;



// import React, { useState, useEffect } from "react";
// import { IoCloseOutline } from "react-icons/io5";
// // import { useNavigate } from "react-router-dom";  // ✅ Import it

// const SignIn = ({ signInPopup, setSignInPopup, setSignUpPopup, setForgetPass, setIsLoggedIn }) => {
//   // const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("");

//   // useEffect(() => {
//   //   setIsLoggedIn(!!localStorage.getItem("token"));
//   // }, [setIsLoggedIn]);
//   useEffect(() => {
//     if (localStorage.getItem("token")) setIsLoggedIn(true);
//   }, []);

//   const handleSignIn = async () => {
//     const response = await fetch("http://localhost:5000/api/auth/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ email, password, role }),
//     });

//     const data = await response.json();
//     if (response.ok) {
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("role", data.role);
//       //navigate(data.redirectTo); // Redirect based on role
//       setIsLoggedIn(true);
//       setSignInPopup(false);
//     } else {
//       //alert(data.message);
//       if (data.errors) {
//         // Display all validation errors in a single alert
//         alert(data.errors.map(err => err.msg).join("\n"));
//     } else {
//         alert(data.message || "Registration failed");
//     }
//       //alert(data.message|| "Registration failed");
//     }
//   };

//   return (
//     <>
//       {signInPopup && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-gray-300 dark:bg-gray-900 rounded-md duration-200 w-[300px]">
//               <div className="flex items-center justify-between text-light dark:text-dark">
//                 <h1>Sign In</h1>
//                 <IoCloseOutline className="text-2xl cursor-pointer" onClick={() => setSignInPopup(false)} />
//               </div>

//                 <div className="mt-4">
//                   <input
//                     type="email"
//                     placeholder="Email"
//                     className="w-full rounded-full border px-2 py-1 mb-4 bg-gray-900 "
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                   />
//                   <input
//                     type="password"
//                     placeholder="Password"
//                     className="w-full rounded-full border px-2 py-1 mb-4 bg-gray-900 "
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                   />
                  
//                   {/* Role Selection */}
//                   <select
//                     className="w-full rounded-full border px-2 py-2 mb-4 bg-gray-900 "
//                     value={role}
//                     onChange={(e) => setRole(e.target.value)}
//                   >
//                     <option value="" disabled>Select Role</option>
//                     <option value="service-provider">Service Provider</option>
//                     <option value="society-member">Society Member</option>
//                     <option value="admin">Admin</option>
//                   </select>

//                   <div className="flex justify-center">
//                     <button className="bg-gradient-to-r from-primary to-secondary text-white py-1 px-4 rounded-full"
//                       onClick={handleSignIn}>
//                       Sign In
//                     </button>
//                   </div>
                  
//                   <div className="flex justify-center mt-4 text-light dark:text-dark">
//                     <p>Don't have an account?</p>
//                     <button
//                       className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white  py-1 px-4 rounded-full flex items-center gap-3 group"
//                       onClick={() => { setSignInPopup(false); setSignUpPopup(true); }}>
//                       Sign Up
//                     </button>
//                   </div>

//                   <div className="flex justify-center mt-2 text-light dark:text-dark">
//                     <button className="text-primary underline"
//                       onClick={() => { setSignInPopup(false); setForgetPass(true); }}>
//                       Forgot Password?
//                     </button>
//                   </div>
//                 </div>
            
//                 {/* <div className="flex justify-center mt-4">
//                   <button className="bg-red-500 text-white py-1 px-4 rounded-full" onClick={handleSignOut}>
//                     Sign Out
//                   </button>
//                 </div>
//               )} */}
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default SignIn;

import React, { useState, useEffect } from "react";
import { IoCloseOutline } from "react-icons/io5";

const SignIn = ({ signInPopup, setSignInPopup, setSignUpPopup, setForgetPass, setIsLoggedIn, setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    //const token = localStorage.getItem("token");
    const token = sessionStorage.getItem("token"); // ✅ Get token from sessionStorage
    //console.log("Token on frontend",token);
    if (token) {
      setIsLoggedIn(true);
      setUser(JSON.parse(localStorage.getItem("user"))); // ✅ Load user data
      setRole(localStorage.getItem("role")); // ✅ Load role from storage
      
    }
  }, []);

  const handleSignIn = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email,password,role}),
      });

      const data = await response.json();
      if (response.ok) {
        // localStorage.setItem("token", data.token);
        sessionStorage.setItem("token", data.token); // ✅ Store token in sessionStorage
        localStorage.setItem("role", data.user.role); // ✅ Store role
        localStorage.setItem("user", JSON.stringify(data.user)); // ✅ Store user data

        setIsLoggedIn(true);
        setUser(data.user);
        setRole(data.user.role); // ✅ Update role in state
        setSignInPopup(false);
         // ✅ Print the token immediately after login
         console.log("Token after sign-in:", data.token);

      }else {
              //alert(data.message);
              if (data.errors) {
                // Display all validation errors in a single alert
                alert(data.errors.map(err => err.msg).join("\n"));
              }
              else {
                    alert(data.message || "Login failed");
              }
      }
    } catch (error) {
      console.error("Login Error:", error);
    }
  };

  return (
    <>
      {signInPopup && (
        <div className="popup">
          <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-gray-300 dark:bg-gray-900 rounded-md duration-200 w-[300px]">
              <div className="flex items-center justify-between text-light dark:text-dark">
                <h1>Sign In</h1>
                <IoCloseOutline className="text-2xl cursor-pointer" onClick={() => setSignInPopup(false)} />
              </div>

              <div className="mt-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-full border px-2 py-1 mb-4 bg-gray-900"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full rounded-full border px-2 py-1 mb-4 bg-gray-900"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                 {/* Role Selection */}
                   <select
                    className="w-full rounded-full border px-2 py-2 mb-4 bg-gray-900 "
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="" disabled>Select Role</option>
                    <option value="Service Provider">Service Provider</option>
                    <option value="Society Member">Society Member</option>
                    <option value="Admin">Admin</option>
                  </select>

                <div className="flex justify-center">
                  <button className="bg-gradient-to-r from-primary to-secondary text-white py-1 px-4 rounded-full"
                    onClick={handleSignIn}>
                    Sign In
                  </button>
                </div>

                <div className="flex justify-center mt-4 text-light dark:text-dark">
                  <p>Don't have an account?</p>
                  <button
                    className="bg-gradient-to-r from-primary to-secondary text-white py-1 px-4 rounded-full"
                    onClick={() => { setSignInPopup(false); setSignUpPopup(true); }}>
                    Sign Up
                  </button>
                </div>

                <div className="flex justify-center mt-2 text-light dark:text-dark">
                  <button className="text-primary underline"
                    onClick={() => { setSignInPopup(false); setForgetPass(true); }}>
                    Forgot Password?
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SignIn;

