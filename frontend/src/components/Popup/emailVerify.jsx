// import React, { useState } from "react";
// import { IoCloseOutline } from "react-icons/io5";

// const EmailVerification = ({ showVerify, setShowVerify, setSignInPopup }) => {
//   const [verificationCode, setVerificationCode] = useState("");

//   return (
//     <>
//       {showVerify && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[300px]">
//               {/* Header */}
//               <div className="flex items-center justify-between">
//                 <h1>Email Verification</h1>
//                 <IoCloseOutline
//                   className="text-2xl cursor-pointer"
//                   onClick={() => setShowVerify(false)}
//                 />
//               </div>

//               {/* Form Section */}
//               <div className="mt-4">
//                 <input
//                   type="text"
//                   placeholder="Enter verification code"
//                   className="w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-4"
//                   value={verificationCode}
//                   onChange={(e) => setVerificationCode(e.target.value)}
//                 />
//                 <div className="flex justify-center">
//                   <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full">
//                     Verify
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

// export default EmailVerification;


import React, { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";

const EmailVerification = ({ showVerify, setShowVerify, setSignInPopup, email }) => {
  const [verificationCode, setVerificationCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerifyEmail = async () => {
    setError(""); // Clear previous error
    setSuccess(""); // Clear previous success message
    setLoading(true); // Show loading state

    try {
      const response = await fetch("http://localhost:5000/api/auth/verify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, verificationCode }), // Send email & entered code
      });

      const data = await response.json();
      setLoading(false); // Stop loading

      if (response.ok) {
        //setSuccess("✅ Email verified successfully! Redirecting...");
        alert("✅ Email verified successfully! Redirecting to Sign-In...");

        setTimeout(() => {
          setShowVerify(false); // Close verification popup
          setSignInPopup(true); // Open Sign-In popup
        }, 1000);
      } else {
        setError("❌ Invalid verification code. Please try again.");
        alert("❌ Invalid verification code. Please try again.");
      }
    } catch (error) {
      setLoading(false);
      setError("⚠️ Something went wrong. Try again.");
      alert("⚠️ Something went wrong. Try again.");
      console.error("Verification error:", error);
    }
  };

  return (
    <>
      {showVerify && (
        <div className="popup">
          <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-gray-300 dark:bg-gray-900 rounded-md duration-200 w-[300px]">
              {/* Header */}
              <div className="flex items-center justify-between text-light dark:text-dark">
                <h1>Email Verification</h1>
                <IoCloseOutline
                  className="text-2xl cursor-pointer"
                  onClick={() => setShowVerify(false)}
                />
              </div>

              {/* Form Section */}
              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Enter verification code"
                  className="w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 mb-2"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                  disabled={loading}
                />

                {error && <p className="text-red-500 text-sm">{error}</p>}
                {success && <p className="text-green-500 text-sm">{success}</p>}

                <div className="flex justify-center mt-4">
                  <button
                    onClick={handleVerifyEmail}
                    className="bg-gradient-to-r from-primary to-secondary text-white py-1 px-4 rounded-full"
                  >
                     Verify
                  </button>
                 
                </div>

                {/* Back to Sign In */}
                {/* <div className="flex justify-center mt-4">
                  <button
                    className="text-primary underline"
                    onClick={() => {
                      setShowVerify(false);
                      setSignInPopup(true);
                    }}
                  >
                    Back to Sign In
                  </button>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EmailVerification;
