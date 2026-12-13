FROM node:20-bookworm

WORKDIR /usr/src/app

COPY package.json ./
RUN npm install --omit=dev

COPY . .

EXPOSE 8000

CMD ["npx", "pm2-runtime", "index.js", "--name", "weedtech"]
