# ⚡ CloudVault (Home to Lab)

> **Student Personal Cloud Storage & Online Clipboard Bridge**  
> Transfer project files, code snippets, and assignment notes between home and college computer lab terminals instantly using temporary 6-digit sharing codes.

[![Live Demo](https://img.shields.io/badge/Live%20App-hometolab.vercel.app-0070f3?style=for-the-badge&logo=vercel&logoColor=white)](https://hometolab.vercel.app/)
[![Version](https://img.shields.io/badge/Version-2.0.0-0ea5e9?style=for-the-badge)](https://hometolab.vercel.app/)
[![Backend](https://img.shields.io/badge/Backend-Supabase-10b981?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)](LICENSE)

---

## 🎯 Overview

College computer lab PCs present constant friction for students:
1. **USB Drives Forbidden / Malware Risk**: USB ports are often disabled or spread viruses between lab PCs.
2. **Credential Risk on Public PCs**: Logging into personal email or Google Drive accounts on shared lab PCs exposes accounts to keyloggers or forgotten active sessions.
3. **Slow File Transfer**: Emailing files to oneself or using messaging apps is tedious and slow.

**CloudVault (Home to Lab)** solves this problem completely. It provides a secure, lightweight student personal cloud that allows students to upload project files and notes at home and download them on lab terminals using a **temporary 6-digit sharing code** — without ever needing to log into their account on the public computer!

---

## ✨ Key Features

- ⚡ **Instant 6-Digit Share Codes**: Generate auto-expiring 6-digit retrieval codes for any file or note. Anyone with the code can download the file from the home page without logging in.
- 📋 **Online Clipboard Bridge (`Ctrl + Shift + V`)**: Copy-paste text notes, terminal commands, URLs, or code snippets at home and access them instantly on lab computers.
- 🎨 **Adaptive Glassmorphic Design System**: Modern, responsive interface with smooth micro-animations and full **Light Mode & Dark Mode** support.
- 🚀 **New Version Experience Modal**: Built-in website-themed pop-up modal and navbar trigger prompting users to experience the latest platform updates (`hometolab.vercel.app`).
- 🛡️ **Zero Footprint & Row-Level Security (RLS)**: Enforced PostgreSQL RLS policies guarantee users can only access their own private data.
- ⏱️ **Auto Logout Idle Timer**: Protects active sessions on public lab PCs by logging out automatically after a set period of inactivity (5, 15, or 30 minutes).
- 📁 **Vault Explorer**: Full file manager with folder organization, search, sorting (date/size/name), tag filtering, image lightbox previews, and syntax-highlighted code viewing.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Pure HTML5, Vanilla CSS3 (Custom Design System with CSS variables), Modern JavaScript ES6+ |
| **Backend / BaaS** | [Supabase](https://supabase.com/) (PostgreSQL Database, Authentication, Storage Bucket) |
| **Icons & Fonts** | Lucide Icons, Google Fonts (Outfit & Inter) |
| **Hosting & Deployment** | [Vercel](https://vercel.com/) with Serverless Functions (`api/config.js`) |

---

## 📂 Project Architecture

```
CloudVault/
├── home.html               # Main Landing Page & Share Code Retriever
├── dashboard.html          # Core Student Dashboard (Tabs: Overview, Upload, Vault, QuickText, Profile, Settings)
├── login.html              # Secure Student Authentication Page
├── register.html           # New Account Creation Page
├── maintenance.html        # System Maintenance & Offline Fallback Page
├── schema.sql              # Supabase Database Tables, RLS Policies & Bucket Setup
├── vercel.json             # Vercel Deployment & URL Rewrite Configurations
├── css/
│   ├── style.css           # Core Design Tokens, Light/Dark Themes & Component Styles
│   └── responsive.css      # Tablet & Mobile Responsive Overrides
└── js/
    ├── config.js           # Local Development Configuration (Git Ignored)
    ├── supabase.js         # Supabase Client Initializer & Key Cascade Manager
    ├── auth.js             # Authentication, Password Recovery & Toast Notifications
    ├── dashboard.js        # Main Dashboard Navigation, Storage Meter & Shortcuts
    ├── upload.js           # Abortable Drag-and-Drop Uploader with Progress Bars
    ├── clipboard.js        # Quick Text Snippets & Clipboard File Generation
    ├── files.js            # Vault Explorer, Preview Lightbox & Share Code Generator
    ├── settings.js         # Theme Switcher & Inactivity Auto-Logout Monitor
    ├── profile.js          # Profile Avatars, Name Updates & Account Deletion
    ├── admin.js            # Super Admin Control Center & Analytics
    └── version-popup.js    # Website-themed "Experience New Version" Pop-up Modal
```

---

## 🚀 Quick Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/aayushparekh27/CloudVault.git
cd CloudVault
```

### 2. Configure Supabase Backend
1. Create a project at [Supabase](https://supabase.com/).
2. Open the **SQL Editor** in your Supabase dashboard.
3. Paste and run the entire contents of [schema.sql](file:///c:/Users/Admin/OneDrive/Desktop/CloudVault/schema.sql). This will:
   - Create `files`, `notes`, and `share_codes` database tables.
   - Set up Row-Level Security (RLS) policies.
   - Create a private storage bucket named `vault`.
4. In **Authentication** -> **Providers** -> **Anonymous**, enable **Allow Anonymous Sign-ins**.

### 3. Local Development Keys
Create or update `js/config.js` with your Supabase credentials:
```javascript
window.ENV_SUPABASE_URL = "https://your-project.supabase.co";
window.ENV_SUPABASE_ANON_KEY = "your-supabase-anon-key";
```

### 4. Deploying to Vercel
1. Push your repository to GitHub.
2. Import the project into **Vercel**.
3. In **Project Settings** -> **Environment Variables**, add:
   - `SUPABASE_URL`: Your Supabase Project URL
   - `SUPABASE_ANON_KEY`: Your Supabase Anon Key
4. Vercel will automatically serve the keys via the serverless endpoint `/api/config.js`.

---

## 🔒 Security & Privacy

- **Row Level Security (RLS)**: Database tables and storage objects are locked down with PostgreSQL RLS rules. Users cannot read, modify, or delete files belonging to other accounts.
- **Tab Self-Destruct**: Closing the browser tab on lab PCs immediately clears session state and active tokens.
- **Auto-Expiring Share Codes**: Share codes automatically expire after 30 minutes to prevent unauthorized access.

---

## 👨‍💻 Author & Attribution

Developed with ❤️ by **Aayush Parekh**  
- **Portfolio**: [https://aayushparekhportfolio.vercel.app/](https://aayushparekhportfolio.vercel.app/)  
- **GitHub**: [@aayushparekh27](https://github.com/aayushparekh27)  
- **Live Website**: [https://hometolab.vercel.app/](https://hometolab.vercel.app/)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
