import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="auth-page">

      <h1>Create Your Account</h1>

      <p>Start preparing for your interviews with AI.</p>

      <form>

        <input
          type="text"
          placeholder="Full Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <input
          type="text"
          placeholder="Target Role"
        />

        <button type="submit">
          Create Account
        </button>

      </form>

      <p className="auth-link">
        Already have an account?{" "}
        <Link to="/login">
          Login
        </Link>
      </p>

    </div>
  );
}

export default Register;