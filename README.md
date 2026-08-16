# Abhishek Raj Permani — Portfolio Website

A modern, fast, accessible, and responsive personal portfolio website for **Abhishek Raj Permani** (AI & Data Science Professional, Speaker, Author, and Career Coach/Mentor).

Built with **React, TypeScript, Vite, and Tailwind CSS**.

---

## 🚀 Quick Start

### 1. Installation
```bash
npm install
```

### 2. Local Development
```bash
npm run dev
```
The development server will start at `http://localhost:3000`.

### 3. Production Build
```bash
npm run build
```
Generates production-optimized static files in the `/dist` directory.

### 4. Preview Build
```bash
npm run preview
```

---

## 🌐 Deploying to Vercel

This repository is configured for 1-click deployment on **Vercel** as a static site:

1. Push this repository to GitHub / GitLab / Bitbucket.
2. In your [Vercel Dashboard](https://vercel.com/new), select **Import Project**.
3. Choose the repository and use the default settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
4. Click **Deploy**. No backend or environment variables are required.

---

## ✏️ How to Edit Portfolio Content

All personal data, experience timeline, research items, speaking topics, education, links, and certifications are centralized in a single structured configuration file:

📁 **`/src/data/profile.ts`**

Simply update the constants in this file to modify:
- **Personal Details & Hero Copy**: `PROFILE_DATA.name`, `PROFILE_DATA.headline`, `PROFILE_DATA.bio`
- **Impact Stats**: `PROFILE_DATA.stats`
- **Experience History**: `PROFILE_DATA.experience`
- **Academic Qualifications**: `PROFILE_DATA.education`
- **Research Papers**: `PROFILE_DATA.research`
- **Patent Details**: `PROFILE_DATA.patent`
- **Speaking & Community Topics**: `PROFILE_DATA.speaking`
- **Mentorship Pillars & Topmate Link**: `PROFILE_DATA.mentoring`
- **Social & Contact Links**: `PROFILE_DATA.links`
