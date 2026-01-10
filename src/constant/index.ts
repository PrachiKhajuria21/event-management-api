import dotenv from "dotenv";

dotenv.config();

export const ENV={
    MONGODB_CONNECTION_URL:process.env.MONGODB_CONNECTION_URL
}