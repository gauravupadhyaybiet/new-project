import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_BACKEND_URL
  ? `${import.meta.env.VITE_BACKEND_URL}/api`
  : "http://localhost:4000/api";
const BACKEND_GOOGLE = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    if (token) {
      localStorage.setItem("token", token);
      navigate("/welcome");
    }
  }, []);

  async function sendOtp(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    try {
      await axios.post(`${API}/auth/send-otp`, { email });
      setMessage("✅ OTP sent — check your email");
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Failed to send OTP");
    }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    try {
      const res = await axios.post(`${API}/auth/verify-otp`, { email, code: otp });
      localStorage.setItem("token", res.data.token);
      navigate("/welcome");
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Failed to verify OTP");
    }
  }

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ maxWidth: "420px", width: "100%" }}>
        <h2 className="text-center text-primary mb-4">🚀 Sign Up</h2>
        <p className="text-center text-muted mb-4">
          Sign up with your email OTP or Google account
        </p>

        {/* Email OTP form */}
        <form onSubmit={sendOtp} className="mb-3">
          <div className="mb-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="form-control"
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            📩 Send OTP
          </button>
        </form>

        {/* OTP Verification form */}
        <form onSubmit={verify}>
          <div className="mb-3">
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter OTP"
              required
              className="form-control"
            />
          </div>
          <button type="submit" className="btn btn-success w-100">
            ✅ Verify & Sign Up
          </button>
        </form>

        {/* Divider */}
        <div className="text-center text-muted my-3">OR</div>

        {/* Google Login */}
        <a href={`${BACKEND_GOOGLE}/auth/google`} className="btn btn-outline-danger w-100">
          <img
            src="https://developers.google.com/identity/images/g-logo.png"
            alt="Google logo"
            width="20"
            className="me-2"
          />
          Sign in with Google
        </a>

        {/* Message */}
        {message && (
          <div className="alert alert-info text-center mt-3 p-2" role="alert">
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

