import { Router } from "express";
import exerciseController from "../controllers/exercises";

const exerciseRouter = Router();

exerciseRouter.get("/", exerciseController.index);
exerciseRouter.get("/:id", exerciseController.getById);

export default exerciseRouter;