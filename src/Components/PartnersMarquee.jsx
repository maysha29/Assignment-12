import React from "react";
import Marquee from "react-fast-marquee";

const partners = [
  {
    name: "Khan Academy",
    logo: "/khan-academy.png",
  },
  {
    name: "Coursera",
    logo: "/coursera.png",
  },
  {
    name: "edX",
    logo: "/edx.png",
  },
  {
    name: "Duolingo",
    logo: "/duolingo.png",
  },
  {
    name: "Google for Education",
    logo: "/google.png",
  },
  {
    name: "Quizlet",
    logo: "/quizlet.png",
  },
  {
    name: "Unacademy",
    logo: "/unacademy.png",
  },
  {
    name: "Byju’s",
    logo: "/byjus.png",
  },
];

const PartnersMarquee = () => {
  return (
    <section className="py-12 bg-gray-50 overflow-hidden">
      <h2 className="text-3xl font-bold text-center mb-6">Our Partners</h2>
      <Marquee pauseOnHover={true} gradient={false} speed={40}>
        {partners.map((partner, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center min-w-[160px] px-4"
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-20 w-auto object-contain mb-2"
            />
            <p className="text-sm text-gray-600">{partner.name}</p>
          </div>
        ))}
      </Marquee>
    </section>
  );
};

export default PartnersMarquee;
