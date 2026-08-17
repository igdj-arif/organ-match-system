import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  IconShield,
  IconDroplet,
  IconMapPin,
  IconClock,
  IconUsers,
  IconBell,
  IconArrowRight,
  IconCheck,
} from "../components/icons.jsx";

const BLOOD_GROUPS = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];
const COMPATIBILITY = {
  "O-": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
  "O+": ["O+", "A+", "B+", "AB+"],
  "A-": ["A-", "A+", "AB-", "AB+"],
  "A+": ["A+", "AB+"],
  "B-": ["B-", "B+", "AB-", "AB+"],
  "B+": ["B+", "AB+"],
  "AB-": ["AB-", "AB+"],
  "AB+": ["AB+"],
};

const STEPS = [
  {
    title: "Create a verified profile",
    body: "Register as a donor or recipient and share the medical basics: blood group, organ, city, and urgency.",
  },
  {
    title: "Get compatibility-ranked matches",
    body: "Our matching engine checks blood type and organ compatibility, then ranks results by location and urgency.",
  },
  {
    title: "Send a secure request",
    body: "Reach out to a match directly, track its status, and get notified the moment they respond.",
  },
];

const FEATURES = [
  { icon: IconDroplet, title: "Blood-group compatibility", body: "Every match is checked against real donor–recipient blood compatibility rules before it's shown to you." },
  { icon: IconShield, title: "Organ-specific matching", body: "Donors list exactly which organs they're able to give; recipients are matched only against relevant donors." },
  { icon: IconMapPin, title: "Location-aware ranking", body: "Matches in the same city are ranked higher, since proximity matters for coordination and logistics." },
  { icon: IconClock, title: "Urgency-based priority", body: "Recipients marked critical or high urgency are surfaced first in a donor's queue — a simple priority system." },
  { icon: IconUsers, title: "Two-sided dashboards", body: "Purpose-built views for donors and recipients, so each side sees exactly what's relevant to them." },
  { icon: IconBell, title: "Real-time notifications", body: "Requests, responses, and status changes generate notifications so nothing gets missed." },
];

export default function Landing() {
  const [donorBlood, setDonorBlood] = useState("O-");
  const [recipientBlood, setRecipientBlood] = useState("A+");

  const compatible = useMemo(
    () => COMPATIBILITY[donorBlood]?.includes(recipientBlood),
    [donorBlood, recipientBlood]
  );

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <span className="eyebrow-tag">
              <IconShield width={13} height={13} /> Compatibility-first matching
            </span>
            <h1>
              Connecting organ <em>donors</em> and <em>recipients</em>, one verified match at a time.
            </h1>
            <p className="hero-lede">
              OrganMatch ranks potential matches by blood-group compatibility, organ type, location and medical
              urgency — so donors and recipients can find each other faster and coordinate safely.
            </p>
            <div className="hero-cta-row">
              <Link to="/register" className="btn btn-primary">
                Create your profile <IconArrowRight width={16} height={16} />
              </Link>
              <Link to="/login" className="btn btn-ghost">
                I already have an account
              </Link>
            </div>
            <div className="hero-trust">
              <span className="hero-trust-item"><IconCheck width={15} height={15} color="var(--success)" /> Password hashing + JWT sessions</span>
              <span className="hero-trust-item"><IconCheck width={15} height={15} color="var(--success)" /> Role-based dashboards</span>
              <span className="hero-trust-item"><IconCheck width={15} height={15} color="var(--success)" /> Request-based, not automatic</span>
            </div>
          </div>

          <div className="compat-widget">
            <div className="compat-widget-label">Try it — live blood-group compatibility check</div>
            <div className="compat-row">
              <div className="field" style={{ margin: 0 }}>
                <label>Donor blood group</label>
                <select className="select" value={donorBlood} onChange={(e) => setDonorBlood(e.target.value)}>
                  {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
              <div className="field" style={{ margin: 0 }}>
                <label>Recipient blood group</label>
                <select className="select" value={recipientBlood} onChange={(e) => setRecipientBlood(e.target.value)}>
                  {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
            </div>

            <div className="compat-link">
              <span className="compat-node" style={{ background: "var(--color-primary)" }} />
              <span className="compat-line">
                <span className={`compat-line-fill ${compatible ? "yes" : "no"}`} />
              </span>
              <span className="compat-node" style={{ background: "var(--color-accent)" }} />
            </div>

            <div className={`compat-result ${compatible ? "yes" : "no"}`}>
              {compatible
                ? `Compatible — ${donorBlood} can donate to ${recipientBlood}`
                : `Not compatible — ${donorBlood} cannot donate to ${recipientBlood}`}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" id="how-it-works">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow-tag">How it works</span>
            <h2>From registration to a real conversation</h2>
            <p>Three steps, each designed to keep sensitive medical matching deliberate rather than automatic.</p>
          </div>
          <div className="steps-row">
            {STEPS.map((s, i) => (
              <div className="card step-item" key={s.title}>
                <div className="step-num">{String(i + 1).padStart(2, "0")}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="safety">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow-tag">What powers a match</span>
            <h2>Every match is checked, not assumed</h2>
            <p>OrganMatch's matching engine combines four signals into one ranked, explainable score.</p>
          </div>
          <div className="feature-grid">
            {FEATURES.map((f) => (
              <div className="card feature-item" key={f.title}>
                <div className="feature-icon"><f.icon width={20} height={20} /></div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="role-cta-band">
            <div className="card role-cta-card donor">
              <h3>Registering as a donor?</h3>
              <p>List the organs you're willing to donate and let the system surface recipients who need exactly that, ranked by urgency.</p>
              <Link to="/register" className="btn btn-block" style={{ background: "#fff", color: "var(--color-primary-dark)" }}>
                Register as a donor
              </Link>
            </div>
            <div className="card role-cta-card recipient">
              <h3>Looking for a donor?</h3>
              <p>Share your organ need, blood group and urgency level, and get a ranked list of compatible donors near you.</p>
              <Link to="/register" className="btn btn-block" style={{ background: "#fff", color: "var(--color-accent-dark)" }}>
                Register as a recipient
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta container">
        <h2>Every compatible match matters.</h2>
        <p>Set up your profile in a couple of minutes and see your ranked matches immediately.</p>
        <Link to="/register" className="btn btn-primary">
          Get started for free <IconArrowRight width={16} height={16} />
        </Link>
      </section>
    </>
  );
}
