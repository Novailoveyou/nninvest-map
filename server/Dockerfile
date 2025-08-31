FROM node:18-alpine

WORKDIR /app

# Установка yarn
RUN apk add --no-cache yarn

# Использование npm registry
ENV YARN_REGISTRY=https://registry.npmjs.org/

COPY package.json ./
RUN yarn install --ignore-engines

COPY . .

EXPOSE 8080

CMD ["yarn", "start"] 
