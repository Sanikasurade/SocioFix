import React from "react";
import { motion } from "framer-motion";
import Bg from "../assets/bg.jpg";
import electrician from "../assets/elec.jpg";
import plumber from "../assets/plumber.jpg";
import carpenter from "../assets/car.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 dark:bg-gray-900 dark:text-white transition-all duration-300">
      {/* Hero Section */}
      <div
        className="relative w-full h-80 bg-cover bg-center"
        style={{ backgroundImage: `url(${Bg})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold"
          >
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-lg mt-2 max-w-2xl"
          >
            Reliable and professional handyman services, making home maintenance
            hassle-free!
          </motion.p>
        </div>
      </div>

      {/* About Section */}
      <div className="container mx-auto py-12 px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="text-lg max-w-3xl mx-auto"
        >
          Welcome to{" "}
          <span className="text-blue-500 dark:text-blue-400 font-semibold">
            SocioFix
          </span>
          , your go-to handyman service provider! Whether it's plumbing,
          electrical work, carpentry, or general repairs, we bring expertise and
          reliability to every job.
        </motion.p>
      </div>

      {/* Services Section */}
      <div className="container mx-auto grid md:grid-cols-3 gap-8 px-6">
        {[
          { title: "Plumbing", src: plumber },
          { title: "Electrical Work", src: electrician },
          { title: "Carpentry", src: carpenter },
        ].map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.3, duration: 0.8 }}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg hover:scale-105 transition-transform"
          >
            <img
              src={service.src}
              alt={service.title}
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="text-xl font-semibold mt-3">{service.title}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default About;
