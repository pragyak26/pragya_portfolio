import React from 'react';
import '../styles/About.css';

function About() {
  return (
    <section className="about">
      <div className="about-container">
        <h2>About Me</h2>
        <div className="about-content">
          <p>
            I'm a developer with a passion for creating elegant and functional web applications. I have experience working with React, JavaScript, and modern web technologies. I enjoy learning new skills and taking on challenges that allow me to grow as a developer. Currently I am working in HSBC bank.
          </p>
          <h3>Skills</h3>
          <ul className="skills-list">
            <li>React</li>
            <li>JavaScript</li>
            <li>CSS</li>
            <li>HTML</li>
            <li>Flask</li>
            <li>FastAPI</li>
            <li>Sqlite</li>
            <li>FAST API</li>
            <li>Docker</li>
            <li>Jenkins</li>
            <li>Git</li>
            <li>Agentic AI</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
