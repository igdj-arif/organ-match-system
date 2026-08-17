import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";

export default function Settings() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [settings, setSettings] = useState(user.settings || { emailAlerts: true, smsAlerts: false });
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState(null);

  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMsg, setPwMsg] = useState(null);

  const toggleSetting = async (key) => {
    const next = { ...settings, [key]: !settings[key] };
    setSettings(next);
    setSavingSettings(true);
    try {
      const { data } = await api.put("/users/settings", next);
      updateUser(data.user);
      setSettingsMsg({ type: "success", text: "Preferences saved." });
    } catch (err) {
      setSettingsMsg({ type: "error", text: "Could not save preferences." });
    } finally {
      setSavingSettings(false);
    }
  };

  const onPwChange = (e) => setPwForm({ ...pwForm, [e.target.name]: e.target.value });

  const changePassword = async (e) => {
    e.preventDefault();
    setPwMsg(null);
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwMsg({ type: "error", text: "New passwords don't match." });
      return;
    }
    if (pwForm.newPassword.length < 6) {
      setPwMsg({ type: "error", text: "New password must be at least 6 characters." });
      return;
    }
    setPwSaving(true);
    try {
      await api.put("/users/password", {
        currentPassword: pwForm.currentPassword,
        newPassword: pwForm.newPassword,
      });
      setPwMsg({ type: "success", text: "Password updated successfully." });
      setPwForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setPwMsg({ type: "error", text: err.response?.data?.message || "Could not update password." });
    } finally {
      setPwSaving(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="page-shell" style={{ maxWidth: 720, margin: "0 auto" }}>
      <div className="page-header">
        <div>
          <span className="eyebrow">Settings</span>
          <h1>Account settings</h1>
          <p>Manage notifications, your password, and your session.</p>
        </div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 4 }}>Notification preferences</h3>
        <p style={{ color: "var(--color-text-muted)", marginBottom: 8 }}>Choose how you'd like to hear about match activity.</p>
        {settingsMsg && <div className={`alert alert-${settingsMsg.type}`} style={{ marginTop: 12 }}>{settingsMsg.text}</div>}

        <div className="settings-row">
          <div>
            <div className="label">Email alerts</div>
            <div className="desc">Get emailed when you receive a new request or match update.</div>
          </div>
          <label className="switch">
            <input type="checkbox" checked={settings.emailAlerts} disabled={savingSettings} onChange={() => toggleSetting("emailAlerts")} />
            <span className="track" />
          </label>
        </div>
        <div className="settings-row">
          <div>
            <div className="label">SMS alerts</div>
            <div className="desc">Get a text message for high-urgency notifications.</div>
          </div>
          <label className="switch">
            <input type="checkbox" checked={settings.smsAlerts} disabled={savingSettings} onChange={() => toggleSetting("smsAlerts")} />
            <span className="track" />
          </label>
        </div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 12 }}>Change password</h3>
        {pwMsg && <div className={`alert alert-${pwMsg.type}`}>{pwMsg.text}</div>}
        <form onSubmit={changePassword}>
          <div className="field">
            <label>Current password</label>
            <input className="input" type="password" name="currentPassword" value={pwForm.currentPassword} onChange={onPwChange} required />
          </div>
          <div className="form-row-2">
            <div className="field">
              <label>New password</label>
              <input className="input" type="password" name="newPassword" value={pwForm.newPassword} onChange={onPwChange} required />
            </div>
            <div className="field">
              <label>Confirm new password</label>
              <input className="input" type="password" name="confirmPassword" value={pwForm.confirmPassword} onChange={onPwChange} required />
            </div>
          </div>
          <button className="btn btn-primary" type="submit" disabled={pwSaving}>
            {pwSaving ? "Updating…" : "Update password"}
          </button>
        </form>
      </div>

      <div className="card card-pad danger-zone">
        <h3 style={{ marginBottom: 4, color: "var(--danger)" }}>Session</h3>
        <p style={{ color: "var(--color-text-muted)", marginBottom: 16 }}>Log out of OrganMatch on this device.</p>
        <button className="btn btn-danger" onClick={handleLogout}>Log out</button>
      </div>
    </div>
  );
}
