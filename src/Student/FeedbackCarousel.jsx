import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import axios from "axios";

import "swiper/css";
import "swiper/css/pagination";

const FeedbackCarousel = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/classes")
      .then((res) => {
        const classFeedbacks = res.data
          .filter((cls) => cls.feedbacks && cls.feedbacks.length > 0)
          .flatMap((cls) =>
            cls.feedbacks.map((fb, i) => ({
              ...fb,
              title: cls.title,
              image: `https://i.pravatar.cc/150?img=${i + 10}`
            }))
          );
        setFeedbacks(classFeedbacks);
      })
      .catch((err) => console.error("Error loading feedbacks:", err));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-8 text-white">
        What Students Say
      </h2>

      {feedbacks.length > 0 && (
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          pagination={{ clickable: true }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          modules={[Pagination, Autoplay]}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="mySwiper"
        >
          {feedbacks.map((fb, idx) => (
            <SwiperSlide key={idx}>
              <div className="h-[320px] w-full bg-white shadow-md rounded-lg p-6 text-center hover:shadow-xl transition flex flex-col justify-between">
                <div>
                  <img
                    src={fb.image}
                    alt={fb.name}
                    className="w-16 h-16 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-lg font-semibold text-gray-800">{fb.name}</h3>
                  <p className="text-sm text-indigo-500 italic mb-2">{fb.title}</p>
                  <p className="text-gray-600 text-sm line-clamp-3">“{fb.review}”</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
};

export default FeedbackCarousel;
