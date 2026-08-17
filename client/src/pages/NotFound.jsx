import { Link } from "react-router-dom";
import { IconPulse } from "../components/icons.jsx";

export default function NotFound() {
  return (
    <div className="page-shell" style={{ textAlign: "center", padding: "100px 24px" }}>
      <span className="brand-mark" style={{ margin: "0 auto 20px" }}>
        <IconPulse color="#fff" width={20} height={20} />
      </span>
      <h1>Page not found</h1>
      <p style={{ color: "var(--color-text-muted)", marginBottom: 24 }}>
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}
