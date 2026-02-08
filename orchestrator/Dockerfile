FROM node:22-alpine AS build
WORKDIR /app

COPY package.json yarn.lock ./
COPY common/package.json common/package.json
COPY orchestrator/package.json orchestrator/package.json
RUN yarn install --frozen-lockfile --ignore-scripts

COPY common/ common/
COPY orchestrator/ orchestrator/
RUN yarn workspace orchestrator run postinstall && yarn workspace orchestrator build \
    && sed -i 's|http://localhost:9002/remote-time.js|/time/remote-time.js|g' orchestrator/dist/spa/index.html

FROM nginx:alpine
COPY orchestrator/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/orchestrator/dist/spa/ /usr/share/nginx/html/
