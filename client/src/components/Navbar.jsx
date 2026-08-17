import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { IconPulse, IconBell, IconMenu, IconX, IconLogOut, IconSettings, IconUser } from "./icons.jsx";
import api from "../api/axios.js";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!user) return;
    let active = true;
    api
      .get("/notifications")
      .then(({ data }) => active && setUnread(data.unreadCount))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [user]);

  const dashboardPath = user?.role === "donor" ? "/donor-dashboard" : "/recipient-dashboard";

  const links = user
    ? [
        { to: dashboardPath, label: "Dashboard" },
        { to: "/find-matches", label: "Find Matches" },
        { to: "/requests", label: "Requests" },
        { to: "/profile", label: "Profile" },
      ]
    : [];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">
            <IconPulse color="#fff" width={18} height={18} />
          </span>
          OrganMatch
        </Link>

        {user && (
          <nav className="nav-links">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? "active" : "")}>
                {l.label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="nav-actions">
          {user ? (
            <>
              <button
                className="nav-icon-btn"
                aria-label="Notifications"
                onClick={() => navigate("/notifications")}
              >
                <IconBell width={18} height={18} />
                {unread > 0 && <span className="nav-dot" />}
              </button>

              <div style={{ position: "relative" }}>
                <button className="avatar-btn" onClick={() => setMenuOpen((o) => !o)}>
                  <span className="avatar-circle">{user.name?.[0]?.toUpperCase() || "U"}</span>
                  <span className="hide-mobile">{user.name?.split(" ")[0]}</span>
                </button>
                {menuOpen && (
                  <div
                    className="card"
                    style={{
                      position: "absolute",
                      right: 0,
                      top: "calc(100% + 8px)",
                      width: 200,
                      padding: 8,
                      zIndex: 60,
                    }}
                    onMouseLeave={() => setMenuOpen(false)}
                  >
                    <button
                      className="link-btn"
                      style={{ display: "flex", gap: 8, alignItems: "center", width: "100%", padding: "10px 12px", background: "none", border: "none", cursor: "pointer", borderRadius: 8, fontWeight: 600 }}
                      onClick={() => { setMenuOpen(false); navigate("/settings"); }}
                    >
                      <IconSettings width={16} height={16} /> Settings
                    </button>
                    <button
                      className="link-btn"
                      style={{ display: "flex", gap: 8, alignItems: "center", width: "100%", padding: "10px 12px", background: "none", border: "none", cursor: "pointer", borderRadius: 8, fontWeight: 600, color: "var(--danger)" }}
                      onClick={handleLogout}
                    >
                      <IconLogOut width={16} height={16} /> Log out
                    </button>
                  </div>
                )}
              </div>

              <button className="nav-icon-btn nav-menu-btn" aria-label="Open menu" onClick={() => setDrawerOpen(true)}>
                <IconMenu width={18} height={18} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Log in</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Get started</Link>
            </>
          )}
        </div>
      </div>

      {drawerOpen && (
        <div className="mobile-drawer" onClick={() => setDrawerOpen(false)}>
          <div className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span className="brand" style={{ fontSize: "1.05rem" }}>OrganMatch</span>
              <button className="nav-icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                <IconX width={16} height={16} />
              </button>
            </div>
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setDrawerOpen(false)}>{l.label}</Link>
            ))}
            <Link to="/notifications" onClick={() => setDrawerOpen(false)}>Notifications</Link>
            <Link to="/settings" onClick={() => setDrawerOpen(false)}>Settings</Link>
            <button className="link-btn" onClick={() => { setDrawerOpen(false); handleLogout(); }} style={{ color: "var(--danger)" }}>
              Log out
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
