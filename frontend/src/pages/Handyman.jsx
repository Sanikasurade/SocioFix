import React, { useEffect, useState } from "react";
import AOS from "aos";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "aos/dist/aos.css";

const HandymanList = () => {
  const navigate = useNavigate();
    const [handymans, setHandymans] = useState([]);
  
    useEffect(() => {
      AOS.init({ duration: 800 });
  
      // Fetch Plumber Data
      const fetchHandymans = async () => {
        try {
          const response = await fetch("http://localhost:5000/api/service/handymans");
          const data = await response.json();
          setHandymans(data);
        } catch (error) {
          console.error("Error fetching handymans:", error);
        }
      };
  
      fetchHandymans();
    }, []);
  
    const handleBookNow = (provider) => {
      navigate("/book-appointment", { state: { provider } });
    };
  
    const handleFeedback = (provider) => {
      navigate("/giveFeedback", { state: { provider } });
    };

  // React.useEffect(() => {
  //   AOS.init({ duration: 800 });
  // }, []);

  return (
    <div className="py-10 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary font-semibold">
            Our Trusted Handymen
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Find a Handyman
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Choose from our verified and professional handymen.
          </p>
        </div>

        {/* Service Provider Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {handymans.map((provider) => (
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

export default HandymanList;
