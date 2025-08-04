"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from 'next/link';


export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-screen-xl mx-auto px-4 py-2 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          <span className="text-[#00A9FF]">prac</span>
          <span className="text-[#6366F1]">to</span>
        </div>

        {/* Center Navigation */}
       {/* Center Navigation */}
<ul className="hidden md:flex space-x-8 font-medium text-gray-700">
  <li className="hover:border-b-2 hover:border-blue-500 hover:text-blue-600 pb-1 cursor-pointer">
     <Link href="/">Find Doctors</Link>
  </li>
  <li className="hover:border-b-2 hover:border-blue-500 hover:text-blue-600 pb-1 cursor-pointer">
    Video Consult
  </li>
  <li className="hover:border-b-2 hover:border-blue-500 hover:text-blue-600 pb-1 cursor-pointer">
    Surgeries
  </li>
</ul>

{/* Right Links */}
<ul className="hidden md:flex space-x-6 text-sm text-gray-700 font-medium items-center">
  <li className="flex items-center space-x-1 hover:border-b-2 hover:border-blue-500 hover:text-blue-600 pb-1 cursor-pointer">
    <span>For Corporates</span>
    <ChevronDown size={14} />
  </li>
  <li className="flex items-center space-x-1 hover:border-b-2 hover:border-blue-500 hover:text-blue-600 pb-1 cursor-pointer">
    <span>For Providers</span>
    <ChevronDown size={14} />
  </li>
  <li className="hover:border-b-2 hover:border-blue-500 hover:text-blue-600 pb-1 cursor-pointer">
    Security & help
  </li>
  <li>
    <button className="border border-gray-400 px-4 py-1 rounded-md text-sm hover:border-blue-600">
      Login / Signup
    </button>
  </li>
</ul>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          {/* Add mobile menu here if needed */}
        </div>
      </div>
    </nav>
  );
}
