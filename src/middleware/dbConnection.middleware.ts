import { Request, Response, NextFunction } from "express";
import { connectDB } from "../config/db.config";

export const dbConnectionMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await connectDB(); 
    next();
  } catch (error) {
    next(error);
  }
};