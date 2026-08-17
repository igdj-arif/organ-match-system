import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import MatchCard from "../components/MatchCard.jsx";
import { IconSearch, IconUsers } from "../components/icons.jsx";
import { Link } from "react-router-dom";

export default function FindMatches() {
  const { user } = useAuth();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [minScore, setMinScore] = useState(0);
  const [sortBy, setSortBy] = useState("score");

  useEffect(() => {
    if (!user.profileComplete) {
      setLoading(false);
      return;
    }
    let active = true;
    api
      .get("/matches")
      .then(({ data }) => active && setMatches(data.matches || []))
      .catch((err) => active && setError(err.response?.data?.message || "Failed to load matches."))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [user.profileComplete]);

  const filtered = useMemo(() => {
    let list = matches.filter((m) => m.score >= minScore);
    if (cityFilter.trim()) {
      list = list.filter((m) => (m.user.city || "").toLowerCase().includes(cityFilter.trim().toLowerCase()));
    }
    if (sortBy === "score") {
      list = [...list].sort((a, b) => b.score - a.score);
    } else if (sortBy === "urgency" && user.role === "donor") {
      const weight = { critical: 4, high: 3, medium: 2, low: 1 };
      list = [...list].sort((a, b) => (weight[b.user.urgency] || 0) - (weight[a.user.urgency] || 0));
    }
    return list;
  }, [matches, cityFilter, minScore, sortBy, user.role]);

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <span className="eyebrow">Find matches</span>
          <h1>{user.role === "donor" ? "Recipients compatible with you" : "Donors compatible with you"}</h1>
          <p>Ranked by blood-type and organ compatibility, location, and urgency.</p>
        </div>
      </div>

      {!user.profileComplete ? (
        <div className="card card-pad">
          <EmptyState
            icon={IconUsers}
            title="Complete your profile first"
            description="We need your blood group, city and organ details before we can compute matches."
            action={<Link to="/profile" className="btn btn-primary">Go to profile</Link>}
          />
        </div>
      ) : loading ? (
        <Loader />
      ) : error ? (
        <div className="alert alert-error">{error}</div>
      ) : (
        <>
          <div className="filter-bar">
            <div className="field" style={{ margin: 0 }}>
              <label>Filter by city</label>
              <input
                className="input"
                placeholder="e.g. Jaipur"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
              />
            </div>
            <div className="field" style={{ margin: 0 }}>
              <label>Minimum score</label>
              <select className="select" value={minScore} onChange={(e) => setMinScore(Number(e.target.value))}>
                <option value={0}>Any score</option>
                <option value={60}>60%+</option>
                <option value={75}>75%+</option>
                <option value={90}>90%+</option>
              </select>
            </div>
            <div className="field" style={{ margin: 0 }}>
              <label>Sort by</label>
              <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="score">Compatibility score</option>
                {user.role === "donor" && <option value="urgency">Urgency</option>}
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="card card-pad">
              <EmptyState
                icon={IconSearch}
                title="No matches found"
                description="Try widening your filters, or check back later as more profiles are added."
              />
            </div>
          ) : (
            <div className="match-grid">
              {filtered.map((m) => (
                <MatchCard key={m.user._id} match={m} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
