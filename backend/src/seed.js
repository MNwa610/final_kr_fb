require("dotenv").config();

const { initDb, getUserByEmail, createUser } = require("./db");
const { hashPassword } = require("./utils/password");

async function main() {
  await initDb();

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    console.log("No ADMIN_EMAIL/ADMIN_PASSWORD provided. Skipping seed.");
    return;
  }

  const existing = await getUserByEmail(adminEmail);
  if (existing) {
    console.log("Admin already exists. Skipping admin creation.");
    return;
  }

  const passwordHash = await hashPassword(adminPassword);
  await createUser({ email: adminEmail, passwordHash, role: "admin" });
  console.log("Admin user created.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });

