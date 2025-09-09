"use client";
import React, { useState } from "react";
import Image from "next/image";

const Hero: React.FC = () => {
  return (
    <>
    <div className="min-h-screen mt-5 bg-gradient-to-r from-black via-gray-900 to-black text-white font-sans">
      {/* Navbar */}
      <div className="flex flex-col lg:flex-row justify-between items-center px-10 py-6">
        <div className="text-5xl font-bold text-blue-500">CodeSnip</div>
        <div className="flex gap-8 text-white text-lg">
          <a href="#" className="hover:text-blue-400 mt-1">Home</a>
          <a href="#" className="hover:text-blue-400 mt-1">Features</a>
          <a href="#" className="hover:text-blue-400 mt-1">Github</a>
          <button className="bg-blue-600 px-3 py-1 rounded-lg font-medium hover:bg-blue-700">
            Sign In
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center justify-between mt-4 px-10 lg:px-10 py-20 gap-10">
        {/* Text Content */}
        <div className="max-w-lg">
          <h1 className="text-5xl font-extrabold leading-tight mb-6">
            Manage Your <br /> Code Snippets <br /> with Ease
          </h1>
          <p className="text-lg text-gray-300 mb-8">
            CodeSnip provides a clean and intuitive interface to help you quickly find, organize, and share your code snippets. Never waste time searching for that one snippet you need again.
          </p>
          <button className="bg-blue-600 px-4 py-2 rounded-lg font-semibold text-lg hover:bg-blue-700">
            Get Started Now
          </button>
        </div>
        <Image
          src="/photo.png"
          alt="Hero Image"
          width={800}
          height={500}
          className="rounded-lg shadow-lg object-cover"/>
      </div>
    </div>
  </>
  )};

export default Hero;
