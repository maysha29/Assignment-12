import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Swal from "sweetalert2";

const ApproveClasses = () => {
  const token = localStorage.getItem("access-token");

  const { data: classes = [], refetch } = useQuery({
    queryKey: ["allClasses"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/classes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return res.data;
    },
  });

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await axios.patch(
        `http://localhost:3000/classes/${id}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.modifiedCount > 0) {
        Swal.fire("Updated!", `Class has been ${newStatus}`, "success");
        refetch();
      }
    } catch (error) {
      console.error("Status update failed:", error);
      Swal.fire("Error", "Failed to update class status", "error");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Approve or Reject Classes</h2>
      <div className="grid gap-4">
        {classes.map((cls) => (
          <div key={cls._id} className="border p-4 rounded shadow-md">
            <h3 className="text-xl font-bold">{cls.title}</h3>
            <p>Instructor: {cls.instructorName}</p>
            <p>Status: <span className="font-semibold">{cls.status}</span></p>

            <div className="mt-2 flex gap-2">
              <button
                onClick={() => handleStatusChange(cls._id, "approved")}
                className="bg-green-500 text-white px-3 py-1 rounded"
                disabled={cls.status === "approved"}
              >
                Approve
              </button>
              <button
                onClick={() => handleStatusChange(cls._id, "rejected")}
                className="bg-red-500 text-white px-3 py-1 rounded"
                disabled={cls.status === "rejected"}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApproveClasses;
