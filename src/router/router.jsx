import {
  createBrowserRouter,
  RouterProvider,
} from "react-router"; 
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import ErrorPage from "../pages/ErrorPage";
import LoginPage from "../pages/Login";
import SignUp from "../pages/SignUp";
import ManageUsers from "../Components/ManageUsers";
import AdminRoute from "./AdminRoute";
import ApproveClasses from "../Components/ApproveClasses";
import TeacherRequests from "../Components/TeachersRequests";
import DashLayout from "../layouts/DashLayout"; 
import Private from "../layouts/Private";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "signup",
        element: <SignUp />,
      },
      {
        path: "dashboard",
        element: (
          <Private>
            <DashLayout></DashLayout>
          </Private>
        ),
        children: [
          {
            path: "manage-users",
            element: (
              <AdminRoute>
                <ManageUsers />
              </AdminRoute>
            ),
          },
          {
            path: "approve-classes",
            element: (
              <AdminRoute>
                <ApproveClasses />
              </AdminRoute>
            ),
          },
          {
            path: "teacher-requests",
            element: (
              <AdminRoute>
                <TeacherRequests />
              </AdminRoute>
            ),
          },
        ],
      },
    ],
  },
]);
