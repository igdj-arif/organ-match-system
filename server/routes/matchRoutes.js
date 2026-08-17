import express from "express";
import { findMatches, getMatchDetail } from "../controllers/matchController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, findMatches);
router.get("/:userId", protect, getMatchDetail);

export default router;
