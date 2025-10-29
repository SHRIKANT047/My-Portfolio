// src/components/Hero.jsx
import React from 'react';
import { FaGithub, FaLinkedin,  FaInstagram, } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 h-screen justify-center">
      <div className="flex flex-col md:flex-row items-center justify-center">
        {/* Left Side: Text and Socials */}
        <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Hi, I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">Shrikant</span>
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-md mx-auto md:mx-0">
            A self-taught front-end developer passionate about crafting visually stunning and highly functional web applications. I love turning creative ideas into seamless, interactive experiences that inspire users.
          </p>
          <div className="flex justify-center md:justify-start space-x-6">
            <a href="https://github.com/SHRIKANT047?tab=repositories" className="text-gray-300 hover:text-blue-400 transition-colors duration-300"><FaGithub size={30} /></a>
            <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors duration-300"><FaLinkedin size={30} /></a>
            <a href="https://www.instagram.com/shrikant_pandey_47/" className="text-gray-300 hover:text-blue-400 transition-colors duration-300"><FaInstagram size={30} /></a>
          </div>
        </div>

        {/* Right Side: Profile Photo */}
        <div className="md:w-1/2 flex justify-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 opacity-75 blur-xl animate-pulse"></div>
            <img
              src="/pandit.png"
              alt="Profile"
              className="relative rounded-full w-full h-full object-cover shadow-xl z-10"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
