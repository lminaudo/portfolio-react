# Stage 1: Build the React application
FROM node:22-alpine AS build
WORKDIR /app
# Install dependencies first so this layer is cached until package*.json changes
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:stable-alpine
# Overwrite the DEFAULT config with yours
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
