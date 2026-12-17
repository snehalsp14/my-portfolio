import "./Skills.css";

const skillCategories = [
  {
    category: "Backend Development",
    tag: "CORE STACK",
    description: "Server-side architecture, MVC frameworks, and scalable business logic.",
    skills: ["PHP", "Laravel", "Yii2"]
  },
  {
    category: "Database & APIs",
    tag: "DATA & INTEGRATION",
    description: "Relational database design, query optimization, and mobile/web endpoints.",
    skills: ["MySQL", "REST API"]
  },
  {
    category: "Frontend Development",
    tag: "UI & FULL STACK",
    description: "Building responsive user interfaces and interactive web components.",
    skills: ["React JS", "JavaScript", "HTML", "CSS", "Bootstrap"]
  },
  {
    category: "Tools & Workflow",
    tag: "VERSION CONTROL",
    description: "Source code management, branching workflows, and team collaboration.",
    skills: ["Git & GitHub"]
  }
];

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-wrapper">
        
        <div className="skills-heading">
          <span>TECHNICAL EXPERTISE</span>
          <h1>My Skills</h1>
          <p>
            Technologies and tools I use to build, optimize, and maintain full-stack web applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((group) => (
            <div className="skill-group-card" key={group.category}>
              <span className="skill-tag">{group.tag}</span>
              <h3>{group.category}</h3>
              <p className="skill-desc">{group.description}</p>

              <div className="skill-pills">
                {group.skills.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
