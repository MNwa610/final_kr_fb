import { useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";

import { apiRequest } from "../lib/api";
import { setToken, getToken, clearToken } from "../lib/token";

export default function LoginPage() {
  const router = useRouter();
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const canonical = `${baseUrl}/login`;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  return (
    <>
      <Head>
        <title>Вход</title>
        <meta name="description" content="Войдите в личный кабинет." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Вход" />
        <meta property="og:description" content="Войдите в личный кабинет." />
        <meta property="og:type" content="website" />
      </Head>
      <main style={{ padding: 18, maxWidth: 520, margin: "0 auto" }}>
        <h1 style={{ marginTop: 28 }}>Вход</h1>
        <p style={{ opacity: 0.85 }}>Используйте email и пароль для доступа.</p>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setError("");
            setLoading(true);
            try {
              const data = await apiRequest("/api/auth/login", {
                method: "POST",
                body: { email, password },
              });
              setToken(data.token);
              router.push("/dashboard");
            } catch (err) {
              clearToken();
              setError(err?.message || "Ошибка входа");
            } finally {
              setLoading(false);
            }
          }}
          style={{ display: "grid", gap: 12, marginTop: 18 }}
        >
          <label style={{ display: "grid", gap: 6 }}>
            Email
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
              style={{ padding: 12, borderRadius: 10, border: "1px solid rgba(255,255,255,0.15)" }}
            />
          </label>

          <label style={{ display: "grid", gap: 6 }}>
            Пароль
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              required
              minLength={8}
              style={{ padding: 12, borderRadius: 10, border: "1px solid rgba(255,255,255,0.15)" }}
            />
          </label>

          {error ? <div style={{ color: "#ff8a8a" }}>{error}</div> : null}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 6,
              background: "#2f6fed",
              border: 0,
              padding: 12,
              borderRadius: 10,
              fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Проверяем..." : "Войти"}
          </button>

          <div style={{ marginTop: 6, opacity: 0.85 }}>
            Нет аккаунта?{" "}
            <a href="/register" style={{ textDecoration: "underline" }}>
              Зарегистрироваться
            </a>
          </div>
        </form>
      </main>
    </>
  );
}

