import React from 'react';
import { Link, useNavigate } from "react-router";
import Swal from 'sweetalert2';
import { auth, googleProvider } from '../firebase/firebase.config';
import { Typewriter } from 'react-simple-typewriter';
import Lottie from "lottie-react";
import SignUpLottie from '../assets/lotties/signup.json'
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup } from 'firebase/auth';

const SignUp = () => {
  const navigate = useNavigate();

  //  JWT Token fetch function
  const getJWTToken = (email) => {
    fetch("http://localhost:3000/jwt", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    })
      .then(res => res.json())
      .then(data => {
        localStorage.setItem("access-token", data.token);
      })
      .catch(error => {
        console.error("JWT Error:", error);
      });
  };

  // Save user to MongoDB
  const saveUserToDB = (name, email, photo) => {
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, photo }),
    })
      .then(res => res.json())
      .then(() => {
        console.log("User saved to DB");
      })
      .catch(err => {
        console.error("DB save error:", err);
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const email = e.target.email.value.trim();
    const photo = e.target.photo.value.trim();
    const password = e.target.password.value;

    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const isLongEnough = password.length >= 6;

    if (!hasUpper || !hasLower || !isLongEnough) {
      let message = '';
      if (!hasUpper) message += 'Password must contain at least one uppercase letter.\n';
      if (!hasLower) message += 'Password must contain at least one lowercase letter.\n';
      if (!isLongEnough) message += 'Password must be at least 6 characters long.';

      Swal.fire({ icon: 'error', title: 'Invalid Password', text: message });
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, {
        displayName: name,
        photoURL: photo,
      });

      // Save to MongoDB
      saveUserToDB(name, email, photo);

      // Get JWT
      getJWTToken(email);

      Swal.fire({ icon: 'success', title: 'Success!', text: 'Account created successfully!' });
      navigate("/");
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'Registration Failed', text: error.message });
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Save to MongoDB
      saveUserToDB(user.displayName, user.email, user.photoURL);

      // Get JWT
      getJWTToken(user.email);

      Swal.fire({ icon: 'success', title: 'Signed in with Google!' });
      navigate("/");
    } catch (error) {
      Swal.fire({ icon: 'error', title: 'Google Sign-In Failed', text: error.message });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-10">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-lg flex flex-col md:flex-row overflow-hidden text-[#112A46]">
        
        {/* Left Side */}
        <div className="w-full md:w-1/2 bg-[#b8d8f7] p-6 md:p-8 flex flex-col justify-center items-center">
          <Lottie animationData={SignUpLottie} loop={true}></Lottie>
          <p className="text-xl sm:text-xl md:text-2xl font-bold text-center mt-4">
            Create your <span className="text-[#112A46]">
              <Typewriter
                words={['EduVerse']}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={1000}
              />
            </span> account and start your learning journey.
          </p>
        </div>

        {/* Right Side */}
        <div className="w-full md:w-1/2 bg-[#f5eeea] p-6 md:p-10">
          <div className="mb-6">
            <span className="text-lg font-semibold">Hello there!</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">Create your account</h2>
          </div>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block mb-1 font-medium text-lg">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                className="w-full bg-transparent border border-[#112A46] rounded-md px-4 py-3 text-[#112A46] text-lg focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label htmlFor="email" className="block mb-1 font-medium text-lg">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full bg-transparent border border-[#112A46] rounded-md px-4 py-3 text-[#112A46] text-lg focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label htmlFor="photo" className="block mb-1 font-medium text-lg">Photo URL</label>
              <input
                type="text"
                name="photo"
                placeholder="Paste profile photo URL"
                className="w-full bg-transparent border border-[#112A46] rounded-md px-4 py-3 text-[#112A46] text-lg focus:outline-none focus:ring-2"
              />
            </div>
            <div>
              <label htmlFor="password" className="block mb-1 font-medium text-lg">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="w-full bg-transparent border border-[#112A46] rounded-md px-4 py-3 text-[#112A46] text-lg focus:outline-none focus:ring-2"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#112A46] text-white text-lg font-semibold py-3 rounded-md hover:bg-[#0e1d30] transition"
            >
              Sign Up
            </button>
          </form>

          <button
            onClick={handleGoogleSignIn}
            className="mt-4 w-full bg-[#ACC8E5] text-[#112A46] text-lg py-3 rounded-md hover:bg-[#cfe1f3] transition"
          >
            Sign Up with Google
          </button>

          <div className="mt-6 flex flex-col sm:flex-row justify-between font-medium text-base">
            <Link to="/login" className="hover:underline text-[#112A46]">Already have an account?</Link>
            <a href="#" className="hover:underline text-[#112A46]">Need help?</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
