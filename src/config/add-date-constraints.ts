import { Pool } from "pg";
import { config } from "dotenv";
import { ENV } from "../constant";

config();

const addDateConstraints = async () => {
  const pool = new Pool({
    connectionString: ENV.DATABASE_URL,
    ssl: ENV.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
  });

  try {
    console.log("Adding date constraints to events table...");

    // Add constraint: start_time must be in the future
    await pool.query(`
      ALTER TABLE events 
      DROP CONSTRAINT IF EXISTS check_start_time_future;
      
      ALTER TABLE events 
      ADD CONSTRAINT check_start_time_future 
      CHECK (start_time >= CURRENT_TIMESTAMP);
    `);
    console.log("✓ Start time constraint added (must be in future)");

    // Add constraint: end_time must be after start_time
    await pool.query(`
      ALTER TABLE events 
      DROP CONSTRAINT IF EXISTS check_end_after_start;
      
      ALTER TABLE events 
      ADD CONSTRAINT check_end_after_start 
      CHECK (end_time > start_time);
    `);
    console.log("✓ End time constraint added (must be after start time)");

    console.log("\n✅ Date constraints added successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Failed to add constraints:", error);
    process.exit(1);
  } finally {
    await pool.end();
  }
};

addDateConstraints();
