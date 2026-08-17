import { IconDroplet } from "./icons.jsx";

export function BloodBadge({ group }) {
  if (!group) return null;
  return (
    <span className="badge badge-blood">
      <IconDroplet width={12} height={12} />
      {group}
    </span>
  );
}

export function UrgencyBadge({ level }) {
  if (!level) return null;
  return <span className={`badge badge-urgency-${level}`}>{level}</span>;
}

export function StatusBadge({ status }) {
  if (!status) return null;
  return <span className={`badge badge-status-${status}`}>{status}</span>;
}
