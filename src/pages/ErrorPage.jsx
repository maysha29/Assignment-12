import React from 'react';
import { Link } from 'react-router'; 

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-[#ACC8E5] text-[#112A46] px-4">
      
      {/* Image Section */}
      <div className="max-w-sm mb-6 md:mb-0 md:mr-12">
        <img src="/error.jpg" alt="Error" className="w-full" />
      </div>

      {/* Text Section */}
      <div className="text-center md:text-left">
        <h1 className="text-5xl font-bold mb-2 text-[#112A46]">Oops! You’re lost.</h1>
        <p className="text-lg mt-5 mb-6">The page you're looking for doesn't exist or has been moved.</p>
        
        {/* Button */}
        <Link to="/" className="inline-block">
          <button className="bg-[#112A46] text-white px-6 py-2 rounded-md font-semibold hover:bg-[#0e1d30] transition">
            Go to Home
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
