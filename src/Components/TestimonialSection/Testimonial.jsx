import React, { useState, useEffect } from "react";
import data from "./Data";
import { FaArrowLeft, FaArrowRight, FaQuoteLeft, FaStar } from "react-icons/fa";

function Testimonial() {
  const [current, setCurrent] = useState(0);

  const slidesPerView = 2;
  const totalSlides = Math.ceil(data.length / slidesPerView);

  const autoSlideDuration = 5000;

  const nextSlide = () => setCurrent((prev) => (prev + 1) % totalSlides);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      nextSlide();
    }, autoSlideDuration);

    return () => clearInterval(slideInterval);
  }, [totalSlides]);

  return (
    <div className="py-10 px-4">
      {/* Title */}
      <div className="flex items-center justify-center text-center mb-10">
        <div>
          <button className="bg-white text-black hover:bg-[#0199F4] hover:text-white border border-blue-400 rounded-full px-4 py-1 transition">
            Testimonials 🥳
          </button>
          <h1 className="text-3xl md:text-4xl font-bold mb-4 mt-2">
            What Our Students Say
          </h1>
        </div>
      </div>

      {/* Slider */}
      <div className="relative max-w-6xl mx-auto overflow-hidden">
        <div
          className="flex transition-transform duration-700"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {Array.from({ length: totalSlides }).map((_, groupIndex) => {
            const start = groupIndex * slidesPerView;
            const visibleCards = data.slice(start, start + slidesPerView);

            return (
              <div
                key={groupIndex}
                className="min-w-full flex flex-col md:flex-row gap-8 justify-center"
              >
                {visibleCards.map((testData, index) => (
                  <div key={index}>
                    {/* Card */}
                    <div className="flex flex-col sm:flex-row items-center rounded-2xl overflow-hidden bg-white shadow-md w-full md:w-[28rem] lg:w-[32rem]">
                      {/* Text Section */}
                      <div className="flex-1 p-4 text-center sm:text-left">
                        <div className="flex justify-between items-start p-1">
                          <FaQuoteLeft className="text-xl text-gray-400" />

                          <div className="flex gap-1 text-blue-500">
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                            <FaStar />
                          </div>
                        </div>
                        <h1 className="text-lg font-semibold">
                          {testData.Name}
                        </h1>
                        <h4 className="text-gray-500">{testData.job}</h4>
                        <p className="text-gray-600 text-sm mt-2">
                          {testData.description}
                        </p>
                      </div>

                      {/* Image */}
                      <div className="w-full sm:w-[200px] flex-shrink-0">
                        <img
                          src={testData.image}
                          alt={testData.Name}
                          className="w-full h-46 object-cover "
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Progress Line */}
        <div className="mt-6 relative h-[2px] bg-gray-200 w-1/2 mx-auto rounded">
          <div
            className="absolute h-[2px] bg-black transition-all duration-700"
            style={{
              width: `${100 / totalSlides}%`,
              transform: `translateX(${current * (100 / totalSlides)}%)`,
            }}
          ></div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={prevSlide}
            className="p-3 bg-white shadow-sm border rounded-full hover:bg-gray-100 transition"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={nextSlide}
            className="p-3 bg-blue-500 text-white shadow-sm rounded-full hover:bg-blue-600 transition"
          >
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Testimonial;
