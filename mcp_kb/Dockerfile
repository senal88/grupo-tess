FROM node:22-alpine
WORKDIR /app
COPY server.mjs sources_manifest.json ./
ENV PORT=8787
EXPOSE 8787
HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- http://127.0.0.1:8787/health || exit 1
CMD ["node", "server.mjs", "--http", "--port", "8787"]
