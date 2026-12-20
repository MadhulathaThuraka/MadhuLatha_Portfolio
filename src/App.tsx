
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const roles = [
    "Aspiring Software Developer",
    "Java Developer",
    "Full Stack Developer",
    "Problem Solver",
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="portfolio">
      <nav className="navbar">
        <h2>Madhu<span>.</span></h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="intro">HELLO, I'M</p>
          <h1>Madhu Latha Thuraka</h1>

          <h2 className="animated-role">
            {roles[roleIndex]}
            <span className="cursor">|</span>
          </h2>

          <p className="description">
            I build applications, solve problems, and explore
            new technologies. Passionate about Java, DSA,
            and full-stack development.
          </p>

          <div className="buttons">
            <a href="#projects" className="btn">View Projects ↗</a>
            <a href="#contact" className="btn-outline">Contact Me</a>
          </div>
          <div className="social-links">
  <a
    href="https://github.com/MadhulathaThuraka"
    target="_blank"
    rel="noopener noreferrer"
  >
    GitHub ↗
  </a>

  <a
    href="https://www.linkedin.com/in/madhulathathuraka/"
    target="_blank"
    rel="noopener noreferrer"
  >
    LinkedIn ↗
  </a>
</div>
        </div>

        <div className="hero-card">
          <img
            src="/Profile.jpeg"
            alt="Madhu Latha Thuraka"
            className="profile-photo"
          />
          <h3>Developer in Progress</h3>
          <p>Learn. Build. Improve.</p>
          <div className="tech-tags">
            <span>Java</span>
            <span>React</span>
            <span>Spring Boot</span>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About <span>Me</span></h2>
        <p>
          I'm a Computer Science Engineering student passionate
          about software development. I enjoy building projects,
          learning new technologies, and strengthening my
          problem-solving skills through DSA.
        </p>
      </section>

      <section className="skills" id="skills">
        <h2>My <span>Skills</span></h2>
        <div className="skill-grid">
          {[
            "Java", "C", "C++", "Python", "DSA", "HTML",
            "CSS", "JavaScript", "React", "Spring Boot",
            "MySQL", "Git"
          ].map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="projects-section">
        <h2>My Projects</h2>
        <p className="section-subtitle">
          Some projects I've built while learning and improving my skills.
        </p>

        <div className="projects-grid">

          <div className="project-card">
            <h3>PrepTrack</h3>
            <p>
              A placement preparation tracker that helps students manage
              DSA, aptitude, goals, companies, and interview progress.
            </p>
            <div className="tech-stack">
              <span>React</span>
              <span>TypeScript</span>
              <span>Java</span>
              <span>Spring Boot</span>
              <span>MySQL</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/MadhulathaThuraka/PrepTrack"
                target="_blank" rel="noopener noreferrer">
                View on GitHub ↗
              </a>
            </div>
          </div>

          <div className="project-card">
            <h3>Weather App</h3>
            <p>
              A weather application that displays current weather and a
              five-day forecast using weather API data.
            </p>
            <div className="tech-stack">
              <span>React</span>
              <span>TypeScript</span>
              <span>Java</span>
              <span>Spring Boot</span>
              <span>Open-Meteo API</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/MadhulathaThuraka/weather-app"
                target="_blank" rel="noopener noreferrer">
                View on GitHub ↗
              </a>
              <a href="https://weather-app-2-57q8.onrender.com"
                target="_blank" rel="noopener noreferrer">
                Live Demo ↗
              </a>
            </div>
          </div>

          <div className="project-card">
            <h3>AI Resume Analyzer</h3>
            <p>
              An AI-powered resume analysis project designed to help users
              evaluate their resumes and improve their job application profiles.
            </p>
            <div className="tech-stack">
              <span>Python</span>
              <span>AI</span>
              <span>Machine Learning</span>
            </div>
            <div className="project-links">
              <a href="https://github.com/MadhulathaThuraka/AI-Resume-Analyzer"
                target="_blank" rel="noopener noreferrer">
                View on GitHub ↗
              </a>
            </div>
          </div>

        </div>
      </section>

      <section className="contact" id="contact">
        <h2>Let's <span>Connect</span></h2>
        <p>I'm always open to learning, collaboration, and opportunities.</p>
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=thurakamadhulatha1@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          Email Me ↗
        </a>
      </section>

      <footer>
        <p>© 2026 Madhu Latha Thuraka | Built with React</p>
      </footer>
    </div>
  );
}

export default App;
