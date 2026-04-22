import React, { useState, useEffect } from "react";
import axios from "axios";

const AdmissionGuidance = () => {
  const [preferences, setPreferences] = useState({
    examType: "JEE",
    examScore: "",
    preferredBranch: [],
    budget: "",
    category: "General",
  });

  const [recommendations, setRecommendations] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [token, setToken] = useState(localStorage.getItem("token"));

  const branches = [
    "Computer Science",
    "Mechanical Engineering",
    "Electronics",
    "Civil Engineering",
    "MBBS",
  ];
  const examTypes = ["JEE", "NEET", "CET", "GATE", "CAT"];

  const axiosConfig = token
    ? {
        headers: { Authorization: `Bearer ${token}` },
      }
    : {};

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Try to login (you may need to adjust the endpoint based on your auth system)
      const response = await axios.post(
        "http://localhost:5000/api/login",
        loginData,
      );
      const newToken = response.data.token;
      setToken(newToken);
      localStorage.setItem("token", newToken);
      setIsLoggedIn(true);
      setMessage("✅ Login successful!");
      fetchDocuments();
    } catch (error) {
      // If no auth system, allow demo mode
      setMessage(
        "⚠️ Demo Mode: Using sample data (no authentication required)",
      );
      setIsLoggedIn(true);
      fetchDocumentsDemo();
    }
  };

  const fetchDocuments = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/admission/documents",
        axiosConfig,
      );
      setDocuments(response.data.data);
    } catch (error) {
      fetchDocumentsDemo();
    }
  };

  const fetchDocumentsDemo = () => {
    const demoDocs = [
      { id: 1, name: "10th Marksheet", required: true, category: "Academic" },
      { id: 2, name: "12th Marksheet", required: true, category: "Academic" },
      {
        id: 3,
        name: "Entrance Exam Scorecard",
        required: true,
        category: "Exam",
      },
      {
        id: 4,
        name: "Transfer Certificate",
        required: true,
        category: "School",
      },
    ];
    setDocuments(demoDocs);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (token) {
        await axios.post(
          "http://localhost:5000/api/admission/preferences",
          preferences,
          axiosConfig,
        );
        const recResponse = await axios.get(
          "http://localhost:5000/api/admission/recommendations",
          axiosConfig,
        );
        setRecommendations(recResponse.data.data);
        setMessage("✅ Recommendations generated!");
      } else {
        // Demo recommendations
        const demoRecs = [
          {
            collegeName: "IIT Bombay",
            course: preferences.preferredBranch[0] || "Computer Science",
            cutoffScore: 98.5,
            probability: 75,
            status: "Target",
            fees: 250000,
            location: "Mumbai",
          },
          {
            collegeName: "NIT Trichy",
            course: preferences.preferredBranch[0] || "Computer Science",
            cutoffScore: 96.2,
            probability: 60,
            status: "Target",
            fees: 180000,
            location: "Tiruchirappalli",
          },
        ];
        setRecommendations(demoRecs);
        setMessage("✅ Demo: Recommendations generated!");
      }
    } catch (error) {
      setMessage("❌ Error: " + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleBranchChange = (branch) => {
    setPreferences((prev) => ({
      ...prev,
      preferredBranch: prev.preferredBranch.includes(branch)
        ? prev.preferredBranch.filter((b) => b !== branch)
        : [...prev.preferredBranch, branch],
    }));
  };

  useEffect(() => {
    if (token) {
      fetchDocuments();
    } else {
      fetchDocumentsDemo();
    }
  }, [token]);

  const getProbabilityColor = (probability) => {
    if (probability >= 70) return "green";
    if (probability >= 40) return "orange";
    return "red";
  };

  if (!isLoggedIn && !token) {
    return (
      <div
        style={{
          padding: "20px",
          maxWidth: "500px",
          margin: "50px auto",
          border: "1px solid #ddd",
          borderRadius: "10px",
        }}
      >
        <h2>🔐 Admission Guidance Module 5</h2>
        <p>Please login to continue or use Demo Mode</p>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "15px" }}>
            <input
              type="email"
              placeholder="Email"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
          <div style={{ marginBottom: "15px" }}>
            <input
              type="password"
              placeholder="Password"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "10px",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Login / Continue as Demo
          </button>
        </form>
        <p style={{ marginTop: "15px", fontSize: "12px", color: "#666" }}>
          Demo Mode: Click login without credentials to try the features
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1>🎓 Admission Guidance Module 5</h1>

      {message && (
        <div
          style={{
            padding: "10px",
            margin: "10px 0",
            backgroundColor: "#e0f7fa",
            borderRadius: "5px",
          }}
        >
          {message}
        </div>
      )}

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>📝 Your Preferences</h2>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "15px" }}>
              <label>Exam Type: </label>
              <select
                value={preferences.examType}
                onChange={(e) =>
                  setPreferences({ ...preferences, examType: e.target.value })
                }
                style={{ width: "100%", padding: "8px", marginTop: "5px" }}
              >
                {examTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label>Exam Score (out of 100): </label>
              <input
                type="number"
                value={preferences.examScore}
                onChange={(e) =>
                  setPreferences({ ...preferences, examScore: e.target.value })
                }
                placeholder="Enter your score (e.g., 85.5)"
                style={{ width: "100%", padding: "8px", marginTop: "5px" }}
                required
              />
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label>Preferred Branches: </label>
              {branches.map((branch) => (
                <div key={branch}>
                  <label>
                    <input
                      type="checkbox"
                      checked={preferences.preferredBranch.includes(branch)}
                      onChange={() => handleBranchChange(branch)}
                    />
                    {branch}
                  </label>
                </div>
              ))}
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label>Annual Budget (₹): </label>
              <input
                type="number"
                value={preferences.budget}
                onChange={(e) =>
                  setPreferences({ ...preferences, budget: e.target.value })
                }
                placeholder="e.g., 200000"
                style={{ width: "100%", padding: "8px", marginTop: "5px" }}
              />
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label>Category: </label>
              <select
                value={preferences.category}
                onChange={(e) =>
                  setPreferences({ ...preferences, category: e.target.value })
                }
                style={{ width: "100%", padding: "8px", marginTop: "5px" }}
              >
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="EWS">EWS</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              {loading ? "Loading..." : "Get Recommendations"}
            </button>
          </form>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>🎯 College Recommendations</h2>
          {recommendations.length === 0 ? (
            <p>Enter your preferences to see college recommendations</p>
          ) : (
            <div>
              {recommendations.map((college, index) => (
                <div
                  key={index}
                  style={{
                    borderBottom: "1px solid #eee",
                    padding: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <h3>{college.collegeName}</h3>
                  <p>
                    <strong>Course:</strong> {college.course}
                  </p>
                  <p>
                    <strong>Cutoff:</strong> {college.cutoffScore}%
                  </p>
                  <p>
                    <strong>Admission Probability:</strong>
                    <span
                      style={{
                        color: getProbabilityColor(college.probability),
                        fontWeight: "bold",
                      }}
                    >
                      {college.probability}%
                    </span>
                  </p>
                  <p>
                    <strong>Status:</strong>
                    <span
                      style={{
                        backgroundColor:
                          college.status === "Safe"
                            ? "green"
                            : college.status === "Target"
                              ? "orange"
                              : "red",
                        color: "white",
                        padding: "2px 8px",
                        borderRadius: "5px",
                        marginLeft: "10px",
                      }}
                    >
                      {college.status}
                    </span>
                  </p>
                  <p>
                    <strong>Fees:</strong> ₹{college.fees?.toLocaleString()}
                  </p>
                  <p>
                    <strong>Location:</strong> {college.location}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div
        style={{
          marginTop: "20px",
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "10px",
        }}
      >
        <h2>📋 Required Documents for Admission</h2>
        <ul>
          {documents.map((doc) => (
            <li key={doc.id}>
              {doc.name}{" "}
              {doc.required && <span style={{ color: "red" }}>*Required</span>}
              <span
                style={{ marginLeft: "10px", fontSize: "12px", color: "#666" }}
              >
                ({doc.category})
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdmissionGuidance;
