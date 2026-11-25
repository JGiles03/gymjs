import express from "express";
import cors from "cors";
import userRouter from "./routers/users.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users/", userRouter);

export default  app;