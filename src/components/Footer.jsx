// src/components/Footer.jsx
import React from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://github.com/SHRIKANT047?tab=repositories" className="hover:text-blue-400 transition-colors duration-300" aria-label="GitHub"><FaGithub size={24} /></a>
          <a href="#" className="hover:text-blue-400 transition-colors duration-300" aria-label="LinkedIn"><FaLinkedin size={24} /></a>
          <a href="https://www.instagram.com/shrikant_pandey_47/" className="hover:text-blue-400 transition-colors duration-300" aria-label="Instagram"><FaInstagram size={24} /></a>
        </div>
        <p>&copy; {new Date().getFullYear()} Shrikant. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
