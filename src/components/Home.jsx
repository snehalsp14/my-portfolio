
function Home() {
  return (
    <section id="home" className="home">
      <div>
        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>Hello, I'm <span>Snehal Patil</span></h1>

        <h2>PHP Backend Developer & React Learner</h2>

        <p>
          I develop web applications, backend modules,
          REST APIs and responsive user interfaces.
        </p>

        <a href="/projects" className="btn">
          View My Work
        </a>
      </div>

      <div className="profile">
        <img
          src="https://placehold.co/350x350/172554/ffffff?text=My+Profile"
          alt="Portfolio profile"
          loading="lazy"
        />
      </div>
    </section>
  );
}

export default Home;
