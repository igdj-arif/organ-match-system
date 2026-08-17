import { IconInbox } from "./icons.jsx";

export default function EmptyState({ icon: Icon = IconInbox, title, description, action }) {
  return (
    <div className="empty-state">
      <Icon className="empty-icon" />
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}
