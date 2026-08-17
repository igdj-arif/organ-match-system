import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { StatusBadge, BloodBadge } from "../components/Badges.jsx";
import { IconInbox } from "../components/icons.jsx";

const TABS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "accepted", label: "Accepted" },
  { key: "completed", label: "Completed" },
  { key: "declined", label: "Declined / Cancelled" },
];

export default function Requests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("all");
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    api
      .get("/requests")
      .then(({ data }) => setRequests(data.requests || []))
      .catch((err) => setError(err.response?.data?.message || "Failed to load requests."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const updateStatus = async (id, status) => {
    setBusyId(id);
    try {
      await api.patch(`/requests/${id}`, { status });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Could not update request.");
    } finally {
      setBusyId(null);
    }
  };

  const filtered = requests.filter((r) => {
    if (tab === "all") return true;
    if (tab === "declined") return r.status === "declined" || r.status === "cancelled";
    return r.status === tab;
  });

  if (loading) return <Loader />;

  return (
    <div className="page-shell">
      <div className="page-header">
        <div>
          <span className="eyebrow">Requests</span>
          <h1>Match requests</h1>
          <p>Track requests you've sent and received, and respond to the ones waiting on you.</p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={`tab-btn ${tab === t.key ? "active" : ""}`} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="card card-pad">
          <EmptyState icon={IconInbox} title="No requests here" description="Nothing matches this filter yet." />
        </div>
      ) : (
        <div className="card">
          {filtered.map((r) => {
            const isDonorSide = user.role === "donor";
            const other = isDonorSide ? r.recipient : r.donor;
            const iInitiated = r.initiatedBy === user.role;
            const canRespond = r.status === "pending" && !iInitiated;

            return (
              <div className="request-row" key={r._id}>
                <div className="request-who">
                  <span className="avatar-circle">{other.name[0]}</span>
                  <div>
                    <div style={{ fontWeight: 600 }}>{other.name}</div>
                    <div className="who-meta">
                      {r.organ} · {iInitiated ? "You sent this" : "Sent to you"} · {new Date(r.createdAt).toLocaleDateString()}
                    </div>
                    {r.message && <div className="who-meta" style={{ marginTop: 4, fontStyle: "italic" }}>"{r.message}"</div>}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <BloodBadge group={other.bloodGroup} />
                  <StatusBadge status={r.status} />

                  {canRespond && (
                    <div className="request-actions">
                      <button className="btn btn-primary btn-sm" disabled={busyId === r._id} onClick={() => updateStatus(r._id, "accepted")}>
                        Accept
                      </button>
                      <button className="btn btn-danger btn-sm" disabled={busyId === r._id} onClick={() => updateStatus(r._id, "declined")}>
                        Decline
                      </button>
                    </div>
                  )}
                  {r.status === "accepted" && (
                    <div className="request-actions">
                      <button className="btn btn-ghost btn-sm" disabled={busyId === r._id} onClick={() => updateStatus(r._id, "completed")}>
                        Mark completed
                      </button>
                      <button className="btn btn-danger btn-sm" disabled={busyId === r._id} onClick={() => updateStatus(r._id, "cancelled")}>
                        Cancel
                      </button>
                    </div>
                  )}
                  {r.status === "pending" && iInitiated && (
                    <button className="btn btn-danger btn-sm" disabled={busyId === r._id} onClick={() => updateStatus(r._id, "cancelled")}>
                      Withdraw
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
