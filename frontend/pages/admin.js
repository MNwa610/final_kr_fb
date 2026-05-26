import { useEffect, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";

import { apiRequest } from "../lib/api";
import { getToken, clearToken } from "../lib/token";

export default function AdminPage() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const canonical = `${baseUrl}/admin`;

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }

    (async () => {
      try {
        const data = await apiRequest("/api/admin/users", { token });
        setUsers(data.users || []);
      } catch (err) {
        clearToken();
        setError(err?.message || "Нет доступа");
        router.replace("/dashboard");
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  return (
    <>
      <Head>
        <title>Админ-панель</title>
        <meta name="description" content="Управление пользователями (только admin)." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="Админ-панель" />
        <meta property="og:description" content="Управление пользователями (только admin)." />
        <meta property="og:type" content="website" />
      </Head>

      <main style={{ padding: 18, maxWidth: 860, margin: "0 auto" }}>
        <h1 style={{ marginTop: 28 }}>Админ-панель</h1>
        {error ? <div style={{ color: "#ff8a8a" }}>{error}</div> : null}

        {loading ? (
          <p style={{ opacity: 0.85 }}>Загрузка...</p>
        ) : (
          <>
            <p style={{ opacity: 0.85, marginTop: 8 }}>Всего пользователей: {users.length}</p>
            <div style={{ marginTop: 14 }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", padding: 10, borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                      Email
                    </th>
                    <th style={{ textAlign: "left", padding: 10, borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                      Роль
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td style={{ padding: 10, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>{u.email}</td>
                      <td style={{ padding: 10, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>{u.role}</td>
                    </tr>
                  ))}
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan="2" style={{ padding: 10, opacity: 0.85 }}>
                        Список пуст.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: 16, opacity: 0.9 }}>
              Вернуться:{" "}
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                style={{
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "transparent",
                  padding: "8px 12px",
                  borderRadius: 10,
                  color: "inherit",
                  cursor: "pointer",
                }}
              >
                Кабинет
              </button>
            </div>
          </>
        )}
      </main>
    </>
  );
}

