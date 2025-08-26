import e from "express";
import { publicRouter } from "../route/public-api.js";
import { errorMiddleware } from "../middleware/error-middleware.js";
import { userRouter } from "../route/api.js";

export const web = e();
web.use(e.json());
web.use(publicRouter);
web.use(userRouter);
web.use(errorMiddleware);
