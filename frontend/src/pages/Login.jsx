import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="auth-page">

      <h1>Welcome Back</h1>

      <p>Login to continue your interview preparation.</p>

      <form>

        <input
          type="email"
          placeholder="Email"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button type="submit">
          Login
        </button>

      </form>

      <p className="auth-link">
        Don't have an account?{" "}
        <Link to="/register">
          Create an account
        </Link>
      </p>

    </div>
  );
}

export default Login;