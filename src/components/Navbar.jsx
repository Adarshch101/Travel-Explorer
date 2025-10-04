import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const currentHash = location.hash || "";
  const { isDark, toggleTheme } = useTheme();

  const navLinkClass = ({ isActive }) => {
    const base = "font-medium transition-colors duration-200";
    if (isActive) {
      return `${base} ${isDark ? 'text-indigo-300 border-b-2 border-indigo-400' : 'text-indigo-700 border-b-2 border-indigo-700'}`;
    }
    return `${base} ${isDark ? 'text-slate-200 hover:text-indigo-300' : 'text-gray-700 hover:text-indigo-700'}`;
  };

  const hashClass = (hash) => {
    const base = "font-medium transition-colors duration-200";
    const active = location.pathname === "/" && currentHash === hash;
    if (active) {
      return `${base} ${isDark ? 'text-indigo-300 border-b-2 border-indigo-400' : 'text-indigo-700 border-b-2 border-indigo-700'}`;
    }
    return `${base} ${isDark ? 'text-slate-200 hover:text-indigo-300' : 'text-gray-700 hover:text-indigo-700'}`;
  };
  const homeClass = () => {
    const base = "font-medium transition-colors duration-200";
    const active = location.pathname === "/" && !currentHash;
    if (active) {
      return `${base} ${isDark ? 'text-indigo-300 border-b-2 border-indigo-400' : 'text-indigo-700 border-b-2 border-indigo-700'}`;
    }
    return `${base} ${isDark ? 'text-slate-200 hover:text-indigo-300' : 'text-gray-700 hover:text-indigo-700'}`;
  };

  return (
    <nav className={`fixed top-0 w-full z-50 ${isDark ? 'bg-slate-900/90 backdrop-blur border-b border-slate-800' : 'bg-white/90 backdrop-blur border-b border-slate-200'} shadow-md`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        
        {/* Left - Logo */}
        <NavLink to="/" className={`text-2xl font-bold ${isDark ? 'text-indigo-300 hover:text-indigo-200' : 'text-indigo-700 hover:text-indigo-800'} transition-colors`}>
          🌍 Travel Explorer
        </NavLink>

        {/* Center - Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          <NavLink to="/" className={homeClass}>Home</NavLink>
          <NavLink to="/#explore" className={() => hashClass('#explore')}>Explore</NavLink>
          <NavLink to="/#about" className={() => hashClass('#about')}>About Us</NavLink>
          <NavLink to="/#contact" className={() => hashClass('#contact')}>Contact</NavLink>
        </div>

        {/* Right - Auth + Theme Toggle */}
        <div className="hidden md:flex space-x-3 items-center">
          <button
            onClick={toggleTheme}
            className={`px-3 py-2 rounded-lg border transition-colors ${isDark ? 'border-slate-600 text-slate-200 hover:bg-slate-800' : 'border-slate-300 text-slate-700 hover:bg-slate-100'}`}
            aria-label="Toggle theme"
            title={isDark ? 'Switch to Light' : 'Switch to Dark'}
          >
            {isDark ? '🌙 Dark' : '☀️ Light'}
          </button>
          <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-all duration-200">
            Login
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-200">
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col space-y-1"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 ${isDark ? 'bg-slate-200' : 'bg-gray-700'} transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
          <span className={`w-6 h-0.5 ${isDark ? 'bg-slate-200' : 'bg-gray-700'} transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`w-6 h-0.5 ${isDark ? 'bg-slate-200' : 'bg-gray-700'} transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={`md:hidden ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'} border-t shadow-lg`}>
          <div className="px-6 py-4 space-y-4">
            <NavLink
              to="/"
              className={homeClass}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/#explore"
              className={() => hashClass('#explore')}
              onClick={() => setIsMenuOpen(false)}
            >
              Explore
            </NavLink>
            <NavLink
              to="/#about"
              className={() => hashClass('#about')}
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </NavLink>
            <NavLink
              to="/#contact"
              className={() => hashClass('#contact')}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </NavLink>
            <div className="pt-4 space-y-2">
              <button
                onClick={() => { toggleTheme(); setIsMenuOpen(false); }}
                className={`w-full px-4 py-2 rounded-lg border transition-colors ${isDark ? 'border-slate-600 text-slate-200 hover:bg-slate-800' : 'border-slate-300 text-slate-700 hover:bg-slate-100'}`}
              >
                {isDark ? '🌙 Dark' : '☀️ Light'} Mode
              </button>
              <button className="w-full px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-600 hover:text-white transition-all duration-200">
                Login
              </button>
              <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all duration-200">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
