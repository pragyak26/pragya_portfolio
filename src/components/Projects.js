import React from 'react';
import '../styles/Projects.css';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Large Exposure Reports',
      description: 'A React-based front end and Flask-based backend application that generates large exposure reports for HSBC bank. The application allows users to input data, generate reports, and visualize the results using charts and tables.   ',
      technologies: ['React', 'FastAPI', 'Sqlite', 'Docker', 'Jenkins']
    },
    {
      id: 2,
      title: 'Document Management System',
      description: 'A React-based document management system for handling and organizing various types of documents. The application provides features for uploading, categorizing, and searching documents.',  
      technologies: ['React', 'CSS', 'HTML', 'Falsk', 'Sqlite']
    },
    {
      id: 3,
      title: 'IGlobe',
      description: 'An e-commerce platform built with React that allows users to browse and purchase products online. ',
      technologies: ['React', 'SpringBoot', 'MySQL', 'Docker']
    }
  ];

  return (
    <section className="projects">
      <div className="projects-container">
        <h2>My Projects</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
