import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="dashboard">

      {/* Header */}
      <div className="dashboard-header">
        <div>
          <p className="welcome-text">Welcome back 👋</p>
          <h1>Your Interview Dashboard</h1>
          <p className="dashboard-subtitle">
            Prepare, practice, and improve your interview skills with AI.
          </p>
        </div>

        <Link to="/profile">
          <button className="profile-button">
            My Profile
          </button>
        </Link>
      </div>


      {/* Statistics */}
      <div className="stats-grid">

        <div className="stat-card">
          <p>Interviews Completed</p>
          <h2>0</h2>
        </div>

        <div className="stat-card">
          <p>Average Score</p>
          <h2>--</h2>
        </div>

        <div className="stat-card">
          <p>Questions Answered</p>
          <h2>0</h2>
        </div>

        <div className="stat-card">
          <p>Practice Hours</p>
          <h2>0h</h2>
        </div>

      </div>


      {/* Start Interview */}
      <div className="start-card">

        <div>
          <p className="card-label">AI INTERVIEW</p>

          <h2>Ready for your next interview?</h2>

          <p>
            Upload your resume and job description.
            Our AI will create a personalized interview
            based on your experience and target role.
          </p>
        </div>

        <Link to="/resume">
          <button className="start-button">
            Start New Interview →
          </button>
        </Link>

      </div>


      {/* Quick Actions */}
      <h2 className="section-title">
        Quick Actions
      </h2>

      <div className="action-grid">

        <Link to="/resume" className="action-card">
          <div className="action-icon">📄</div>
          <h3>Upload Resume</h3>
          <p>
            Upload your latest resume for personalized questions.
          </p>
        </Link>

        <Link to="/interview-setup" className="action-card">
          <div className="action-icon">🎯</div>
          <h3>Practice Interview</h3>
          <p>
            Start a technical or behavioral interview.
          </p>
        </Link>

        <Link to="/results" className="action-card">
          <div className="action-icon">📊</div>
          <h3>View Results</h3>
          <p>
            Review your previous interview performance.
          </p>
        </Link>

      </div>


      {/* Recent Interviews */}
      <div className="recent-section">

        <h2 className="section-title">
          Recent Interviews
        </h2>

        <div className="empty-state">

          <div className="empty-icon">🎤</div>

          <h3>No interviews yet</h3>

          <p>
            Complete your first AI interview and your
            results will appear here.
          </p>

          <Link to="/interview-setup">
            <button className="secondary-action">
              Start Your First Interview
            </button>
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;