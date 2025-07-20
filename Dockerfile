FROM node:18-alpine AS builder
WORKDIR /app
COPY . .
RUN apk add curl &&   curl -L https://github.com/static-web-server/static-web-server/releases/download/v2.36.1/static-web-server-v2.36.1-x86_64-unknown-linux-musl.tar.gz | tar --strip-components=1 -xzf - &&   npm i && npm run build
 
FROM node:18-alpine AS runner
  
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/static-web-server .
  
EXPOSE 3000
CMD ["./static-web-server", "-d", "./dist", "-p", "3000"]