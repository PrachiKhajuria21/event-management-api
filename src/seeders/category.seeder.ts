import { Pool } from "pg";
import dotenv from "dotenv";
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
  const pool = new Pool({
    connectionString: ENV.DATABASE_URL,
    ssl: ENV.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
  });

  try {
    if (!ENV.DATABASE_URL) {
      throw new Error("DATABASE_URL not found");
    }

    console.log("PostgreSQL connected for seeding");

    // Delete existing categories
    await pool.query("DELETE FROM categories");
    console.log("Existing categories deleted");

    // Insert new categories
    for (const category of categories) {
      await pool.query(
        "INSERT INTO categories (name) VALUES ($1) ON CONFLICT (name) DO NOTHING",
        [category.name]
      );
    }

    console.log("✅ Categories seeded successfully");
    
    // Display seeded categories
    const result = await pool.query("SELECT * FROM categories ORDER BY id");
    console.log("\nSeeded categories:");
    console.table(result.rows);

    process.exit(0);
  } catch (error) {
    console.error("❌ Category seeding failed", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
};

seedCategories();
