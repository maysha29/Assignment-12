/* eslint-disable no-unused-vars */
import React from "react";
import { Outlet, NavLink } from "react-router";
import useAuth from "../hooks/UseAuth";

const DashboardLayout = () => {
  const { user } = useAuth();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-4">
        <h2 className="text-xl font-bold mb-6">Dashboard</h2>
        <ul className="space-y-2">
          {/* Admin Routes */}
          <li>
            <NavLink
              to="/dashboard/manage-users"
              className={({ isActive }) =>
                isActive ? "text-yellow-300" : "text-white"
              }
            >
              Manage Users
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/approve-classes"
              className={({ isActive }) =>
                isActive ? "text-yellow-300" : "text-white"
              }
            >
              Approve Classes
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashboard/teacher-requests"
              className={({ isActive }) =>
                isActive ? "text-yellow-300" : "text-white"
              }
            >
              Teacher Requests
            </NavLink>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
