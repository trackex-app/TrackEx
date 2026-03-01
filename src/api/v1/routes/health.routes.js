import { Router } from "express";
import { sendSuccess } from "../../../utils/response.js";

const router = Router();

router.get("/", (req, res) => {
  sendSuccess(res, "TrackEx API is running");
});

export default router;

