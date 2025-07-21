import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const AllClasses = () => {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    fetch("https://your-backend-url.com/classes?status=approved")
      .then(res => res.json())
      .then(data => setClasses(data))
      .catch(err => console.error("Error fetching classes:", err));
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {classes.map(cls => (
        <div key={cls._id} className="bg-white rounded-xl shadow p-4">
          <img src={cls.image} alt={cls.title} className="w-full h-48 object-cover rounded-lg mb-4" />
          <h2 className="text-xl font-bold">{cls.title}</h2>
          <p className="text-sm text-gray-600 mb-1">By: {cls.postedBy}</p>
          <p className="text-sm text-gray-500 mb-2">{cls.shortDescription}</p>
          <p className="text-sm">💰 Price: ${cls.price}</p>
          <p className="text-sm">👥 Enrolled: {cls.totalEnrolled || 0}</p>

          {/* Enroll button goes to class details */}
          <Link to={`/class-details/${cls._id}`}>
            <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
              Enroll
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default AllClasses;
