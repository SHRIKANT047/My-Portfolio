// src/components/Skills.jsx
import React from 'react';
import { LinearProgress } from '@mui/material';
import { styled } from '@mui/material/styles';
import { linearProgressClasses } from '@mui/material/LinearProgress';
import data from '../data.json';

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[800],
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: '#FF4B00',
  },
}));

const Skills = () => {
  return (
    <section id="skills" className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold">My Skills</h2>
      </div>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {data.skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between mb-1">
              <span className="text-base font-medium text-white">{skill.name}</span>
              <span className="text-sm font-medium text-gray-400">{skill.level}%</span>
            </div>
            <BorderLinearProgress variant="determinate" value={skill.level} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;