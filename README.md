<div align="center">

<img src="./orbixa-web/src/assets/orbixa-lockup.png" alt="Orbixa — Chat · Collaborate · Manage" width="540" />

### Private Business Communication Platform

**Isolated company workspaces with role-scoped web administration and mobile messaging.**

[![Web](https://img.shields.io/badge/Web-React%2019%20%2B%20Vite%208-4F46E5?style=flat-square)](#web-console-orbixa-web)
[![Mobile](https://img.shields.io/badge/Mobile-Expo%20SDK%2058%20%2B%20RN-7C3AED?style=flat-square)](#mobile-app-orbixa-app)
[![Status](https://img.shields.io/badge/Stage-UI%20Preview%20(Local%20Mock%20State)-06B6D4?style=flat-square)](#current-implementation-status)

</div>

---

## Overview

**Orbixa** is a business-only team messaging platform designed around strict single-company isolation and zero self-registration for staff:

- **Business Owners & Admins** manage the company, verify the corporate domain, create teams/sub-teams, provision employees, configure security rules, and review metadata-only audit activity on **Orbixa Web** (`orbixa-web`).
- **Department Managers & Employees** communicate in direct messages, team channels, threads, polls, and company announcements on the **Orbixa Mobile App** (`orbixa-app`).

---

## Repository Structure

```text
.
├── orbixa-web/                 # Owner & Admin Web Console (React + Vite + Tailwind CSS v4)
│   ├── public/
│   │   └── favicon.png
│   └── src/
│       ├── assets/             # Orbixa logo icon, lockup, and glassmorphic artwork
│       ├── components/         # WebSplash, Shell, CommandPalette, Charts
│       ├── data/mockData.js    # Workspace, plans, teams, employees, channels, audit seed data
│       └── pages/              # AuthPage (Sign In + 5-step Create Company), Overview,
│                               # PeoplePage, ChannelsPage, SecurityPage, ActivityPage,
│                               # CompanySettingsPage, ProfilePage, MemberPortalPage
│
├── orbixa-app/                 # Employee & Manager Mobile App (Expo SDK 58 + Expo Router + TS)
│   ├── app.json                # Native app icon & splash config
│   ├── assets/images/          # Orbixa logo, glassmorphic splash bg, custom 3D hero renders
│   └── src/
│       ├── app/
│       │   ├── welcome.tsx     # 3D floating hero intro + Get Started
│       │   ├── login.tsx       # Curved 3D hero sheet + Password / Email OTP sign-in
│       │   ├── lock.tsx        # Face ID / 6-digit PIN lock screen
│       │   ├── (tabs)/         # Chats, Groups (Channels), Activity, Team (People), Profile (Settings)
│       │   ├── chat/[id].tsx   # Direct message conversation view
│       │   ├── channel/[id].tsx# Group/broadcast channel with polls & reactions
│       │   ├── channel-info/   # Group info & searchable member directory (with IDs)
│       │   ├── dept/           # Manager-only team overview, invites, channels, announcements
│       │   └── settings/       # Safety numbers, linked devices, notifications, privacy, backup
│       ├── components/         # OrbixaSplashOverlay, OrbixaEmblem, BlueprintHeader, OrbitalDock
│       └── context/            # Local app state provider (orbixa-context.tsx)
│
└── README.md
```

---

## Role Access Model

| Role | Platform | Capabilities |
| :--- | :--- | :--- |
| **Business Owner** | Web Console | Full access: Overview, People & Teams, Channels & Updates, Security & Rules, Activity Log, Company Settings (logo, address, phone, billing plan, domain verification, ownership transfer, workspace deletion) |
| **Admin** | Web Console | Scoped to **Overview**, **People & Teams**, and **Channels & Updates**. Cannot access Security & Rules, Activity Log, or Company Settings, and cannot view or modify other Admins or the Owner |
| **Department Manager** | Mobile App | Messaging, channels, threads, polls, profile/security settings, plus **Manage My Department** tools (sub-teams, department channels, team announcements, invites) |
| **Employee** | Mobile App | Direct chats, channels, threads, polls, activity feed, team directory, and personal profile/device security settings |

> **No Staff Self-Registration:** New companies are created exclusively by Business Owners on Web via the 5-step onboarding wizard. Employees, Managers, and Admins can only sign in after being added by their company.

---

## Getting Started

### Prerequisites
- **Node.js** `22+` (verified on `v24.11.0`)
- **npm**
- **Expo Go** (Android / iOS) or an emulator for `orbixa-app`

### 1. Run the Web Console (`orbixa-web`)

```bash
cd orbixa-web
npm install
npm run dev
```

Useful scripts in `orbixa-web`:
- `npm run build` — Production Vite bundle (`dist/`)
- `npm run lint` — Run `oxlint`
- `npm run preview` — Preview the built bundle locally

### 2. Run the Mobile App (`orbixa-app`)

```bash
cd orbixa-app
npm install
npx expo start
```

Press `r` in the Expo terminal to reload on your connected device, `a` for Android emulator, or `w` for web preview.

Verification scripts in `orbixa-app`:
- `npx tsc --noEmit` — TypeScript check
- `npx expo lint` (or `npx eslint <files>`) — ESLint check

---

## Demo Accounts (Preview Workspace: `Kestrel Labs`)

Any password with `4+` characters (or any `6` digits in **Email OTP** mode) works in preview mode:

| Platform | Role | Email | Notes |
| :--- | :--- | :--- | :--- |
| **Web** | Owner | `elena.vance@kestrel.co` | Full 6-tab Owner console |
| **Web** | Admin | `lukas.weber@kestrel.co` | Scoped 3-tab Admin view (`sora.takahashi@kestrel.co`, `david.k@kestrel.co` also available) |
| **Mobile** | Dept. Manager | `maya.sato@kestrel.co` | Includes Manager tools in **Team** & `+` Quick Jump |
| **Mobile** | Employee | `claire.moreau@kestrel.co` | Standard Employee mobile view |

---

## Workspace Plans (Web Billing Preview)

- **Starter:** `$49 / month` or `$588 / year` — Up to `50` users included, `100 GB` storage
- **Business:** `$149 / month` or `$1,490 / year` *(2 Months Free)* — Up to `250` users included, `500 GB` storage
- **Enterprise:** Custom pricing via direct contact modal — Unlimited users, custom storage & dedicated residency

---

## Current Implementation Status

Both `orbixa-web` and `orbixa-app` are currently **interactive UI previews** powered by local React state and seed data (`mockData.js` / `mock-data.ts`). Real backend services, PostgreSQL Row-Level Security (RLS) tenant isolation, and native client-side E2EE (OpenMLS / SQLCipher) are planned for the backend implementation phase and are not yet connected.
