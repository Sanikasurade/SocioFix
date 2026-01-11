// import React from "react";
// import { IoCloseOutline } from "react-icons/io5";

// const ForgetPassword = ({ forgetPass, setForgetPass, setSignInPopup , setResetPass}) => {
//   return (
//     <>
//       {forgetPass && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[300px]">
//               {/* Header */}
//               <div className="flex items-center justify-between">
//                 <h1>Forgot Password?</h1>
//                 <IoCloseOutline
//                   className="text-2xl cursor-pointer"
//                   onClick={() => setForgetPass(false)}
//                 />
//               </div>

//               {/* Form Section */}
//               <div className="mt-4">
//                 <input
//                   type="email"
//                   placeholder="Enter your email"
//                   className="w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-900 px-2 py-1 mb-4"
//                 />
//                 <div className="flex justify-center">
//                   <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full"
//                   onClick={() => {
//                     setForgetPass(false);
//                     setResetPass(true);
                    
//                   }}
//                   >
                  
//                     Reset Password
//                   </button>
//                 </div>

//                 {/* Back to Sign In */}
//                 <div className="flex justify-center mt-4">
//                   <button
//                     className="text-primary underline"
//                     onClick={() => {
//                       setForgetPass(false);
//                       setSignInPopup(true);
//                     }}
//                   >
//                     Back to Sign In
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default ForgetPassword;

import React, { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";

const ForgetPassword = ({ setShowVerify, setForgetPass, setUserEmail,setSignInPopup }) => {
  const [email, setEmail] = useState("");

  const handleSendOTP = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (response.ok) {
        alert("OTP sent to your email");
        setUserEmail(email); // Store email for verification step
        setForgetPass(false);
        setShowVerify(true);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="popup">
      <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-gray-300 dark:bg-gray-900 rounded-md duration-200 w-[300px]">
          <div className="flex items-center justify-between text-light dark:text-dark">
            <h1>Forgot Password?</h1>
            <IoCloseOutline className="text-2xl cursor-pointer" onClick={() => setForgetPass(false)} />
          </div>
          <div className="mt-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-full border px-2 py-1 mb-4 dark:bg-gray-900"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="bg-primary text-white py-1 px-4 rounded-full w-full" onClick={handleSendOTP}>
              Send OTP
            </button>
          </div>
          <div className="flex justify-center mt-4">
                   <button
                    className="text-primary underline"
                    onClick={() => {
                      setForgetPass(false);
                      setSignInPopup(true);
                    }}
                  >
                    Back to Sign In
                  </button>
                </div>
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
