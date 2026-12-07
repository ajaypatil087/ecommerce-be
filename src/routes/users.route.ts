import express from "express";
import {
  createSuperAdminUser,
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  mySelf,
  searchUsers,
  updateUser,
  updateUserRole,
} from "../services";
import { adminMiddleware, authMiddleware, traceRoute } from "../middlewares";
const userRoute = express.Router();

userRoute.get("/search", [traceRoute("user.search"), authMiddleware], searchUsers);
userRoute.get("/myself", [traceRoute("user.self"), authMiddleware], mySelf);
userRoute.get("/:id", [traceRoute("user.get_by_id"), authMiddleware], getUserById);
userRoute.get("/", [traceRoute("user.list"), authMiddleware], getUsers);
userRoute.post("/superadmin", [traceRoute("user.create_superadmin")], createSuperAdminUser);
userRoute.post("/", [traceRoute("user.create")], createUser);
userRoute.put("/:id", [traceRoute("user.update"), authMiddleware], updateUser);
userRoute.patch("/:id", [traceRoute("user.update_role"), authMiddleware, adminMiddleware], updateUserRole);
userRoute.delete("/:id", [traceRoute("user.delete"), authMiddleware, adminMiddleware], deleteUser);

export default userRoute;
