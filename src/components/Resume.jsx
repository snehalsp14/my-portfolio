import "./Resume.css";

function Resume() {
  return (
    <section id="resume" className="resume-section">
      <div className="resume-wrapper">
        
        <div className="resume-heading">
          <span>CURRICULUM VITAE</span>
          <h1>My Resume</h1>
          <p>
            A quick overview of my backend development experience, technical background, and downloadable CV.
          </p>
        </div>

        <div className="resume-card">
          {/* Top Action Banner */}
          <div className="resume-top-bar">
            <div>
              <h2>PHP Backend Developer</h2>
              <p className="resume-subtitle">
                Laravel • Yii2 • MySQL • RESTful APIs • React JS
              </p>
            </div>

            <div className="resume-actions">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Preview CV
              </a>
              <a
                href="/resume.pdf"
                download="Snehal_Patil_Resume.pdf"
                className="btn-primary"
              >
                Download PDF
              </a>
            </div>
          </div>

          <hr className="resume-divider" />

          {/* Two-Column Highlights */}
          <div className="resume-details-grid">
            {/* Experience Column */}
            <div className="resume-column">
              <span className="resume-col-tag">EXPERIENCE</span>
              <h3>Work History</h3>

              <div className="timeline-item">
                <div className="timeline-dot"></div>
                <h4>PHP Backend Developer</h4>
                <span className="timeline-meta">Production Web &amp; Mobile Applications</span>
                <p>
                  Built and maintained backend modules using PHP, Laravel, and Yii2. Developed REST APIs for mobile apps (Zwara, Wishlist, Within) and optimized MySQL queries.
                </p>
              </div>
            </div>

            {/* Key Strengths & Focus Column */}
            <div className="resume-column">
              <span className="resume-col-tag">HIGHLIGHTS</span>
              <h3>Core Competencies</h3>

              <ul className="resume-list">
                <li>
                  <strong>Backend Architecture:</strong> Modular MVC development in Laravel and Yii2.
                </li>
                <li>
                  <strong>API Integration:</strong> Request validation, JSON responses, and mobile app endpoints.
                </li>
                <li>
                  <strong>Database Management:</strong> MySQL schema design, indexing, and query optimization.
                </li>
                <li>
                  <strong>Frontend Upskilling:</strong> Building modern, responsive interfaces with React JS.
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Resume;
