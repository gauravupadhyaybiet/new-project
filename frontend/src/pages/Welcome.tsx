import React from "react";
import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const payload = token ? JSON.parse(atob(token.split(".")[1])) : null;

  function logout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-gradient">
      <div className="card shadow-lg p-5 text-center" style={{ maxWidth: "600px", width: "100%" }}>
        <h2 className="text-primary fw-bold mb-4">🎉 Welcome Back!</h2>

        {payload ? (
          <div className="mb-4">
            <p className="fs-5">
              <strong>Email:</strong> {payload.email}
            </p>
            <p className="fs-6 text-muted">
              <strong>User ID:</strong> {payload.id}
            </p>
          </div>
        ) : (
          <p className="text-danger">⚠️ No user info found</p>
        )}

        <div className="d-flex justify-content-center gap-3">
          <button
            className="btn btn-success px-4"
            onClick={() => navigate("/notes")}
          >
            📒 Manage Notes
          </button>
          <button className="btn btn-outline-danger px-4" onClick={logout}>
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}

