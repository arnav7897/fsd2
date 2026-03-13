import mysql from "mysql2/promise";

let pool;

const connectUserDB = async () => {
  const base = await mysql.createConnection({
    host: "127.0.0.1",
    user: "root",
    password: "123456"
  });

  await base.query("CREATE DATABASE IF NOT EXISTS lab_auth");
  await base.end();

  pool = mysql.createPool({
    host: "127.0.0.1",
    user: "root",
    password: "123456",
    database: "lab_auth"
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(30) NOT NULL,
      UNIQUE KEY unique_user_role (username, role)
    )
  `);

  return pool;
};

const getUserDB = () => pool;

export { connectUserDB, getUserDB };