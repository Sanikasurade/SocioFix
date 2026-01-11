// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar/Navbar";
// import Hero from "./components/Hero/Hero";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import Banner from "./components/Banner/Banner";
// import Subscribe from "./components/Subscribe/Subscribe";
// import Footer from "./components/Footer/Footer";
// import Popup from "./components/Popup/signIn";
// import Popup2 from "./components/Popup/signUp";
// import ForgetPasswordPopup from "./components/Popup/forgetPass";
// import ResetPasswordPopup from "./components/Popup/resetPass";  // Import the component
// import Testimonials from "./pages/Testimonials";
// import Service1 from "./pages/Service1";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

// const App = () => {
//   const [signInPopup, setSignInPopup] = useState(false);
//   const [signUpPopup, setSignUpPopup] = useState(false);
//   const [forgetPass, setForgetPass] = useState(false);
//   const [resetPass, setResetPass] = useState(false);

//   const handleSignInPopup = () => setSignInPopup(!signInPopup);
//   //const handleSignUpPopup = () => setSignUpPopup(!signUpPopup);
//   //const handleForgetPass = () => setForgetPass(!forgetPass);

//   React.useEffect(() => {
//     AOS.init({ offset: 100, duration: 800, easing: "ease-in-sine", delay: 100 });
//     AOS.refresh();
//   }, []);

//   return (
//     <Router>
//       <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
//         <Navbar handleSignInPopup={handleSignInPopup} />
//         <Routes>
//           <Route
//             path="/"
//             element={
//               <>
//                 <Hero handleSignInPopup={handleSignInPopup} />
//                 <Banner />
//                 <Subscribe />
//                 <Testimonials />
//                 <Footer />
//               </>
//             }
//           />
//           <Route path="/about" element={<><About /><Footer /></>} />
//           <Route path="/contact" element={<><Contact /><Footer /></>} />
//           <Route path="/testimonials" element={<><Testimonials /><Footer /></>} />
//           <Route path="/service1" element={<><Service1 /><Footer /></>} />
//         </Routes>

//         {/* Popups */}
//         <Popup signInPopup={signInPopup} setSignInPopup={setSignInPopup} setSignUpPopup={setSignUpPopup} setForgetPass={setForgetPass} />
//         <Popup2 signUpPopup={signUpPopup} setSignUpPopup={setSignUpPopup} handleSignInPopup={setSignInPopup} />
//         <ForgetPasswordPopup forgetPass={forgetPass} setForgetPass={setForgetPass} setSignInPopup={setSignInPopup} setResetPass={setResetPass} />
//         <ResetPasswordPopup resetPass={resetPass} setResetPass={setResetPass} setSignInPopup={setSignInPopup} />
//       </div>
//     </Router>
    
//   );
// };

// export default App;



// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar/Navbar";
// import Hero from "./components/Hero/Hero";
// import AOS from "aos";
// import "aos/dist/aos.css";
// import Banner from "./components/Banner/Banner";
// import Subscribe from "./components/Subscribe/Subscribe";
// import Footer from "./components/Footer/Footer";
// import Popup from "./components/Popup/signIn";
// import Popup2 from "./components/Popup/signUp";
// import ForgetPasswordPopup from "./components/Popup/forgetPass";
// import OTPVerificationPopup from "./components/Popup/otpVerify";
// import ResetPasswordPopup from "./components/Popup/resetPass";  
// import Testimonials from "./pages/Testimonials";
// import Service1 from "./pages/Service1";
// import About from "./pages/About";
// import Contact from "./pages/Contact";

// const App = () => {
//   const [signInPopup, setSignInPopup] = useState(false);
//   const [signUpPopup, setSignUpPopup] = useState(false);
//   const [forgetPass, setForgetPass] = useState(false);
//   const [showVerify, setShowVerify] = useState(false);
//   const [resetPass, setResetPass] = useState(false);  
//   const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
//   const [userRole, setUserRole] = useState(localStorage.getItem("role") || "");
//   const [userEmail, setUserEmail] = useState(""); // Store user email

//   const handleSignInPopup = () => {
//     setSignInPopup(true);
//   }

//   // Function to open Forget Password popup
//   const handleForgetPassword = () => {
//     setForgetPass(true);
//     setSignInPopup(false); // Close sign-in popup if open
//   };



//   React.useEffect(() => {
//     AOS.init({ offset: 100, duration: 800, easing: "ease-in-sine", delay: 100 });
//     AOS.refresh();
//   }, []);

//   return (
//     <Router>
//       <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
//         <Navbar handleSignInPopup={handleSignInPopup} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn}  />
//         <Routes>
//           <Route
//             path="/"
//             element={
//               <>
//                 <Hero handleSignInPopup={handleSignInPopup} />
//                 <Banner />
//                 <Subscribe />
//                 <Testimonials />
//                 <Footer />
//               </>
//             }
//           />
//           <Route path="/about" element={<><About /><Footer /></>} />
//           <Route path="/contact" element={<><Contact /><Footer /></>} />
//           <Route path="/testimonials" element={<><Testimonials /><Footer /></>} />
//           <Route path="/service1" element={<><Service1 /><Footer /></>} />
//         </Routes>

//         {/* Popups */}
       
//           <Popup
//             signInPopup={signInPopup}
//             setSignInPopup={setSignInPopup}
//             setSignUpPopup={setSignUpPopup}
//             setForgetPass={handleForgetPassword}
//             setIsLoggedIn={setIsLoggedIn}
//           />
      
//         {/* <Popup signInPopup={signInPopup} setSignInPopup={setSignInPopup} setSignUpPopup={setSignUpPopup} setForgetPass={setForgetPass} /> */}
        
//           <Popup2 
//             signUpPopup={signUpPopup} 
//             setSignUpPopup={setSignUpPopup} 
//             handleSignInPopup={setSignInPopup}
//           />
        
//         {forgetPass && (
//           <ForgetPasswordPopup 
//             forgetPass={forgetPass} 
//             setForgetPass={setForgetPass} 
//             setShowVerify={setShowVerify} // ✅ Ensure this is correctly passed
//             setUserEmail={setUserEmail} 
//           />
//         )}


//         {showVerify && (
//           <OTPVerificationPopup 
//             showVerify={showVerify} 
//             setShowVerify={setShowVerify} 
//             setResetPass={setResetPass} 
//             userEmail={userEmail}
//           />
//         )}

//         {resetPass && (
//           <ResetPasswordPopup 
//             resetPass={resetPass} 
//             setResetPass={setResetPass} 
//             setSignInPopup={setSignInPopup}
//             userEmail={userEmail} // Pass email to reset password
//           />
//         )}
//       </div>
//     </Router>
//   );
// };

// export default App;


import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import AOS from "aos";
import "aos/dist/aos.css";
import Banner from "./components/Banner/Banner";
import Subscribe from "./components/Subscribe/Subscribe";
import Footer from "./components/Footer/Footer";
import Popup from "./components/Popup/signIn";
import Popup2 from "./components/Popup/signUp";
import ForgetPasswordPopup from "./components/Popup/forgetPass";
import OTPVerificationPopup from "./components/Popup/otpVerify";
import ResetPasswordPopup from "./components/Popup/resetPass";  
import Testimonials from "./pages/Testimonials";
import Electrician from "./pages/Electrician";
import Plumber from "./pages/Plumber";
import Handyman from "./pages/Handyman";
import CommonArea from "./pages/CommonArea";
import CommonAreaStatus from "./pages/CommonAreaStatus";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminRouter from "./admin/AdminRouter";
import AppointmentForm from "./pages/AppointmentForm";
import GiveFeedback from "./pages/GiveFeedback";
import PaymentPage from "./pages/PaymentPage"
import PaymentSuccess from "./pages/paymentSuccess";
import ProviderAppointments from "./pages/ProviderAppointments";

import ChatbotWidget from "./components/Chatbot/ChatbotWidget";


const App = () => {
  const [signInPopup, setSignInPopup] = useState(false);
  const [signUpPopup, setSignUpPopup] = useState(false);
  const [forgetPass, setForgetPass] = useState(false);
  const [showVerify, setShowVerify] = useState(false);
  const [resetPass, setResetPass] = useState(false);  
  const [isLoggedIn, setIsLoggedIn] = useState(!!sessionStorage.getItem("token"));
  const [userRole, setUserRole] = useState(sessionStorage.getItem("role") || "");
  const [userEmail, setUserEmail] = useState("");
  const [user, setUser] = useState(null);


  useEffect(() => {
    const token = sessionStorage.getItem("token");
    const role = sessionStorage.getItem("role");
    if (token) {
      setIsLoggedIn(true);
      setUserRole(role);
    }
  }, []);

  const handleSignInPopup = () => {
    setSignInPopup(true);
  };

  const handleForgetPassword = () => {
    setForgetPass(true);
    setSignInPopup(false);
  };

  useEffect(() => {
    AOS.init({ offset: 100, duration: 800, easing: "ease-in-sine", delay: 100 });
    AOS.refresh();
  }, []);

  return (
    <Router>
      <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
        <Navbar handleSignInPopup={handleSignInPopup} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
        <Routes>
          <Route path="/" element={<><Hero handleSignInPopup={handleSignInPopup} /><ChatbotWidget /><Banner /><Subscribe /><Testimonials /><Footer /></>} />
          <Route path="/about" element={<><About /><Footer /></>} />
          <Route path="/contact" element={<><Contact /><Footer /></>} />
          <Route path="/testimonials" element={<><Testimonials /><Footer /></>} />
          <Route path="/electrician" element={<><Electrician /><Footer /></>} />
          <Route path="/plumber" element={<><Plumber /><Footer /></>} />
          <Route path="/handyman" element={<><Handyman /><Footer /></>} />
          <Route path="/commonarea" element={<><CommonArea /><Footer /></>} />
          <Route path="/commonareastatus" element={<><CommonAreaStatus /><Footer /></>} />
          <Route path="/providerappointments" element={<><ProviderAppointments/><Footer /></>} />

          <Route
            path="/book-appointment"
            element={
              <>
                <AppointmentForm/>
                <Footer  /> {/* Include the Footer on Testimonials Page */}
              </>
            }
          />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route
            path="/giveFeedback"
            element={
              <>
                <GiveFeedback/>
                <Footer  /> {/* Include the Footer on Testimonials Page */}
              </>
            }
          />
           {/* <Route path="/admin" element={<><AdminRouter /><Footer /></>} /> */}
        </Routes>
       
        
          <AdminRouter />
        
        {/* <AdminRouter /> */}

        <Popup signInPopup={signInPopup} setSignInPopup={setSignInPopup} setSignUpPopup={setSignUpPopup} setForgetPass={handleForgetPassword} setIsLoggedIn={setIsLoggedIn} setUser={setUser}/>
        <Popup2 signUpPopup={signUpPopup} setSignUpPopup={setSignUpPopup} handleSignInPopup={setSignInPopup} />
        {forgetPass && <ForgetPasswordPopup forgetPass={forgetPass} setForgetPass={setForgetPass} setShowVerify={setShowVerify} setUserEmail={setUserEmail} setSignInPopup={setSignInPopup} />}
        {showVerify && <OTPVerificationPopup showVerify={showVerify} setShowVerify={setShowVerify} setResetPass={setResetPass} userEmail={userEmail} />}
        {resetPass && <ResetPasswordPopup resetPass={resetPass} setResetPass={setResetPass} setSignInPopup={setSignInPopup} userEmail={userEmail} />}
      </div>
    </Router>
  );
};


export default App;
