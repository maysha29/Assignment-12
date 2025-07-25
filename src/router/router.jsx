import { createBrowserRouter, RouterProvider } from "react-router";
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
import TeacherAddClass from "../Components/TeacherAddClass";
import AllClasses from "../pages/AllClasses";
import ClassDetails from "../pages/ClassDetails";
import ClassPayment from "../pages/ClassPayment";
import MyEnrollClasses from "../Student/MyEnrollClasses";
import FeedbackPage from "../Student/FeedbackPage";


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
        path: "All-classes",
        element: <AllClasses></AllClasses>,
      },
      {
        path: "class-details/:id",
        element: (
          <Private>
            <ClassDetails></ClassDetails>
          </Private>
        ),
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
          {
            path: "add-class",
            element: (
              <Private>
                <TeacherAddClass></TeacherAddClass>
              </Private>
            ),
          },
          {
      path: "student/my-enroll-classes",
      element: (
        <Private>
        <MyEnrollClasses></MyEnrollClasses>
        </Private>
      ),
    },
     {
      path: "student/feedback",
      element: (
        <Private>
          <FeedbackPage></FeedbackPage>
        </Private>
      ),
    },
          {
            path: "payment/:id",
            element: (
              <Private>
                <ClassPayment />
              </Private>
            ),
          },
          
        ],
      },
    ],
  },
]);
