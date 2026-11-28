# Simulador de licencia A2: arma la página y la sirve con el servidor Node (sin dependencias de npm).
FROM node:24-alpine

WORKDIR /srv
COPY app/ app/
COPY banco/ banco/
COPY revision/ revision/
COPY temario/ temario/
COPY recursos/ recursos/

# Junta preguntas aprobadas, fichas e imágenes en app/dist/
RUN node app/build.mjs

ENV NODE_ENV=production \
    PORT=3000 \
    DATA_DIR=/data

RUN mkdir -p /data && chown node:node /data
USER node
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/salud || exit 1

CMD ["node", "app/server/server.mjs"]
