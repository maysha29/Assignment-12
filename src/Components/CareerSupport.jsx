/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";
import { FaUserTie, FaLaptopCode, FaBriefcase, FaHandshake } from "react-icons/fa";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const CareerSupport = () => {
  return (
    <section className="bg-[#6397ce] py-16 px-6 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-3xl font-bold mb-6 text-white"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Career Support That Gets You Hired
        </motion.h2>

        <motion.p
          className="mb-10 text-[#d0e2ff] max-w-2xl font-medium mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
         viewport={{ once: false, amount: 0.3 }}
        >
          We don’t just teach — we help you land the job. From expert mentorship to interview prep,
          we’ll guide you all the way to your dream career.
        </motion.p>

        <div className="grid md:grid-cols-4 gap-8 text-left">
          {[ 
            { icon: <FaUserTie />, title: "Resume & LinkedIn Review", desc: "Get your resume and LinkedIn profile optimized by experts to catch recruiters’ attention." },
            { icon: <FaLaptopCode />, title: "Portfolio & GitHub Projects", desc: "Build real-world projects and showcase them in a professional portfolio." },
            { icon: <FaBriefcase />, title: "Mock Interviews", desc: "Practice live interviews with industry mentors and improve your confidence." },
            { icon: <FaHandshake />, title: "Hiring Partnerships", desc: "Get referred to hiring partners and companies actively looking for talent like you." }
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-white text-[#112A46] rounded-lg p-6 shadow-md"
              custom={i}
              initial="hidden"
              whileInView="visible"
              variants={cardVariants}
               viewport={{ once: false, amount: 0.3 }} 
            >
              <div className="mb-4 text-[#112A46] text-2xl">{item.icon}</div>
              <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
              <p className="text-sm font-medium text-[#4e5d78]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerSupport;
