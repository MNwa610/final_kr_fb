import Head from "next/head";

export default function OfflinePage() {
  return (
    <>
      <Head>
        <title>Offline</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main style={{ padding: 24, fontFamily: "system-ui, sans-serif" }}>
        <h1>Нет интернета</h1>
        <p>Похоже, соединение потеряно. Приложение работает в офлайн-режиме.</p>
      </main>
    </>
  );
}

