import bcrypt from "bcrypt";
import { getUserDB } from "./user-db.js";

const findUser = async (username, role) => {
  const [rows] = await getUserDB().query(
    "SELECT * FROM users WHERE username = ? AND role = ? LIMIT 1",
    [username, role]
  );

  return rows[0];
};

const createUser = async ({ username, password, role }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const [result] = await getUserDB().query(
    "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
    [username, hashedPassword, role]
  );

  return { id: result.insertId, username, role };
};

const ensureUsers = async () => {
  const admin = await findUser("admin", "admin");
  if (!admin) await createUser({ username: "admin", password: "admin123", role: "admin" });

  const student = await findUser("student", "student");
  if (!student) await createUser({ username: "student", password: "student123", role: "student" });
};

export { findUser, createUser, ensureUsers };