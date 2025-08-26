import e from "express";
import userController from "../controller/user-controller.js";
import { autMiddleware } from "../middleware/auth-middleware.js";
import contactController from "../controller/contact-controller.js";
import addressController from "../controller/address-controller.js";

const userRouter = new e.Router();

userRouter.use(autMiddleware);

userRouter.get("/api/users/current", userController.getUser);
userRouter.patch("/api/users/current", userController.updateUser);
userRouter.delete("/api/users/logout", userController.logout);

// contact api
userRouter.post("/api/contacts", contactController.create);
userRouter.get("/api/contacts/:contactId", contactController.get);
userRouter.put("/api/contacts/:contactId", contactController.update);
userRouter.delete("/api/contacts/:contactId", contactController.remove);
userRouter.get("/api/contacts", contactController.search);

// address api
userRouter.post("/api/contacts/:contactId/addresses", addressController.create);
userRouter.get(
  "/api/contacts/:contactId/addresses/:addressId",
  addressController.get
);
userRouter.put(
  "/api/contacts/:contactId/addresses/:addressId",
  addressController.update
);

userRouter.delete(
  "/api/contacts/:contactId/addresses/:addressId",
  addressController.remove
);

userRouter.get("/api/contacts/:contactId/addresses", addressController.list);

export { userRouter };
