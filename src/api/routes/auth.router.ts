import express from "express";
import AuthController from "../controllers/auth.controller.js";

const router: express.Router = express.Router();

router.route("/login")
  .post(AuthController.login);

router.route("/logout")
  .post(AuthController.logout);

router.route("/refresh-token")
  .post(AuthController.refreshToken);


export { router as authRouter };