import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import "../Styles/profile.css";

export default function Profile() {
  const token = localStorage.getItem("token");

  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editing, setEditing] = useState(false);

  const [form, setForm] = useState({ number: "", position: "", phone: "" });

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/players/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(({ data }) => {
        setPlayer(data);
        setForm({
          number:   data.number   || "",
          position: data.position || "",
          phone:    data.phone    || "",
        });
      })
      .catch(() => setError("Failed to load profile"))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const { data } = await axios.put(
        "http://localhost:5000/api/players/me",
        form,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPlayer(data);
      setSuccess("Profile updated!");
      setEditing(false);
    } catch {
      setError("Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <><Navbar /><p className="profile-loading">Loading...</p></>;

  return (
    <>
      <Navbar />
      <div className="profile">

        <div className="profile-header">
          <div className="profile-avatar">
            {player?.user?.name?.[0]?.toUpperCase() || "?"}
          </div>
          <div>
            <h1 className="profile-name">{player?.user?.name}</h1>
            <p className="profile-email">{player?.user?.email}</p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <span className="profile-stat-val">{player?.stats?.goals ?? 0}</span>
            <span className="profile-stat-label">Goals</span>
          </div>
          <div className="profile-stat">
            <span className="profile-stat-val">{player?.stats?.assists ?? 0}</span>
            <span className="profile-stat-label">Assists</span>
          </div>
          <div className="profile-stat">
            <span className="profile-stat-val">{player?.stats?.minutesPlayed ?? 0}</span>
            <span className="profile-stat-label">Minutes</span>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-card-top">
            <h2 className="profile-card-title">Player Info</h2>
            {!editing && (
              <button className="profile-edit-btn" onClick={() => { setEditing(true); setSuccess(""); }}>
                Edit
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSave} className="profile-form">
              <div className="profile-form-group">
                <label className="profile-label">Jersey Number</label>
                <input
                  className="profile-input"
                  type="number"
                  name="number"
                  value={form.number}
                  onChange={handleChange}
                  placeholder="e.g. 10"
                />
              </div>
              <div className="profile-form-group">
                <label className="profile-label">Position</label>
                <select
                  className="profile-input"
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                >
                  <option value="">Select position</option>
                  <option value="GK">GK — Goalkeeper</option>
                  <option value="DEF">DEF — Defender</option>
                  <option value="MID">MID — Midfielder</option>
                  <option value="FWD">FWD — Forward</option>
                </select>
              </div>
              <div className="profile-form-group">
                <label className="profile-label">Phone</label>
                <input
                  className="profile-input"
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="e.g. +216 12 345 678"
                />
              </div>

              {error   && <p className="profile-error">{error}</p>}

              <div className="profile-form-actions">
                <button className="profile-save-btn" type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>
                <button
                  className="profile-cancel-btn"
                  type="button"
                  onClick={() => setEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="profile-info">
              <div className="profile-row">
                <span className="profile-row-label">Jersey #</span>
                <span className="profile-row-val">{player?.number || "—"}</span>
              </div>
              <div className="profile-row">
                <span className="profile-row-label">Position</span>
                <span className="profile-row-val">{player?.position || "—"}</span>
              </div>
              <div className="profile-row">
                <span className="profile-row-label">Phone</span>
                <span className="profile-row-val">{player?.phone || "—"}</span>
              </div>
              {success && <p className="profile-success">{success}</p>}
            </div>
          )}
        </div>

      </div>
    </>
  );
}