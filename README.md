<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License" />
</p>

# 📚 Smart Student Productivity Assistant

> **A full-stack, AI-enhanced productivity web application built to solve a real problem — academic deadlines scattered across LMS platforms and WhatsApp groups. One dedicated workspace for students to manage tasks, intelligently plan their day, maintain deep focus, manage weekly schedules, and visualize their progress through rich analytics.**

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Architecture & Tech Stack](#-architecture--tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Pages & Screenshots](#-pages--screenshots)
- [Design Philosophy](#-design-philosophy)
- [AI & Intelligent Features](#-ai--intelligent-features)
- [Security](#-security)
- [Team](#-team)
- [License](#-license)

---

## 🌟 Overview

Modern students juggle a relentless stream of assignments, quizzes, exams, and extracurriculars. Traditional to-do lists fall short — they don't understand *urgency*, can't *prioritize* for you, and offer no insight into *how you're actually performing*.

**Smart Student Productivity Assistant** solves this by combining intelligent task management with an AI-driven daily planner, a Pomodoro-based focus timer, a visual weekly schedule builder, and a real-time analytics dashboard — all wrapped in a stunning dark-themed UI with glassmorphism effects and smooth micro-animations.

### What Makes It Different?

| Traditional To-Do Apps | Smart Student Productivity Assistant |
|---|---|
| Manual priority setting only | **AI auto-calculates priority** based on deadline proximity (< 24h = High, < 72h = Medium, else Low) |
| Flat task lists | Tasks organized into **Overdue → Due Today → Upcoming → Completed** sections automatically |
| No daily planning | **AI-generated daily plan** with Focus Tasks, Secondary Tasks, and Overdue Alerts |
| Basic timers | **Full Pomodoro system** with animated SVG ring, audio cues, session/cycle tracking, and contextual tips |
| No schedule management | **Visual weekly timetable grid** (7 AM – 9 PM) with color-coded entry types |
| No performance tracking | **Analytics dashboard** with completion rates, priority breakdowns, and type distributions |

---

## ✨ Key Features

### 🏠 Dashboard — Your Command Center
The personalized dashboard greets you by name with a time-of-day message (*Good Morning / Afternoon / Evening*) and provides an instant snapshot of your academic load:

- **Quick Stats Grid** — Four stat cards showing tasks Due Today, Completed Today, Overdue, and Total
- **Today's Tasks Panel** — Live list of today's pending and completed tasks with one-click completion
- **Focus Session Widget** — Animated pulse indicator with a quick-launch button to the Pomodoro timer
- **Daily Summary Card** — Gradient-accented summary showing completion ratio, total tasks, and overdue count
- **Priority-Colored Indicators** — Every task is visually tagged: 🔴 High (red), 🟡 Medium (purple), 🟢 Low (green)

### ✅ Task Management — Full Academic Task CRUD
A complete task management system designed around the academic workflow:

- **Create Tasks** with title, type (Assignment / Quiz / Exam / Hobby), deadline, and optional priority override
- **AI-Powered Priority** — When no manual priority is set, the system automatically calculates priority using a deadline-proximity algorithm:
  - **High**: < 24 hours remaining
  - **Medium**: < 72 hours remaining
  - **Low**: 72+ hours remaining
- **Smart Sections** — Tasks are automatically sorted into four contextual groups:
  - ⚠️ **Overdue** — Past-deadline tasks requiring immediate attention
  - 📌 **Due Today** — Today's active deadlines
  - 📅 **Upcoming** — Future tasks organized by deadline
  - ✅ **Completed** — Finished tasks with undo capability
- **Toggle Completion** — One-click to mark done or undo
- **Delete with Confirmation** — Safe deletion with browser confirmation dialog

### 📋 Daily Planner — AI-Prioritized Daily Plans
An intelligent planner that generates a structured daily plan by analyzing all your tasks:

- **🎯 Focus Tasks** — Up to 5 top-priority items: combines overdue tasks (max 3) + today's High/Medium priority tasks
- **📋 Secondary Tasks** — Remaining today + upcoming tasks within a 3-day lookahead window
- **⚠️ Overdue Alert Banner** — Prominent red-highlighted section for past-due items
- **✅ Completed Today** — Real-time tracking of tasks completed during the current day
- **Live Refresh** — Completing a task from the planner instantly regenerates the plan
- **Date Header** — Displays the current day and date for quick orientation

### ⏱️ Focus Timer — Pomodoro Technique
A beautifully crafted Pomodoro timer engineered for deep work sessions:

- **Standard Intervals**: 25-minute work → 5-minute short break → 15-minute long break (every 4 sessions)
- **Animated SVG Progress Ring** — 320×320px circular progress indicator with mode-specific glow effects
- **Three Mode Selector** — Toggle between Focus / Short Break / Long Break with distinct color themes:
  - Focus: Indigo (#818cf8)
  - Short Break: Emerald (#34d399)
  - Long Break: Violet (#a78bfa)
- **Full Playback Controls** — Start, Pause, Reset, and Skip buttons
- **Audio Notifications** — Dual-tone Web Audio API beep (800Hz → 1000Hz) on timer completion
- **Session Statistics Panel** — Tracks total sessions completed, cumulative focus minutes, and full cycles (4 sessions)
- **Contextual Tips** — Mode-specific productivity advice displayed below the timer
- **Inner Radial Glow** — Subtle gradient effect inside the timer ring for visual depth

### 📅 Weekly Schedule — Visual Timetable Builder
A full weekly schedule manager with a grid-based visual layout:

- **Timetable Grid** — 7-day × 15-hour grid (7 AM – 9 PM) with hourly slots
- **Entry Types** — Five color-coded categories:
  - 🟣 Class (#818cf8) | 🩷 Lab (#f472b6) | 🟢 Study (#34d399) | 🟡 Break (#fbbf24) | 💜 Other (#a78bfa)
- **Add Entry Form** — Create entries with title, day, start/end time, location, and type
- **Today Highlighting** — Current day's column receives a subtle indigo background tint
- **Multi-Hour Spanning** — Entries automatically span across their full time range in the grid
- **Click-to-Delete** — Click any entry block to remove it (with confirmation)
- **Color Legend** — Persistent legend bar showing all entry type colors
- **Location Support** — Optional location field displayed with 📍 icon in the grid
- **Empty State** — Friendly prompt when no entries exist

### 📊 Analytics Dashboard — Performance Insights
A data-driven analytics page that aggregates and visualizes your task history:

- **Stat Cards** — Total Tasks, Completed, Overdue, and Completion Rate (percentage)
- **Priority Breakdown** — Animated progress bars showing High / Medium / Low distribution among pending tasks, with glow effects
- **Task Type Distribution** — Categorized count of all tasks by type (Assignment, Quiz, Exam, Hobby)
- **Overall Progress Bar** — Full-width gradient progress bar (indigo → violet) with percentage label
- **Completion Summary** — "X of Y tasks completed" text below the progress bar

### 🔐 Authentication — Secure User Accounts
A complete JWT-based authentication system with session persistence:

- **User Registration** — Name, email, password (minimum 6 characters) with bcrypt hashing (12 salt rounds)
- **Login** — Email/password authentication returning a signed JWT
- **Session Persistence** — JWT stored in `localStorage` with automatic validation on app load via `/api/auth/me`
- **Protected Routes** — Automatic redirect to `/login` for unauthenticated users
- **Auth Context Provider** — React Context wrapping the entire app, exposing `user`, `token`, `login`, `register`, `logout`, and `authFetch`
- **authFetch Helper** — Utility function that automatically attaches the `Bearer` token to all API requests
- **Token Expiry** — JWTs expire after 7 days

---

## 🏗 Architecture & Tech Stack

### System Architecture

```
┌─────────────────────────────────────────────────┐
│                    CLIENT                        │
│  Next.js 16 App Router (React 19 + TypeScript)  │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌──────────┐ │
│  │Dashboard│ │ Tasks  │ │Planner │ │  Focus   │ │
│  └───┬────┘ └───┬────┘ └───┬────┘ └────┬─────┘ │
│  ┌───┴────┐ ┌───┴────┐ ┌───┴────┐ ┌────┴─────┐ │
│  │Schedule│ │Analytics│ │ Login  │ │ Register │ │
│  └───┬────┘ └───┬────┘ └───┬────┘ └────┬─────┘ │
│      └──────────┴──────────┴───────────┘        │
│                AuthContext Provider              │
└─────────────────┬───────────────────────────────┘
                  │ REST API (JSON)
┌─────────────────▼───────────────────────────────┐
│                    SERVER                        │
│         Next.js API Routes (Route Handlers)      │
│  ┌──────────┐ ┌──────────┐ ┌────────────────┐   │
│  │ /api/auth │ │/api/tasks│ │ /api/planner   │   │
│  │ • login   │ │ • CRUD   │ │ • AI plan gen  │   │
│  │ • register│ │ • toggle │ ├────────────────┤   │
│  │ • me      │ │ • delete │ │ /api/analytics │   │
│  └─────┬─────┘ └────┬─────┘ │ /api/schedule  │   │
│        │             │       └───────┬────────┘   │
│        └─────────────┴───────────────┘            │
│           lib/auth.ts (JWT + bcrypt)              │
│           lib/db.ts (Connection singleton)        │
│           services/taskService.ts (AI logic)      │
└─────────────────┬───────────────────────────────┘
                  │ Mongoose ODM
┌─────────────────▼───────────────────────────────┐
│              MongoDB Atlas                       │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────┐ │
│  │  Users   │ │  Tasks   │ │    Schedules     │ │
│  │ • name   │ │ • title  │ │ • title          │ │
│  │ • email  │ │ • type   │ │ • day            │ │
│  │ • password│ │ • deadline│ │ • startTime     │ │
│  │          │ │ • priority│ │ • endTime        │ │
│  │          │ │ • completed│ │ • location      │ │
│  │          │ │ • userId │ │ • type / color   │ │
│  └──────────┘ └──────────┘ │ • userId         │ │
│                            └──────────────────┘  │
└──────────────────────────────────────────────────┘
```

### Technology Table

| Layer | Technology | Details |
|---|---|---|
| **Frontend Framework** | Next.js 16 (App Router) | Server & client components, file-based routing |
| **UI Library** | React 19 | Latest concurrent features, hooks-based architecture |
| **Language** | TypeScript 5 | Full type safety across client & server |
| **Styling** | CSS Modules + CSS Custom Properties | Scoped styles, design tokens, dark theme |
| **Backend** | Next.js API Routes (Route Handlers) | RESTful endpoints co-located with the app |
| **Database** | MongoDB Atlas + Mongoose 9 ODM | Cloud-hosted NoSQL with schema validation |
| **Authentication** | JWT (jsonwebtoken) + bcryptjs | Stateless auth with password hashing |
| **Typography** | Google Fonts (Inter, Manrope) | Inter for body, Manrope for headlines |
| **Animations** | CSS @keyframes | fadeInUp, fadeIn, scaleIn, slideInLeft, shimmer, gradientShift |

---

## 📁 Project Structure

```
Smart_Student_Productivity_Assistant/
│
├── app/                          # Next.js App Router pages & API
│   ├── api/                      # Backend REST API routes
│   │   ├── auth/
│   │   │   ├── login/route.ts    # POST — Email/password login → JWT
│   │   │   ├── register/route.ts # POST — User registration → JWT
│   │   │   └── me/route.ts       # GET  — Validate token & return user
│   │   ├── tasks/
│   │   │   ├── route.ts          # GET (list) / POST (create) tasks
│   │   │   └── [id]/route.ts     # PATCH (toggle) / DELETE (remove) task
│   │   ├── analytics/
│   │   │   └── route.ts          # GET — Aggregated task analytics
│   │   ├── planner/
│   │   │   └── route.ts          # GET — AI-generated daily plan
│   │   └── schedule/
│   │       ├── route.ts          # GET (list) / POST (create) entries
│   │       └── [id]/route.ts     # DELETE schedule entry
│   │
│   ├── login/page.tsx            # Login page with gradient design
│   ├── register/page.tsx         # Registration page
│   ├── page.tsx                  # Dashboard (home page)
│   ├── tasks/page.tsx            # Task management page
│   ├── planner/page.tsx          # AI daily planner page
│   ├── focus/page.tsx            # Pomodoro focus timer page
│   ├── schedule/page.tsx         # Weekly schedule timetable page
│   ├── analytics/page.tsx        # Analytics dashboard page
│   ├── layout.tsx                # Root layout (fonts, AuthProvider, AppShell)
│   ├── globals.css               # Design tokens, resets, animations
│   └── page.module.css           # Dashboard-specific styles
│
├── components/                   # Reusable UI components
│   ├── AppShell.tsx              # Layout shell wrapping Sidebar + content
│   ├── Sidebar.tsx               # Navigation sidebar with SVG icons
│   ├── Sidebar.module.css        # Sidebar styles (responsive drawer)
│   ├── Button.tsx                # Button component (primary/secondary/tertiary)
│   ├── Button.module.css         # Button variant styles
│   ├── Card.tsx                  # Card component with optional glass variant
│   ├── Card.module.css           # Card styles (glassmorphism)
│   ├── Input.tsx                 # Input component with label support
│   ├── Input.module.css          # Input styles
│   ├── FocusPulse.tsx            # Animated pulse ring (dashboard widget)
│   └── FocusPulse.module.css     # Pulse animation styles
│
├── context/
│   └── AuthContext.tsx            # React Context for auth state management
│
├── lib/
│   ├── auth.ts                   # JWT sign/verify + bcrypt hash/compare
│   ├── db.ts                     # MongoDB connection singleton (hot-reload safe)
│   └── services/                 # Server-side service helpers
│
├── models/                       # Mongoose schemas & models
│   ├── User.ts                   # User model (name, email, password)
│   ├── Task.ts                   # Task model (title, type, deadline, priority, completed)
│   └── Schedule.ts               # Schedule model (title, day, times, location, type)
│
├── services/
│   └── taskService.ts            # AI logic: priority calc, planner gen, analytics
│
├── public/                       # Static assets
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript configuration
├── next.config.ts                # Next.js configuration
└── .env.local                    # Environment variables (not committed)
```

---

## 🚀 Getting Started

### Prerequisites

| Requirement | Version |
|---|---|
| Node.js | 18+ |
| npm | 9+ |
| MongoDB | Atlas (cloud) or local instance |

### Installation

```bash
# 1. Clone the repository
git clone <repository-url>
cd Smart_Student_Productivity_Assistant

# 2. Install dependencies
npm install

# 3. Configure environment variables
#    Create a .env.local file (see section below)

# 4. Start the development server
npm run dev
```

The app will be available at **[http://localhost:3000](http://localhost:3000)**.

### Production Build

```bash
# Build for production
npm run build

# Start the production server
npm start
```

---

## 🔑 Environment Variables

Create a `.env.local` file in the project root with the following variables:

```env
# MongoDB connection string (Atlas recommended)
MONGO_URI="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority"

# JWT secret key for signing tokens (use a strong random string)
JWT_SECRET="your-super-secret-jwt-key-at-least-32-chars"

# Base URL for the application
API_URL="http://localhost:3000"
```

> ⚠️ **Important**: Never commit `.env.local` to version control. It is included in `.gitignore` by default.

---

## 📡 API Reference

All API routes are located under `/app/api/` and follow RESTful conventions. Every protected endpoint requires an `Authorization: Bearer <token>` header.

### Authentication

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user (name, email, password) | ❌ |
| `POST` | `/api/auth/login` | Login with email & password → returns JWT | ❌ |
| `GET` | `/api/auth/me` | Validate token & retrieve current user profile | ✅ |

### Tasks

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/tasks` | List all tasks for the authenticated user | ✅ |
| `POST` | `/api/tasks` | Create a new task (auto-priority if omitted) | ✅ |
| `PATCH` | `/api/tasks/[id]` | Toggle task completion status | ✅ |
| `DELETE` | `/api/tasks/[id]` | Delete a task permanently | ✅ |

### Planner & Analytics

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/planner` | Generate AI-prioritized daily plan | ✅ |
| `GET` | `/api/analytics` | Get aggregated task analytics | ✅ |

### Schedule

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/schedule` | List all schedule entries | ✅ |
| `POST` | `/api/schedule` | Create a new schedule entry | ✅ |
| `DELETE` | `/api/schedule/[id]` | Delete a schedule entry | ✅ |

---

## 🖥️ Pages & Screenshots

| # | Page | Route | Description |
|---|---|---|---|
| 1 | **Login** | `/login` | Clean authentication page with gradient effects and form validation |
| 2 | **Register** | `/register` | User registration with name, email, and password fields |
| 3 | **Dashboard** | `/` | Command center with stats grid, today's tasks, focus widget, and daily summary |
| 4 | **Tasks** | `/tasks` | Full task management with CRUD, smart sections, and priority indicators |
| 5 | **Daily Planner** | `/planner` | AI-generated daily plan with focus/secondary/overdue task grouping |
| 6 | **Focus Timer** | `/focus` | Pomodoro timer with animated SVG ring, audio cues, and session tracking |
| 7 | **Weekly Schedule** | `/schedule` | Visual 7-day timetable grid with color-coded entries |
| 8 | **Analytics** | `/analytics` | Performance dashboard with stats, progress bars, and type distributions |

---

## 🎨 Design Philosophy

The UI is designed with a **premium dark-first aesthetic** that reduces eye strain during long study sessions while maintaining visual excitement through carefully crafted design choices:

### Color System
```
Primary:      #818cf8  (Indigo)       — Actions, links, highlights
Secondary:    #a78bfa  (Violet)       — Medium priority, accents
Tertiary:     #34d399  (Emerald)      — Success, low priority, completions
Error:        #f87171  (Red)          — Overdue, high priority, warnings
Surface:      #0f0f1a  (Deep Navy)    — Page background
Surface Low:  #1a1a2e  (Dark Slate)   — Card backgrounds
Surface High: #25253d  (Muted Slate)  — Elevated surfaces
```

### Design Tokens & Techniques
- **Glassmorphism** — Cards use `backdrop-filter: blur(20px)` with semi-transparent backgrounds and subtle borders
- **Gradient Accents** — Linear gradients (primary → secondary) for headlines, progress bars, and feature cards
- **Micro-Animations** — Six CSS keyframe animations: `fadeInUp`, `fadeIn`, `scaleIn`, `slideInLeft`, `shimmer`, `gradientShift`
- **Custom Scrollbar** — Styled thin scrollbar matching the dark theme
- **Typography Hierarchy** — Inter (body text) + Manrope (headlines) from Google Fonts
- **Selection Styling** — Custom purple-tinted text selection color
- **Responsive Design** — Mobile-friendly with sidebar drawer and adjusted font sizes at 768px breakpoint

---

## 🤖 AI & Intelligent Features

The "AI" capabilities in this application are implemented through algorithmic intelligence in [taskService.ts](services/taskService.ts):

### 1. Auto-Priority Calculation
```
calculatePriority(deadline) →
  if (hoursRemaining < 24)  → "High"
  if (hoursRemaining < 72)  → "Medium"
  else                       → "Low"
```
Applied automatically when creating tasks without a manual priority override.

### 2. Daily Plan Generation
The `generateDailyPlan()` algorithm processes all user tasks and produces a structured plan:
- **Focus Tasks** (max 5): Top 3 overdue tasks + today's High/Medium priority tasks
- **Secondary Tasks**: Remaining today tasks + tasks due within the next 3 days
- **Overdue Tasks**: All past-deadline, incomplete tasks sorted by deadline
- **Completed Today**: Tasks marked done during the current day

### 3. Focus Task Identification
The `getFocusTasks()` function identifies the most urgent items by filtering for:
- Non-completed tasks that are overdue or due today
- High or Medium priority only
- Sorted by priority weight, then by deadline proximity

### 4. Analytics Aggregation
The `getAnalytics()` function computes:
- Completion rate percentage
- Priority distribution (High/Medium/Low counts among pending tasks)
- Task type distribution across all tasks

---

## 🔒 Security

| Feature | Implementation |
|---|---|
| **Password Hashing** | bcryptjs with 12 salt rounds |
| **Token-Based Auth** | JWT with 7-day expiration |
| **Authorization Headers** | `Bearer <token>` pattern on all protected endpoints |
| **User Isolation** | All queries are scoped to `userId` from the verified JWT |
| **Input Validation** | Mongoose schema validation (required fields, enums, min lengths) |
| **Connection Caching** | MongoDB connection singleton prevents connection pool exhaustion |
| **Database Indexing** | Compound indexes on `userId + deadline` and `userId + day` for query performance |
| **Session Validation** | Token verified on every app load via `/api/auth/me` |

---

## 👤 Author

Built by **Azan Mumtaz** — to solve a problem I personally face every semester as a student.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  <sub>Made with ❤️ using Next.js, React, TypeScript, and MongoDB</sub>
</p>
