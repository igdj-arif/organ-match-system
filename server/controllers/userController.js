import User, { BLOOD_GROUP_LIST, ORGAN_LIST } from "../models/User.js";

export const getMeta = async (req, res) => {
  res.json({
    bloodGroups: BLOOD_GROUP_LIST,
    organs: ORGAN_LIST,
    urgencyLevels: ["critical", "high", "medium", "low"],
  });
};

export const updateProfile = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "phone",
      "bloodGroup",
      "city",
      "age",
      "gender",
      "medicalNotes",
    ];
    const update = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) update[field] = req.body[field];
    }

    if (req.user.role === "donor") {
      if (req.body.organsToDonate !== undefined) update.organsToDonate = req.body.organsToDonate;
      if (req.body.availability !== undefined) update.availability = req.body.availability;
    }
    if (req.user.role === "recipient") {
      if (req.body.organNeeded !== undefined) update.organNeeded = req.body.organNeeded;
      if (req.body.urgency !== undefined) update.urgency = req.body.urgency;
    }

    // Mark profile complete once the essentials are filled in
    const merged = { ...req.user.toObject(), ...update };
    const essentialsFilled =
      !!merged.bloodGroup &&
      !!merged.city &&
      (req.user.role === "donor" ? merged.organsToDonate?.length > 0 : !!merged.organNeeded);
    update.profileComplete = essentialsFilled;

    const user = await User.findByIdAndUpdate(req.user._id, update, {
      new: true,
      runValidators: true,
    });

    res.json({ user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile", error: err.message });
  }
};

export const updateSettings = async (req, res) => {
  try {
    const { emailAlerts, smsAlerts } = req.body;
    const update = {};
    if (emailAlerts !== undefined) update["settings.emailAlerts"] = emailAlerts;
    if (smsAlerts !== undefined) update["settings.smsAlerts"] = smsAlerts;

    const user = await User.findByIdAndUpdate(req.user._id, update, { new: true });
    res.json({ user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ message: "Failed to update settings", error: err.message });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Current and new password are required" });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters" });
    }

    const user = await User.findById(req.user._id).select("+password");
    const match = await user.comparePassword(currentPassword);
    if (!match) {
      return res.status(401).json({ message: "Current password is incorrect" });
    }

    user.password = newPassword;
    await user.save();

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to change password", error: err.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch user", error: err.message });
  }
};
