FROM node:24-alpine AS construir
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=construir /app/dist /usr/share/nginx/html
