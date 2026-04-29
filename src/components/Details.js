import React from 'react';
import '../styles/Details.css';

function Details({ onClose }) {
  return (
    <div className="details-overlay">
      <div className="details-card">
        <button className="details-close" onClick={onClose} aria-label="Close details">✕</button>

        <header className="details-header">
          <div className="avatar" aria-hidden="true">PR</div>
          <div className="header-info">
            <h2>Pragya</h2>
            <p className="title">Software Developer • React & Python</p>
            <div className="contact-row">
              <a href="mailto:pragya0326@gmail.com">pragya0326@gmail.com</a>
              <span>•</span>
              <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
              <span>•</span>
              <a href="https://leetcode.com/" target="_blank" rel="noreferrer">LeetCode</a>
            </div>
          </div>
        </header>

        <div className="details-grid">
          <section className="panel">
            <h3>Work Experience</h3>
            <div className="job">
              <strong>Frontend Developer</strong>
              <div className="muted">Built responsive React applications and reusable component libraries.</div>
            </div>
            <div className="job">
              <strong>Full-stack Projects</strong>
              <div className="muted">Worked with Node, Express, MongoDB and deployed CI/CD pipelines.</div>
            </div>
          </section>

          <section className="panel">
            <h3>Skills</h3>
            <div className="chips">
              <span className="chip">React</span>
              <span className="chip">JavaScript</span>
              <span className="chip">HTML/CSS</span>
              <span className="chip">Python</span>
              <span className="chip">Node.js</span>
            </div>
          </section>

          <section className="panel wide">
            <h3>Projects & Links</h3>
            <ul className="links-list">
              <li><a href="https://github.com/" target="_blank" rel="noreferrer">Portfolio projects (GitHub)</a></li>
              <li><a href="https://leetcode.com/" target="_blank" rel="noreferrer">Practice problems (LeetCode)</a></li>
            </ul>
          </section>

          <section className="panel">
            <h3>Hobbies</h3>
            <p>Hiking, photography, reading tech blogs, and solving algorithm problems.</p>
          </section>
        </div>

        <div className="details-actions">
          <a href="/resume.pdf" className="download-btn" download>Download Resume</a>
        </div>
      </div>
    </div>
  );
}

export default Details;
