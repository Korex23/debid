import React from "react";
import { Facebook, Instagram, Mail, Linkedin } from "lucide-react";

export default function DebidFooter() {
  return (
    <footer className="bg-yellow-400">
      {/* Logo and Social Icons */}
      <div className="flex flex-col items-center pt-8 mt-16 md:pt-12 pb-6 md:pb-8 px-4">
        <h2 className="text-4xl md:text-6xl font-bold text-black mb-4 md:mb-6">
          Debid
        </h2>

        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-6 md:mb-8">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 rounded-lg flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <Facebook
              className="w-5 h-5 md:w-7 md:h-7 text-white"
              fill="white"
            />
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-lg flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <Instagram className="w-5 h-5 md:w-7 md:h-7 text-white" />
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-lg flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <Mail className="w-5 h-5 md:w-7 md:h-7 text-red-500" />
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 bg-black rounded-lg flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <svg
              className="w-5 h-5 md:w-7 md:h-7 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </div>
          <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-700 rounded-lg flex items-center justify-center hover:opacity-80 cursor-pointer transition-opacity">
            <Linkedin
              className="w-5 h-5 md:w-7 md:h-7 text-white"
              fill="white"
            />
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="pb-6 md:pb-8 px-4 overflow-x-auto">
        <ul className="flex flex-wrap justify-center items-center gap-4 md:gap-8 lg:gap-16 text-black font-medium text-sm md:text-base lg:text-lg">
          <li className="hover:underline cursor-pointer transition-all whitespace-nowrap">
            Home
          </li>
          <li className="hover:underline cursor-pointer transition-all whitespace-nowrap">
            Why Us
          </li>
          <li className="hover:underline cursor-pointer transition-all whitespace-nowrap">
            Incentives
          </li>
          <li className="hover:underline cursor-pointer transition-all whitespace-nowrap">
            Achievements
          </li>
          <li className="hover:underline cursor-pointer transition-all whitespace-nowrap">
            Biddy Points
          </li>
          <li className="hover:underline cursor-pointer transition-all whitespace-nowrap">
            FAQs
          </li>
          <li className="hover:underline cursor-pointer transition-all whitespace-nowrap">
            Leaderboard
          </li>
        </ul>
      </nav>

      {/* Copyright Bar */}
      <div className="bg-black py-3 md:py-4">
        <p className="text-white text-center md:text-right px-4 md:px-8 text-xs md:text-sm">
          Copyright Debid 2025
        </p>
      </div>
    </footer>
  );
}
