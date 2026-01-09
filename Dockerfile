FROM node:22
WORKDIR /app

RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build

EXPOSE 3004
CMD ["pnpm", "start"]
