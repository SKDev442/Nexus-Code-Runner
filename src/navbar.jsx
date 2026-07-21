import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-[#7e4df0] backdrop-blur-md border-b border-gray-800 ">
      <div className="max-w-7xl mx-auto  h-16 flex items-center justify-between">
        
        {/* Logo/Brand */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center font-bold text-xs">SK</div>
          <span className="font-bold text-white tracking-widest text-sm uppercase">Nexus Code</span>
        </div>

        {/* Links */}
        <div className="flex gap-10 text-sm font-medium text-white">
          <Link to="/" className="hover:text-indigo-400 transition-colors">HOME</Link>
          <Link to="/categories" className="hover:text-indigo-400 transition-colors">CATEGORIES</Link>
          <Link to="/setting" className="hover:text-indigo-400 transition-colors uppercase">Setting</Link>
          <Link to="/about" className="hover:text-indigo-400 transition-colors">ABOUT</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;