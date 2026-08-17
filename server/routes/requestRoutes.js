import express from "express";
import { createRequest, listMyRequests, updateRequestStatus } from "../controllers/requestController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createRequest);
router.get("/", protect, listMyRequests);
router.patch("/:id", protect, updateRequestStatus);

export default router;
