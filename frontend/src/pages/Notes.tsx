import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = import.meta.env.VITE_BACKEND_URL
  ? `${import.meta.env.VITE_BACKEND_URL}/api`
  : "http://localhost:4000/api";

export default function Notes() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [notes, setNotes] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) navigate("/");
    fetchNotes();
  }, []);

  async function fetchNotes() {
    try {
      const res = await axios.get(`${API}/notes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes(res.data.notes);
    } catch (err: any) {
      setMsg(err.response?.data?.message || "Failed to load notes");
    }
  }

  async function createNote() {
    try {
      await axios.post(
        `${API}/notes`,
        { title, body },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle("");
      setBody("");
      setMsg("✅ Note Created");
      fetchNotes();
    } catch (err: any) {
      setMsg(err.response?.data?.message || "Failed to create");
    }
  }

  async function del(id: string) {
    try {
      await axios.delete(`${API}/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMsg("🗑️ Note Deleted");
      fetchNotes();
    } catch (err: any) {
      setMsg(err.response?.data?.message || "Failed to delete");
    }
  }

  return (
    <div className="container py-5" style={{ background: "#f8f9fa", minHeight: "100vh" }}>
      <div className="text-center mb-5">
        <h2 className="fw-bold text-primary">📝 Your Notes</h2>
        <p className="text-muted">Create, view, and manage your personal notes</p>
      </div>

      {/* Create Note */}
      <div className="card shadow-lg mb-5">
        <div className="card-body">
          <h5 className="card-title text-secondary">Add a new note</h5>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-control mb-3"
          />
          <textarea
            placeholder="Body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="form-control mb-3"
            rows={3}
          />
          <button onClick={createNote} className="btn btn-primary w-100">
            ➕ Create Note
          </button>
        </div>
      </div>

      {/* Notes List */}
      <div className="row">
        {notes.map((n) => (
          <div key={n._id} className="col-md-6 mb-4">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-body">
                <h5 className="card-title">{n.title}</h5>
                <p className="card-text">{n.body}</p>
                <small className="text-muted">
                  {new Date(n.createdAt).toLocaleString()}
                </small>
              </div>
              <div className="card-footer bg-transparent border-0">
                <button
                  onClick={() => del(n._id)}
                  className="btn btn-outline-danger btn-sm"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Messages */}
      {msg && (
        <div className="alert alert-info text-center mt-4">{msg}</div>
      )}
    </div>
  );
}

