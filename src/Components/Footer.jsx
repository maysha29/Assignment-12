import React from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaPinterestP,
  FaTwitter,
  FaSchool,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#91b8e2] text-[#112A46] px-6 md:px-20 py-14">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        {/* Branding Section with Navbar Logo */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FaSchool size={30} />
            <p className="text-xl font-bold">EduVerse</p>
          </div>
          <p className="text-[#112A46] mb-4">
            Empowering your journey with trusted information and reliable support — because your success is our priority.
          </p>
          <div className="flex gap-3 text-[#112A46]">
            <FaFacebookF className="hover:text-white cursor-pointer" />
            <FaLinkedinIn className="hover:text-white cursor-pointer" />
            <FaPinterestP className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Explore Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4 cursor-pointer">Explore</h3>
          <ul className="space-y-2 cursor-pointer">
            <li className="hover:text-white font-medium">About Us</li>
            <li className="hover:text-white font-medium">Upcoming Events</li>
            <li className="hover:text-white font-medium">Blog & News</li>
            <li className="hover:text-white font-medium">FAQ Question</li>
            <li className="hover:text-white font-medium">Testimonial</li>
            <li className="hover:text-white font-medium">Privacy Policy</li>
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 cursor-pointer">Useful Links</h3>
          <ul className="space-y-2 cursor-pointer">
            <li className=" hover:text-white font-medium">Contact Us</li>
            <li className=" hover:text-white font-medium">Pricing Plan</li>
            <li className=" hover:text-white font-medium">Gallery</li>
            <li className=" hover:text-white font-medium">Instructor</li>
            <li className=" hover:text-white font-medium">Purchase Guide</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="cursor-pointer">
          <h3 className="text-lg font-semibold mb-4 ">Contact Info</h3>
          <p className="mb-2 font-medium">
            House #12, Road #5, Dhanmondi, Dhaka 1209, Bangladesh
          </p>
          <p className="mb-2 font-medium">+880 1711-123456</p>
          <p className="mb-2 font-medium">+880 1911-654321</p>
          <p className="mb-2 font-medium"> support@youremail.com</p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="text-center text-[#112A46] mt-10 text-sm border-t border-[#112A46] pt-6">
        © 2025 <strong>EduVerse</strong> | Developed by EduVerse . All Rights
        Reserved.
      </div>
    </footer>
  );
};

export default Footer;
