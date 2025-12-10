# 1. Build Vite production files
FROM node:22 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# 2. Serve with NGINX
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html

# Optional: custom NGINX config
COPY nginx.conf /etc/nginx/conf.d/default.conf
