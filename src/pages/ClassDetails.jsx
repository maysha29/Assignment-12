import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

const ClassDetails = () => {
  const { id } = useParams();
  const [cls, setCls] = useState(null);

  useEffect(() => {
    fetch(`https://your-backend-url.com/classes/${id}`)
      .then(res => res.json())
      .then(data => setCls(data));
  }, [id]);

  if (!cls) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded shadow">
      <img src={cls.image} className="w-full h-64 object-cover mb-4 rounded" alt={cls.title} />
      <h2 className="text-3xl font-bold mb-2">{cls.title}</h2>
      <p className="text-gray-700 mb-2">By: {cls.postedBy}</p>
      <p className="mb-4">{cls.description}</p>
      <p>💰 Price: ${cls.price}</p>
      <p>👥 Enrolled: {cls.totalEnrolled || 0}</p>
      {/* Enroll Logic Here */}
      <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">Confirm Enroll</button>
    </div>
  );
};

export default ClassDetails;
