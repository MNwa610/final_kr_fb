const request = require("supertest");

const { app } = require("../app");
const { initDb, deleteAllUsers, createUser, closeDb } = require("../db");
const { hashPassword } = require("../utils/password");

beforeAll(async () => {
  process.env.JWT_SECRET = process.env.JWT_SECRET || "test_jwt_secret";
  process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

  if (!process.env.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL is required for tests. Example: postgresql://user:pass@localhost:5432/dbname"
    );
  }

  await initDb();
});

beforeEach(async () => {
  await deleteAllUsers();
});

afterAll(async () => {
  await closeDb();
});

describe("Auth (register/login/me) + JWT", () => {
  test("register -> login -> me", async () => {
    const email = "user1@example.com";
    const password = "password123";

    const registerRes = await request(app).post("/api/auth/register").send({ email, password });
    expect(registerRes.status).toBe(201);
    expect(registerRes.body.user.email).toBe(email);

    const loginRes = await request(app).post("/api/auth/login").send({ email, password });
    expect(loginRes.status).toBe(200);
    expect(typeof loginRes.body.token).toBe("string");

    const token = loginRes.body.token;
    const meRes = await request(app).get("/api/auth/me").set("Authorization", `Bearer ${token}`);
    expect(meRes.status).toBe(200);
    expect(meRes.body.user.email).toBe(email);
  });

  test("me requires Authorization", async () => {
    const meRes = await request(app).get("/api/auth/me");
    expect(meRes.status).toBe(401);
  });
});

describe("RBAC (admin/users)", () => {
  test("user role cannot access admin/users", async () => {
    const userEmail = "user1@example.com";
    const userPassword = "password123";
    const adminEmail = "admin@example.com";
    const adminPassword = "adminpass123";

    // Create admin directly (role=admin) and create a normal user via register.
    const adminPasswordHash = await hashPassword(adminPassword);
    await createUser({ email: adminEmail, passwordHash: adminPasswordHash, role: "admin" });

    await request(app).post("/api/auth/register").send({ email: userEmail, password: userPassword });
    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({ email: userEmail, password: userPassword });
    const token = loginRes.body.token;

    const res = await request(app).get("/api/admin/users").set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(403);
  });

  test("admin role can access admin/users", async () => {
    const userEmail = "user1@example.com";
    const userPassword = "password123";
    const adminEmail = "admin@example.com";
    const adminPassword = "adminpass123";

    await request(app).post("/api/auth/register").send({ email: userEmail, password: userPassword });

    const adminPasswordHash = await hashPassword(adminPassword);
    await createUser({ email: adminEmail, passwordHash: adminPasswordHash, role: "admin" });

    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({ email: adminEmail, password: adminPassword });
    const token = loginRes.body.token;

    const res = await request(app).get("/api/admin/users").set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.users)).toBe(true);
    const emails = res.body.users.map((u) => u.email);
    expect(emails).toContain(userEmail);
  });
});

