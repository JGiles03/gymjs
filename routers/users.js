import { Router } from "express";
import userController from "../controllers/users.js";

const userRouter = Router();

userRouter.get("/", userController.index);
userRouter.get("/:name", userController.getByName);

userRouter.post("/login", userController.login);
userRouter.post("/register", userController.register);

export default userRouter;