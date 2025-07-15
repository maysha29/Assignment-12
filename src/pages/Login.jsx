import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../firebase/firebase.config";
import Lottie from "lottie-react";
import loginLottie from "../assets/lotties/login.json";
import { Typewriter } from "react-simple-typewriter";
import Swal from "sweetalert2";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      Swal.fire("Success", "Logged in successfully!", "success");
      navigate("/");
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      Swal.fire("Success", "Logged in with Google!", "success");
      navigate("/");
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1A1A2E] px-4 pt-10">
      <div className="w-full max-w-4xl bg-[#0F3460] rounded-3xl shadow-lg flex flex-col md:flex-row overflow-hidden text-white">
        {/* Left Side - Illustration */}
        <div className="w-full md:w-1/2 bg-[#16213E] p-6 sm:p-8 flex flex-col justify-center items-center">
          <div className="mb-4 text-center">
            <Lottie animationData={loginLottie} loop={true}></Lottie>
            <p className="text-lg sm:text-2xl font-bold text-center">
              Welcome back to{" "}
              <span className="text-[#D4A373]">
                <Typewriter
                  words={["Vista Haven"]}
                  loop={0}
                  cursor
                  cursorStyle="_"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </span>{" "}
              your next perfect stay is waiting
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full md:w-1/2 p-6 sm:p-10">
          <div className="mb-6">
            <span className="text-lg sm:text-2xl font-semibold">
              Welcome back
            </span>
            <h2 className="text-xl sm:text-4xl font-bold mt-2">
              Login to your account
            </h2>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="block mb-1 text-base sm:text-lg">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border border-white rounded-md px-4 py-2 text-white text-base sm:text-lg focus:outline-none focus:ring-2"
                placeholder="Enter email"
                required
              />
            </div>
            <div>
              <label className="block mb-1 text-base sm:text-lg">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border border-white rounded-md px-4 py-2 text-white text-base sm:text-lg focus:outline-none focus:ring-2"
                placeholder="Enter password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#D4A373] text-[#1A1A2E] font-semibold text-lg py-2 rounded-md  hover:text-white hover:bg-[#e2b489] transition"
            >
              Login
            </button>
          </form>

          <button
            onClick={handleGoogleLogin}
            className="w-full mt-4 bg-white text-[#1A1A2E] font-semibold text-lg py-2 rounded-md hover:bg-gray-100 transition"
          >
            Login with Google
          </button>

          <div className="mt-4 flex flex-col sm:flex-row justify-between text-base space-y-2 sm:space-y-0">
            <Link to="/signup" className="hover:underline text-white">
              Create Account
            </Link>
            <a href="#" className="hover:underline text-white">
              Forgot Password?
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
