import { Navigate, useLocation } from "react-router";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "../hooks/UseAuth";


const AdminRoute = ({ children }) => {
  const location = useLocation();
  const { user, loading } = useAuth();

  const { data: userInfo, isLoading: userLoading } = useQuery({
    queryKey: ["userInfo", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/users/${user.email}`);
      return res.data;
    },
  });

  if (loading || userLoading) 
  {
    return <p className="text-center mt-20 text-xl font-bold">Loading...</p>;
  }

  if (user && userInfo?.role === "admin") 
  {
    return children;
  }

  return <Navigate to="/" state={{ from: location }} replace />;
};

export default AdminRoute;
