import mongoose, { Schema } from "mongoose";
import { EventInterface } from "../interface/event.interface";

export const eventSchema = new Schema<EventInterface>(
  {
    name: { type: String, required: true },
    description: { type: String },
    start_time: { type: Date, required: true },
    end_time: { type: Date, required: true },
     category_id: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: "category",
        }],
  },
  { timestamps: true }
);
