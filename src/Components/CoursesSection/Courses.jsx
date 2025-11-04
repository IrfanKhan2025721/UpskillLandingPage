import React from "react";
import CourseData from "./CourseData";

function Courses() {
  return (
    <div className="container mx-auto">
      <div
        className="
        grid 
        grid-cols-1        
        md:grid-cols-6    
        gap-6
      "
      >
        {CourseData.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-3xl p-3 shadow-md hover:shadow-xl 
                       transition flex flex-col items-center text-center"
          >
            <div
              className="w-16 h-16 flex justify-center items-center 
                            rounded-full shadow-xl bg-white mb-5 overflow-hidden"
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-10 h-10 object-contain"
              />
            </div>

            <h2 className="text-sm font-semibold leading-tight break-words">
              {course.title}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
