import React from "react";
import girlImg from "../assets/girl.jpg"; 
import { FaStar } from "react-icons/fa";

const Banner = () => {
  return (
    <div className="bg-[#f5eeea] py-16">
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center px-4">
        
        {/* Left Text */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Education Is A <br /> Path To Success In Life
          </h1>
          <p className="text-gray-600 mb-6">
            Education is the key to unlocking your potential. Invest in education for a brighter future.
          </p>
          <div className="flex gap-4 justify-center lg:justify-start">
            <button className="bg-[#91b8e2] text-[#112A46] px-6 py-2 rounded font-medium hover:text-white transition">
              Get Started
            </button>
            <button className="flex items-center gap-2 text-blue-600 font-medium">
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="lg:w-1/2 relative">
          <img src={girlImg} alt="Student" className="w-[300px] mx-auto" />
        </div>

      </div>
    </div>
  );
};

export default Banner;
