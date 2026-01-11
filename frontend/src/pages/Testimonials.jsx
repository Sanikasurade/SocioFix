import React from "react";
import Slider from "react-slick";
import p1 from "../assets/p1.jpg";
import p2 from "../assets/p2.jpg";
import p3 from "../assets/p3.jpg";
import p4 from "../assets/p4.jpg";
import p5 from "../assets/p5.jpg";
import p6 from "../assets/p6.png";

const TestimonialData = [
  {
    id: 1,
    name: "Ashwini Korde",
    text: "The service was outstanding! The plumber arrived on time and fixed my issue quickly. Highly recommended!",
    img: p1,
  },
  {
    id: 2,
    name: "Srushti Kange",
    text: "Exceptional service! The electrician was professional and solved the issue without any hassle. Would definitely use the service again.",
    img: p5,
  },
  {
    id: 3,
    name: "Shweta Patil",
    text: "I’ve tried many services before, but this one stands out! The handyman was skilled and very efficient.",
    img: p3,
  },
  {
    id: 4,
    name: "Arnav Roy",
    text: "Reliable and affordable! The carpentry work was done to perfection. I’m very satisfied with the outcome.",
    img: p2,
  },
  {
    id: 5,
    name: "Rohan Singh",
    text: "From booking to completion, the process was seamless. The team is professional and trustworthy. Highly impressed!",
    img: p4,
  },
  {
    id: 6,
    name: "Sanika Surade",
    text: "I had a great experience with the service. The handyman was punctual and did an excellent job fixing my door.",
    img: p6,
  },
];

const Testimonials = () => {
  var settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="py-10 mb-10 text-light dark:text-dark">
      <div className="container">
        {/* header section */}
        <div className="text-center  mb-10 max-w-[600px] mx-auto">
          <p data-aos="fade-up" className="text-sm text-primary">
            What our customers are saying
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Testimonials
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            "Hear from Our Satisfied Clients why they Love Our Services!"
          </p>
        </div>

        {/* Testimonial cards */}
        <div data-aos="zoom-in">
          <Slider {...settings}>
            {TestimonialData.map((data) => (
              <div className="my-6">
                <div
                  key={data.id}
                  className="flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl dark:bg-slate-600  bg-primary/10 relative"
                >
                  <div className="mb-4">
                    <img
                      src={data.img}
                      alt=""
                      className="rounded-full w-20 h-20"
                    />
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <div className="space-y-3">
                      <p className="text-xs dark:text-slate-300 text-gray-500">
                        {data.text}
                      </p>
                      <h1 className="text-xl font-bold dark:text-slate-300 text-black/80 dark:text-light">
                        {data.name}
                      </h1>
                    </div>
                  </div>
                  <p className="text-black/20  text-9xl font-serif absolute top-0 right-0"></p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
