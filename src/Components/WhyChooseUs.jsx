import React from "react";

const WhyChooseUs = () => {
  return (
    <section className="bg-[#112A46] py-16 px-6 text-[#91b8e2]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left: Accordion Content */}
        <div className="w-full md:w-1/2">
          <h2 className="text-4xl font-bold text-center md:text-left mb-10">
            Why Choose <span className="text-white">EduVerse</span>?
          </h2>

          <div className="space-y-4">
            <div className="collapse collapse-arrow bg-white text-[#112A46] rounded-lg shadow-md">
              <input type="radio" name="accordion" defaultChecked />
              <div className="collapse-title font-semibold text-lg">
                Certified & Experienced Teachers
              </div>
              <div className="collapse-content text-sm text-[#6397ce]">
                Our instructors are industry experts, verified and trained to
                ensure quality learning.
              </div>
            </div>

            <div className="collapse collapse-arrow bg-white text-[#112A46] rounded-lg shadow-md">
              <input type="radio" name="accordion" />
              <div className="collapse-title font-semibold text-lg">
                Learn Anytime, Anywhere
              </div>
              <div className="collapse-content text-sm text-[#6397ce]">
                Enjoy 24/7 access to all your courses from mobile, tablet, or
                desktop.
              </div>
            </div>

            <div className="collapse collapse-arrow bg-white text-[#112A46] rounded-lg shadow-md">
              <input type="radio" name="accordion" />
              <div className="collapse-title font-semibold text-lg">
                Dedicated Student Support
              </div>
              <div className="collapse-content text-sm text-[#6397ce]">
                Reach our team any time via live chat or email for immediate
                help and feedback.
              </div>
            </div>
            <div className="collapse collapse-arrow bg-white text-[#112A46] rounded-lg shadow-md">
              <input type="radio" name="accordion" />
              <div className="collapse-title font-semibold text-lg">
                Interactive Learning Materials
              </div>
              <div className="collapse-content text-sm text-[#6397ce]">
                Engage with quizzes, assignments, and real-world projects
                designed to deepen your understanding.
              </div>
            </div>

            <div className="collapse collapse-arrow bg-white text-[#112A46] rounded-lg shadow-md">
              <input type="radio" name="accordion" />
              <div className="collapse-title font-semibold text-lg">
                Recognized Certifications
              </div>
              <div className="collapse-content text-sm text-[#6397ce]">
                Get industry-recognized certificates after completing courses to
                boost your resume and job prospects.
              </div>
            </div>
          </div>
        </div>

        {/* Right: Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/why.png"
            alt="Why Choose EduVerse"
            className="max-w-sm w-full rounded-xl shadow-lg bg-base-100"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
