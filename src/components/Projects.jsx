
import "./Projects.css";

const projects = [
  {
    name: "Zwara",
    role: "PHP Backend Developer",
    type: "Food Delivery Application",
    description:
      "A food delivery platform focused on restaurant listings, menus, customer orders and order management.",
    responsibilities: [
      "Developed and maintained backend modules using PHP and Yii2.",
      "Developed and integrated RESTful APIs for mobile application functionality.",
      "Handled API requests, responses, data validation and database operations.",
      "Debugged backend issues and resolved API-related bugs.",
      "Optimized MySQL queries and improved backend functionality.",
      "Collaborated with frontend and mobile app developers."
    ]
  },
  {
    name: "Wishlist",
    role: "PHP Backend Developer",
    type: "Fashion Discovery Application",
    description:
      "A fashion discovery and wishlist application that helps users explore global fashion trends and products.",
    responsibilities: [
      "Provided backend support and maintenance for existing modules.",
      "Identified and resolved backend-related issues.",
      "Troubleshot REST API integration issues.",
      "Debugged API request and response errors.",
      "Assisted in resolving database-related issues.",
      "Fixed bugs and maintained existing backend functionality."
    ]
  },
  {
    name: "Within",
    role: "PHP Backend Developer",
    type: "Geo-Marketing Application",
    description:
      "A geo-marketing application that connects users with nearby shops and communities.",
    responsibilities: [
      "Identified and resolved API-related issues.",
      "Debugged basic backend functionality issues.",
      "Troubleshot API request and response errors.",
      "Supported existing backend modules and functionalities.",
      "Assisted in resolving backend integration issues.",
      "Collaborated with the development team to ensure smooth application functionality."
    ]
  }
];

function Projects() {
  return (
    <section className="projects-section">
      <div className="projects-container">

        <div className="projects-heading">
          <span>MY WORK</span>
          <h1>Projects I've Worked On</h1>
          <p>
            Some of the applications I have supported and developed
            as a PHP Backend Developer.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={project.name}>

              <div className="project-top">
                <span className="project-number">
                  0{index + 1}
                </span>
                <span className="project-type">{project.type}</span>
              </div>

              <h2>{project.name}</h2>
              <h4>{project.role}</h4>

              <p className="project-description">
                {project.description}
              </p>

              <div className="tech-stack">
                <span>PHP</span>
                <span>Yii2</span>
                <span>MySQL</span>
                <span>REST API</span>
              </div>

              <h3>Key Responsibilities</h3>

              <ul>
                {project.responsibilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
