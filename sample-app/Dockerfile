FROM node:18-alpine
WORKDIR /app
COPY app.js .
RUN npm init -y && npm i express prom-client
EXPOSE 5000
CMD ["node", "app.js"]

