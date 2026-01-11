import { Pool } from "pg";
import { config } from "dotenv";
import { ENV } from "../constant";

config();

let pool: Pool | null = null;

export const connectDB = async () => {
  if (pool) {
    return pool;
  }

  try {
    const connectionString = ENV.DATABASE_URL;
    console.log("Connecting to PostgreSQL...");
    
    if (!connectionString) {
      throw new Error(
        "DATABASE_URL is not defined in environment variables"
      );
    }

    pool = new Pool({
      connectionString,
      ssl: ENV.NODE_ENV === "production" ? { rejectUnauthorized: false } : false,
    });

    const client = await pool.connect();
    console.log(`* * * PostgreSQL Connection Successfully..! * * *`);
    client.release();

    return pool;
  } catch (error) {
    console.log("PostgreSQL connection error :>> ", error);
    throw error;
  }
};

export const getPool = (): Pool => {
  if (!pool) {
    throw new Error("Database pool not initialized. Call connectDB first.");
  }
  return pool;
};

export const closeDB = async () => {
  if (pool) {
    await pool.end();
    pool = null;
    console.log("PostgreSQL connection closed");
  }
};
