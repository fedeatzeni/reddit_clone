import { Pool } from "pg";

export const pool = new Pool({
  user: "admin",
  host: "localhost",
  database: "design_db",
  password: "mypassword",
  port: 5432,
});