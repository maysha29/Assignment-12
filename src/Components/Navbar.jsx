import React, { useContext, useState } from "react";
import { FaSchool } from "react-icons/fa";
import { AuthContext } from "../contexts/AuthProvider";
import { Link } from "react-router";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout()
      .then(() => console.log("Logged out"))
      .catch((error) => console.error(error));
  };

  return (
    <div className="bg-[#ACC8E5] text-[#112A46] shadow-md">
      <div className="navbar container mx-auto px-4">
        {/* Navbar Start */}
        <div className="navbar-start">
          <div className="flex items-center gap-2">
           <FaSchool size={35}/>
            <p className="text-xl font-bold text-[#112A46]">EduVerse</p>
          </div>
        </div>

        {/* Navbar Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 text-[#112A46] font-medium">
            <li>
              <Link to="/" className="hover:text-white">Home</Link>
            </li>
            <li>
              <Link to="/classes" className="hover:text-white">All Classes</Link>
            </li>
            <li>
              <Link to="/teach" className="hover:text-white">Teach on EduVerse</Link>
            </li>
          </ul>
        </div>

        {/* Navbar End */}
        <div className="navbar-end space-x-2 relative">
          {user ? (
            <div className="relative">
              <img
                onClick={() => setDropdownOpen(!dropdownOpen)}
                src={user?.photoURL || "/user.png"}
                alt="User"
                className="w-10 h-10 rounded-full border-2 border-[#D4A373] cursor-pointer"
                title={user?.displayName}
              />

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded shadow z-50">
                  <div className="px-4 py-2 font-semibold border-b">{user?.displayName}</div>
                  <Link
                    to="/dashboard"
                    className="block px-4 py-2 hover:bg-[#f0e6e6]"
                    onClick={() => setDropdownOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-[#f0e6e6]"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="btn border border-[#112A46] text-[#112A46] hover:text-white hover:border-white bg-transparent"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
