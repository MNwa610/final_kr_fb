import Head from "next/head";
import Link from "next/link";

export default function Home() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const canonical = `${baseUrl}/`;

  return (
    <>
      <Head>
        <title>IT-курс: от нуля до продакшена</title>
        <meta
          name="description"
          content="Адаптивный PWA-лендинг IT-курса: современная фронтенд- и бэкенд-разработка, проекты и обучение с поддержкой."
        />
        <link rel="canonical" href={canonical} />

        <meta property="og:title" content="IT-курс: от нуля до продакшена" />
        <meta
          property="og:description"
          content="Адаптивный PWA-лендинг IT-курса с офлайн-доступом и регистрацией."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
      </Head>

      <main>
        <header style={{ padding: "28px 18px", maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong>IT-курс</strong>
            <nav style={{ display: "flex", gap: 14 }}>
              <Link href="/login">Вход</Link>
              <Link href="/register">Регистрация</Link>
            </nav>
          </div>
        </header>

        <section style={{ padding: "12px 18px 42px", maxWidth: 1000, margin: "0 auto" }}>
          <h1 style={{ fontSize: 44, lineHeight: 1.06, margin: "26px 0 14px" }}>
            Освойте разработку с практикой и поддержкой
          </h1>
          <p style={{ maxWidth: 720, fontSize: 18, opacity: 0.9 }}>
            Лэндинг работает как PWA: важные страницы доступны офлайн, а SEO-метаданные помогают поисковым
            системам.
          </p>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 18 }}>
            <Link
              href="/register"
              style={{
                background: "#2f6fed",
                padding: "12px 16px",
                borderRadius: 10,
                fontWeight: 600,
              }}
            >
              Начать обучение
            </Link>
            <Link
              href="/login"
              style={{
                border: "1px solid rgba(255,255,255,0.25)",
                padding: "12px 16px",
                borderRadius: 10,
                fontWeight: 600,
              }}
            >
              У меня уже есть аккаунт
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: 14,
              marginTop: 26,
            }}
          >
            {[
              { title: "Frontend", text: "React + производственная практика." },
              { title: "Backend", text: "Express API, авторизация, БД и тесты." },
              { title: "PWA", text: "Офлайн-доступ и кеширование ключевых ресурсов." },
            ].map((item) => (
              <article
                key={item.title}
                style={{
                  border: "1px solid rgba(255,255,255,0.12)",
                  background: "rgba(255,255,255,0.03)",
                  padding: 16,
                  borderRadius: 14,
                }}
              >
                <h3 style={{ margin: "0 0 8px" }}>{item.title}</h3>
                <p style={{ margin: 0, opacity: 0.9 }}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <footer style={{ padding: "22px 18px 40px", maxWidth: 1000, margin: "0 auto", opacity: 0.8 }}>
          <p style={{ margin: 0 }}>
            Демо-проект для требований: Next.js + Express + PostgreSQL + JWT/RBAC + Docker + тесты.
          </p>
        </footer>
      </main>
    </>
  );
}

