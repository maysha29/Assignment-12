import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import ErrorPage from "../pages/ErrorPage";
import LoginPage from "../pages/Login";
import SignUp from "../pages/SignUp";

export const router = createBrowserRouter([
  {
     path: "/",
    element:<RootLayout></RootLayout>,
    errorElement: <ErrorPage />,
    children:[
      {
        index:true,
        element:<Home></Home>
      },
      {
        path:'/login',
        element:<LoginPage></LoginPage>
      },
       {
        path:'/signup',
        element:<SignUp></SignUp>
      },
    ]
  },
]);