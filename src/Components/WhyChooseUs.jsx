/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

const accordionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5 },
  }),
};

const WhyChooseUs = () => {
  const accordionData = [
    {
      title: "Certified & Experienced Teachers",
      content:
        "Our instructors are industry experts, verified and trained to ensure quality learning.",
    },
    {
      title: "Learn Anytime, Anywhere",
      content:
        "Enjoy 24/7 access to all your courses from mobile, tablet, or desktop.",
    },
    {
      title: "Dedicated Student Support",
      content:
        "Reach our team any time via live chat or email for immediate help and feedback.",
    },
    {
      title: "Interactive Learning Materials",
      content:
        "Engage with quizzes, assignments, and real-world projects designed to deepen your understanding.",
    },
    {
      title: "Recognized Certifications",
      content:
        "Get industry-recognized certificates after completing courses to boost your resume and job prospects.",
    },
  ];

  return (
    <section className="bg-[#112A46] py-16 px-6 text-[#91b8e2]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Left: Accordion Content */}
        <motion.div
          className="w-full md:w-1/2"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.h2
            className="text-4xl font-bold text-center md:text-left mb-10"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
          >
            Why Choose <span className="text-white">EduVerse</span>?
          </motion.h2>

          <div className="space-y-4">
            {accordionData.map((item, i) => (
              <motion.div
                key={i}
                className="collapse collapse-arrow bg-white text-[#112A46] rounded-lg shadow-md"
                custom={i}
                initial="hidden"
                whileInView="visible"
                variants={accordionVariants}
                viewport={{ once: false, amount: 0.3 }}
              >
                <input type="radio" name="accordion" defaultChecked={i === 0} />
                <div className="collapse-title font-semibold text-lg">
                  {item.title}
                </div>
                <div className="collapse-content text-sm text-[#6397ce]">
                  {item.content}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <img
            src="/why.png"
            alt="Why Choose EduVerse"
            className="max-w-sm w-full rounded-xl shadow-lg bg-base-100"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
