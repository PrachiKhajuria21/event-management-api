import mongoose, { Model } from "mongoose";
import { eventSchema } from "./event.schema";
import { EventInterface } from "../interface/event.interface";
import { categorySchema } from "./category.schema";
import { CategoryInterface } from "../interface/category.interface";

export const eventModel: Model<EventInterface> = mongoose.model(
  "event",
  eventSchema
);

export const categoryModel: Model<CategoryInterface> = mongoose.model(
  "category",
  categorySchema
);
