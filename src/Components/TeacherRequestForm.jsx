import { useState } from "react";
import Swal from "sweetalert2";

const TeacherRequestForm = ({ userEmail }) => {  // pass userEmail as prop or get from context
  const [title, setTitle] = useState("");
  const [experience, setExperience] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userEmail) {
      Swal.fire("Error", "You must be logged in to submit a request.", "error");
      return;
    }

    const requestData = {
      email: userEmail,  // add user email here
      title,
      experience,
      category,
      status: "pending",
    };

    const res = await fetch("http://localhost:3000/teacher-requests", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestData),
    });

    const data = await res.json();
    if (data.insertedId) {
      Swal.fire("Success!", "Your request has been submitted.", "success");
      setTitle("");
      setExperience("");
      setCategory("");
    } else {
      Swal.fire("Error", "Failed to submit request.", "error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="border p-2 w-full"
      />
      <input
        type="text"
        placeholder="Experience (e.g. 3 years)"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        required
        className="border p-2 w-full"
      />
      <input
        type="text"
        placeholder="Category (e.g. Web Development)"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
        className="border p-2 w-full"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit Request
      </button>
    </form>
  );
};

export default TeacherRequestForm;
