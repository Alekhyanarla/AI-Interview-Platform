import { Link } from "react-router-dom";

function InterviewSetup() {
  return (
    <div className="setup-page">

      <div className="setup-container">

        <Link to="/resume" className="back-link">
          ← Back
        </Link>

        <h1>Interview Setup</h1>

        <p className="page-subtitle">
          Customize your AI interview.
        </p>

        <div className="setup-card">

          <h2>Target Role</h2>

          <p>What position are you preparing for?</p>

          <input
            className="setup-input"
            type="text"
            placeholder="e.g. Java Developer"
          />

        </div>

        <div className="setup-card">

          <h2>Experience Level</h2>

          <select className="setup-input">
            <option>Fresher</option>
            <option>0-2 Years</option>
            <option>2-5 Years</option>
            <option>5+ Years</option>
          </select>

        </div>

       <div className="setup-card">

  <h2>Interview Type</h2>

  <div className="option-buttons">

    <button className="option-button">
      Technical
    </button>

    <button className="option-button">
      Behavioral
    </button>

    <button className="option-button">
      Mixed
    </button>

  </div>

</div>

       <div className="setup-card">

  <h2>Difficulty</h2>

  <div className="option-buttons">

    <button className="option-button">
      Easy
    </button>

    <button className="option-button">
      Medium
    </button>

    <button className="option-button">
      Hard
    </button>

  </div>

</div>

        <button className="start-interview-button">
          Start AI Interview →
        </button>

      </div>

    </div>
  );
}

export default InterviewSetup;