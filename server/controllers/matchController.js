import User from "../models/User.js";
import { rankDonorsForRecipient, rankRecipientsForDonor, computeCompatibility } from "../utils/matching.js";

// GET /api/matches - ranked list of potential matches for the logged-in user
export const findMatches = async (req, res) => {
  try {
    const me = req.user;
    if (!me.profileComplete) {
      return res.status(400).json({
        message: "Please complete your profile (blood group, city, organ info) before finding matches.",
      });
    }

    if (me.role === "recipient") {
      const donors = await User.find({ role: "donor", profileComplete: true, _id: { $ne: me._id } });
      const ranked = rankDonorsForRecipient(me, donors);
      return res.json({
        matches: ranked.map((r) => ({
          user: r.donor.toSafeObject(),
          score: r.score,
          breakdown: r.breakdown,
        })),
      });
    }

    // donor: find recipients who need what this donor can give, priority-queued by urgency
    const recipients = await User.find({ role: "recipient", profileComplete: true, _id: { $ne: me._id } });
    const ranked = rankRecipientsForDonor(me, recipients);
    return res.json({
      matches: ranked.map((r) => ({
        user: r.recipient.toSafeObject(),
        score: r.score,
        breakdown: r.breakdown,
      })),
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to compute matches", error: err.message });
  }
};

// GET /api/matches/:userId - detail view comparing me vs a specific candidate
export const getMatchDetail = async (req, res) => {
  try {
    const me = req.user;
    const other = await User.findById(req.params.userId);
    if (!other) return res.status(404).json({ message: "User not found" });

    if (other.role === me.role) {
      return res.status(400).json({ message: "Donors and recipients are matched with each other, not their own role" });
    }

    const donor = me.role === "donor" ? me : other;
    const recipient = me.role === "recipient" ? me : other;

    const result = computeCompatibility(donor, recipient);

    res.json({
      donor: donor.toSafeObject(),
      recipient: recipient.toSafeObject(),
      ...result,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch match detail", error: err.message });
  }
};
