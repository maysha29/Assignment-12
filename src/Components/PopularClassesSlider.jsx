import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const PopularClassesSlider = ({ popularClasses }) => {
  // Check if the data is valid before rendering
  if (!Array.isArray(popularClasses) || popularClasses.length === 0) {
    return (
      <div className="text-center text-gray-500 my-10">
        <h2 className="text-3xl font-bold mb-4">🔥 Popular Classes</h2>
      </div>
    );
  }

  return (
    <div className="my-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-6">🔥 Popular Classes</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
      >
        {popularClasses.map((cls, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white rounded-2xl shadow-md overflow-hidden p-4">
              <img
                src={cls.image}
                alt={cls.title}
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <h3 className="text-xl font-semibold">{cls.title}</h3>
              <p className="text-gray-600 mb-2">{cls.shortDescription}</p>
              <div className="text-sm flex justify-between items-center">
                <span>👨‍🏫 {cls.teacher?.name}</span>
                <span>👥 {cls.totalEnrollment} enrolled</span>
              </div>
              <p className="mt-2 font-bold text-indigo-600 text-9xl">৳ {cls.price}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default PopularClassesSlider;
