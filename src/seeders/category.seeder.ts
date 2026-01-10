import mongoose from "mongoose";
import dotenv from "dotenv";
import { categoryModel } from "../schemas";
import { ENV } from "../constant";

dotenv.config();

const categories = [
  { name: "Music" },
  { name: "Sports" },
  { name: "Tech" },
  { name: "Education" },
  { name: "Business" },
];

const seedCategories = async () => {
  try {
    if (!ENV.MONGODB_CONNECTION_URL) {
      throw new Error("MONGODB_CONNECTION_URL not found");
    }

    await mongoose.connect(ENV.MONGODB_CONNECTION_URL);
    console.log("MongoDB connected for seeding");

    await categoryModel.deleteMany({});
    await categoryModel.insertMany(categories);

    console.log("Categories seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Category seeding failed", error);
    process.exit(1);
  }
};

seedCategories();
