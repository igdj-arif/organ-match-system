export default function Loader({ label = "Loading…" }) {
  return (
    <div className="loader-wrap" role="status" aria-live="polite">
      <div className="pulse-loader" />
      <span className="visually-hidden">{label}</span>
    </div>
  );
}
