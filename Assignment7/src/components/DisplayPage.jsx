import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function DisplayPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    // Prefer navigation state, fallback to localStorage
    if (location.state) {
      setData(location.state);
    } else {
      const stored = localStorage.getItem("latestSubmission");
      if (stored) {
        setData(JSON.parse(stored));
      }
    }
  }, [location.state]);

  if (!data) {
    return (
      <div className="card">
        <h2>No submission found</h2>
        <p>Redirecting you back to the form...</p>
        <button className="btn" onClick={() => navigate("/")}>Go to Form</button>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>Submission Details</h1>

      <div className="display-row" style={{ color: "black" }}>
        <strong>Name:</strong> <span>{data.name}</span>
      </div>

      <div className="display-row" style={{ color: "black" }}>
        <strong>Email:</strong> <span>{data.email}</span>
      </div>

      <div className="display-row" style={{ color: "black" }}>
        <strong>Age:</strong> <span>{data.age || "—"}</span>
      </div>

      <div className="display-row" style={{ color: "black" }}>
        <strong>Message:</strong>
        <p className="display-message">{data.message}</p>
      </div>

      <div className="actions">
        <button className="btn" onClick={() => navigate(-1)}>Back</button>
        <button
          className="btn ghost"
          onClick={() => {
            localStorage.removeItem("latestSubmission");
            navigate("/");
          }}
        >
          New Submission
        </button>
      </div>
    </div>
  );
}
