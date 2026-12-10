import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <nav>
        <h2>AI Interviewer</h2>

        <div>
          <Link to="/login">Login</Link>
          {" | "}
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <main>
        <h1>Prepare Smarter with AI</h1>

        <p>
          Practice real-world interviews with AI,
          receive personalized feedback, and improve
          your interview performance.
        </p>

        <Link to="/register">
          <button>Get Started</button>
        </Link>
      </main>
    </div>
  );
}

export default Home;