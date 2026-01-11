// import React, { useState } from "react";
// import { IoCloseOutline } from "react-icons/io5";

// const signUp = ({ signUpPopup, setSignUpPopup,handleSignInPopup  }) => {
//   const [role, setRole] = useState("Society Member");
  
//   return (
//     <>
//       {signUpPopup && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[400px]">
//               {/* header */}
//               <div className="flex items-center justify-between">
//                 <h1>Sign Up</h1>
//                 <IoCloseOutline
//                   className="text-2xl cursor-pointer"
//                   onClick={() => setSignUpPopup(false)}
//                 />
//               </div>
              
//               {/* Role Selection Tabs */}
//               <div className="flex justify-center gap-4 mt-4">
//                 <button
//                   className={`px-4 py-1 rounded-full ${role === "Society Member" ? "bg-primary text-white" : "bg-gray-300 dark:bg-gray-700"}`}
//                   onClick={() => setRole("Society Member")}
//                 >
//                   Society Member
//                 </button>
//                 <button
//                   className={`px-4 py-1 rounded-full ${role === "Service Provider" ? "bg-primary text-white" : "bg-gray-300 dark:bg-gray-700"}`}
//                   onClick={() => setRole("Service Provider")}
//                 >
//                   Service Provider
//                 </button>
//               </div>
              
//               {/* form section */}
//               <div className="mt-4 grid grid-cols-2 gap-4">
//                 <input type="text" placeholder="Name" className="col-span-2 w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" />
//                 <input type="email" placeholder="Email" className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" />
//                 <input type="password" name="password" placeholder="Password" className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" />
//                 <input type="text" placeholder="Phone Number" className="col-span-2 w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" />
                
//                 {/* Conditional Fields */}
//                 {role === "Society Member" ? (
//                   <>
//                     <input type="text" placeholder="Flat Number" className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" />
//                     <input type="text" placeholder="Building Number" className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" />
//                     <input type="text" value="Society Member" readOnly className="col-span-2 w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-500" />
//                   </>
//                 ) : (
//                   <>
//                     <input type="text" placeholder="Service Name" className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" />
//                     <input type="text" placeholder="Years of Experience" className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" />
//                     {/* <input type="text" placeholder="Availability" className="col-span-2 w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" /> */}
//                     {/* <input type="text" placeholder="Pricing Structure" className="col-span-2 w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" /> */}
//                     <input type="file"placeholder="Upload Aadhar Card" accept=".pdf, .jpg, .jpeg" className="col-span-2 w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1" />
//                     <input type="text" value="Service Provider" readOnly className="col-span-2 w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 px-2 py-1 bg-gray-200 dark:bg-gray-700 text-gray-500" />
//                   </>
//                 )}
                
//                 <div className="col-span-2 flex justify-center">
//                   <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full">
//                     Sign Up
//                   </button>
//                 </div>
                
//                 <div className="col-span-2 flex justify-center">
//                    {/* Sign In Button */}
//                    <p>Already have an account?</p>
//                    <button 
//                     className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full"
//                     onClick={() => {
//                       setSignUpPopup(false); // Close the Sign Up popup
//                       handleSignInPopup(true); // Open the Sign In popup
//                     }}
//                   >
//                     Sign In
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

// export default signUp;

// import React, { useState } from "react";
// import { IoCloseOutline } from "react-icons/io5";
// import EmailVerification from "./emailVerify";


// const SignUp = ({ signUpPopup, setSignUpPopup, handleSignInPopup }) => {
//   const [role, setRole] = useState("Society Member");
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [phone, setPhone] = useState("");
//   const [flatNumber, setFlatNumber] = useState("");
//   const [buildingNumber, setBuildingNumber] = useState("");
//   const [serviceName, setServiceName] = useState("");
//   const [experience, setExperience] = useState("");
//   const [aadharCard, setAadhaarCard] = useState(null);
//   const [showVerificationPopup, setShowVerificationPopup] = useState(false);
//   const [showEmailVerifyPopup, setShowEmailVerifyPopup] = useState(false);

// // const handleFileChange = (e) => {
// //   const file = e.target.files[0];
// //   setAadhaarCard(file); // Store the valid file
// //   };



//   const handleSignUp = async (e) => {
//     e.preventDefault();

//     if (role === "Service Provider" && !aadharCard) {
//       alert("Aadhaar Card is required for Service Providers!");
//       return;
//     }

//     const formData = new FormData();
//     formData.append("name", name);
//     formData.append("email", email);
//     formData.append("password", password);
//     formData.append("phone", phone);
//     formData.append("role", role);
    
//     if (role === "Service Provider") {
//       formData.append("serviceName", serviceName);
//       formData.append("experience", experience);
//       formData.append("aadharCard", aadharCard); // Only added when file exists
//     } else if (role === "Society Member") {
//       formData.append("flatNumber", flatNumber);
//       formData.append("buildingNumber", buildingNumber);
//     }
//     console.log("Sign Up button clicked!"); // Debugging log

//     // let requestBody = { name, email, password, phone, role };

//     // if (role === "Society Member") {
//     //   requestBody.flatNumber = flatNumber;
//     //   requestBody.buildingNumber = buildingNumber;
//     // } else if (role === "Service Provider") {
//     //   requestBody.serviceName = serviceName;
//     //   requestBody.experience = experience;

//     //   requestBody.aadharCard = aadharCard;

//     // }
//     //console.log("Request Payload:", requestBody); // Debugging log

//     try {
//     const response = await fetch("http://localhost:5000/api/auth/register", {
//       method: "POST",
//       //headers: { "Content-Type": "application/json" },
//       //body: JSON.stringify(requestBody),
//       body: formData, // Do NOT set Content-Type manually
//     });

//     const data = await response.json();
//     console.log("Server Response:", data);

//   //   
//   if (response.ok) {
//     //setSignUpPopup(false);
//     setShowVerificationPopup(true);
//     //setEmail(formData.email);
//   } else {
//     alert(data.message || "Registration failed");
//   }
// } catch (error) {
//   console.error("Error:", error);
//   alert("Something went wrong. Please try again later.");
// }
// };


//   return (
//     <>
//       {signUpPopup && !showVerificationPopup && (
//         <div className="popup">
//           <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
//             <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 shadow-md bg-gray-300 dark:bg-gray-900 rounded-md duration-200 w-[400px]">
//               <div className="flex items-center justify-between text-light dark:text-dark">
//                 <h1>Sign Up</h1>
//                 <IoCloseOutline
//                   className="text-2xl cursor-pointer"
//                   onClick={() => setSignUpPopup(false)}
//                 />
//               </div>

//               <div className="flex justify-center gap-4 mt-4 ">
//                 <button
//                   className={`px-4 py-1 rounded-full ${
//                     role === "Society Member" ? "bg-primary text-white" : "bg-gray-300 dark:bg-gray-700"
//                   }`}
//                   onClick={() => setRole("Society Member")}
//                 >
//                   Society Member
//                 </button>
//                 <button
//                   className={`px-4 py-1 rounded-full ${
//                     role === "Service Provider" ? "bg-primary text-white" : "bg-gray-300 dark:bg-gray-700"
//                   }`}
//                   onClick={() => setRole("Service Provider")}
//                 >
//                   Service Provider
//                 </button>
//               </div>

//               <div className="mt-4 grid grid-cols-2 gap-4 ">
//                 <input
//                   type="text"
//                   placeholder="Name"
//                   className="col-span-2 w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 bg-gray-900 px-2 py-1"
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                 />
//                 <input
//                   type="text"
//                   placeholder="Phone Number"
//                   className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 bg-gray-900 px-2 py-1"
//                   value={phone}
//                   onChange={(e) => setPhone(e.target.value)}
//                 />
//                 <input
//                   type="password"
//                   name="password"
//                   placeholder="Password"
//                   className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 bg-gray-900 px-2 py-1"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                 />
//                 <input
//                   type="email"
//                   placeholder="Email"
//                   className="col-span-2 w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 bg-gray-900 px-2 py-1"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                 />

                
                

//                 {role === "Society Member" ? (
//                   <>
//                     <input
//                       type="text"
//                       placeholder="Flat Number"
//                       className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 bg-gray-900 px-2 py-1"
//                       value={flatNumber}
//                       onChange={(e) => setFlatNumber(e.target.value)}
//                     />
//                     <input
//                       type="text"
//                       placeholder="Building Number"
//                       className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 bg-gray-900 px-2 py-1"
//                       value={buildingNumber}
//                       onChange={(e) => setBuildingNumber(e.target.value)}
//                     />
//                   </>
//                 ) : (
//                   <>
//                     <input
//                       type="text"
//                       placeholder="Service Name"
//                       className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 bg-gray-900 px-2 py-1"
//                       value={serviceName}
//                       onChange={(e) => setServiceName(e.target.value)}
//                     />
//                     <input
//                       type="text"
//                       placeholder="Years of Experience"
//                       className="w-full rounded border border-gray-300 dark:border-gray-500 dark:bg-gray-800 bg-gray-900 px-2 py-1"
//                       value={experience}
//                       onChange={(e) => setExperience(e.target.value)}
//                     />
//                     <h1 className="text-md font-semibold text-light dark:text-dark">Upload Aadhaar Card</h1>
//                     {/* <label className="block mt-2 text-sm text-gray-600">Upload Aadhaar (PDF or Image)</label> */}
//                     <p className="text-xs text-gray-500 text-light dark:text-dark">Max file size: 5MB</p>
//                     <input
//                       type="file"
//                       className="col-span-2 w-full border border-gray-500 rounded px-2 py-1"
//                       accept="image/*"
//                       onChange={(e) => setAadhaarCard(e.target.files[0])}

//                     />
//                   </>
//                 )}

//                 <div className="col-span-2 flex justify-center">
//                   <button
//                     className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full"
//                     onClick={handleSignUp}
//                   >
//                     Sign Up
//                   </button>
//                 </div>
//                 <div className="col-span-2 flex justify-center text-light dark:text-dark">
//                    {/* Sign In Button */}
//                   <p>Already have an account?</p>
//                    <button 
//                     className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-1 px-4 rounded-full"
//                     onClick={() => {
//                       setSignUpPopup(false); // Close the Sign Up popup
//                       handleSignInPopup(true); // Open the Sign In popup
//                     }}
//                   >
//                     Sign In
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {showVerificationPopup && (
//         <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm flex justify-center items-center">
//           <div className="p-6 shadow-md bg-white dark:bg-gray-900 rounded-md duration-200 w-[400px] text-center">
//             <h2 className="text-lg font-semibold">Verify Your Email</h2>
//             <p className="mt-2">A verification email has been sent to <strong>{email}</strong>. Please check your inbox and verify your account.</p>
//             <button
//               className="mt-4 bg-primary text-white py-1 px-4 rounded-full"
//               onClick={() => {
                
                
//                 setShowEmailVerifyPopup(true); // Show Email Verification popup'
//                 setShowVerificationPopup(false); // Close the verification popup
//                 //setSignUpPopup(false); // Close the Sign Up popup
//               }}
//             >
//               OK
//             </button>
//           </div>
//         </div>

//       )}
//   {showEmailVerifyPopup && (
//   <EmailVerification
//     showVerify={showEmailVerifyPopup}
//     setShowVerify={setShowEmailVerifyPopup}
//     setSignInPopup={handleSignInPopup} // Ensure it's correctly passed
//     email={email}
//   />
// )}

//     </>
//   );
// };

// export default SignUp;


import React, { useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import EmailVerification from "./emailVerify"; // Ensure this component is implemented

const SignUp = ({ signUpPopup, setSignUpPopup, handleSignInPopup }) => {
  const [role, setRole] = useState("Society Member");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [flatNumber, setFlatNumber] = useState("");
  const [buildingNumber, setBuildingNumber] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [experience, setExperience] = useState("");
  const [aadharCard, setAadhaarCard] = useState(null);
  const [showEmailVerifyPopup, setShowEmailVerifyPopup] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    

    if (role === "Service Provider" && !aadharCard) {
      alert("Aadhaar Card is required for Service Providers!");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("phone", phone);
    formData.append("role", role);

    if (role === "Service Provider") {
      formData.append("serviceName", serviceName);
      formData.append("experience", experience);
      formData.append("aadharCard", aadharCard);
    } else if (role === "Society Member") {
      formData.append("flatNumber", flatNumber);
      formData.append("buildingNumber", buildingNumber);
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      console.log("Server Response:", data);

      if (response.ok) {
        alert("Email sent successfully!");
        setShowEmailVerifyPopup(true);
        setSignUpPopup(false);
      } else {
        if (data.errors) {
          // Display all validation errors in a single alert
          alert(data.errors.map(err => err.msg).join("\n"));
        }
        else{
          alert(data.message || "Registration failed");
        }
        
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <>
      {signUpPopup && !showEmailVerifyPopup && (
        <div className="popup">
          <div className="h-screen w-screen fixed top-0 left-0 bg-black/50 z-50 backdrop-blur-sm">
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 shadow-md bg-gray-300 dark:bg-gray-900 rounded-md duration-200 w-[400px]">
              <div className="flex items-center justify-between text-light dark:text-dark">
                <h1>Sign Up</h1>
                <IoCloseOutline
                  className="text-2xl cursor-pointer"
                  onClick={() => setSignUpPopup(false)}
                />
              </div>

              <div className="flex justify-center gap-4 mt-4">
                <button
                  className={`px-4 py-1 rounded-full ${
                    role === "Society Member" ? "bg-primary text-white" : "bg-gray-300 dark:bg-gray-700"
                  }`}
                  onClick={() => setRole("Society Member")}
                >
                  Society Member
                </button>
                <button
                  className={`px-4 py-1 rounded-full ${
                    role === "Service Provider" ? "bg-primary text-white" : "bg-gray-300 dark:bg-gray-700"
                  }`}
                  onClick={() => setRole("Service Provider")}
                >
                  Service Provider
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <input type="text" placeholder="Name" className="col-span-2 w-full rounded border px-2 py-1 dark:bg-gray-900" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="text" placeholder="Phone Number" className="w-full rounded border px-2 py-1 dark:bg-gray-900" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <input type="password" placeholder="Password" className="w-full rounded border px-2 py-1 dark:bg-gray-900" value={password} onChange={(e) => setPassword(e.target.value)} />
                <input type="email" placeholder="Email" className="col-span-2 w-full rounded border px-2 py-1 dark:bg-gray-900" value={email} onChange={(e) => setEmail(e.target.value)} />

                {role === "Society Member" ? (
                  <>
                    <input type="text" placeholder="Flat Number" className="w-full rounded border px-2 py-1 dark:bg-gray-900" value={flatNumber} onChange={(e) => setFlatNumber(e.target.value)} />
                    <input type="text" placeholder="Building Number" className="w-full rounded border px-2 py-1 dark:bg-gray-900" value={buildingNumber} onChange={(e) => setBuildingNumber(e.target.value)} />
                  </>
                ) : (
                  <>
                    <input type="text" placeholder="Service Name" className="w-full rounded border px-2 py-1 dark:bg-gray-900" value={serviceName} onChange={(e) => setServiceName(e.target.value)} />
                    <input type="text" placeholder="Years of Experience" className="w-full rounded border px-2 py-1 dark:bg-gray-900" value={experience} onChange={(e) => setExperience(e.target.value)} />
                    <input type="file" className="col-span-2 w-full border rounded px-2 py-1 dark:bg-gray-900" accept="image/*" onChange={(e) => setAadhaarCard(e.target.files[0])} />
                  </>
                )}

                <div className="col-span-2 flex justify-center">
                  <button className="bg-gradient-to-r from-primary to-secondary text-white py-1 px-4 rounded-full" onClick={handleSignUp}>
                    Sign Up
                  </button>
                </div>

                <div className="col-span-2 flex justify-center text-light dark:text-dark">
                  <p>Already have an account?</p>
                  <button className="bg-gradient-to-r from-primary to-secondary text-white py-1 px-4 rounded-full ml-2" onClick={() => { setSignUpPopup(false); handleSignInPopup(true); }}>
                    Sign In
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showEmailVerifyPopup && (
        <EmailVerification
          showVerify={showEmailVerifyPopup}
          setShowVerify={setShowEmailVerifyPopup}
          setSignInPopup={handleSignInPopup}
          email={email}
        />
      )}
    </>
  );
};

export default SignUp;
