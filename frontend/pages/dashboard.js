import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";

import { apiRequest } from "../lib/api";
import { getToken, clearToken } from "../lib/token";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const canonical = `${baseUrl}/dashboard`;

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }

    (async () => {
      try {
        const data = await apiRequest("/api/auth/me", { token });
        setUser(data.user);
      } catch (err) {
        clearToken();
        router.replace("/login");
      }
    })();
  }, [router]);

  return (
    <>
      <Head>
        <title>Личный кабинет</title>
        <meta name="description" content="Профиль пользователя и информация о роли." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Личный кабинет" />
        <meta property="og:description" content="Профиль пользователя и информация о роли." />
        <meta property="og:type" content="website" />
      </Head>

      <main style={{ padding: 18, maxWidth: 720, margin: "0 auto" }}>
        <h1 style={{ marginTop: 28 }}>Личный кабинет</h1>

        {error ? <div style={{ color: "#ff8a8a" }}>{error}</div> : null}

        {user ? (
          <div
            style={{
              border: "1px solid rgba(255,255,255,0.12)",
              background: "rgba(255,255,255,0.03)",
              padding: 16,
              borderRadius: 14,
            }}
          >
            <p style={{ margin: "6px 0" }}>
              Email: <strong>{user.email}</strong>
            </p>
            <p style={{ margin: "6px 0" }}>
              Роль: <strong>{user.role}</strong>
            </p>

            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 12 }}>
              {user.role === "admin" ? <Link href="/admin">Админ-панель</Link> : null}
              <Link href="/">На главную</Link>
            </div>
          </div>
        ) : (
          <p style={{ opacity: 0.85 }}>Загрузка...</p>
        )}
      </main>
    </>
  );
}

