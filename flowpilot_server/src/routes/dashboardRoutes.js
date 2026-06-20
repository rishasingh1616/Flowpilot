import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, (req, res) => {
  res.json({
  revenue: 99999,
  users: 5555,
  sales: 777,
  growth: 42
});
});

export default router;