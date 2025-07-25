import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { Link } from "react-router";

const ClassDetails = () => {
  const { id } = useParams();
  const [cls, setCls] = useState(null);

  useEffect(() => {
  fetch(`http://localhost:3000/classes/${id}`) 
      .then(res => res.json())
      .then(data => setCls(data));
  }, [id]);

  if (!cls) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white rounded shadow">
      <img src={cls.image} className="w-full h-64 object-cover mb-4 rounded" alt={cls.title} />
      <h2 className="text-3xl text-black font-bold mb-2">{cls.title}</h2>
      <p className="text-gray-700 mb-2">By:{cls.teacher?.name || "Unknown"}</p>
      <p className="text-black mb-4">{cls.description}</p>
      <p className="text-black">💰 Price: ${cls.price}</p>
      <p className="text-black ">👥 Enrolled:{cls.totalEnrollment || 0}</p>
      {/* Enroll Logic Here */}
      <Link  to={`/dashboard/payment/${id}`}
       className="inline-block mt-4 bg-[#112A46] text-white px-6 py-2 rounded">Pay</Link>
    </div>
  );
};

export default ClassDetails;
