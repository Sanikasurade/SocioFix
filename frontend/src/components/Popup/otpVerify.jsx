// import React, { useState } from "react";
// import { IoCloseOutline } from "react-icons/io5";

// const OTPVerification = ({ showVerify, setShowVerify, setSignInPopup, setResetPass }) => {
//   const [verificationCode, setVerificationCode] = useState("");

//   return (
//     <>
//       {showVerify && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[300px]">
//               {/* Header */}
//               <div className="flex items-center justify-between">
//                 <h1>Enter OTP</h1>
//                 <IoCloseOutline
//                   className="text-2xl cursor-pointer"
//                   onClick={() => setShowVerify(false)}
//                 />
//               </div>

//               {/* Form Section */}
//               <div className="mt-4">
//                 <input
//                   type="text"
//                   placeholder="Enter OTP sent to your email"
//                   className="w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-900 px-2 py-1 mb-4"
//                   value={verificationCode}
//                   onChange={(e) => setVerificationCode(e.target.value)}
//                 />
//                 <div className="flex justify-center">
//                   <button 
//                     className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full"
//                     onClick={() => {
//                       setShowVerify(false);
//                       setResetPass(true);
//                     }}
//                   >
//                     Submit OTP
//                   </button>
//                 </div>

//                 {/* Back to Sign In */}
//                 <div className="flex justify-center mt-4">
//                   <button
//                     className="text-primary underline"
//                     onClick={() => {
//                       setShowVerify(false);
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

// export default OTPVerification;


import React, { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";

const OTPVerification = ({ showVerify, setShowVerify, setResetPass, userEmail }) => {
  const [otp, setOtp] = useState("");

  const handleVerifyOTP = async () => {
    console.log("Sending to server:", { email: userEmail, otp }); // Debugging

    try {
      const response = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, otp }), // Ensure email is sent
      });

      const data = await response.json();
      console.log("Server Response:", data); // Debugging

      if (response.ok) {
        alert("OTP Verified Successfully");
        setShowVerify(false);
        setResetPass(true);
      } else {
        alert(data.message || "Invalid OTP");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <>
      {showVerify && (
        <div className="popup">
          <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-gray-300 dark:bg-gray-900 rounded-md duration-200 w-[300px]">
              <div className="flex items-center justify-between text-light dark:text-dark">
                <h1>Enter OTP</h1>
                <IoCloseOutline className="text-2xl cursor-pointer" onClick={() => setShowVerify(false)} />
              </div>
              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Enter OTP"
                  className="w-full rounded-full border px-2 py-1 mb-4 dark:bg-gray-900"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
                <button className="bg-primary text-white py-1 px-4 rounded-full w-full" onClick={handleVerifyOTP}>
                  Submit OTP
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OTPVerification;
