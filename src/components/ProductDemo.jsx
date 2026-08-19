import Reveal from "./Reveal";

function ProductDemo() {
  return (
    <section className="product-demo" id="product">

      <div className="product-demo-container">

        <div className="product-heading">

          <p className="section-label">
            SEE IT IN ACTION
          </p>

          <h2>
            Understand every layer
            <span> of your code.</span>
          </h2>

          <p>
            Explore your repository structure and let DevFlow
            surface potential problems with clear explanations
            and practical suggestions.
          </p>

        </div>

        <Reveal>
        <div className="code-analysis-window">

          {/* Repository panel */}

          <div className="repository-panel">

            <div className="window-header">

              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>
                Repository
              </span>

            </div>


            <div className="repository-content">

              <div className="repo-title">
                ecommerce-platform
              </div>

              <div className="repo-branch">
                main
              </div>


              <div className="file-tree">

                <div className="folder">
                  <span>⌄</span>
                  src
                </div>

                <div className="file indent">
                  <span>◇</span>
                  api
                </div>

                <div className="file indent">
                  <span>◇</span>
                  auth
                </div>

                <div className="file indent">
                  <span>◇</span>
                  components
                </div>

                <div className="file indent">
                  <span>◇</span>
                  utils
                </div>

                <div className="folder">
                  <span>⌄</span>
                  database
                </div>

                <div className="file indent">
                  <span>◇</span>
                  schema
                </div>

                <div className="file indent">
                  <span>◇</span>
                  migrations
                </div>

                <div className="file">
                  <span>◇</span>
                  package.json
                </div>

              </div>

            </div>

          </div>


          {/* Analysis panel */}

          <div className="analysis-panel">

            <div className="window-header">

              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <span>
                AI Analysis
              </span>

            </div>


            <div className="analysis-content">

              <div className="analysis-status">
                <span className="status-dot"></span>
                Analysis complete
              </div>


              <div className="issue-box">

                <div className="issue-header">

                  <span className="issue-icon">
                    !
                  </span>

                  <div>
                    <p>
                      Potential issue detected
                    </p>

                    <strong>
                      Authentication middleware
                    </strong>
                  </div>

                </div>


                <p className="issue-description">
                  Authentication middleware may not handle
                  expired tokens consistently across protected
                  API routes.
                </p>

              </div>


              <div className="suggestion-box">

                <div className="suggestion-title">
                  <span>✦</span>
                  AI suggestion
                </div>

                <p>
                  Add token expiration handling before
                  continuing the request and return a
                  consistent authentication response.
                </p>

                <button className="suggestion-button">
                  View suggestion
                  <span>→</span>
                </button>

              </div>

            </div>

          </div>

        </div>
        </Reveal>

      </div>

    </section>
  );
}

export default ProductDemo;