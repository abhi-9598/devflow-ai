function Features() {
  const features = [
    {
      number: "01",
      icon: "◇",
      title: "Code Analysis",
      description:
        "Understand complex codebases faster with structured insights into your architecture, dependencies, and code quality.",
    },
    {
      number: "02",
      icon: "✦",
      title: "Smart Debugging",
      description:
        "Turn confusing errors into clear, actionable suggestions so you can spend less time searching for the problem.",
    },
    {
      number: "03",
      icon: "◈",
      title: "AI Documentation",
      description:
        "Transform undocumented code into clear technical knowledge that makes your projects easier to understand.",
    },
  ];

  return (
    <section className="features" id="features">

      <div className="features-container">

        <div className="section-heading">

          <p className="section-label">
            BUILT FOR DEVELOPERS
          </p>

          <h2>
            Everything you need to
            <span> understand your codebase.</span>
          </h2>

          <p className="section-description">
            From your first repository scan to your final
            debugging session, DevFlow helps turn complexity
            into clarity.
          </p>

        </div>


        <div className="features-grid">

          {features.map((feature) => (

            <div
              className="feature-card"
              key={feature.number}
            >

              <div className="feature-top">

                <span className="feature-number">
                  {feature.number}
                </span>

                <span className="feature-icon">
                  {feature.icon}
                </span>

              </div>

              <h3>
                {feature.title}
              </h3>

              <p>
                {feature.description}
              </p>

              <a href="#product" className="feature-link">
                Learn more
                <span>→</span>
              </a>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;