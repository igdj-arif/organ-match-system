import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";

const GENDERS = ["male", "female", "other"];
const URGENCIES = ["critical", "high", "medium", "low"];

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [meta, setMeta] = useState({ bloodGroups: [], organs: [] });
  const [form, setForm] = useState({
    name: user.name || "",
    phone: user.phone || "",
    bloodGroup: user.bloodGroup || "",
    city: user.city || "",
    age: user.age || "",
    gender: user.gender || "",
    medicalNotes: user.medicalNotes || "",
    organsToDonate: user.organsToDonate || [],
    availability: user.availability || "available",
    organNeeded: user.organNeeded || "",
    urgency: user.urgency || "medium",
  });
  const [loadingMeta, setLoadingMeta] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    api.get("/users/meta").then(({ data }) => setMeta(data)).finally(() => setLoadingMeta(false));
  }, []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const toggleOrgan = (organ) => {
    setForm((f) => ({
      ...f,
      organsToDonate: f.organsToDonate.includes(organ)
        ? f.organsToDonate.filter((o) => o !== organ)
        : [...f.organsToDonate, organ],
    }));
  };

  const onSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const { data } = await api.put("/users/profile", form);
      updateUser(data.user);
      setMessage({ type: "success", text: "Profile updated successfully." });
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Failed to update profile." });
    } finally {
      setSaving(false);
    }
  };

  if (loadingMeta) return <Loader />;

  const essentials = ["bloodGroup", "city"];
  const filled = essentials.filter((f) => !!form[f]).length +
    (user.role === "donor" ? (form.organsToDonate.length > 0 ? 1 : 0) : (form.organNeeded ? 1 : 0));
  const completeness = Math.round((filled / (essentials.length + 1)) * 100);

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <span className="eyebrow">Your profile</span>
          <h1>Profile settings</h1>
          <p>Keep your medical and contact details accurate — this is what powers your matches.</p>
        </div>
      </div>

      <div className="profile-grid">
        <div className="card card-pad">
          {message && <div className={`alert alert-${message.type}`}>{message.text}</div>}

          <form onSubmit={onSave}>
            <h3>Contact details</h3>
            <div className="form-row-2">
              <div className="field">
                <label>Full name</label>
                <input className="input" name="name" value={form.name} onChange={onChange} required />
              </div>
              <div className="field">
                <label>Phone</label>
                <input className="input" name="phone" value={form.phone} onChange={onChange} required />
              </div>
            </div>

            <h3 style={{ marginTop: 8 }}>Medical details</h3>
            <div className="form-row-2">
              <div className="field">
                <label>Blood group</label>
                <select className="select" name="bloodGroup" value={form.bloodGroup} onChange={onChange} required>
                  <option value="">Select blood group</option>
                  {meta.bloodGroups.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
              <div className="field">
                <label>City</label>
                <input className="input" name="city" placeholder="e.g. Jaipur" value={form.city} onChange={onChange} required />
              </div>
            </div>
            <div className="form-row-2">
              <div className="field">
                <label>Age</label>
                <input className="input" type="number" min="0" max="120" name="age" value={form.age} onChange={onChange} />
              </div>
              <div className="field">
                <label>Gender</label>
                <select className="select" name="gender" value={form.gender} onChange={onChange}>
                  <option value="">Prefer not to say</option>
                  {GENDERS.map((g) => <option key={g} value={g}>{g[0].toUpperCase() + g.slice(1)}</option>)}
                </select>
              </div>
            </div>

            {user.role === "donor" ? (
              <>
                <div className="field">
                  <label>Organs you're willing to donate</label>
                  <div className="checkbox-grid">
                    {meta.organs.map((organ) => (
                      <label
                        key={organ}
                        className={`checkbox-chip ${form.organsToDonate.includes(organ) ? "active" : ""}`}
                      >
                        <input
                          type="checkbox"
                          checked={form.organsToDonate.includes(organ)}
                          onChange={() => toggleOrgan(organ)}
                          style={{ accentColor: "var(--color-primary)" }}
                        />
                        {organ}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="field">
                  <label>Availability</label>
                  <select className="select" name="availability" value={form.availability} onChange={onChange}>
                    <option value="available">Available</option>
                    <option value="unavailable">Unavailable</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                <div className="form-row-2">
                  <div className="field">
                    <label>Organ needed</label>
                    <select className="select" name="organNeeded" value={form.organNeeded} onChange={onChange} required>
                      <option value="">Select organ</option>
                      {meta.organs.map((organ) => <option key={organ} value={organ}>{organ}</option>)}
                    </select>
                  </div>
                  <div className="field">
                    <label>Urgency level</label>
                    <select className="select" name="urgency" value={form.urgency} onChange={onChange}>
                      {URGENCIES.map((u) => <option key={u} value={u}>{u[0].toUpperCase() + u.slice(1)}</option>)}
                    </select>
                  </div>
                </div>
              </>
            )}

            <div className="field">
              <label>Medical notes (optional)</label>
              <textarea className="textarea" name="medicalNotes" value={form.medicalNotes} onChange={onChange} placeholder="Anything relevant for a potential match to know." />
            </div>

            <button className="btn btn-primary" type="submit" disabled={saving}>
              {saving ? "Saving…" : "Save profile"}
            </button>
          </form>
        </div>

        <div className="card profile-summary">
          <span className="avatar-circle" style={{ margin: "0 auto" }}>{user.name[0]?.toUpperCase()}</span>
          <h3>{user.name}</h3>
          <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.88rem" }}>{user.email}</p>
          <span className="role-tag">{user.role}</span>

          <div style={{ textAlign: "left", marginTop: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", fontWeight: 600 }}>
              <span>Profile completeness</span>
              <span>{completeness}%</span>
            </div>
            <div className="completeness-track">
              <div className="completeness-fill" style={{ width: `${completeness}%` }} />
            </div>
            {completeness < 100 && (
              <p style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", margin: "10px 0 0" }}>
                Complete your profile to appear in match results.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
