import { useState } from "react";
import { Link } from "react-router-dom";

function Resume() {
  const [resume, setResume] = useState(null);
  const [jobDescription, setJobDescription] = useState("");

  const handleResumeChange = (event) => {
    setResume(event.target.files[0]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Resume:", resume);
    console.log("Job Description:", jobDescription);

    alert("Resume and Job Description saved successfully!");
  };

  return (
    <div className="resume-page">

      <div className="resume-container">

        <Link to="/dashboard" className="back-link">
          ← Back to Dashboard
        </Link>

        <h1>Prepare Your Interview</h1>

        <p className="page-subtitle">
          Upload your resume and provide the job description.
          AI will use them to personalize your interview.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Resume */}
          <div className="upload-card">

            <h2>1. Upload Your Resume</h2>

            <p>
              Upload your latest resume in PDF format.
            </p>

            <label className="file-upload">

              <span className="upload-icon">📄</span>

              <span>
                {resume
                  ? resume.name
                  : "Click to choose your resume"}
              </span>

              <input
                type="file"
                accept=".pdf"
                onChange={handleResumeChange}
              />

            </label>

            {resume && (
              <p className="file-selected">
                ✓ Resume selected
              </p>
            )}

          </div>


          {/* Job Description */}
          <div className="upload-card">

            <h2>2. Job Description</h2>

            <p>
              Paste the job description for the role you want
              to practice for.
            </p>

            <textarea
              value={jobDescription}
              onChange={(event) =>
                setJobDescription(event.target.value)
              }
              placeholder="Paste the job description here..."
              rows="10"
            />

          </div>


          {/* Interview Type */}
          <div className="upload-card">

            <h2>3. Interview Type</h2>

            <div className="interview-types">

              <label>
                <input
                  type="radio"
                  name="interviewType"
                  value="technical"
                  defaultChecked
                />
                Technical Interview
              </label>

              <label>
                <input
                  type="radio"
                  name="interviewType"
                  value="behavioral"
                />
                Behavioral Interview
              </label>

              <label>
                <input
                  type="radio"
                  name="interviewType"
                  value="mixed"
                />
                Mixed Interview
              </label>

            </div>

          </div>


          <button
            type="submit"
            className="continue-button"
          >
            Continue to Interview →
          </button>

        </form>

      </div>

    </div>
  );
}

export default Resume;