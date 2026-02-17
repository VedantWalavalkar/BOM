import express from "express";
import loanRoutes from "./loan/loan.js";
import userRoutes from "./user/user.js";
const router = express.Router();


router.use("/loan", loanRoutes);
router.use("/user", userRoutes);

export default router;

