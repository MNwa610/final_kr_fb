const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function initDb() {
  // Required for gen_random_uuid() default.
  // In docker-compose the DB might not be ready yet, so we retry a few times.
  const maxAttempts = 8;
  let lastErr = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await pool.query(`CREATE EXTENSION IF NOT EXISTS "pgcrypto";`);

      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          email text UNIQUE NOT NULL,
          password_hash text NOT NULL,
          role text NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin')),
          created_at timestamptz NOT NULL DEFAULT now()
        );
      `);

      return;
    } catch (err) {
      lastErr = err;
      // eslint-disable-next-line no-await-in-loop
      await new Promise((r) => setTimeout(r, attempt * 300));
    }
  }

  throw lastErr;
}

async function createUser({ email, passwordHash, role = "user" }) {
  const result = await pool.query(
    `
      INSERT INTO users (email, password_hash, role)
      VALUES ($1, $2, $3)
      RETURNING id, email, role, created_at
    `,
    [email, passwordHash, role]
  );
  return result.rows[0];
}

async function getUserByEmail(email) {
  const result = await pool.query(
    `SELECT id, email, role, password_hash, created_at FROM users WHERE email = $1`,
    [email]
  );
  return result.rows[0] || null;
}

async function getUserById(id) {
  const result = await pool.query(
    `SELECT id, email, role, created_at FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0] || null;
}

async function listUsers() {
  const result = await pool.query(
    `SELECT id, email, role, created_at FROM users ORDER BY created_at DESC`
  );
  return result.rows;
}

async function deleteAllUsers() {
  await pool.query(`DELETE FROM users`);
}

async function closeDb() {
  await pool.end();
}

module.exports = { pool, initDb, createUser, getUserByEmail, getUserById, listUsers, deleteAllUsers, closeDb };

