import React from "react";
import { FaUserTie, FaLaptopCode, FaBriefcase, FaHandshake } from "react-icons/fa";

const CareerSupport = () => {
  return (
    <section className="bg-[#6397ce] py-16 px-6 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6 text-white">Career Support That Gets You Hired</h2>
        <p className="mb-10 text-[#d0e2ff] max-w-2xl font-medium mx-auto">
          We don’t just teach — we help you land the job. From expert mentorship to interview prep,
          we’ll guide you all the way to your dream career.
        </p>

        <div className="grid md:grid-cols-4 gap-8 text-left">
          <div className="bg-white text-[#112A46] rounded-lg p-6 shadow-md">
            <FaUserTie size={30} className="mb-4 text-[#112A46]" />
            <h4 className="text-lg font-semibold mb-2">Resume & LinkedIn Review</h4>
            <p className="text-sm font-medium text-[#4e5d78]">Get your resume and LinkedIn profile optimized by experts to catch recruiters’ attention.</p>
          </div>

          <div className="bg-white text-[#112A46] rounded-lg p-6 shadow-md">
            <FaLaptopCode size={30} className="mb-4 text-[#112A46]" />
            <h4 className="text-lg font-semibold mb-2">Portfolio & GitHub Projects</h4>
            <p className="text-sm font-medium text-[#4e5d78]">Build real-world projects and showcase them in a professional portfolio.</p>
          </div>

          <div className="bg-white text-[#112A46] rounded-lg p-6 shadow-md">
            <FaBriefcase size={30} className="mb-4 text-[#112A46]" />
            <h4 className="text-lg font-semibold mb-2">Mock Interviews</h4>
            <p className="text-sm font-medium text-[#4e5d78]">Practice live interviews with industry mentors and improve your confidence.</p>
          </div>

          <div className="bg-white text-[#112A46] rounded-lg p-6 shadow-md">
            <FaHandshake size={30} className="mb-4 text-[#112A46]" />
            <h4 className="text-lg font-semibold mb-2">Hiring Partnerships</h4>
            <p className="text-sm font-medium text-[#4e5d78]">Get referred to hiring partners and companies actively looking for talent like you.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerSupport;
