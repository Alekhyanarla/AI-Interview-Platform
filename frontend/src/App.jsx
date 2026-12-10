import { useState } from "react";
import "./index.css";

function App() {
  const [register, setRegister] = useState(false);
  const [screen, setScreen] = useState("auth");

  if (screen === "dashboard") {
  return (
    <main className="dashboard-page">
      <div className="dashboard-container">

        <div className="dashboard-header">
          <div>
            <p className="dashboard-label">INTERVIEWAI</p>
            <h1>Welcome to your Dashboard 👋</h1>
            <p>
              Prepare for your next interview with AI-powered practice.
            </p>
          </div>

          <div className="dashboard-avatar">
            AI
          </div>
        </div>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <div className="dashboard-card-icon">📄</div>
            <h3>Resume</h3>
            <p>
              Upload your resume so AI can personalize your interview.
            </p>

            <button
              onClick={() => alert("Resume screen coming next")}
            >
              Upload Resume →
            </button>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">🤖</div>
            <h3>AI Interview</h3>
            <p>
              Practice a realistic interview with your AI interviewer.
            </p>

            <button
              onClick={() => alert("Interview setup coming next")}
            >
              Start Interview →
            </button>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card-icon">📊</div>
            <h3>Performance</h3>
            <p>
              View your interview scores and improvement areas.
            </p>

            <button
              onClick={() => alert("Results coming later")}
            >
              View Results →
            </button>
          </div>

        </div>

      </div>
    </main>
  );
}

  return (
    <main className="login-page">

      {/* Background decoration */}
      <div className="orb orb-one"></div>
      <div className="orb orb-two"></div>
      <div className="orb orb-three"></div>

      <div className="grid-bg"></div>

      {/* Top brand */}
      <header className="top-brand">
        <div className="brand-mark">
          <span>✦</span>
        </div>
        <div>
          <div className="brand-name">InterviewAI</div>
          <div className="brand-caption">INTELLIGENT INTERVIEW PREPARATION</div>
        </div>
      </header>

      {/* Main */}
      <section className="login-layout">

        {/* Left content */}
        <div className="intro-section">

          <div className="status-pill">
            <span className="status-dot"></span>
            AI INTERVIEW PLATFORM
          </div>

          <h1>
            Turn interviews
            <br />
            into your
            <span> advantage.</span>
          </h1>

          <p className="intro-text">
            Practice realistic interviews with AI, improve your
            answers, and discover exactly where you can become
            stronger before the real interview.
          </p>

          <div className="feature-row">

            <div className="mini-card">
              <div className="mini-icon">◈</div>
              <div>
                <strong>AI Practice</strong>
                <small>Realistic questions</small>
              </div>
            </div>

            <div className="mini-card">
              <div className="mini-icon">◎</div>
              <div>
                <strong>Live Feedback</strong>
                <small>Instant analysis</small>
              </div>
            </div>

            <div className="mini-card">
              <div className="mini-icon">↗</div>
              <div>
                <strong>Improve</strong>
                <small>Personalized plan</small>
              </div>
            </div>

          </div>

          {/* AI visual */}
          <div className="ai-visual">

            <div className="ai-ring ring-one"></div>
            <div className="ai-ring ring-two"></div>
            <div className="ai-ring ring-three"></div>

            <div className="ai-core">
              <div className="core-inner">AI</div>
            </div>

            <div className="floating-node node-one">✦</div>
            <div className="floating-node node-two">◈</div>
            <div className="floating-node node-three">◎</div>

          </div>

        </div>

        {/* Login card */}
        <div className="auth-section">

          <div className="auth-card">

            <div className="card-glow"></div>

            <div className="auth-header">

              <div className="mobile-logo">✦</div>

              <h2>
                {register ? "Create your account" : "Welcome back"}
              </h2>

              <p>
                {register
                  ? "Start your AI-powered interview journey."
                  : "Continue your interview preparation."}
              </p>

            </div>

            <form>

              {register && (
                <div className="field">
                  <label>Full name</label>

                  <div className="input-box">
                    <span>◯</span>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>
              )}

              <div className="field">
                <label>Email address</label>

                <div className="input-box">
                  <span>✉</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="field">
                <div className="label-row">
                  <label>Password</label>

                  {!register && (
                    <button
                      type="button"
                      className="forgot"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>

                <div className="input-box">
                  <span>⌑</span>

                  <input
                    type="password"
                    placeholder="Enter your password"
                  />

                  <span className="eye">◉</span>
                </div>
              </div>

              {register && (
                <div className="field">
                  <label>Confirm password</label>

                  <div className="input-box">
                    <span>⌑</span>

                    <input
                      type="password"
                      placeholder="Confirm your password"
                    />
                  </div>
                </div>
              )}

              {!register && (
                <label className="remember">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
              )}

              <button
                type="button"
                className="main-button"
                onClick={() => setScreen("dashboard")}
              >
                <span>
                  {register ? "Create account" : "Sign in"}
                </span>
                <b>→</b>
              </button>

            </form>

            <div className="separator">
              <span>OR CONTINUE WITH</span>
            </div>

            <button className="google-button" type="button">
              <span className="google-g">G</span>
              Continue with Google
            </button>

            <div className="account-switch">

              <span>
                {register
                  ? "Already have an account?"
                  : "Don't have an account?"}
              </span>

              <button
                type="button"
                onClick={() => setRegister(!register)}
              >
                {register ? "Sign in" : "Create account"}
              </button>

            </div>

            <div className="security-note">
              <span>🔒</span>
              Your information is securely protected
            </div>

          </div>

        </div>

      </section>

      <footer className="page-footer">
        <span>© 2026 InterviewAI</span>
        <span>AI-powered interview preparation</span>
      </footer>

    </main>
  );
}

export default App;