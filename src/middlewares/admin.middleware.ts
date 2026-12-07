import { NextFunction, Request, Response } from "express";
import logger from "../util/logger";

export const adminMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const user = req.user;
  logger.info({ event: "admin.middleware", user }, "Admin middleware invoked");
  if (user?.role === "superadmin") {
    next();
  } else {
    next(new Error("Access denied. Admin privileges required."));
  }
};
