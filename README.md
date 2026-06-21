# NASES Portal — Local Setup Guide

This is a real, runnable React project for the SWE Departmental Association portal.
Follow these steps in order. They work the same on Windows, Mac, and Linux unless noted.

---

## Step 1 — Install Node.js

Node.js lets your computer run JavaScript projects (VS Code alone cannot do this).

1. Go to **https://nodejs.org**
2. Download the **LTS** version (the button on the left — skip "Current")
3. Run the installer, click Next through the defaults
4. Confirm it worked — open a terminal and run:
   ```
   node -v
   npm -v
   ```
   You should see version numbers (e.g. `v20.x.x` and `10.x.x`). If you see "command not found," restart your computer and try again — Node needs a fresh terminal session to register.

**Windows users:** use the "Command Prompt" or "PowerShell" app for the terminal.
**Mac users:** use the "Terminal" app (Cmd+Space, type "Terminal").

---

## Step 2 — Install VS Code

1. Go to **https://code.visualstudio.com**
2. Download and install for your OS
3. Open it once to confirm it launches

---

## Step 3 — Open this project in VS Code

1. Unzip the `nases-portal` folder you downloaded, anywhere you like (e.g. Desktop)
2. Open VS Code
3. Go to **File → Open Folder** and select the unzipped `nases-portal` folder
4. Open the built-in terminal: **Terminal → New Terminal** (top menu)

---

## Step 4 — Install the project's dependencies

In the VS Code terminal that just opened, type:

```
npm install
```

Press Enter. This downloads everything the project needs (React, icons, etc.) into a `node_modules` folder. It can take a minute or two — that's normal. You'll see a progress bar in the terminal.

---

## Step 5 — Run it

Still in the terminal:

```
npm run dev
```

You'll see output like:

```
  VITE v5.x.x  ready in 400 ms

  ➜  Local:   http://localhost:5173/
```

Hold Ctrl (Cmd on Mac) and click that `http://localhost:5173/` link, or copy it into your browser. The portal will load live.

**To stop it later:** click into the terminal and press `Ctrl + C`.

---

## Step 6 — Make changes and see them instantly

With `npm run dev` still running, open `src/App.jsx` in VS Code and edit anything —
for example, change an executive's name or an event date. Save the file
(Ctrl/Cmd + S) and your browser tab updates automatically. No restart needed.

---

## Project structure

```
nases-portal/
├── index.html             ← the page shell
├── package.json            ← project info & dependencies list
├── vite.config.js          ← build tool config (rarely needs editing)
├── supabase/
│   ├── schema.sql            ← run this FIRST in Supabase SQL Editor
│   └── admin_access.sql      ← run this SECOND in Supabase SQL Editor
└── src/
    ├── main.jsx               ← starts the React app (rarely needs editing)
    ├── App.jsx                 ← top-level routing (public site vs admin)
    ├── supabaseClient.js       ← your Supabase URL + key live here
    ├── components/
    │   └── ui.jsx                ← shared buttons, cards, inputs used everywhere
    └── pages/
        ├── HomePage.jsx, ExecutivesPage.jsx, EventsPage.jsx,
        │   CoursesPage.jsx, LibraryPage.jsx, RegisterPage.jsx,
        │   ReportsPage.jsx        ← the public-facing pages
        └── admin/
            ├── AdminLogin.jsx         ← password gate (edit ADMIN_PASSWORD here)
            ├── AdminDashboard.jsx     ← admin shell with sidebar tabs
            ├── AdminStudents.jsx      ← view/export all registered students
            ├── AdminExecutives.jsx    ← add/edit/remove executives
            ├── AdminEvents.jsx        ← add/edit/remove calendar events
            ├── AdminCourses.jsx       ← add/edit/remove course allocation
            ├── AdminLibrary.jsx       ← add/edit/remove library materials
            └── AdminReports.jsx       ← view suggestions & misconduct reports
```

---

## Setting up the database (Supabase)

This project needs a free Supabase project to actually store data. If you haven't
already:

1. Go to **supabase.com**, sign up, click **New Project**
2. Once it's ready, go to **Project Settings → API** and copy the **Project URL**
   and **anon/publishable key**
3. Open `src/supabaseClient.js` in VS Code and paste them in:
   ```js
   const SUPABASE_URL = "https://your-project-id.supabase.co";
   const SUPABASE_ANON_KEY = "your-anon-key-here";
   ```
4. In Supabase, go to **SQL Editor → New query**, paste in the full contents of
   `supabase/schema.sql`, click **Run**
5. New query again, paste in `supabase/admin_access.sql`, click **Run**
6. Check **Table Editor** — you should see 6 tables, with `executives`, `events`,
   and `courses` already populated with real department data

---

## Using the Admin Portal

1. With the site running (`npm run dev`), scroll to the very bottom of the
   public homepage and click the small **"Admin"** link in the footer
   — or go directly to `http://localhost:5173/#admin`
2. Enter the shared admin password (set in `src/pages/admin/AdminLogin.jsx`,
   look for the `ADMIN_PASSWORD` constant — default is whatever you told
   Claude to set it to)
3. You'll land on the **Students** tab — every registration shows up here
   live, with search, level filtering, and a "today's birthday" highlight
4. Use the sidebar to switch between Students, Executives, Events, Courses,
   Library, and Reports — Executives/Events/Courses/Library all support
   adding, editing, and deleting entries directly, which immediately
   updates what the public site shows

### Changing the admin password (e.g. at handover to a new president)

Open `src/pages/admin/AdminLogin.jsx`, find this line near the top:
```js
const ADMIN_PASSWORD = "Nases2027";
```
Change the text inside the quotes, save the file. That's it — no database
changes needed.

### A note on security

This admin setup uses one shared password checked by the app itself, not by
the database. This is simple and good enough for a student association
portal, but it means someone technically inclined could potentially find a
way around the password screen by querying the database directly. Don't
store highly sensitive data (payments, medical info, legal matters) in this
system without upgrading to per-user authentication first — ask Claude
about this anytime if it becomes a concern.

---

## Troubleshooting

**"npm: command not found"**
Node.js isn't installed correctly, or you need to restart your terminal/computer
after installing it.

**`npm install` shows red text / errors**
Make sure you're inside the `nases-portal` folder when you run it
(the terminal prompt should show the folder name). Run `npm install` again —
the first run sometimes needs a retry.

**Blank white page in the browser**
Open the browser's developer console (F12 or right-click → Inspect → Console tab)
and check for a red error message — copy it and we can debug from there.

**Port 5173 already in use**
Another project is already running. Either stop it (Ctrl+C in its terminal)
or Vite will automatically offer you the next free port (5174, etc.) — just
use whichever URL it prints.

---

## What this version does and doesn't do yet

✅ Full working UI — navigation, registration form with validation,
searchable library, course allocation by level, events timeline, executives grid

✅ Connected to a real Supabase database — registrations, suggestions/reports,
and admin edits all genuinely save and persist

✅ A working admin portal — password-gated, with live student registry
(searchable, exportable to CSV, birthday highlighting) and full add/edit/delete
control over executives, events, courses, and library materials

❌ No real birthday emails are sent yet — that requires a scheduled job
plus an email service (Resend/SendGrid), which is the next phase

❌ Library file uploads currently use pasted links (Google Drive, Dropbox, etc.)
rather than true file upload — can be upgraded to direct upload via Supabase
Storage later

This is the **frontend + database layer**, fully functional for day-to-day use.
The birthday email automation is the next piece to build.
