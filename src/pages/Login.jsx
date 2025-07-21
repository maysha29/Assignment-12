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

  
  // JWT Token fetch function
   const getJWTToken = async (email) => {
    try {
      const res = await fetch("http://localhost:3000/jwt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (data.token) {
        localStorage.setItem("access-token", data.token);
        console.log("Token saved:", data.token); // Debug
        return true;
      } else {
        return false;
      }
    } catch (error) {
      console.error("JWT Error:", error);
      return false;
    }
  };

 const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const user = result.user;

    const success = await getJWTToken(user.email); // Wait for token

    if (success) {
      Swal.fire("Success", "Logged in successfully!", "success");
      navigate("/"); //  Only navigate after token is stored
    } else {
      Swal.fire("Error", "Failed to get token", "error");
    }
  } catch (error) {
    Swal.fire("Error", error.message, "error");
  }
};

const handleGoogleLogin = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    const success = await getJWTToken(user.email); // Wait for token
    if (success) {
      Swal.fire("Success", "Logged in with Google!", "success");
      navigate("/"); // Navigate only after saving token
    } else {
      Swal.fire("Error", "Failed to get token", "error");
    }
  } catch (error) {
    Swal.fire("Error", error.message, "error");
  }
};


  
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-10">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-lg flex flex-col md:flex-row overflow-hidden text-[#112A46]">
        
        {/* Left Side - Illustration */}
        <div className="w-full md:w-1/2 bg-[#b9d3ec] p-6 sm:p-8 flex flex-col justify-center items-center">
          <div className="mb-4 text-center">
            <Lottie animationData={loginLottie} loop={true}></Lottie>
            <p className="text-lg sm:text-2xl font-bold text-center">
              Welcome back to{" "}
              <span className="text-[#112A46]">
                <Typewriter
                  words={["EduVerse"]}
                  loop={0}
                  cursor
                  cursorStyle="_"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1000}
                />
              </span>{" "}
              — your journey continues!!
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full md:w-1/2 bg-[#f5eeea] p-6 sm:p-10">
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
              <label className="block mb-1 text-base font-medium sm:text-lg">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border border-[#112A46] rounded-md px-4 py-2 text-[#112A46] text-base sm:text-lg focus:outline-none focus:ring-2"
                placeholder="Enter email"
                required
              />
            </div>
            <div>
              <label className="block mb-1 text-base font-medium sm:text-lg">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border border-[#112A46] rounded-md px-4 py-2 text-[#112A46] text-base sm:text-lg focus:outline-none focus:ring-2"
                placeholder="Enter password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#112A46] text-white font-semibold text-lg py-2 rounded-md hover:bg-[#0e1d30] transition"
            >
              Login
            </button>
          </form>

          <button
            onClick={handleGoogleLogin}
            className="w-full mt-4 bg-[#ACC8E5] text-[#112A46] font-semibold text-lg py-2 rounded-md hover:bg-[#cfe1f3] transition"
          >
            Login with Google
          </button>

          <div className="mt-4 flex flex-col sm:flex-row justify-between text-base space-y-2 font-medium sm:space-y-0">
            <Link to="/signup" className="hover:underline text-[#112A46]">
              Create Account
            </Link>
            <a href="#" className="hover:underline text-[#112A46]">
              Forgot Password?
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
