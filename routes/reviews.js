import express from "express";
import { getOne, create } from "../controllers/usercontrollers.js";

const router = express.Router({ mergeParams: true });

router.get("/:id", getOne);
router.post("/", create);

export default router;
