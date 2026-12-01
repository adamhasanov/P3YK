# P3YK

**Livestock health and market intelligence platform for Azerbaijan.**

P3YK connects farmers, veterinarians and the national ministry on a single platform. Farmers get a mobile-first app for herd management, disease detection, vet access and a livestock marketplace. The ministry gets a real-time command dashboard with a regional threat map, outbreak alerts and economic-impact indicators.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/status-MVP%20prototype-orange)

> **Status:** front-end MVP prototype. All data is mocked and there is no backend yet. See [Current Status and Limitations](#current-status-and-limitations).

---

## Table of Contents

- [Features](#features)
- [User Roles](#user-roles)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Application Routes](#application-routes)
- [Current Status and Limitations](#current-status-and-limitations)
- [Author](#author)

---

## Features

### Farmer app (mobile-first)

| Module | Description |
| --- | --- |
| **Home** | News carousel, herd protection status and quick access to key tools |
| **Animals** | Overview of the farmer's livestock |
| **AI Snap** | Hub for AI-assisted tools: camera-based scan and AI vet chat with diagnosis and vet handoff |
| **Emergency Outbreak Alert** | Active regional outbreak alerts |
| **Pasture Satellite Radar** | Pasture condition monitoring (NDVI and moisture) |
| **One-Tap Vet Call** | Fast contact with a veterinarian |
| **Herd Digital Passport** | Digital record for each animal |
| **Audio Market and News** | Audio bulletins on market prices and news |
| **Voice Marketplace** | Voice-driven access to marketplace listings |
| **Vets** | Directory for finding veterinarians nearby |
| **Market** | Livestock marketplace listings |
| **Healthy Herd Shield** | Overall herd protection rating |

### Ministry dashboard (desktop)

- **Threat Matrix:** interactive map of Azerbaijan with regional risk markers (Leaflet)
- **Regional Intelligence:** per-region drill-down with veterinary, health and environmental intelligence panels
- **Global Watch:** international disease-watch panel
- **Economic Impact and Meat Import Dependency:** indicators for decision support
- **Action Suite:** dispatch a vet unit, isolate (quarantine) a region, issue a quarantine protocol and export a report
- **Outbreak reporting:** modal form for reporting a new outbreak, plus a notification bell and toast feedback
- **QR sharing:** share the dashboard via QR code

---

## User Roles

| Role | After login | Access |
| --- | --- | --- |
| **Farmer** | `/` | Full farmer app |
| **Ministry** | `/ministry/dashboard` | Ministry command dashboard |
| **Vet** | `/dashboard` | Placeholder page (dashboard coming soon) |

Routes are protected by role-based guards (`RequireFarmer`, `RequireMinistry`). Unauthenticated users are redirected to `/register`.

---

## Tech Stack

- **UI:** React 19, TypeScript
- **Build tooling:** Vite 8
- **Styling:** Tailwind CSS 4 (via PostCSS)
- **Routing:** React Router 7
- **Maps:** Leaflet and React Leaflet
- **Icons:** Lucide React
- **QR codes:** qrcode.react
- **Linting:** Oxlint

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (required by Vite 8)
- npm (bundled with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/adamhasanov/P3YK.git
cd P3YK

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at the local URL printed in the terminal (by default `http://localhost:5173`).

### Trying it out

Authentication is simulated, so no account is needed:

1. Open the app and go to **Login**.
2. Enter any email or phone number and a password of at least 6 characters.
3. Pick a role (**Farmer**, **Vet** or **Ministry**) and sign in.

Use the **Ministry** role to see the desktop dashboard (best viewed on a screen at least 1280 px wide) and the **Farmer** role for the mobile-style app.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Type-check with `tsc` and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run Oxlint |

---

## Project Structure

```text
src/
├── App.tsx                  # Route definitions
├── main.tsx                 # App entry point (Router + AuthProvider)
├── context/
│   └── AuthContext.tsx      # Role-based auth state (farmer / vet / ministry)
├── pages/
│   ├── auth/                # Register, login, role selector, route guard
│   ├── ai-vet-chat/         # AI vet chat UI (bubbles, diagnosis, vet handoff)
│   ├── ministry/            # Ministry dashboard, regional intelligence, data
│   └── *.tsx                # Farmer app pages (Home, Animals, Market, ...)
├── components/
│   ├── ministry/            # Dashboard panels, map, sidebar, modals
│   └── *.tsx                # Shared UI (PageShell, Card, BottomNav, ...)
├── data/
│   └── mockData.ts          # Mock news, animals, vets, listings, alerts
└── types.ts                 # Shared TypeScript types
```

---

## Application Routes

| Path | Page | Access |
| --- | --- | --- |
| `/register`, `/login` | Authentication | Public |
| `/dashboard` | Coming-soon placeholder (vet) | Public |
| `/ministry/dashboard` | Ministry command dashboard | Ministry |
| `/ministry/dashboard/region/:regionId` | Regional intelligence | Ministry |
| `/` | Home | Farmer |
| `/animals` | Animals | Farmer |
| `/ai-snap` and `/ai-snap/*` | AI Snap hub and tools (scan, outbreak alerts, satellite radar, vet call, digital passport, audio market, voice marketplace) | Farmer |
| `/vets` | Vet directory | Farmer |
| `/market` | Marketplace | Farmer |
| `/news/:id` | News article | Farmer |
| `/herd-shield` | Healthy Herd Shield | Farmer |

---

## Current Status and Limitations

This repository is an **MVP prototype** built to demonstrate the product concept and user flows.

- **Mock data only.** Animals, vets, listings, alerts, regional risk figures and chat responses come from static files in `src/data` and `src/pages/ministry`.
- **No backend.** There is no API or database.
- **Simulated authentication.** Login only validates the form fields and stores the selected role in memory. Do not use it for real accounts.
- **AI features are UI-level.** AI Snap, diagnosis chat and satellite radar screens use mock responses, and no model or satellite data source is connected yet.
- **Vet dashboard is not built.** The vet role currently lands on a placeholder page.
- **Bundle size.** The production build is a single chunk of about 500 kB. Route-based code splitting is a possible improvement.

---

## Author

**Adam Hasanov**: [GitHub](https://github.com/adamhasanov)
