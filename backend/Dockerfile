FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
ENV npm_config_no_audit=true
ENV npm_config_fetch_retries=6
ENV npm_config_fetch_retry_mintimeout=20000
ENV npm_config_fetch_retry_maxtimeout=120000

RUN npm ci --omit=dev --prefer-offline --no-audit

COPY prisma ./prisma
COPY src ./src

EXPOSE 4000

# Инициализация БД и seed-админа выполняются на старте.
CMD ["sh", "-c", "node src/seed.js && node src/server.js"]

