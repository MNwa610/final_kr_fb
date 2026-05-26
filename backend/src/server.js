require("dotenv").config();

const { app } = require("./app");
const { initDb } = require("./db");

const PORT = Number(process.env.PORT || 4000);

initDb()
  .then(() => {
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Backend listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error("DB init failed:", err);
    process.exit(1);
  });

