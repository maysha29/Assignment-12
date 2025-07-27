import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import axios from "axios";

import "swiper/css";
import "swiper/css/navigation";

const PopularClassesSlider = () => {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/popular-classes").then((res) => {
      setClasses(res.data);
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 text-center">Popular Classes</h2>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="!pb-10"
      >
        {classes.map((cls) => (
          <SwiperSlide key={cls._id} className="h-full">
            <div className="bg-white min-h-[420px] h-full flex flex-col rounded-2xl shadow-md overflow-hidden border hover:shadow-xl transition">
              <img
                src={cls.image}
                alt={cls.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="text-xl text-black font-semibold mb-1">{cls.title}</h3>

                <p className="text-sm text-gray-600 mb-2 line-clamp-3">
                  {cls.shortDescription || "No description available."}
                </p>

                <p className="text-gray-800 font-bold mb-1">$ {cls.price}</p>

                <div className="flex items-center gap-2 mt-auto">
                  <img
                    src={cls.teacher?.photoURL || "/default-teacher.png"}
                    alt={cls.teacher?.name || "Teacher"}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="text-sm">{cls.teacher?.name || "Unknown"}</span>
                </div>

                <p className="text-sm text-gray-500 mt-1">
                  Enrolled: {cls.totalEnrollment}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PopularClassesSlider;
