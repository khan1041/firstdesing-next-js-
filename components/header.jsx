

"use client"; 

import React, { useState } from 'react';
import Link from 'next/link';

function Navber() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800 p-4 shadow-lg">
      <div className="container mx-auto flex items-center justify-between">
        
        {/* 1. Logo/Brand Section */}
        <div>
          {/* Link wraps the logo for navigation */}
          <Link href="/">
            <h1 className="text-white text-3xl font-extrabold cursor-pointer hover:text-indigo-400 transition duration-300">
              Logo
            </h1>
          </Link>
        </div>
        
        {/* 2. Desktop Navigation Links */}
        {/* Hidden on small screens, displayed as a horizontal flex row on medium screens and up */}
        <ul className="hidden md:flex space-x-6">
          <li className="text-gray-300 hover:text-white transition duration-300 text-lg font-medium">
            <Link href="/">Home</Link>
          </li>
          <li className="text-gray-300 hover:text-white transition duration-300 text-lg font-medium">
            <Link href="/about">About</Link>
          </li>
          <li className="text-gray-300 hover:text-white transition duration-300 text-lg font-medium">
            <Link href="/logout">Logout</Link>
          </li>
        </ul>
        
        {/* 3. Mobile Menu Button (Hamburger/Close Icon) */}
        {/* Displayed on small screens, hidden on medium screens and up */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 hover:text-white focus:outline-none p-2 rounded-md hover:bg-gray-700 transition duration-300"
            aria-label="Toggle Menu"
          >
            {/* SVG icon changes based on the 'isOpen' state */}
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

      </div>
      
      {/* 4. Mobile Menu Dropdown */}
      {/* Conditionally rendered based on the 'isOpen' state and hidden on medium screens and up */}
      {isOpen && (
        <div className="md:hidden mt-2 border-t border-gray-700">
          <ul className="px-2 pt-2 pb-3 space-y-1">
            <li className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition duration-300">
              <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
            </li>
            <li className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition duration-300">
              <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
            </li>
            <li className="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition duration-300">
              <Link href="/logout" onClick={() => setIsOpen(false)}>Logout</Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navber;