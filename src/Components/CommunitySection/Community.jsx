import React from "react";

function Community() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center py-24 px-6 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <img
        src="src/assets/images/Image (2).png"
        alt="img1"
        className="absolute top-8 left-[18%] w-24 h-24 rounded-2xl object-cover hidden sm:block"
      />
      <img
        src="src/assets/images/Capture1.PNG"
        alt="img2"
        className="absolute bottom-8 left-[20%] w-28 h-28 rounded-2xl object-cover hidden md:block"
      />
      <img
        src="src/assets/images/productivity.avif"
        alt="img3"
        className="absolute top-8 right-[15%] w-28 h-28 rounded-2xl object-cover hidden md:block"
      />
      <img
        src="src/assets/images/pexels-a-darmel.jpg"
        alt="img4"
        className="absolute bottom-10 right-[20%] w-24 h-24 rounded-2xl object-cover hidden sm:block"
      />
      <img
        src="src/assets/images/Image (1).png"
        alt="img5"
        className="absolute top-1/2 left-[8%] w-24 h-24 rounded-2xl object-cover hidden lg:block transform -translate-y-1/2"
      />
      <img
        src="src/assets/images/istockphoto.jpg"
        alt="img6"
        className="absolute top-1/2 right-[5%] w-24 h-24 rounded-2xl object-cover hidden lg:block transform -translate-y-1/2"
      />

      {/* Center Content */}
      <div className="max-w-2xl z-10">
        <h2 className="text-lg md:text-xl font-medium text-gray-700 mb-2">
          Join our Afghan-led global learning community
        </h2>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-2">
          217,924+
        </h1>
        <p className="text-gray-600 mb-6 text-base md:text-lg">
          where ambition meets opportunity
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg text-sm md:text-base transition">
          Join Community 💬
        </button>
      </div>
    </section>
  );
}

export default Community;
