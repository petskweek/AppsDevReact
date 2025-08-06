import React from 'react';

const Skills = () => {
  const skills = ['JavaScript', 'React', 'CSS', 'Node.js'];
  return (
    <ul>
      {skills.map((skill, index) => (
        <li key={index}>{skill}</li>
      ))}
    </ul>
  );
};

export default Skills;
