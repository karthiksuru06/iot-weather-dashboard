# 🚀 Deployment Guide

This guide will help you deploy the IoT Weather Monitoring Dashboard to **Vercel** (frontend) and **Render** (backend).

---

## 📋 Prerequisites

- GitHub account
- Vercel account (free tier)
- Render account (free tier)
- Git installed locally

---

## Step 1: Push to GitHub

First, create a GitHub repository and push your code:

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - IoT Weather Dashboard"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/iot-dashboard.git

# Push to GitHub
git push -u origin main
```

---

## Step 2: Deploy Backend to Render

### Option A: Using render.yaml (Recommended)

1. Go to [render.com](https://render.com) and sign in
2. Click **"New +"** → **"Blueprint"**
3. Connect your GitHub repository
4. Render will auto-detect `backend/render.yaml`
5. Click **"Apply"** to deploy

### Option B: Manual Setup

1. Go to [render.com](https://render.com) and sign in
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `iot-dashboard-api`
   - **Region**: Oregon (US West)
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Add Environment Variables:
   ```
   NODE_ENV=production
   THINGSPEAK_CHANNEL_ID=2812295
   THINGSPEAK_READ_API_KEY=BHN02K78NJF84JB8
   ```
6. Click **"Create Web Service"**

### Get Your Backend URL

After deployment, Render will give you a URL like:
```
https://iot-dashboard-api.onrender.com
```

**Save this URL** - you'll need it for the frontend.

---

## Step 3: Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click **"Add New..."** → **"Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `.` (leave empty, root)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add Environment Variable:
   ```
   VITE_API_URL=https://iot-dashboard-api.onrender.com
   ```
   (Replace with your actual Render backend URL)
6. Click **"Deploy"**

### Get Your Frontend URL

After deployment, Vercel will give you a URL like:
```
https://iot-dashboard-xyz.vercel.app
```

---

## Step 4: Update Backend CORS (Optional)

If you want to restrict CORS to only your frontend domain:

1. Go to Render dashboard
2. Find your service → **Environment**
3. Add new variable:
   ```
   FRONTEND_URL=https://iot-dashboard-xyz.vercel.app
   ```
4. Click **"Save Changes"** - service will auto-redeploy

---

## 🔧 Environment Variables Reference

### Frontend (Vercel)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `https://iot-dashboard-api.onrender.com` |

### Backend (Render)

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | Auto-assigned by Render |
| `NODE_ENV` | Environment | `production` |
| `THINGSPEAK_CHANNEL_ID` | ThingSpeak channel | `2812295` |
| `THINGSPEAK_READ_API_KEY` | ThingSpeak API key | `BHN02K78NJF84JB8` |
| `FRONTEND_URL` | Frontend URL for CORS | Optional |

---

## ✅ Verify Deployment

### Test Backend

Open in browser:
```
https://your-backend.onrender.com/api/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-12-17T...",
  "service": "IoT Weather Dashboard API"
}
```

### Test Frontend

Open your Vercel URL and verify:
- ✅ Dashboard loads
- ✅ Sensor data appears
- ✅ Charts render
- ✅ ML predictions show

---

## 🐛 Troubleshooting

### Backend not responding?
- Render free tier spins down after 15 mins of inactivity
- First request after idle may take 30-60 seconds
- Check Render logs for errors

### CORS errors?
- Ensure `VITE_API_URL` is set correctly in Vercel
- Verify backend CORS allows your frontend domain
- Check browser console for specific error

### Data not loading?
- Verify ThingSpeak API key is correct
- Check ThingSpeak channel has data
- Try the fallback (dashboard will use direct ThingSpeak API if backend fails)

---

## 📊 Live URLs

After deployment, update this section with your live URLs:

- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-api.onrender.com`
- **ThingSpeak**: `https://thingspeak.com/channels/2812295`

---

## 🎓 Academic Submission

For your IIIT Hyderabad IoT Research Affiliate Program submission, include:

1. ✅ GitHub repository link
2. ✅ Live frontend URL (Vercel)
3. ✅ Live backend URL (Render)
4. ✅ ThingSpeak channel link
5. ✅ Screenshots of working dashboard
6. ✅ Demo video showing real-time updates

