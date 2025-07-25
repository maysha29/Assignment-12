import { useQuery } from "@tanstack/react-query";
import useAuth from "../hooks/UseAuth";
import axios from "axios";

const MyEnrollClasses = () => {
  const { user } = useAuth();

  const { data: classes = [], isLoading, error } = useQuery({
    enabled: !!user?._id, // waits for user._id to be available
    queryKey: ["enrolledClasses", user._id],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3000/api/enrollments?id=${user._id}`);
      return res.data;
    },
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Failed to load enrolled classes.</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">My Enrolled Classes</h2>

      {classes.length === 0 ? (
        <p>No enrolled classes found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {classes.map((cls) => (
            <div key={cls._id} className="p-4 border rounded shadow">
              <img
                src={cls.image || "https://via.placeholder.com/400x200"}
                alt={cls.title || "Class"}
                className="h-40 w-full object-cover mb-2 rounded"
              />
              <h3 className="text-lg font-semibold">{cls.title || "Untitled Class"}</h3>
              <p>Teacher: {cls.teacherName || "Unknown"}</p>
              <button className="mt-2 btn btn-primary">Continue Class</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyEnrollClasses;
