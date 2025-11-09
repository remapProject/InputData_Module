import express from "express";
import { sendMagicLink, verifyMagicLink } from "../controllers/auth.controller";

const authRouter = express.Router();

authRouter.post("/send-magic-link", sendMagicLink);
authRouter.get("/confirm", verifyMagicLink);

export default authRouter;
