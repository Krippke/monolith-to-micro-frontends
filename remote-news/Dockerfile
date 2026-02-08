FROM node:22-alpine AS build
WORKDIR /app

COPY package.json yarn.lock ./
COPY common/package.json common/package.json
COPY remote-news/package.json remote-news/package.json
RUN yarn install --frozen-lockfile

COPY common/ common/
COPY remote-news/ remote-news/
RUN yarn workspace remote-news build

FROM nginx:alpine
COPY remote-news/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/remote-news/dist/ /usr/share/nginx/html/news/
