FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE ${PORT:-80}
CMD sed -i "s/listen 80/listen $PORT/g" /etc/nginx/nginx.conf && nginx -g "daemon off;"