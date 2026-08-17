import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import StatCard from "../components/StatCard.jsx";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { UrgencyBadge, StatusBadge, BloodBadge } from "../components/Badges.jsx";
import { IconArrowRight, IconDroplet, IconInbox, IconBell } from "../components/icons.jsx";

export default function RecipientDashboard() {
  const { user } = useAuth();
  const [matches, setMatches] = useState([]);
  const [requests, setRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      try {
        const calls = [
          user.profileComplete ? api.get("/matches") : Promise.resolve({ data: { matches: [] } }),
          api.get("/requests"),
          api.get("/notifications"),
        ];
        const [matchesRes, requestsRes, notifRes] = await Promise.all(calls);
        if (!active) return;
        setMatches(matchesRes.data.matches || []);
        setRequests(requestsRes.data.requests || []);
        setNotifications(notifRes.data.notifications || []);
      } catch (e) {
        // sections fall back to empty states
      } finally {
        active && setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [user.profileComplete]);

  if (loading) return <Loader />;

  const pendingRequests = requests.filter((r) => r.status === "pending");
  const topMatches = matches.slice(0, 3);

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <span className="eyebrow">Recipient dashboard</span>
          <h1>Welcome back, {user.name.split(" ")[0]}</h1>
          <p>Here's the latest on your search for a donor.</p>
        </div>
        <Link to="/find-matches" className="btn btn-primary">
          Find donors <IconArrowRight width={16} height={16} />
        </Link>
      </div>

      {!user.profileComplete && (
        <div className="card card-pad profile-alert" style={{ marginBottom: 28, borderColor: "var(--color-accent)" }}>
          <div>
            <h3 style={{ margin: "0 0 4px" }}>Complete your recipient profile</h3>
            <p style={{ margin: 0, color: "var(--color-text-muted)" }}>
              Add your blood group, city, organ needed and urgency level to start seeing matches.
            </p>
          </div>
          <Link to="/profile" className="btn btn-accent">Complete profile</Link>
        </div>
      )}

      <div className="stat-grid">
        <StatCard label="Urgency level" value={user.urgency ? user.urgency[0].toUpperCase() + user.urgency.slice(1) : "—"} sub="Set in Profile" />
        <StatCard label="Organ needed" value={user.organNeeded || "—"} />
        <StatCard label="Ranked matches" value={matches.length} sub="Donors you're compatible with" />
        <StatCard label="Pending requests" value={pendingRequests.length} sub="Awaiting a response" />
      </div>

      <div className="dash-grid">
        <div>
          <div className="card card-pad">
            <div className="section-title">
              <h2>Top compatible donors</h2>
              <Link to="/find-matches">View all</Link>
            </div>
            {topMatches.length === 0 ? (
              <EmptyState
                icon={IconDroplet}
                title="No matches yet"
                description={user.profileComplete ? "No compatible donors found right now — check back later." : "Complete your profile to see ranked matches."}
              />
            ) : (
              <ul>
                {topMatches.map((m) => (
                  <li className="dash-list-item" key={m.user._id}>
                    <div className="who">
                      <span className="avatar-circle">{m.user.name[0]}</span>
                      <div>
                        <div style={{ fontWeight: 600 }}>{m.user.name}</div>
                        <div className="who-meta">{m.user.organsToDonate?.join(", ")} · {m.user.city || "No city set"}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <BloodBadge group={m.user.bloodGroup} />
                      <Link to={`/matches/${m.user._id}`} className="btn btn-ghost btn-sm">View</Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card card-pad" style={{ marginTop: 20 }}>
            <div className="section-title">
              <h2>Recent requests</h2>
              <Link to="/requests">View all</Link>
            </div>
            {requests.length === 0 ? (
              <EmptyState icon={IconInbox} title="No requests yet" description="Requests you send or receive will show up here." />
            ) : (
              <ul>
                {requests.slice(0, 4).map((r) => (
                  <li className="dash-list-item" key={r._id}>
                    <div className="who">
                      <span className="avatar-circle">{r.donor.name[0]}</span>
                      <div>
                        <div style={{ fontWeight: 600 }}>{r.donor.name}</div>
                        <div className="who-meta">{r.organ} · sent {new Date(r.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <StatusBadge status={r.status} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div>
          <div className="card card-pad side-card">
            <div className="section-title">
              <h2>Your profile</h2>
              <Link to="/profile">Edit</Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="who-meta">Blood group</span>
                <BloodBadge group={user.bloodGroup} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="who-meta">City</span>
                <span>{user.city || "—"}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="who-meta">Urgency</span>
                <UrgencyBadge level={user.urgency} />
              </div>
            </div>
          </div>

          <div className="card card-pad side-card">
            <div className="section-title">
              <h2>Notifications</h2>
              <Link to="/notifications">View all</Link>
            </div>
            {notifications.length === 0 ? (
              <EmptyState icon={IconBell} title="You're all caught up" />
            ) : (
              <ul>
                {notifications.slice(0, 4).map((n) => (
                  <li className="dash-list-item" key={n._id}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.88rem" }}>{n.title}</div>
                      <div className="who-meta">{n.message}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
