import React from "react";
import girlImg from "../assets/girl.jpg";
import teacherImg from "../assets/teacher.jpg";
import { FaClock, FaBookOpen } from "react-icons/fa";

const Banner = () => {
  return (
    <div className="bg-[#f5eeea] py-16">
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center px-4 gap-10">
        
        {/* Left Text */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4 leading-tight">
            Start Better <br /> Learning Future <br /> From Here
          </h1>
          <p className="text-gray-600 mb-6">
            Empower yourself with the knowledge and<br>
            </br> skills gained through online education! <br></br>The key to your future!
          </p>
          <button className="bg-[#91b8e2] text-[#112A46] px-6 py-2 rounded font-medium hover:bg-[#112A46] hover:text-white transition">
            Get Started Today
          </button>
        </div>

        {/* Right Cards - Side by Side */}
        <div className="lg:w-1/2 flex flex-col lg:flex-row gap-6 justify-center">
          {/* Top Card */}
          <div className="bg-[#9dbee0] rounded-lg shadow-lg p-4 w-[300px]">
            <img src={girlImg} alt="course" className="rounded-lg mb-4 w-full h-40 object-cover" />
            <h3 className="font-semibold text-lg mb-2">
              Learning How To Write As A Professional Author
            </h3>
            <div className="flex items-center gap-4 text-sm text-[#112A46] mb-2">
              <span className="flex items-center gap-1"><FaBookOpen /> 19 Lessons</span>
              <span className="flex items-center gap-1"><FaClock /> 15 hour</span>
            </div>
            <p className="text-sm text-[#112A46]">
            Master the art of professional writing through interactive lessons and real-world techniques.
            </p>
          </div>

          {/* Bottom Card */}
          <div className="bg-white rounded-lg shadow-lg p-4 w-[300px]">
            <img src={teacherImg} alt="Workshop" className="rounded-lg mb-4 w-full h-40 object-cover" />
            <div className="text-sm text-[#112A46] font-bold mb-1">Workshop</div>
            <h3 className="font-semibold text-lg mb-1 text-gray-800">
  Creative Design Masterclass
</h3>
<p className="text-sm text-gray-500 mb-2">
  Live • Today at 6:00 AM
</p>
<p className="text-sm text-gray-600 mb-4">
  Learn modern design principles and tools in this hands-on workshop.
</p>
<button className="bg-[#112A46] text-white px-5 py-2 rounded hover:bg-[#0e1d35] transition text-sm font-medium">
  Reserve Your Spot
</button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Banner;
