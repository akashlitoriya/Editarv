FROM node:lts-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

ENV PORT=4000
ENV MONGO_URI=mongodb://localhost:27017/temp_database

EXPOSE 4000

CMD ["node", "index.js"]
