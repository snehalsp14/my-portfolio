import "./About.css";

function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        <div className="about-heading">
          <span>WHO I AM</span>
          <h1>About Me</h1>
        </div>

        <div className="about-content">
          {/* Left Column: Bio & Call to Action */}
          <div className="about-bio">
            <h3>
              PHP Backend Developer crafting reliable APIs &amp; scalable web applications.
            </h3>
            <p>
              I am a PHP Backend Developer with hands-on experience in <strong>Laravel, Yii2, MySQL,</strong> and <strong>REST API development</strong>. I focus on building clean backend architectures, writing optimized database queries, and ensuring smooth data flow between servers and client applications.
            </p>
            <p>
              Having worked on multiple live production platforms—including food delivery, fashion discovery, and geo-marketing apps—I enjoy troubleshooting complex backend issues and collaborating with mobile and frontend teams to deliver dependable features.
            </p>
            <p>
              Currently, I am expanding into <strong>Full Stack Development</strong> with React to build complete, end-to-end web solutions.
            </p>

            <div className="about-buttons">
              <a href="/projects" className="btn-primary">View My Projects</a>
              <a href="/resume" className="btn-outline">View Resume</a>
            </div>
          </div>

          {/* Right Column: Quick Highlight Cards */}
          <div className="about-highlights">
            <div className="highlight-card">
              <span className="highlight-tag">Backend Core</span>
              <h4>PHP, Laravel &amp; Yii2</h4>
              <p>Developing modular, maintainable server-side logic and custom business workflows.</p>
            </div>

            <div className="highlight-card">
              <span className="highlight-tag">Data &amp; APIs</span>
              <h4>MySQL &amp; RESTful APIs</h4>
              <p>Designing relational schemas, optimizing slow queries, and integrating mobile/web endpoints.</p>
            </div>

            <div className="highlight-card">
              <span className="highlight-tag">Current Focus</span>
              <h4>Full Stack Growth</h4>
              <p>Building responsive React user interfaces to pair with strong backend systems.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
