import express from "express";
import {
  getMeta,
  updateProfile,
  updateSettings,
  changePassword,
  getUserById,
} from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/meta", getMeta);
router.put("/profile", protect, updateProfile);
router.put("/settings", protect, updateSettings);
router.put("/password", protect, changePassword);
router.get("/:id", protect, getUserById);

export default router;
