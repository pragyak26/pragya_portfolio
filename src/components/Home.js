import React, { useState } from 'react';
import '../styles/Home.css';
import Details from './Details';

function Home() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <section className="home">
      <div className="home-content">
        <h1 className="home-title">Hi, I'm Pragya</h1>
        <p className="home-subtitle">Welcome to my portfolio</p>
        <p className="home-description">
          A passionate software developer with experience in building web applications using React and Python.
        </p>
        <button className="cta-button" onClick={() => setShowDetails(true)}>
          Show More
        </button>
      </div>

      {showDetails && <Details onClose={() => setShowDetails(false)} />}
    </section>
  );
}

export default Home;
