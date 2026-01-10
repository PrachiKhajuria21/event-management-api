import { Schema } from "mongoose";
import { CategoryInterface } from "../interface/category.interface";

export const categorySchema = new Schema<CategoryInterface>(
  {
    name: { type: String, required: true },
  },
  { timestamps: true }
);
