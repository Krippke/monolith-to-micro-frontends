FROM node:22-alpine AS build
WORKDIR /app

COPY package.json yarn.lock ./
COPY common/package.json common/package.json
COPY remote-time/package.json remote-time/package.json
RUN yarn install --frozen-lockfile

COPY common/ common/
COPY remote-time/ remote-time/
RUN yarn workspace remote-time build

FROM nginx:alpine
COPY remote-time/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/remote-time/dist/ /usr/share/nginx/html/time/
