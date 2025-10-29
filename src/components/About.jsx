// src/components/About.jsx
import React from 'react';

const About = () => {
  return (
    <section id="about" className="container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
      <div className="glassmorphic-card p-8 rounded-2xl shadow-xl flex flex-col md:flex-row items-center md:space-x-12 my-10">
        {/* Left Side: Profile Image */}
        <div className="md:w-1/3 flex justify-center mb-8 md:mb-0">
          <img
            src="/pandit2.png"
            alt="About Me"
            className="w-64 h-64 md:w-72 md:h-72 rounded-lg object-cover shadow-xl border-4 border-blue-400"
          />
        </div>
        {/* Right Side: Text Content */}
        <div className="md:w-2/3 text-center md:text-left">
          <h2 className="text-4xl font-bold mb-6">About Me</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
           Hi, I’m Shrikant Pandey, a self-taught creative developer from a small village with big dreams. My journey began with curiosity, learning computers and coding on my own, and turned into a passion for building modern, user-friendly websites. I specialize in React, Tailwind CSS, and UI design, focusing on clean code, smooth user experiences, and elegant layouts. Beyond coding, I love exploring new technologies, helping others learn, and continuously improving my skills — both in code and in life.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
