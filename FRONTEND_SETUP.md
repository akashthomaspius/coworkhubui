# 🚀 Frontend Setup & Run Guide

## ✅ What's Done

Create React App has been set up with:
- ✅ React 18+ installed
- ✅ All dependencies configured
- ✅ lucide-react icons library
- ✅ axios for API calls
- ✅ .env configuration for backend connection

## 🚀 Quick Start (3 Steps)

### 1. Navigate to Frontend
```bash
cd frontend
```

### 2. Install Dependencies (if needed)
```bash
npm install
```

### 3. Start Development Server
```bash
npm start
```

✅ **Frontend opens on http://localhost:3000**

---

## 🔗 Backend Connection

The frontend automatically connects to your backend:
- **Backend URL**: `http://localhost:5000/api`
- **Configuration**: `.env` file
- **API calls**: Via axios

### Make sure Backend is Running:
```bash
cd backend
npm run dev
# Should show: ✅ PostgreSQL connected
# Should show: ✅ Database models synchronized
# Should show: 🚀 CoWork Hub API running on port 5000
```

---

## 📋 Available NPM Scripts

```bash
npm start                  # Start development server (port 3000)
npm run build             # Build for production
npm test                  # Run tests
npm run eject             # Eject configuration (not recommended)
```

---

## 🌐 Full Setup Flow (Both Frontend & Backend)

### Terminal 1 - Backend:
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with database credentials
npm run db:init
npm run db:migrate
npm run dev
# Waits for requests on http://localhost:5000
```

### Terminal 2 - Frontend:
```bash
cd frontend
npm start
# Opens http://localhost:3000 in browser
```

### Result:
✅ Frontend on http://localhost:3000
✅ Backend on http://localhost:5000
✅ Both connected and working!

---

## 🔧 Configuration

### `.env` File
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Change this if your backend runs on a different URL:
```env
# For production
REACT_APP_API_URL=https://api.yourdomain.com/api

# For custom port
REACT_APP_API_URL=http://localhost:8000/api
```

---

## 📱 What You Can Do

The app includes these modules:
- 📊 **Dashboard** - Overview and analytics
- 🏢 **Centers** - Manage coworking spaces
- 👥 **Clients** - Client management
- 🪑 **Seats** - Seat allocation and status
- 📅 **Bookings** - Reservation management
- 💰 **Expenses** - Financial tracking
- 🔔 **Notifications** - System notifications
- ⚙️ **Settings** - Configuration

---

## 🐛 Troubleshooting

### "Cannot connect to backend"
✅ Make sure backend is running: `npm run dev` in `/backend`
✅ Check `.env` has correct API URL
✅ Verify backend is on http://localhost:5000

### "Port 3000 already in use"
```bash
# Windows
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force

# Mac/Linux
lsof -ti :3000 | xargs kill -9
```

### "Module not found" errors
```bash
npm install
# Then restart: npm start
```

### "Blank page or compilation errors"
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

---

## 📦 Project Structure

```
frontend/
├── public/                 # Static files
│   └── index.html         # Entry HTML
├── src/
│   ├── App.js             # Main component
│   ├── App.css            # Styles
│   ├── index.js           # React entry
│   ├── index.css          # Global styles
│   └── api.js             # API calls (if added)
├── package.json           # Dependencies
├── .env                   # Configuration
└── .env.example          # Template
```

---

## 🎯 Development Workflow

1. **Backend Ready** → `npm run dev` in `/backend`
2. **Frontend Ready** → `npm start` in `/frontend`
3. **Code & Save** → React auto-reloads
4. **Check Browser** → http://localhost:3000
5. **API Calls** → Automatically to http://localhost:5000/api

---

## 🚀 Building for Production

```bash
npm run build
```

Creates optimized build in `build/` folder ready for deployment.

---

## 📖 More Info

- **React Docs**: https://react.dev
- **Create React App**: https://create-react-app.dev
- **Lucide Icons**: https://lucide.dev
- **Axios**: https://axios-http.com

---

## ✨ You're All Set!

```bash
npm start
```

Happy coding! 🎉

---

**Last Updated:** December 5, 2024
**Status:** ✅ Ready to Run
