
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [user, setUser] = useState(() => {
  const savedUser = localStorage.getItem("user");
  return savedUser ? JSON.parse(savedUser) : null;
});
useEffect(() => {
  if (user) {
    loadInterviews(user.id);
  }
}, [user]);

  const [interview, setInterview] = useState({
    category: "Technical",
    question: "",
    answer: ""
  });

  const [interviews, setInterviews] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    if (loading) return;
    setMessage("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.password) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (formData.password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API}/auth/register`,
        formData
      );

      localStorage.setItem("user", JSON.stringify(response.data.user));
setUser(response.data.user);
      setMessage("Registration successful!");

      setFormData({
        name: "",
        email: "",
        password: ""
      });
    } catch (error) {
      if (error.response?.status === 409) {
        setMessage("An account with this email already exists. Please use a different email.");
      } else if (!error.response) {
        setMessage("Could not reach the server. Please check your connection and try again.");
      } else {
        setMessage(error.response.data?.message || "Registration failed.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleInterviewChange = (e) => {
    setInterview({
      ...interview,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveInterview = async (e) => {
    e.preventDefault();
    if (loading) return;
    setMessage("");

    if (!interview.question.trim()) {
      setMessage("Please enter an interview question.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(`${API}/interviews`, {
        userId: user.id,
        category: interview.category,
        question: interview.question,
        answer: interview.answer
      });

      setMessage("Interview practice saved successfully!");

      setInterview({
        category: "Technical",
        question: "",
        answer: ""
      });

      await loadInterviews(user.id);
    } catch (error) {
      if (!error.response) {
        setMessage("Could not reach the server. Please check your connection and try again.");
      } else {
        setMessage(error.response.data?.message || "Unable to save interview.");
      }
    } finally {
      setLoading(false);
    }
  };

  const loadInterviews = async (userId) => {
    try {
      const response = await axios.get(
        `${API}/interviews/${userId}`
      );

      setInterviews(response.data.interviews);
    } catch (error) {
      setMessage("Unable to load interview practices.");
    }
  };

  if (user) {
    return (
      <div className="app-container">
        <div className="register-card">
          <h1>AI Interview Platform</h1>
          <p className="subtitle">Welcome, {user.name}!</p>

          <h2>Interview Practice</h2>

          <form onSubmit={handleSaveInterview}>
            <label>Interview Category</label>
            <select
              name="category"
              value={interview.category}
              onChange={handleInterviewChange}
            >
              <option value="Technical">Technical</option>
              <option value="Behavioral">Behavioral</option>
            </select>

            <label>Question</label>
            <textarea
              name="question"
              placeholder="Enter your interview question"
              value={interview.question}
              onChange={handleInterviewChange}
              required
            />

            <label>Your Answer</label>
            <textarea
              name="answer"
              placeholder="Enter your answer"
              value={interview.answer}
              onChange={handleInterviewChange}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save Practice"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => loadInterviews(user.id)}
            disabled={loading}
          >
            View Saved Practices
          </button>

          {message && <p className="message">{message}</p>}

          <h2>Saved Interview Practices</h2>

          {interviews.length === 0 ? (
            <p>No interview practices saved yet.</p>
          ) : (
            interviews.map((item) => (
              <div className="practice-item" key={item._id}>
  <h3>{item.category} Interview</h3>
  <p><strong>Question:</strong> {item.question}</p>
  <p><strong>Your Answer:</strong> {item.answer || "Not answered"}</p>
</div>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="register-card">
        <h1>AI Interview Platform</h1>
        <p className="subtitle">Create your account and start preparing.</p>

        <form onSubmit={handleRegister}>
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Minimum 8 characters"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <button type="submit" disabled={loading}>
            {loading ? "Creating Account..." : "Register"}
          </button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default App;
