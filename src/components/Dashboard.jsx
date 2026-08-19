function Dashboard() {
  return (
    <div className="dashboard-wrapper">

      <div className="dashboard-glow"></div>

      <div className="dashboard">

        {/* Sidebar */}
        <aside className="dashboard-sidebar">

          <div className="dashboard-brand">
            <span>✦</span>
            DevFlow
          </div>

          <div className="sidebar-section">

            <p className="sidebar-title">
              WORKSPACE
            </p>

            <button className="sidebar-item active">
              <span>⌂</span>
              Overview
            </button>

            <button className="sidebar-item">
              <span>⌘</span>
              Analysis
            </button>

            <button className="sidebar-item">
              <span>✦</span>
              AI Assistant
            </button>

          </div>

          <div className="sidebar-section">

            <p className="sidebar-title">
              SETTINGS
            </p>

            <button className="sidebar-item">
              <span>⚙</span>
              Settings
            </button>

          </div>

        </aside>


        {/* Main Dashboard */}
        <main className="dashboard-main">

          <div className="dashboard-top">

            <div>
              <p className="dashboard-label">
                REPOSITORY
              </p>

              <h3>
                ecommerce-platform
              </h3>
            </div>

            <div className="live-status">
              <span></span>
              Live
            </div>

          </div>


          {/* Code Health */}
          <div className="health-card">

            <div className="health-info">

              <div>
                <p className="card-label">
                  CODE HEALTH
                </p>

                <h2>
                  92<span>%</span>
                </h2>
              </div>

              <div className="health-badge">
                Excellent
              </div>

            </div>

            <div className="health-bar">
              <div className="health-progress"></div>
            </div>

            <p className="health-description">
              Your repository is in good shape.
            </p>

          </div>


          {/* Stats */}
          <div className="dashboard-stats">

            <div className="stat-card">

              <span className="stat-icon warning">
                !
              </span>

              <div>
                <p>Potential issues</p>
                <strong>3</strong>
              </div>

            </div>


            <div className="stat-card">

              <span className="stat-icon success">
                ✓
              </span>

              <div>
                <p>Suggestions</p>
                <strong>8</strong>
              </div>

            </div>


            <div className="stat-card">

              <span className="stat-icon">
                ◇
              </span>

              <div>
                <p>Files analyzed</p>
                <strong>148</strong>
              </div>

            </div>

          </div>


          {/* Recent Analysis */}
          <div className="analysis-card">

            <div className="analysis-header">

              <div>
                <p className="card-label">
                  RECENT ANALYSIS
                </p>

                <h3>
                  Repository insights
                </h3>
              </div>

              <span className="analysis-time">
                Just now
              </span>

            </div>


            <div className="analysis-list">

              <div className="analysis-item">

                <span className="check-icon">
                  ✓
                </span>

                <div>
                  <strong>
                    Authentication
                  </strong>

                  <p>
                    No critical issues detected
                  </p>
                </div>

              </div>


              <div className="analysis-item">

                <span className="check-icon">
                  ✓
                </span>

                <div>
                  <strong>
                    API routes
                  </strong>

                  <p>
                    Structure looks consistent
                  </p>
                </div>

              </div>


              <div className="analysis-item">

                <span className="warning-icon">
                  !
                </span>

                <div>
                  <strong>
                    Error handling
                  </strong>

                  <p>
                    One potential improvement detected
                  </p>
                </div>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

export default Dashboard;