import React from "react";
import { BsArrowUpRight } from "react-icons/bs";
import exData from "./ExData";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";

function Expertise() {
  return (
    <section className="w-full py-16 px-6 bg-gradient-to-r from-gray-50 to-white text-gray-900">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
          We Bring Expertise <br /> and Guidance for Talent
        </h1>
        <p className="text-gray-600 text-base md:text-lg">
          Led by experts working daily in technology, AI, and leadership —
          bringing real-world experience to every program.
        </p>
      </div>

      {/* Swiper */}
      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation
        className="max-w-6xl mx-auto"
      >
        {exData.map((card, index) => (
          <SwiperSlide key={index}>
            <div className="relative rounded-2xl overflow-hidden group h-[400px] cursor-pointer">
              {/* Background image */}
              <img
                src={card.image}
                alt={card.Name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

              {/* Text content */}
              <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                <h1 className="text-3xl font-semibold mb-2">{card.Name}</h1>
                <p className="text-sm text-gray-200 ">{card.info}</p>
                <span className="border border-white p-1 rounded-full inline-flex items-center justify-center mt-3 transition-transform duration-500 group-hover:rotate-45">
                  <BsArrowUpRight className="text-white text-sm" />
                </span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default Expertise;
