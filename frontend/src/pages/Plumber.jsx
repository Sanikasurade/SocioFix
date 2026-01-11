// import React from "react";
// import AOS from "aos";
// import { useNavigate } from "react-router-dom"; // Import useNavigate
// import "aos/dist/aos.css";

// // Sample plumber service provider data
// const PlumberProviders = [
//   {
//     id: 1,
//     name: "Sarah Smith",
//     service: "Plumber",
//     address: "456 Elm Street, Los Angeles, CA",
//     contact: "+1 987 654 321",
//     email: "sarah@gmail.com",
//     img: "https://via.placeholder.com/100",
//   },
//   {
//     id: 2,
//     name: "James Wilson",
//     service: "Plumber",
//     address: "789 Maple Street, Boston, MA",
//     contact: "+1 345 678 901",
//     email: "james@gmail.com",
//     img: "https://via.placeholder.com/100",
//   },
//   {
//     id: 3,
//     name: "Olivia Brown",
//     service: "Plumber",
//     address: "123 Oak Drive, Seattle, WA",
//     contact: "+1 654 321 987",
//     email: "olivia@gmail.com",
//     // img: "https://via.placeholder.com/100",
//   },
// ];

// const PlumberList = () => {
//   const navigate = useNavigate(); // Inside the PlumberList component

//   // Function to handle "Book Now" click
//   const handleBookNow = (provider) => {
//     navigate("/book-appointment", { state: { provider } });
//   };
//   const handleFeedback = (provider) => {
//     navigate("/giveFeedback", { state: { provider } });
//   };
//   React.useEffect(() => {
//     AOS.init({ duration: 800 });
//   }, []);

//   return (
//     <div className="py-10 bg-gray-50 dark:bg-gray-900">
//       <div className="container mx-auto px-6">
//         {/* Section Header */}
//         <div className="text-center mb-10 max-w-[600px] mx-auto">
//           <p data-aos="fade-up" className="text-sm text-primary font-semibold">
//             Our Trusted Plumbers
//           </p>
//           <h1 data-aos="fade-up" className="text-3xl font-bold">
//             Find a Plumber
//           </h1>
//           <p data-aos="fade-up" className="text-xs text-gray-400">
//             Choose from our verified and professional plumbers.
//           </p>
//         </div>

//         {/* Service Provider Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {PlumberProviders.map((provider) => (
//             <div
//               key={provider.id}
//               data-aos="zoom-in"
//               className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden transition transform hover:scale-105"
//             >
//               <div className="p-6 flex items-center space-x-4">
//                 {/* <img
//                   src={provider.img}
//                   alt={provider.name}
//                   className="w-16 h-16 rounded-full object-cover"
//                 /> */}
//                 <div>
//                   <h2 className="text-xl font-semibold">{provider.name}</h2>
//                   <p className="text-sm text-primary font-medium">
//                     {provider.service}
//                   </p>
//                 </div>
//               </div>
//               <div className="px-6 pb-6 space-y-2 text-gray-600 dark:text-gray-300">
//                 <p className="text-sm">
//                   📍 <span className="font-medium">{provider.address}</span>
//                 </p>
//                 <p className="text-sm">
//                   📞 <span className="font-medium">{provider.contact}</span>
//                 </p>
//                 <p className="text-sm">
//                   📧 <span className="font-medium">{provider.email}</span>
//                 </p>
//                 <button
//                   onClick={() => handleBookNow(provider)} // Pass provider details
//                   className="mt-3 bg-primary text-white py-2 px-4 rounded-full w-full hover:bg-secondary transition"
//                 >
//                   Book Now
//                 </button>
//                 <button className="mt-3 bg-primary text-white py-2 px-4 rounded-full   w-full hover:bg-secondary transition" onClick={() => handleFeedback(provider)}>
//                   Give Feedback
//                 </button>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PlumberList;

import React, { useEffect, useState } from "react";
import AOS from "aos";
import { useNavigate } from "react-router-dom";
import "aos/dist/aos.css";

const PlumberList = () => {
  const navigate = useNavigate();
  const [plumbers, setPlumbers] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 800 });

    // Fetch Plumber Data
    const fetchPlumbers = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/service/plumbers");
        const data = await response.json();
        setPlumbers(data);
      } catch (error) {
        console.error("Error fetching plumbers:", error);
      }
    };

    fetchPlumbers();
  }, []);

  const handleBookNow = (provider) => {
    console.log("Selected Provider:", provider); // Debugging log
    navigate("/book-appointment", { state: { provider } });
  };

  const handleFeedback = (provider) => {
    navigate("/giveFeedback", { state: { provider } });
  };

  return (
    <div className="py-10 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary font-semibold">
            Our Trusted Plumbers
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Find a Plumber
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Choose from our verified and professional plumbers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plumbers.map((provider) => (
            <div
              key={provider._id}
              data-aos="zoom-in"
              className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden transition transform hover:scale-105"
            >
              <div className="p-6 flex items-center space-x-4">
                {/* <img
                  src={provider.img || "https://via.placeholder.com/100"}
                  alt={provider.name}
                  className="w-16 h-16 rounded-full object-cover"
                /> */}
                <div>
                  <h2 className="text-xl font-semibold">{provider.name}</h2>
                  <p className="text-sm text-primary font-medium">
                    {provider.serviceName}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 space-y-2 text-gray-600 dark:text-gray-300">
                {/* <p className="text-sm">
                  📍 <span className="font-medium">{provider.address}</span>
                </p> */}
                <p className="text-sm">
                  📞 <span className="font-medium">{provider.phone}</span>
                </p>
                <p className="text-sm">
                  📧 <span className="font-medium">{provider.email}</span>
                </p>
                <button
                  onClick={() => handleBookNow(provider)}
                  className="mt-3 bg-primary text-white py-2 px-4 rounded-full w-full hover:bg-secondary transition"
                >
                  Book Now
                </button>
                <button
                  onClick={() => handleFeedback(provider)}
                  className="mt-3 bg-primary text-white py-2 px-4 rounded-full w-full hover:bg-secondary transition"
                >
                  Give Feedback
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlumberList;
