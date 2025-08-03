import React, { useEffect, useState } from "react";
import axios from "axios";

const StatsSection = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalClasses: 0,
    totalEnrollments: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      const [usersRes, classesRes, enrollmentsRes] = await Promise.all([
        axios.get("/api/stats/users"),
        axios.get("/api/stats/classes"),
        axios.get("/api/stats/enrollments"),
      ]);

      setStats({
        totalUsers: usersRes.data.totalUsers,
        totalClasses: classesRes.data.totalClasses,
        totalEnrollments: enrollmentsRes.data.totalEnrollments,
      });
    };

    fetchStats();
  }, []);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-gray-100 p-8 rounded-xl shadow-lg">
      {/* Left - Cards */}
      <div className="w-full md:w-1/2 grid grid-cols-1 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h2 className="text-2xl font-bold text-blue-600">{stats.totalUsers}</h2>
          <p className="text-gray-700 mt-2">Total Users</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h2 className="text-2xl font-bold text-green-600">{stats.totalClasses}</h2>
          <p className="text-gray-700 mt-2">Total Classes</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md text-center">
          <h2 className="text-2xl font-bold text-purple-600">{stats.totalEnrollments}</h2>
          <p className="text-gray-700 mt-2">Total Enrollments</p>
        </div>
      </div>

      {/* Right - Image */}
      <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-10 flex justify-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/1055/1055644.png"
          alt="Website stats illustration"
          className="w-80 h-auto object-contain"
        />
      </div>
    </div>
  );
};

export default StatsSection;
