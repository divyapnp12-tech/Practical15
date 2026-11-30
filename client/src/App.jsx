
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [status, setStatus] = useState('Checking...');

  useEffect(() => {
    fetch('https://practical15-backend.vercel.app/api/message')
      .then(res => res.json())
      .then(() => setStatus('Connected'))
      .catch(() => setStatus('Offline'));
  }, []);

  const features = [
    ['📚', 'Study Zone', 'Learning resources and study tips.'],
    ['📝', 'Assignments', 'Manage academic tasks and deadlines.'],
    ['🎯', 'Exam Corner', 'Prepare smarter for your exams.'],
    ['💻', 'Skill Development', 'Explore skills and career opportunities.']
  ];

  const toolkit = [
    ['📖', 'Smart Learning', 'Learn difficult topics with simple study strategies.'],
    ['⏰', 'Time Management', 'Balance studies, assignments and personal life.'],
    ['🚀', 'New Opportunities', 'Discover new interests and career possibilities.']
  ];

  return (
    <div className="app">
      <nav>
        <h2>CampusConnect</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#features">Explore</a>
          <a href="#toolkit">Student Toolkit</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <header id="home">
        <p>✦ YOUR COLLEGE COMPANION</p>
        <h1>Make Your College Life<br />
          <span>Smarter & Better.</span>
        </h1>
        <p>Learn better, stay organized and make every
          college day count with CampusConnect.</p>
        <a href="#features" className="btn">Explore Now →</a>
      </header>

      <section id="about">
        <h2>More Than Just College</h2>
        <p>Discover new skills, explore opportunities and
          make your student journey productive and meaningful.</p>
      </section>

      <section id="features">
        <h2>Explore Your Space</h2>
        <p>Everything you need for your academic journey.</p>
        <div className="cards">
          {features.map(([icon, title, desc]) => (
            <div className="card" key={title}>
              <h2>{icon}</h2>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="toolkit" className="toolkit">
        <h2>Your Student Toolkit</h2>
        <p>Build better habits for a successful college journey.</p>
        <div className="cards">
          {toolkit.map(([icon, title, desc]) => (
            <div className="card" key={title}>
              <h2>{icon}</h2>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="quote">
        <h2>Your Dreams. Your Efforts. Your Future.</h2>
        <p>Every skill you learn today brings you closer
          to the future you imagine.</p>
      </section>

      <footer>
        <h2>CampusConnect</h2>
        <p>Your college journey, connected.</p>
        <p>Backend Status: {status}</p>
        <p>© 2026 CampusConnect | Built for Students</p>
      </footer>
    </div>
  );
}

export default App;
