# NALAM Telemedicine - Local/Self-Hosted Deployment Guide

This guide covers deploying the NALAM Telemedicine Platform locally or on your own server.

## Prerequisites

- **Docker** and **Docker Compose** installed ([Download](https://www.docker.com/products/docker-desktop))
- Or alternatively: **Node.js 20+**, **MongoDB**, and **npm**

---

## Option 1: Docker Deployment (Recommended)

### Quick Start

1. **Clone the environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Start all services with Docker Compose:**
   ```bash
   docker-compose up -d
   ```

3. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Health: http://localhost:5000/api/health

### Docker Commands

```bash
# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild images
docker-compose build --no-cache

# Restart services
docker-compose restart

# View running containers
docker ps
```

---

## Option 2: Manual Installation (Without Docker)

### Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   NODE_ENV=production
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/nalam_telemedicine
   ```

4. **Ensure MongoDB is running:**
   - Local: MongoDB should be running on `mongodb://localhost:27017`
   - Or update `MONGODB_URI` in `.env` for your MongoDB instance

5. **Start the server:**
   ```bash
   npm start
   ```
   Server runs at: http://localhost:5000

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd ../client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create .env file:**
   ```bash
   VITE_API_URL=http://localhost:5000
   ```

4. **Build the application:**
   ```bash
   npm run build
   ```

5. **Serve with a web server:**
   ```bash
   # Using Node http-server
   npx http-server dist -p 3000

   # Or using Python
   python -m http.server 3000 --directory dist

   # Or using nginx (see nginx.conf)
   ```

   Client runs at: http://localhost:3000

---

## Environment Configuration

Edit `.env` file to customize:

```env
# Server Port
PORT=5000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/nalam_telemedicine

# Frontend API URL (for client)
VITE_API_URL=http://localhost:5000

# Security & Auth
JWT_SECRET=your_secret_key

# Node Environment
NODE_ENV=production
```

---

## Production Deployment

### On a Linux Server (Ubuntu/Debian)

1. **Install Docker:**
   ```bash
   curl -fsSL https://get.docker.com -o get-docker.sh
   sudo sh get-docker.sh
   ```

2. **Clone repository:**
   ```bash
   git clone <your-repo-url>
   cd nalam_telemedicine
   ```

3. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with production values
   nano .env
   ```

4. **Start services:**
   ```bash
   docker-compose up -d
   ```

5. **Set up reverse proxy with Nginx:**
   ```bash
   sudo apt-get install nginx
   # Configure nginx to proxy to http://localhost:3000 and http://localhost:5000
   ```

### Using PM2 (Node Process Manager)

```bash
# Install PM2
npm install -g pm2

# Start services
pm2 start server/server.js --name "nalam-server"
pm2 start "npm run build && npm run preview" --cwd client --name "nalam-client"

# Save configuration
pm2 save

# Restart on system reboot
pm2 startup
```

---

## Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Server will fall back to in-memory mock data if MongoDB unavailable

### Port Already in Use
```bash
# Kill process on port (Linux/Mac)
lsof -ti:5000 | xargs kill -9
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Docker Container Issues
```bash
# Check logs
docker-compose logs server
docker-compose logs client
docker-compose logs mongodb

# Restart specific service
docker-compose restart server
```

---

## Health Checks

### Backend Health
```bash
curl http://localhost:5000/api/health
```

### Frontend Access
Open http://localhost:3000 in browser

---

## Performance Optimization

- **Enable Gzip** in nginx.conf (already configured)
- **Use Redis** for caching (optional)
- **CDN** for static assets
- **Database indexing** for MongoDB

---

## Security Considerations

- [ ] Set strong `JWT_SECRET` in `.env`
- [ ] Enable HTTPS/SSL in production
- [ ] Use environment variables for sensitive data
- [ ] Implement rate limiting on API
- [ ] Set CORS appropriately
- [ ] Regularly update dependencies

---

## Support & Resources

- [Docker Documentation](https://docs.docker.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Vite Documentation](https://vitejs.dev/)

---

**NALAM (நலம்) Smart Telemedicine Platform**
*Serving Rural Telehealth Network*
