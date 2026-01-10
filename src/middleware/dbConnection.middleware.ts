// src/middlewares/dbConnection.middleware.ts
import { Request, Response, NextFunction } from "express";
import { connectDB } from "../config/db.config";

export const dbConnectionMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await connectDB(); // safe to call on every request — will reuse connection
    next();
  } catch (error) {
    next(error);
  }
};