import MatchRequest from "../models/MatchRequest.js";
import User from "../models/User.js";
import Notification from "../models/Notification.js";
import { computeCompatibility } from "../utils/matching.js";

const createNotification = async ({ user, title, message, type, relatedRequest }) => {
  await Notification.create({ user, title, message, type, relatedRequest });
};

// POST /api/requests  { targetUserId, message }
export const createRequest = async (req, res) => {
  try {
    const me = req.user;
    const { targetUserId, message } = req.body;
    if (!targetUserId) return res.status(400).json({ message: "targetUserId is required" });

    const target = await User.findById(targetUserId);
    if (!target) return res.status(404).json({ message: "Target user not found" });
    if (target.role === me.role) {
      return res.status(400).json({ message: "You can only send requests to the opposite role" });
    }

    const donor = me.role === "donor" ? me : target;
    const recipient = me.role === "recipient" ? me : target;

    const compat = computeCompatibility(donor, recipient);
    if (!compat.compatible) {
      return res.status(400).json({ message: "These profiles are not compatible for this organ/blood group" });
    }

    const existing = await MatchRequest.findOne({
      donor: donor._id,
      recipient: recipient._id,
      status: { $in: ["pending", "accepted"] },
    });
    if (existing) {
      return res.status(409).json({ message: "A request between these users is already active" });
    }

    const request = await MatchRequest.create({
      donor: donor._id,
      recipient: recipient._id,
      organ: recipient.organNeeded,
      initiatedBy: me.role,
      compatibilityScore: compat.score,
      urgency: recipient.urgency,
      message: message || "",
    });

    await createNotification({
      user: target._id,
      title: "New match request",
      message: `${me.name} sent you a match request for ${recipient.organNeeded}.`,
      type: "request",
      relatedRequest: request._id,
    });

    res.status(201).json({ request });
  } catch (err) {
    res.status(500).json({ message: "Failed to create request", error: err.message });
  }
};

// GET /api/requests - all requests involving me (sent + received)
export const listMyRequests = async (req, res) => {
  try {
    const me = req.user;
    const filter = me.role === "donor" ? { donor: me._id } : { recipient: me._id };

    const requests = await MatchRequest.find(filter)
      .populate("donor", "-password")
      .populate("recipient", "-password")
      .sort({ createdAt: -1 });

    res.json({ requests });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch requests", error: err.message });
  }
};

// PATCH /api/requests/:id  { status: accepted|declined|completed|cancelled }
export const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ["accepted", "declined", "completed", "cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const request = await MatchRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    const me = req.user;
    const isParty = [request.donor.toString(), request.recipient.toString()].includes(me._id.toString());
    if (!isParty) return res.status(403).json({ message: "You are not part of this request" });

    request.status = status;
    await request.save();

    const otherUserId = request.donor.toString() === me._id.toString() ? request.recipient : request.donor;
    await createNotification({
      user: otherUserId,
      title: `Request ${status}`,
      message: `${me.name} marked your match request as ${status}.`,
      type: "status",
      relatedRequest: request._id,
    });

    res.json({ request });
  } catch (err) {
    res.status(500).json({ message: "Failed to update request", error: err.message });
  }
};
