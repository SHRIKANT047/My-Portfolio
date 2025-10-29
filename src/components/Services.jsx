// src/components/Services.jsx
import React from 'react';
import { Button } from '@mui/material';
import data from '../data.json';

const Services = () => {
  return (
    <section id="services" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">What I Offer</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {data.services.map((service, index) => (
          <div
            key={index}
            className="glassmorphic-card text-white p-8 rounded-2xl shadow-xl transform hover:-translate-y-2 transition-transform duration-300"
          >
            <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
            <p className="mb-6">{service.description}</p>
            <Button variant="contained" className="glassmorphic-button" sx={{ color: '#fff', '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.2)' } }}>
              Learn More
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
