# =========================
# Stage 1 — Build React
# =========================
FROM node:18 AS frontend-build

WORKDIR /frontend
COPY frontend-react/ .
RUN npm install && npm run build


# =========================
# Stage 2 — PHP + Nginx
# =========================
FROM php:8.4-fpm

# System dependencies
RUN apt-get update && apt-get install -y \
    nginx \
    git \
    curl \
    unzip \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    && docker-php-ext-install pdo_mysql

# Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Laravel backend
WORKDIR /var/www/backend
COPY backend-laravel/ .
ENV COMPOSER_ALLOW_SUPERUSER=1
RUN composer install --no-dev --optimize-autoloader --no-scripts
RUN chown -R www-data:www-data storage bootstrap/cache

# Copy built React from Stage 1
WORKDIR /var/www/frontend
COPY --from=frontend-build /frontend/dist ./dist

# Nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 10000

CMD php-fpm & nginx -g "daemon off;"
