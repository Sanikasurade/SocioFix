// import React from "react";
// import { IoCloseOutline } from "react-icons/io5";

// const ResetPassword = ({ resetPass,setResetPass,setSignInPopup }) => {
//   return (
//     <>
//       {resetPass && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[300px]">
//               {/* Header */}
//               <div className="flex items-center justify-between">
//                 <h1>Reset Password?</h1>
//                 <IoCloseOutline
//                   className="text-2xl cursor-pointer"
//                   onClick={() => setResetPass(false)}
//                 />
//               </div>

//               {/* Form Section */}
//               <div className="mt-4">
//                 <input
//                   type="password"
//                   placeholder="Enter new Password"
//                   className="w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-900 px-2 py-1 mb-4"
//                 />
//                 <input
//                   type="password"
//                   placeholder="Confirm new password"
//                   className="w-full rounded-full border border-gray-300 dark:border-gray-500 dark:bg-gray-900 px-2 py-1 mb-4"
//                 />
//                 <div className="flex justify-center">
//                   <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full"
//                   onClick={() => {
//                     setResetPass(false);
//                     setSignInPopup(true); // Redirect back to Sign In after reset
//                   }}
//                   >
                  
//                    Save New Password
//                   </button>
//                 </div>

//                 {/* Back to Sign In */}
//                 <div className="flex justify-center mt-4">
//                   <button
//                     className="text-primary underline"
//                     onClick={() => {
//                       setResetPass(false);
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

// export default ResetPassword;



import React, { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";

const ResetPassword = ({ resetPass, setResetPass, setSignInPopup, userEmail }) => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleResetPassword = async () => {
    if (!password || !confirmPassword) {
      alert("Please enter both password fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      console.log("Sending to server:", { email: userEmail, password }); // Debugging

      const response = await fetch("http://localhost:5000/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, password }), // Ensure email is included
      });

      const data = await response.json();
      console.log("Server Response:", data); // Debugging

      if (response.ok) {
        alert("Password Reset Successfully");
        setResetPass(false);
        setSignInPopup(true);
      } else {
        alert(data.message || "Failed to reset password");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      {resetPass && (
        <div className="popup">
          <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 shadow-md bg-gray-300 dark:bg-gray-900 rounded-md duration-200 w-[300px]">
              <div className="flex items-center justify-between text-light dark:text-dark">
                <h1>Reset Password</h1>
                <IoCloseOutline className="text-2xl cursor-pointer" onClick={() => setResetPass(false)} />
              </div>
              <div className="mt-4">
                <input
                  type="password"
                  placeholder="Enter new Password"
                  className="w-full rounded-full border px-2 py-1 mb-4 dark:bg-gray-900"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <input
                  type="password"
                  placeholder="Confirm new Password"
                  className="w-full rounded-full border px-2 py-1 mb-4 dark:bg-gray-900"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button className="bg-primary text-white py-1 px-4 rounded-full w-full" onClick={handleResetPassword}>
                  Save New Password
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ResetPassword;






