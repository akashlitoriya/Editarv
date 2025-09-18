FROM node:lts-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install 

COPY . .

ENV VITE_BASE_URL="http://localhost:4000"

EXPOSE 5174

CMD ["npm", "run", "dev", "--", "--host"]