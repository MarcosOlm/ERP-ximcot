FROM node:24-bookworm-slim AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN set -eu; \
    npm run build; \
    HOST=127.0.0.1 PORT=3000 node .output/server/index.mjs >/tmp/frontend-build-server.log 2>&1 & \
    server_pid=$!; \
    trap 'kill "$server_pid" 2>/dev/null || true' EXIT; \
    node -e 'const fs = require("node:fs"); (async () => { for (let attempt = 0; attempt < 40; attempt++) { try { const response = await fetch("http://127.0.0.1:3000/", { headers: { "X-TSS_SHELL": "true" } }); if (response.ok) { fs.writeFileSync(".output/public/_shell.html", await response.text()); return; } } catch {} await new Promise((resolve) => setTimeout(resolve, 250)); } throw new Error("Could not generate the SPA shell"); })()'; \
    kill "$server_pid"; \
    wait "$server_pid" || true; \
    trap - EXIT

FROM nginx:1.28-alpine AS runtime

ENV BACKEND_URL=http://backend:5000 \
    NGINX_ENVSUBST_FILTER=BACKEND_URL

COPY --from=build /app/.output/public /usr/share/nginx/html
COPY docker/default.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:3000/ || exit 1
