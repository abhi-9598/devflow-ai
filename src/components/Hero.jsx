import Dashboard from "./Dashboard";
function Hero() {
  return (
    <section className="hero">

      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-label">
            <span>✦</span>
            AI-POWERED DEVELOPER WORKSPACE
          </div>

          <h1>
            Build faster.
            <br />
            <span>Understand your code better.</span>
          </h1>

          <p>
            DevFlow AI helps you explore codebases, detect
            potential issues, and turn complex development
            problems into clear, actionable insights.
          </p>

          <div className="hero-buttons">

            <a href="#start" className="primary-button">
              Start Building
              <span>→</span>
            </a>

            <a href="#product" className="secondary-button">
              Explore Demo
            </a>

          </div>

          <div className="hero-note">
            Built for developers who want less time debugging
            and more time building.
          </div>

        </div>
        <Dashboard/>
      </div>

    </section>
  );
}

export default Hero;