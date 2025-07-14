import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import ErrorPage from "../pages/ErrorPage";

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
    ]
  },
]);