# GymPulse Deployment Guide

This guide details exactly how to deploy the GymPulse application utilizing a standard VPS provider like Hostinger interacting with Google OAuth credentials and a managed MySQL schema.

## Prerequisites
- A Hostinger VPS (Ubuntu 22.04 or 24.04).
- Nginx and Node.js (`v20.x`) installed setup.
- PM2 installed globally: `npm install -g pm2`.
- A MySQL Server instance.
- A GitHub repository containing the complete `GymPulse` codebase.

---

## 1. Google Cloud Authentication Setup

Before deploying, generate Google OAuth keys to fuel the SSO flows:

1. Open the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new Project (or select an existing).
3. Open **APIs & Services > Credentials**.
4. Click **Create Credentials** -> **OAuth client ID**.
5. Set Application Type: **Web application**.
6. **Authorized redirect URIs**: Set your production endpoint, e.g.: `https://api.gympulse.app/api/auth/google/callback`
7. Save the **Client ID** and **Client Secret**.

---

## 2. Server Deployment Workflow

### Transfer Codebase
Connect to your Hostinger terminal via SSH mappings:

```bash
git clone https://github.com/yourusername/gympulse.git
cd gympulse
```

### Install Backend Dependencies
```bash
cd server
npm install
```

### Configure `.env`
Create `.env` using your specific mappings inside `server/`:

```env
PORT=5000
NODE_ENV=production
DB_HOST=your-mysql-hostinger-ip
DB_USER=gympulse_db_user
DB_PASSWORD=your_strong_password
DB_NAME=gympulse_db
JWT_SECRET=super_secret_jwt_key
CORS_ORIGIN=https://gympulse.app
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### Run Migrations & Start PM2
Start migrations mapping:

```bash
npx sequelize-cli db:migrate
pm2 start src/index.js --name "gympulse-api"
pm2 save
```

---

## 3. Client Deployment Workflow

### Install Dependencies & Build
Inside the `gympulse/client` directory:

Build using environments natively linking to your backend endpoint:

```bash
cd ../client
npm install
VITE_API_URL=https://api.gympulse.app/api npm run build
```

This generates native bundle elements inside `dist/`.

---

## 4. Nginx Reverse Proxy Setup

Set up a Hostinger Nginx configuration proxying client and server ports flawlessly mapping ports securely. Let's Encrypt (certbot) configures the SSL wrapper automatically.

`sudo nano /etc/nginx/sites-available/gympulse`

```nginx
server {
    server_name gympulse.app www.gympulse.app;

    root /path/to/gympulse/client/dist;
    index index.html index.htm;

    # Deliver exact UI bindings natively solving nested routing gaps:
    location / {
        try_files $uri $uri/ /index.html;
    }
}

server {
    server_name api.gympulse.app;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable proxy and restart Nginx natively mapping your deployment:

```bash
sudo ln -s /etc/nginx/sites-available/gympulse /etc/nginx/sites-enabled/
sudo systemctl restart nginx
```

### SSL Generation
Run `certbot` bridging SSL constraints across APIs generating locks globally:
```bash
sudo certbot --nginx -d gympulse.app -d www.gympulse.app -d api.gympulse.app
```

Deployment Complete! The GymPulse ecosystem serves globally safely parsing constraints efficiently.
