import React from "react";
import skillData from "./SkillData";
import { IoStarSharp } from "react-icons/io5";
import { MdOutlineWatchLater } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

function Skill() {
  return (
    <div className="container mx-auto mt-20 mb-10 px-4">
      {/* Title */}
      <div className="flex justify-center font-bold text-3xl mb-8 text-center">
        <h1>Transforming Skills for Tomorrow's Challenges</h1>
      </div>

      {/* Swiper */}
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        navigation
        slidesPerView={1}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        className="pb-10"
      >
        {skillData.map((skill, index) => (
          <SwiperSlide key={skill.id}>
            <div className="rounded-xl bg-white w-[280px] mx-auto shadow-md hover:shadow-lg transition-shadow duration-300">
              {/* Image */}
              <div className="p-2">
                <img
                  src={skill.image}
                  alt={skill.title}
                  className="rounded-lg w-full h-44 object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-2">
                {index === 0 && (
                  <div className="flex gap-2 my-2">
                    <span className="flex gap-1 text-yellow-500">
                      {[...Array(5)].map((_, i) => (
                        <IoStarSharp key={i} />
                      ))}
                    </span>
                    <span>{skill.reviews}</span>
                  </div>
                )}

                <h1 className="text-xl font-semibold mb-2">{skill.title}</h1>

                <div className="flex justify-between text-gray-400 border-b border-gray-300 pb-1 mb-2">
                  <h6 className="flex gap-1 items-center">
                    <MdOutlineWatchLater className="text-blue-500" />
                    {skill.duration}
                  </h6>
                  <h6>{skill.date}</h6>
                </div>

                <div className="flex justify-between font-semibold text-lg items-center">
                  <span className="flex gap-2 items-center">
                    <img
                      src={skill.instructorImage}
                      alt=""
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div className="flex gap-10 items-center">
                      <h4>{skill.instructor}</h4>
                      <h6 className="text-gray-500 text-sm">{skill.lessons}</h6>
                    </div>
                  </span>
                  <span className="text-blue-600">{skill.price}</span>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Courses Button */}
      <div className="flex justify-center my-10">
        <button className="bg-blue-500 hover:bg-[#0199F4] text-white rounded-full px-5 py-1 transition">
          More Courses
        </button>
      </div>
    </div>
  );
}

export default Skill;
