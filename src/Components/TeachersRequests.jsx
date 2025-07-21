/* eslint-disable no-unused-vars */
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-hot-toast";

const TeacherRequests = () => {
  const token = localStorage.getItem("access-token");

  const { data: users = [], refetch } = useQuery({
    queryKey: ["teacherRequests"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    },
  });

  const pendingRequests = users.filter(
    (user) => user.teacherStatus === "pending"
  );

  const handleAction = async (id, status) => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/users/teacher/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (res.data.modifiedCount > 0) {
        toast.success(`Request ${status}`);
        refetch();
      }
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">👩‍🏫 Teacher Requests</h2>
      {pendingRequests.length === 0 ? (
        <p>No pending teacher requests.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full border">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Photo</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingRequests.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <img
                      src={user.photo}
                      alt="User"
                      className="w-12 h-12 rounded-full"
                    />
                  </td>
                  <td className="space-x-2">
                    <button
                      className="bg-green-500 text-white px-3 py-1 rounded"
                      onClick={() => handleAction(user._id, "approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded"
                      onClick={() => handleAction(user._id, "rejected")}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TeacherRequests;
