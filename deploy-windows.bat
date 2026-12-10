@echo off
REM NALAM Telemedicine - Windows Docker Deployment Script

echo.
echo ========================================
echo NALAM Telemedicine Platform Deployment
echo ========================================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Docker is not installed or not in PATH
    echo Please install Docker Desktop from: https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)

REM Check if Docker daemon is running
docker info >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Docker daemon is not running
    echo Please start Docker Desktop and try again
    pause
    exit /b 1
)

echo [✓] Docker is installed and running
echo.

REM Copy .env if it doesn't exist
if not exist ".env" (
    echo [*] Creating .env from .env.example...
    copy .env.example .env
    echo [✓] .env created - review and update if needed
    echo.
)

REM Build and start containers
echo [*] Building and starting containers...
echo.
docker-compose down >nul 2>&1
docker-compose up -d

if errorlevel 1 (
    echo [ERROR] Failed to start containers
    echo Run 'docker-compose logs' for more details
    pause
    exit /b 1
)

echo.
echo [✓] Containers starting...
echo [*] Waiting for services to initialize (30 seconds)...
timeout /t 30 /nobreak

REM Check container status
echo.
echo [*] Checking container status...
docker-compose ps

echo.
echo ========================================
echo Deployment Complete!
echo ========================================
echo.
echo Access your application:
echo   Frontend:  http://localhost:3000
echo   Backend:   http://localhost:5000
echo   API Health: http://localhost:5000/api/health
echo.
echo Useful commands:
echo   View logs:     docker-compose logs -f
echo   Stop services: docker-compose down
echo   Restart:       docker-compose restart
echo.
pause
