#!/bin/sh
set -e
mkdir -p /var/www/html/database/data
touch /var/www/html/database/data/database.sqlite
chown -R www-data:www-data /var/www/html/database/data /var/www/html/storage /var/www/html/bootstrap/cache
php artisan migrate --force
exec "$@"