import express from "express";
import { authRouter } from "./auth.router.js";

const router: express.Router = express.Router();

const routes: { path: string, router: express.Router }[] = [
  { path: "/auth", router: authRouter }
];

routes.forEach(route => router.use(route.path, route.router));

export { router as v1Router };