import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "../hooks/UseAuth";
import Swal from "sweetalert2";

const FeedbackPage = () => {
  const { user } = useAuth();
  const [feedbacks, setFeedbacks] = useState({});

  // ✅ Fetch enrolled classes by user._id
  const {
    data: classes = [],
    isLoading,
    error,        // ✅ Added
    refetch       // ✅ Added
  } = useQuery({
    queryKey: ["enrolledClasses", user._id],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3000/api/enrollments?id=${user._id}`);
      return res.data;
    },
    enabled: !!user?._id, // ⛑️ Prevents running query before user is available
  });

  const handleFeedbackChange = (id, text) => {
    setFeedbacks({ ...feedbacks, [id]: text });
  };

  const handleSubmit = async (classId) => {
  const feedback = feedbacks[classId];
  if (!feedback) {
    return Swal.fire("Warning", "Please enter feedback before submitting", "warning");
  }

  try {
    const res = await axios.post(`http://localhost:3000/api/feedbacks`, {
      userId: user._id,
      classId,
      feedback,
    });

    if (res.data.insertedId || res.data.success) {
      Swal.fire("Success", "Feedback submitted successfully!", "success");
      setFeedbacks({ ...feedbacks, [classId]: "" });
      refetch(); // Optional: refresh data
    }
  } catch {
    Swal.fire("Error", "Something went wrong while submitting feedback.", "error");
  }
};


  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Failed to load classes.</p>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Submit Feedback</h2>
      <div className="space-y-6">
        {classes.map((cls) => (
          <div key={cls._id} className="p-4 border rounded shadow">
            <h3 className="text-lg font-semibold">{cls.title}</h3>
            <textarea
              className="mt-2 w-full p-2 border rounded"
              rows={3}
              placeholder="Write your feedback here..."
              value={feedbacks[cls._id] || ""}
              onChange={(e) => handleFeedbackChange(cls._id, e.target.value)}
            />
            <button
              onClick={() => handleSubmit(cls._id)}
              className="mt-2 btn btn-primary"
            >
              Submit Feedback
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackPage;
