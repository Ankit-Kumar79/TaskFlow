# Deployment Guide (Ubuntu/Linux)

## Option A: Docker (Recommended)

### 1. Install Docker on Ubuntu

```bash
sudo apt update
sudo apt install -y ca-certificates curl gnupg
sudo install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /etc/apt/keyrings/docker.gpg
sudo chmod a+r /etc/apt/keyrings/docker.gpg

echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
sudo usermod -aG docker $USER
newgrp docker
```

### 2. Clone & Deploy

```bash
git clone <your-repo-url> taskflow
cd taskflow
cp .env.example .env
# Edit JWT_SECRET with: openssl rand -base64 32

docker compose up -d --build
```

### 3. Seed Admin (first time)

```bash
docker compose exec backend node src/scripts/seedAdmin.js
```

### 4. Open Firewall Ports

```bash
sudo ufw allow 3000   # Frontend
sudo ufw allow 5000   # API (optional if only via nginx proxy)
sudo ufw enable
```

Access: `http://<server-ip>:3000`

---

## Option B: Manual Deployment (PM2 + Nginx)

### Backend

```bash
cd backend
npm install --omit=dev
cp .env.example .env
# Set MONGODB_URI, JWT_SECRET, CLIENT_URL
node src/scripts/seedAdmin.js
pm2 start src/server.js --name taskflow-api
pm2 save
```

### Frontend

```bash
cd frontend
npm install
npm run build
sudo cp -r dist/* /var/www/taskflow/
```

### Nginx reverse proxy

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /var/www/taskflow;
        try_files $uri /index.html;
    }

    location /api {
        proxy_pass http://127.0.0.1:5000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }
}
```

```bash
sudo nginx -t && sudo systemctl reload nginx
```

---

## MongoDB on Server

```bash
# Using Docker only for MongoDB
docker run -d --name mongodb -p 27017:27017 -v mongo_data:/data/db mongo:7
```

Or use [MongoDB Atlas](https://www.mongodb.com/atlas) free tier and set `MONGODB_URI` in `.env`.

---

## SSL (Optional - Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

---

## Verify Deployment

```bash
curl http://localhost:5000/api/health
curl http://localhost:3000/health
```
