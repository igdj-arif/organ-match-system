import { useNavigate } from "react-router-dom";
import { BloodBadge, UrgencyBadge } from "./Badges.jsx";
import ScoreRing from "./ScoreRing.jsx";
import { IconMapPin, IconArrowRight } from "./icons.jsx";

export default function MatchCard({ match }) {
  const navigate = useNavigate();
  const { user, score, breakdown } = match;
  const isRecipient = !!user.organNeeded;

  return (
    <div className="card card-pad match-card">
      <div className="match-card-top">
        <div className="match-card-id">
          <span className="avatar-circle" style={{ width: 44, height: 44, fontSize: "1rem" }}>
            {user.name?.[0]?.toUpperCase()}
          </span>
          <div>
            <h3 style={{ margin: 0, fontSize: "1.05rem" }}>{user.name}</h3>
            <div className="match-card-meta">
              <IconMapPin width={13} height={13} /> {user.city || "Location not set"}
            </div>
          </div>
        </div>
        <ScoreRing score={score} />
      </div>

      <div className="match-card-tags">
        <BloodBadge group={user.bloodGroup} />
        <span className="badge" style={{ background: "var(--color-surface-sunken)", color: "var(--color-text)" }}>
          {isRecipient ? user.organNeeded : user.organsToDonate?.join(", ")}
        </span>
        {isRecipient && <UrgencyBadge level={user.urgency} />}
      </div>

      <div className="match-card-breakdown">
        <span className={breakdown.bloodMatch ? "match-yes" : "match-no"}>Blood type compatible</span>
        <span className={breakdown.organMatch ? "match-yes" : "match-no"}>Organ compatible</span>
        <span className={breakdown.cityMatch ? "match-yes" : "match-no"}>Same city</span>
      </div>

      <button className="btn btn-primary btn-block" onClick={() => navigate(`/matches/${user._id}`)}>
        View match details <IconArrowRight width={16} height={16} />
      </button>
    </div>
  );
}
