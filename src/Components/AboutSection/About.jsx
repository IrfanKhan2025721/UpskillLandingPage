import React, { useState } from "react";
import data from "./Data";

function About() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="flex flex-col md:flex-row items-center justify-between py-16 px-6 md:px-16 bg-gradient-to-r from-white to-blue-50">
      {/* Image */}
      <div className="relative w-full md:w-1/2 flex justify-center">
        <img
          src="src/assets/images/Image (3).png"
          alt="Speaker"
          className="rounded-3xl shadow-md w-[75%] max-w-sm object-cover"
        />

        {/* Text */}
        <div className="absolute bottom-5 right-[15rem] flex flex-col items-start">
          <img
            src="src\assets\images\Invited coma.png"
            alt="quote"
            className="w-8 h-8 mb-2 ml-4"
          />

          {/* White Card */}
          <div className="bg-white bg-opacity-95 rounded-2xl shadow-md p-4 w-60">
            <h3 className="font-semibold text-gray-800 text-lg">
              Said shah Ahmadi
            </h3>
            <p className="text-xs text-gray-600 font-medium mb-3">Co-Founder</p>
            <p className="text-xs text-gray-600 leading-snug">
              At{" "}
              <span className="font-semibold text-blue-600">
                Upskill Learning Center
              </span>
              , we are on a mission to transform Afghanistan’s next generation
              by developing the skills that shape the future.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="w-full md:w-1/2">
        <span className="text-black border border-blue-500 rounded-full py-1 px-2 font-medium text-sm uppercase tracking-wide">
          Who we are
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
          Learn More About Upskill Learning Center
        </h2>

        {/* Accordion Section */}
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="rounded-2xl shadow-sm bg-white">
              <button
                className="flex justify-between items-center w-full px-5 py-4 text-left text-gray-800 font-medium hover:text-blue-600"
                onClick={() => toggleAccordion(index)}
              >
                {item.question}
                <span className="text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-4 text-gray-600 text-sm md:text-base transition-all duration-300">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Learn More Button */}
        <div className="mt-8">
          <button className="bg-[#15A1F5] hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full transition">
            More About Us
          </button>
        </div>
      </div>
    </section>
  );
}

export default About;
