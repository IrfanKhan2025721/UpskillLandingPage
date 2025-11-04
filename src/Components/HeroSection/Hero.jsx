import React from "react";

function Hero() {
  return (
    <div className="h-[90vh] relative flex items-center justify-center">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.pexels.com/photos/7972980/pexels-photo-7972980.jpeg')",
          clipPath:
            "polygon(50% 0%, 100% 0, 100% 35%, 100% 70%, 48% 80%, 0% 70%, 0% 35%, 0 0)",
        }}
      ></div>

      {/* Content */}
      <div className="relative text-center text-white px-4 z-10 mb-28">
        <h1 className="text-3xl md:text-5xl font-semibold leading-tight drop-shadow-lg">
          Empower Afghanistan's Smartest Minds
          <br /> Through Digital Skills
        </h1>

        {/* Search */}
        <div className="mt-16 w-full max-w-md mx-auto flex">
          <input
            type="text"
            placeholder="What do you want to learn?"
            className="w-full bg-white px-4 py-3 rounded-l-full outline-none text-black"
          />
          <button className="bg-[#0199F4] hover:bg-blue-700 text-white font-medium rounded-r-full px-6 py-2 whitespace-nowrap">
            Find Best Course
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
