import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";
import ScoreRing from "../components/ScoreRing.jsx";
import { BloodBadge, UrgencyBadge } from "../components/Badges.jsx";
import { IconCheck, IconX, IconMapPin, IconArrowRight } from "../components/icons.jsx";

export default function MatchDetails() {
  const { userId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .get(`/matches/${userId}`)
      .then(({ data }) => active && setDetail(data))
      .catch((err) => active && setError(err.response?.data?.message || "Could not load this match."))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [userId]);

  const sendRequest = async () => {
    setSending(true);
    setError("");
    try {
      await api.post("/requests", { targetUserId: userId, message });
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.message || "Could not send request.");
    } finally {
      setSending(false);
    }
  };

  if (loading) return <Loader />;
  if (error && !detail) {
    return (
      <div className="page-shell">
        <div className="alert alert-error">{error}</div>
        <Link to="/find-matches" className="btn btn-ghost">Back to matches</Link>
      </div>
    );
  }

  const { donor, recipient, score, compatible, breakdown } = detail;
  const other = user.role === "donor" ? recipient : donor;

  return (
    <div className="page-shell" style={{ maxWidth: 860, margin: "0 auto" }}>
      <div className="page-header">
        <div>
          <span className="eyebrow">Match details</span>
          <h1>{user.name} &amp; {other.name}</h1>
          <p>A closer look at why this match scored {score}%.</p>
        </div>
        <Link to="/find-matches" className="btn btn-ghost">Back to matches</Link>
      </div>

      <div className="card detail-hero" style={{ marginBottom: 24 }}>
        <div className="detail-person">
          <span className="avatar-circle">{donor.name[0]}</span>
          <h3 style={{ margin: "0 0 4px" }}>{donor.name}</h3>
          <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.85rem" }}>Donor</p>
          <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
            <BloodBadge group={donor.bloodGroup} />
          </div>
        </div>

        <div className="detail-vs">
          <ScoreRing score={score} size={104} />
          <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--color-text-muted)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Compatibility
          </span>
        </div>

        <div className="detail-person">
          <span className="avatar-circle">{recipient.name[0]}</span>
          <h3 style={{ margin: "0 0 4px" }}>{recipient.name}</h3>
          <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "0.85rem" }}>Recipient</p>
          <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
            <BloodBadge group={recipient.bloodGroup} />
            <UrgencyBadge level={recipient.urgency} />
          </div>
        </div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 24 }}>
        <h3 style={{ marginBottom: 4 }}>Compatibility breakdown</h3>
        <p style={{ color: "var(--color-text-muted)", marginBottom: 0 }}>
          Organ requested: <strong>{recipient.organNeeded}</strong>
        </p>
        <div className="detail-checklist">
          <div className={`check-row ${breakdown.bloodMatch ? "ok" : "no"}`}>
            {breakdown.bloodMatch ? <IconCheck className="check-icon-ok" width={18} height={18} /> : <IconX className="check-icon-no" width={18} height={18} />}
            <div>
              <strong style={{ display: "block", fontSize: "0.9rem" }}>Blood type</strong>
              <span style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>{donor.bloodGroup} → {recipient.bloodGroup}</span>
            </div>
          </div>
          <div className={`check-row ${breakdown.organMatch ? "ok" : "no"}`}>
            {breakdown.organMatch ? <IconCheck className="check-icon-ok" width={18} height={18} /> : <IconX className="check-icon-no" width={18} height={18} />}
            <div>
              <strong style={{ display: "block", fontSize: "0.9rem" }}>Organ match</strong>
              <span style={{ fontSize: "0.8rem", color: "var(--color-text-muted)" }}>{recipient.organNeeded}</span>
            </div>
          </div>
          <div className={`check-row ${breakdown.cityMatch ? "ok" : "no"}`}>
            {breakdown.cityMatch ? <IconCheck className="check-icon-ok" width={18} height={18} /> : <IconX className="check-icon-no" width={18} height={18} />}
            <div>
              <strong style={{ display: "block", fontSize: "0.9rem" }}>Same city</strong>
              <span style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", display: "flex", alignItems: "center", gap: 4 }}>
                <IconMapPin width={12} height={12} /> {donor.city || "—"} / {recipient.city || "—"}
              </span>
            </div>
          </div>
          <div className="check-row ok">
            <IconCheck className="check-icon-ok" width={18} height={18} />
            <div>
              <strong style={{ display: "block", fontSize: "0.9rem" }}>Urgency considered</strong>
              <span style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", textTransform: "capitalize" }}>{recipient.urgency}</span>
            </div>
          </div>
        </div>
      </div>

      {!compatible ? (
        <div className="alert alert-info">
          This profile isn't compatible on blood type or organ, so a request can't be sent.
        </div>
      ) : sent ? (
        <div className="alert alert-success">
          Your request has been sent to {other.name}. You can track its status in Requests.
        </div>
      ) : (
        <div className="card card-pad">
          <h3 style={{ marginBottom: 12 }}>Send a match request</h3>
          {error && <div className="alert alert-error">{error}</div>}
          <div className="field">
            <label>Message (optional)</label>
            <textarea
              className="textarea"
              placeholder={`Introduce yourself to ${other.name}…`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={sendRequest} disabled={sending}>
            {sending ? "Sending…" : "Send request"} <IconArrowRight width={16} height={16} />
          </button>
        </div>
      )}
    </div>
  );
}
