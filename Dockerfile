FROM nginxinc/nginx-unprivileged:stable-alpine
ENV PORT=8080
COPY nginx/default.conf.template /etc/nginx/templates/
COPY public /usr/share/nginx/html
