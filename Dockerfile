# Publieke webdemo van Tapwijs (zie docs/website/demo-plan.md).
# Draait de localhost-webversie in demo-modus: fictieve gegevens,
# automatisch gewist en opnieuw gevuld op een vast interval.
FROM node:22-slim

WORKDIR /app

COPY package.json package-lock.json ./
# De Electron-binary is niet nodig voor de webversie.
RUN ELECTRON_SKIP_BINARY_DOWNLOAD=1 npm ci --no-audit --no-fund

COPY . .
RUN npm run build

ENV NODE_ENV=production \
    TAPWIJS_DEMO=1 \
    TAPWIJS_DEMO_RESET_MIN=60 \
    TAPWIJS_DATA=/data \
    PORT=3000

EXPOSE 3000
CMD ["npx", "tsx", "src/server/index.ts"]
