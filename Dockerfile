FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --chown=node:node server.js ./
COPY --chown=node:node config ./config
COPY --chown=node:node routes ./routes
COPY --chown=node:node public ./public
COPY --chown=node:node utils ./utils

USER node

EXPOSE 3001
CMD ["npm", "start"]
