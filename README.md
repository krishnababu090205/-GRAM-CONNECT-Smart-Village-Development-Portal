# GRAM CONNECT – Smart Village Development Portal

A premium, GreenTech SaaS-inspired bilingual (**English & Telugu**) React web portal for **Alluri Sitharama Raju (ASR) District, Andhra Pradesh** built using React, JavaScript, and CSS with illustrative mock/demo data.

> **Demo Data Policy:** All metrics, budgets, timelines, village maps, and project statuses shown in this application are **illustrative demo data** for frontend UI/UX showcase and do **not** represent official government records.

## Key Features
- **GreenTech Visual System:** Forest green, emerald green, and crisp white palette with soft gradients, selective glassmorphism, large rounded cards (`20px–24px`), Inter / Plus Jakarta Sans + Noto Sans Telugu typography, and custom SVG logo & illustrations.
- **11-Section Homepage:** Hero with village landscape imagery (`Our Village. Our Future.`), `Explore Projects` & `Join Our Mission` CTAs, animated village statistics, searchable/filterable project cards, interactive village map, announcements, youth opportunities, accessible community feedback form, and multi-column footer.
- **SaaS Analytics Dashboard (`/dashboard` & `/admin`):** Modern dark-forest sidebar navigation, animated KPI cards, Category Progress & Status Donut SVG charts, recent activity feed, development status indicators, and unlockable admin controls.
- **Mobile & Accessibility UX:** Fixed mobile bottom navigation bar, smooth page transitions, loading skeletons, illustrated empty states, accessible form validation with inline field errors, and EN / తెలుగు language switcher.

## Running Locally

### 1. Install dependencies
```powershell
npm.cmd --prefix client install
```

### 2. Start the development server
From the project root, run:
```powershell
npm.cmd run dev
```
Vite opens the React app in your browser (usually at `http://localhost:5173/`).

Do not use the VS Code **Go Live** button for development. It starts Live Server, which serves static HTML and cannot compile the app's React/JSX source.

### Production build
```powershell
npm.cmd run build
npm.cmd run preview
```

### Demo Login Credentials (`/login` & `/dashboard`)
- **Name / Username:** `srinu` | **Password:** `srinu @123`
- **Admin Email:** `admin@asrsmartvillage.example` | **Password:** `Admin@123`
- **Villager Email:** `villager@gramconnect.example` | **Password:** `Village@123`
