# ---------- Builder ----------
FROM node:20-alpine AS builder
WORKDIR /app
ENV NODE_ENV=development

COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---------- Runner ----------
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# ⬇️ copiamos dependencias ya instaladas
COPY --from=builder /app/node_modules ./node_modules
# ⬇️ y el build
COPY --from=builder /app/dist ./dist
COPY package*.json ./

ENV PORT=4321
EXPOSE 4321

CMD ["node", "./dist/server/entry.mjs"]
