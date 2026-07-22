# Weather Intelligence App

A modern, responsive Weather Intelligence web application built in Google AI Studio, powered by the Open-Meteo API, and deployed on Cloudflare Pages.

## 🌟 Overview
This application provides users with real-time weather metrics, geocoded city searching, a 7-day forecast, and automated lifestyle planning recommendations based on current atmospheric conditions.

---

## ⚡ Features
* **City Search & Geocoding:** Live autocomplete city search powered by the Open-Meteo Geocoding API.
* **Current Weather Metrics:** Real-time display of temperature, "feels like" values, humidity, wind speed, and UV index.
* **7-Day Forecast:** Visual daily forecast breakdown with min/max temperatures and condition icons.
* **Weather Intelligence:** Smart, rule-based recommendations for outdoor activities, clothing attire, and UV safety warnings.
* **Geolocation Support:** "Use My Location" option to fetch weather data directly via browser GPS coordinates.

---

## 🛠️ Tech Stack
* **Frontend Framework:** React with TypeScript
* **Build Tool:** Vite
* **API:** Open-Meteo REST API (No key required)
* **Hosting & CI/CD:** GitHub + Cloudflare Pages

---

## 🚀 Local Development Setup

To run this project locally:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/toshisrivastava-stack/weather-intelligence-app.git](https://github.com/toshisrivastava-stack/weather-intelligence-app.git)
   cd weather-intelligence-app

## 🚀 AI Studio to GitHub & Cloudflare Deployment Guide

This application was generated in Google AI Studio and deployed via a continuous integration pipeline using GitHub and Cloudflare Pages.

### Step 1: AI Studio Generation
1. Built using **Google AI Studio App Build** with custom System Instructions for a Weather Intelligence App.
2. Integrated with the public [Open-Meteo API](https://open-meteo.com/) for weather geocoding and forecast data.

### Step 2: Export & Connect to GitHub
1. In Google AI Studio, clicked **Export** / **GitHub**.
2. Connected GitHub account and pushed the generated React + Vite codebase to the `main` branch of the target repository (`weather-intelligence-app`).

### Step 3: Cloudflare Pages Deployment
1. Logged into **Cloudflare Dashboard** $\rightarrow$ **Workers & Pages** $\rightarrow$ **Create Application** $\rightarrow$ **Pages** tab.
2. Selected **Connect to Git** and linked the `weather-intelligence-app` repository.
3. Configured **Build Settings**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Build Output Directory:** `dist`
   - **Environment Variables:** Set `NODE_VERSION` to `18` (or higher)
4. Clicked **Save and Deploy** to trigger the initial deployment.

---
## 🎨 Aesthetic Themes

The Weather Intelligence App features 5 custom, dynamically selectable lighting & color themes:

1. **Frosted Glass (Default):** Deep cosmic slate canvas paired with vibrant blue, emerald, and purple mesh gradient orbs.
2. **Sunset Twilight:** Warm twilight canvas featuring glowing amber, coral, and magenta ambient lights.
3. **Cyber Neon:** Pitch-black backdrop paired with high-contrast electric cyan and fuchsia mesh orbs.
4. **Northern Aurora:** Deep midnight zinc canvas highlighted by shimmering mint green, teal, and polar blue lights.
5. **Azure Daybreak:** Rich ocean midnight background enriched with radiant sky blue, cyan, and gold lighting.

--

## 🔍 Verification & Evidence Checklist
- [x] **Repository Files:** `src/`, `package.json`, `vite.config.ts`, `README.md`
- [x] **No Restricted Features Used:** Built purely client-side without requiring Google Cloud Secrets, Google Cloud Run, or paid API keys.
- [x] **CI/CD Automation:** Every push to the `main` branch automatically triggers a fresh deployment on Cloudflare Pages.
