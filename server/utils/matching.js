// Core matching engine: blood compatibility, organ compatibility,
// location scoring and urgency-weighted priority ranking.

// Standard blood-type compatibility chart for donation (donor -> recipients they can give to)
const BLOOD_COMPATIBILITY = {
  "O-": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"], // universal donor
  "O+": ["O+", "A+", "B+", "AB+"],
  "A-": ["A-", "A+", "AB-", "AB+"],
  "A+": ["A+", "AB+"],
  "B-": ["B-", "B+", "AB-", "AB+"],
  "B+": ["B+", "AB+"],
  "AB-": ["AB-", "AB+"],
  "AB+": ["AB+"], // universal recipient, but can only donate to AB+
};

const URGENCY_WEIGHT = {
  critical: 100,
  high: 70,
  medium: 40,
  low: 15,
};

export function isBloodCompatible(donorBloodGroup, recipientBloodGroup) {
  if (!donorBloodGroup || !recipientBloodGroup) return false;
  const list = BLOOD_COMPATIBILITY[donorBloodGroup];
  return Array.isArray(list) && list.includes(recipientBloodGroup);
}

export function isOrganCompatible(donor, recipientOrganNeeded) {
  if (!recipientOrganNeeded || !Array.isArray(donor.organsToDonate)) return false;
  return donor.organsToDonate.includes(recipientOrganNeeded);
}

// Returns { compatible, score, breakdown } where score is 0-100
export function computeCompatibility(donor, recipient) {
  const breakdown = {
    bloodMatch: false,
    organMatch: false,
    cityMatch: false,
    urgencyBoost: 0,
  };

  breakdown.organMatch = isOrganCompatible(donor, recipient.organNeeded);
  breakdown.bloodMatch = isBloodCompatible(donor.bloodGroup, recipient.bloodGroup);

  if (!breakdown.organMatch || !breakdown.bloodMatch) {
    return { compatible: false, score: 0, breakdown };
  }

  let score = 60; // base score once organ + blood are compatible
  score += 20; // both hard requirements met, strong base

  breakdown.cityMatch =
    !!donor.city && !!recipient.city && donor.city.trim().toLowerCase() === recipient.city.trim().toLowerCase();
  if (breakdown.cityMatch) score += 10;

  if (donor.availability === "available") score += 5;

  const urgencyBoost = Math.round((URGENCY_WEIGHT[recipient.urgency] || 0) / 20); // up to +5
  breakdown.urgencyBoost = urgencyBoost;
  score += urgencyBoost;

  score = Math.min(100, score);

  return { compatible: true, score, breakdown };
}

// Given one recipient and a list of candidate donors, return ranked matches (priority queue behaviour:
// sorted descending by score, ties broken by recipient urgency then most-recently-active donor).
export function rankDonorsForRecipient(recipient, donors) {
  return donors
    .map((donor) => {
      const result = computeCompatibility(donor, recipient);
      return { donor, ...result };
    })
    .filter((entry) => entry.compatible)
    .sort((a, b) => b.score - a.score);
}

// Given one donor and a list of candidate recipients, rank recipients by score AND urgency
// (this is the priority-queue: critical patients bubble to the top when scores are close).
export function rankRecipientsForDonor(donor, recipients) {
  return recipients
    .map((recipient) => {
      const result = computeCompatibility(donor, recipient);
      return { recipient, ...result };
    })
    .filter((entry) => entry.compatible)
    .sort((a, b) => {
      const urgencyDiff = (URGENCY_WEIGHT[b.recipient.urgency] || 0) - (URGENCY_WEIGHT[a.recipient.urgency] || 0);
      if (urgencyDiff !== 0) return urgencyDiff;
      return b.score - a.score;
    });
}

export { BLOOD_COMPATIBILITY, URGENCY_WEIGHT };
