FROM node:22-alpine
LABEL Name="backend"
LABEL Version="1.0.0"
ENV NODE_ENV=production
ENV PORT=5000
WORKDIR /app
COPY --chown=node:node package*.json ./
RUN npm ci --only=production
COPY --chown=node:node . .
USER node 
EXPOSE 5000
CMD ["node","server.js"]