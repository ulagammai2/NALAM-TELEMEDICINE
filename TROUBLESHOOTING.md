# NALAM Telemedicine - Troubleshooting Guide

## Issue: Empty/Blank Webpage or Infinite Loading Spinner

### Quick Fix Steps

#### 1. **Start Docker Containers**

**Windows (Recommended):**
```bash
cd c:\Users\Admi\.gemini\antigravity\scratch\nalam_telemedicine
.\deploy-windows.bat
```

**Or manually:**
```bash
docker-compose down
docker-compose up -d
```

Wait 30 seconds for all services to initialize.

---

#### 2. **Verify All Services Are Running**

```bash
docker ps
```

You should see 3 containers running:
- `nalam_mongodb` (Status: Up)
- `nalam_server` (Status: Up)
- `nalam_client` (Status: Up)

If any are not running:
```bash
docker-compose logs
```

---

#### 3. **Check Backend API**

Open in browser or run:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "Healthy",
  "timestamp": "2026-09-29T...",
  "database": "Connected to MongoDB" or "In-Memory..."
}
```

If you get a connection error, the backend isn't running.

---

#### 4. **Browser Developer Console Check**

1. Open http://localhost:3000
2. Press **F12** to open Developer Tools
3. Go to **Console** tab
4. Look for red errors

Common errors and fixes:

**Error: "Cannot read property 'activeRole' of undefined"**
- The AuthContext is not properly initialized
- Solution: See AuthContext fix below

**Error: "Failed to fetch from /api/..."**
- Backend (port 5000) is not running
- Solution: Run `docker-compose restart server`

**Error: "Module not found" or "Can't resolve component"**
- Component files are missing
- Solution: Check all files exist in `client/src/components/` and `client/src/pages/`

---

## Detailed Troubleshooting

### Scenario 1: Page Shows Loading Spinner Forever

**Cause:** Frontend is loaded but can't reach the backend or AuthContext fails.

**Fix:**
```bash
# Check backend health
curl http://localhost:5000/api/health

# If failed, restart backend
docker-compose restart server

# Check logs
docker-compose logs server
```

### Scenario 2: Completely Blank Page (No Content)

**Cause:** React app failed to mount or root element not found.

**Fix:**
1. Check index.html exists: `client/index.html`
2. Verify it has: `<div id="root"></div>`
3. Open F12 Console and look for JavaScript errors
4. Rebuild container:
```bash
docker-compose down
docker-compose build --no-cache client
docker-compose up -d
```

### Scenario 3: "Cannot find module" Errors

**Cause:** Missing component files or incorrect imports.

**Required files:**
```
client/src/
├── components/
│   ├── EmergencyReferralModal.jsx
│   ├── IVRCallSimulator.jsx
│   ├── Navbar.jsx
│   ├── PreConsultationCheck.jsx
│   ├── VideoConsultationRoom.jsx
│   └── VitalsLoggerModal.jsx
├── pages/
│   ├── DoctorDashboard.jsx
│   ├── HealthWorkerDashboard.jsx
│   └── PatientDashboard.jsx
├── context/
│   └── AuthContext.jsx
├── App.jsx
├── main.jsx
└── index.css
```

If any are missing, create empty component files:
```bash
# Example: Create empty component
echo "export function Navbar() { return <div>Navbar</div>; }" > client/src/components/Navbar.jsx
```

### Scenario 4: MongoDB Connection Errors

**Cause:** MongoDB container not running or connection string wrong.

**Fix:**
```bash
# Check MongoDB container
docker-compose logs mongodb

# Verify connection string in docker-compose.yml:
# Should be: mongodb://mongodb:27017/nalam_telemedicine

# Restart MongoDB
docker-compose restart mongodb
```

MongoDB will auto-create database on first connection.

---

## Complete Reset (Nuclear Option)

If nothing works, completely reset and rebuild:

```bash
# Stop all containers
docker-compose down

# Remove volumes (WARNING: deletes database data)
docker volume rm nalam_telemedicine_mongodb_data

# Rebuild everything
docker-compose build --no-cache

# Start fresh
docker-compose up -d

# Wait 30 seconds
timeout 30

# Check status
docker ps
```

Then access: http://localhost:3000

---

## Verify Each Service Individually

### Frontend (Port 3000)
```bash
curl -I http://localhost:3000
# Should return: HTTP/1.1 200 OK
```

### Backend (Port 5000)
```bash
curl -I http://localhost:5000
# Should return: HTTP/1.1 200 OK
```

### MongoDB (Port 27017)
```bash
docker exec nalam_mongodb mongosh --eval "db.version()"
# Should return: MongoDB version number
```

---

## Performance/Caching Issues

Clear browser cache:
```bash
# Option 1: In DevTools (F12 → Application → Clear site data)
# Option 2: Hard refresh
Ctrl+Shift+R  (Windows/Linux)
Cmd+Shift+R   (Mac)
```

---

## View Live Logs

Watch all services in real-time:
```bash
docker-compose logs -f --tail=50
```

Watch specific service:
```bash
docker-compose logs -f server
docker-compose logs -f client
docker-compose logs -f mongodb
```

---

## Still Not Working?

1. **Collect diagnostic info:**
```bash
docker-compose ps
docker-compose logs > logs.txt
```

2. **Check Docker Desktop:**
   - Ensure Docker Desktop is running
   - Check system resources (Memory, Disk)
   - Restart Docker Desktop if needed

3. **Rebuild with verbose output:**
```bash
docker-compose build --progress=plain client
docker-compose up client
```

---

**Need Help?**
- Check Docker logs: `docker-compose logs`
- Verify services running: `docker ps`
- Test backend: `curl http://localhost:5000/api/health`
- Check browser console: Press F12 in browser
