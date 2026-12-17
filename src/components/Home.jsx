import { Link } from "react-router-dom";
import "./Home.css";
import profileImg from "../assets/images/MyProfileImg.jpg";
function Home() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-glow"></div>

      <div className="hero-container">
        {/* Left Column: Bold Intro & Stats */}
        <div className="hero-left">
          <div className="status-pill">
            <span className="status-dot"></span>
            Available for Backend &amp; Full Stack Roles
          </div>

          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Snehal Patil</span>
          </h1>

          <h2 className="hero-role">
            PHP Backend Developer <span className="divider">|</span> React Learner
          </h2>

          <p className="hero-bio">
            I engineer scalable backend architectures, high-performance MySQL databases, and secure RESTful APIs—while crafting modern user interfaces with React.
          </p>

          <div className="hero-cta">
            <Link to="/projects" className="hero-btn-primary">
              Explore Projects →
            </Link>
            <Link to="/resume" className="hero-btn-secondary">
              View Resume
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="hero-stats">
            <div className="stat-box">
              <h3>3+</h3>
              <p>Live Production Apps</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-box">
              <h3>PHP / Yii2</h3>
              <p>Core Backend Stack</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-box">
              <h3>REST APIs</h3>
              <p>&amp; MySQL Optimization</p>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Developer Card + Profile */}
        <div className="hero-right">
          <div className="dev-card">
            <div className="dev-card-header">
              <div className="window-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <span className="file-name">DeveloperController.php</span>
            </div>

            <div className="dev-profile-row">
              <img
                src={profileImg}
                alt="Snehal Patil"
                className="dev-avatar"
              />
              <div>
                <h4>Snehal Patil</h4>
                <p>Backend Engineer</p>
              </div>
            </div>

            <pre className="code-snippet">
              <code>
{`public function getProfile(): array {
  return [
    'backend'  => ['PHP', 'Laravel', 'Yii2'],
    'database' => ['MySQL', 'REST APIs'],
    'frontend' => ['React JS', 'JS', 'CSS'],
    'status'   => 'Building scalable web apps'
  ];
}`}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
