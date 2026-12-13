# Node.js 22 Alpine taban imajını kullan.
FROM node:22-alpine

# Container içerisinde çalışma dizinini belirle.
WORKDIR /app

# npm proje dosyalarını kopyala.
COPY package*.json ./

# Production bağımlılıklarını yükle.
RUN npm ci --omit=dev

# Uygulama kodunu kopyala.
COPY app.js .

# Uygulamanın kullandığı port.
EXPOSE 3000

# Container başladığında uygulamayı çalıştır.
CMD ["node", "app.js"]
