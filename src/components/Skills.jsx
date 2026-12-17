

function Skills() {

  const skills = [
    "PHP",
    "Laravel",
    "Yii2",
    "MySQL",
    "React JS",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "REST API",
    "Git & GitHub"
  ];

  return (
    <section id="skills" className="section">
      <h2>My Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
