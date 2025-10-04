import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div>
          <h2 className="text-2xl font-bold text-indigo-400">Travel Explorer</h2>
          <p className="mt-2 text-gray-400">
            Discover the best destinations across the globe.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Quick Links</h3>
          <ul className="mt-2 space-y-2">
            <li><a href="/" className="hover:text-indigo-400">Home</a></li>
            <li><a href="/about" className="hover:text-indigo-400">About Us</a></li>
            <li><a href="/contact" className="hover:text-indigo-400">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold">Follow Us</h3>
          <div className="mt-3 flex justify-center md:justify-start space-x-4">
            <a href="www.twitter.com" className="hover:text-indigo-400">🌐</a>
            <a href="www.facebook.com" className="hover:text-indigo-400">🐦</a>
            <a href="www.instagram.com" className="hover:text-indigo-400">📘</a>
          </div>
        </div>
      </div>
      <div className="text-center text-gray-500 mt-6">
        © 2025 Travel Explorer. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
