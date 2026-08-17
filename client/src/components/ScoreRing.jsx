export default function ScoreRing({ score = 0, size = 92 }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "var(--success)" : score >= 60 ? "var(--color-primary)" : "var(--urgency-high)";

  return (
    <div className="score-ring" style={{ width: size, height: size }}>
      <svg viewBox="0 0 92 92">
        <circle cx="46" cy="46" r={radius} fill="none" stroke="var(--color-border)" strokeWidth="8" />
        <circle
          cx="46"
          cy="46"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div className="score-num">{score}%</div>
    </div>
  );
}
