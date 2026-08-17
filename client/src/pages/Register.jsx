import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { IconPulse, IconDroplet, IconUsers } from "../components/icons.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", role: "donor" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    try {
      const user = await register(form);
      navigate(user.role === "donor" ? "/donor-dashboard" : "/recipient-dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Could not create your account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="card auth-card">
        <div className="auth-head">
          <span className="brand-mark" style={{ width: 44, height: 44, borderRadius: 12 }}>
            <IconPulse color="#fff" width={22} height={22} />
          </span>
          <h1>Create your account</h1>
          <p>Takes about a minute. You'll add medical details next.</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" className="input" placeholder="Jordan Lee" value={form.name} onChange={onChange} required />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" className="input" placeholder="you@example.com" value={form.email} onChange={onChange} required />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone number</label>
            <input id="phone" name="phone" type="tel" className="input" placeholder="+91 98765 43210" value={form.phone} onChange={onChange} required />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" className="input" placeholder="At least 6 characters" value={form.password} onChange={onChange} required />
          </div>

          <div className="field">
            <label>I am a</label>
            <div className="role-toggle">
              <div
                className={`role-option ${form.role === "donor" ? "active" : ""}`}
                onClick={() => setForm({ ...form, role: "donor" })}
              >
                <IconDroplet width={18} height={18} color="var(--color-primary)" />
                <strong>Donor</strong>
                <span>I want to donate an organ</span>
              </div>
              <div
                className={`role-option ${form.role === "recipient" ? "active" : ""}`}
                onClick={() => setForm({ ...form, role: "recipient" })}
              >
                <IconUsers width={18} height={18} color="var(--color-accent-dark)" />
                <strong>Recipient</strong>
                <span>I'm looking for a donor</span>
              </div>
            </div>
          </div>

          <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
            {submitting ? "Creating account…" : "Create account"}
          </button>
        </form>

        <div className="auth-foot">
          Already have an account? <Link to="/login">Log in</Link>
        </div>
      </div>
    </div>
  );
}
