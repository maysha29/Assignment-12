import React, { useEffect, useState } from "react";
import axios from "axios";

const BecomeInstructor = () => {
  const [teacherCount, setTeacherCount] = useState(0);

  useEffect(() => {
    axios.get("/api/stats/teachers").then((res) => {
      setTeacherCount(res.data.totalTeachers);
    });
  }, []);

  return (
    <section className="bg-white py-12 px-4 md:px-20">
      <div className="grid md:grid-cols-2 items-center gap-10">
        {/* Left: Image */}
        <div className="flex justify-center">
          <img
            src="teacher.jpg" // Or use any of your teacher photoURLs
            alt="Instructor"
            className="rounded-xl w-72 md:w-96 shadow-lg"
          />
        </div>

        {/* Right: Text */}
        <div>
          <h2 className="text-3xl text-black md:text-4xl font-bold mb-4">
            Become an Instructor
          </h2>
          <p className="text-gray-600 mb-3">
            <strong>{teacherCount}</strong> teachers have already joined our platform!
          </p>
          <p className="text-gray-600 mb-6">
            Share your skills and inspire thousands of students. Start teaching today and make an impact.
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition">
            Start Teaching Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default BecomeInstructor;
