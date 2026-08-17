import { useEffect, useState } from "react";
import api from "../api/axios.js";
import Loader from "../components/Loader.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { IconBell, IconInbox, IconCheck } from "../components/icons.jsx";

function timeAgo(dateStr) {
  const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    api
      .get("/notifications")
      .then(({ data }) => setNotifications(data.notifications || []))
      .catch((err) => setError(err.response?.data?.message || "Failed to load notifications."))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const markRead = async (id) => {
    await api.patch(`/notifications/${id}/read`);
    setNotifications((list) => list.map((n) => (n._id === id ? { ...n, read: true } : n)));
  };

  const markAllRead = async () => {
    await api.patch("/notifications/read-all");
    setNotifications((list) => list.map((n) => ({ ...n, read: true })));
  };

  if (loading) return <Loader />;

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="page-shell" style={{ maxWidth: 760, margin: "0 auto" }}>
      <div className="page-header">
        <div>
          <span className="eyebrow">Notifications</span>
          <h1>Notifications</h1>
          <p>{unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}</p>
        </div>
        {unreadCount > 0 && (
          <button className="btn btn-ghost" onClick={markAllRead}>
            <IconCheck width={16} height={16} /> Mark all as read
          </button>
        )}
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {notifications.length === 0 ? (
        <div className="card card-pad">
          <EmptyState icon={IconInbox} title="No notifications yet" description="You'll see match and request updates here." />
        </div>
      ) : (
        <div className="card">
          {notifications.map((n) => (
            <div key={n._id} className={`notif-row ${n.read ? "" : "unread"}`}>
              <span className="notif-icon"><IconBell width={17} height={17} /></span>
              <div className="notif-body">
                <div className="title-row">
                  <strong style={{ fontSize: "0.92rem" }}>{n.title}</strong>
                  <span className="notif-time">{timeAgo(n.createdAt)}</span>
                </div>
                <p style={{ margin: "4px 0 0", fontSize: "0.86rem", color: "var(--color-text-muted)" }}>{n.message}</p>
                {!n.read && (
                  <button className="btn btn-ghost btn-sm" style={{ marginTop: 10 }} onClick={() => markRead(n._id)}>
                    Mark as read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
