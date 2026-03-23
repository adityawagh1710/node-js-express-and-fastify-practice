import { createPool } from "mysql2/promise";

export const pool = createPool({
  host: "localhost",
  user: "root",
  password: "b3unh44s",
  port: 3306,
  database: "express-post",
});
