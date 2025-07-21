import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Swal from "sweetalert2";
import useAuth from "../hooks/UseAuth";


const ClassPayment = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Fetch class details by ID
  const { data: classData, isLoading } = useQuery({
    queryKey: ["class-details", id],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3000/classes/${id}`);
      return res.data;
    },
  });

  const handlePayNow = async () => {
    try {
      // 1. Save payment info
      const paymentData = {
        classId: id,
        userEmail: user.email,
        amount: classData.price,
        paymentStatus: "success",
        date: new Date(),
      };
      await axios.post("http://localhost:3000/payments", paymentData);

      // 2. Save enrollment
      const enrollmentData = {
        classId: id,
        studentEmail: user.email,
        enrolledAt: new Date(),
      };
      await axios.post("http://localhost:3000/enrollments", enrollmentData);

      // 3. Increment class enrollment count
      await axios.patch(`http://localhost:3000/classes/enroll/${id}`);

      // 4. Redirect
      Swal.fire("Payment Successful!", "You are enrolled.", "success");
      navigate("/dashboard/my-enroll-classes");
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Payment failed or something went wrong", "error");
    }
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Class Payment</h2>
      <div className="border p-4 rounded">
        <h3 className="text-xl font-semibold">{classData.title}</h3>
        <p>Instructor: {classData.instructorName}</p>
        <p>Price: ৳{classData.price}</p>
        <p>Status: {classData.status}</p>
        <p>Available Seats: {classData.seats - (classData.enrolled || 0)}</p>
        <button
          onClick={handlePayNow}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Pay Now
        </button>
      </div>
    </div>
  );
};

export default ClassPayment;
