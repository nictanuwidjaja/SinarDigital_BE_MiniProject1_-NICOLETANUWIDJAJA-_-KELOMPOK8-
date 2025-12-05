import express from "express";
import apiRoutes from "./apiRoutes.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Welcome to Dating App API");
});

router.use("/api", apiRoutes);

export default router;