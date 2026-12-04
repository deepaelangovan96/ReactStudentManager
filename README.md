# CampusDesk — Student Management

A responsive React + Vite dashboard for registering and managing student records. Records are stored in the browser's LocalStorage, so they remain available after a refresh on the same browser and device.

## Run locally

You need Node.js and npm installed.

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). To verify the production build:

```powershell
npm run lint
npm run build
npm run preview
```

## Features

- Register students with name, roll number, email, phone, department, year, gender, date of birth, and address.
- Validate required fields, email and phone formats, and duplicate roll numbers.
- Search by student name or roll number.
- Edit a record or confirm before deleting it.
- View total student and department statistics.
- Automatically load and save student records in LocalStorage.
- Responsive navigation, form, and student directory for desktop and mobile screens.

## Project structure

```text
StudentManagement/
├── public/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx       # Student summary cards
│   │   ├── Header.jsx          # Workspace header and mobile menu control
│   │   ├── Sidebar.jsx         # Dashboard navigation
│   │   ├── StudentCard.jsx     # One student row and its actions
│   │   ├── StudentForm.jsx     # Registration, validation, and editing form
│   │   └── StudentList.jsx     # Searchable student directory
│   ├── App.jsx                 # Shared state, LocalStorage, and component wiring
│   ├── App.css                 # Dashboard and responsive component styles
│   ├── index.css               # Global styles and design tokens
│   └── main.jsx                # React application entry point
├── index.html
├── package.json
└── vite.config.js
```

## How it works

- `App.jsx` owns the student list, search term, selected student, and success/error messages. It passes data and event handlers to its child components with props.
- `StudentForm.jsx` manages the form with `useState`; it checks required fields, validates email and phone formats, and checks roll-number uniqueness before submitting.
- `StudentList.jsx` filters records as you type. `StudentCard.jsx` displays each matching student and calls the edit or delete handlers passed down as props.
- `Dashboard.jsx` derives its statistics from the student list. `Sidebar.jsx` links to the main page sections, and `Header.jsx` provides the top bar and mobile navigation control.
- `App.jsx` reads saved records when the app starts and syncs changes to LocalStorage with `useEffect`.

## Privacy note

LocalStorage is not encrypted and is only available to the same browser profile on the same device. Do not enter real students' personal information into a public demo or shared device. This project has no server, user accounts, or cloud backup.

## Publish to GitHub

1. Create a new, empty repository on GitHub (do not add a README or license there).
2. In this project folder, run the following commands. Replace the URL with your repository's HTTPS URL.

```powershell
git init
git add .
git commit -m "Build CampusDesk student management app"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/student-management.git
git push -u origin main
```

If Git is already initialized, skip `git init`. If an `origin` remote already exists, update it with `git remote set-url origin YOUR-REPOSITORY-URL` instead of adding it again.

## Deploy

The app is a static Vite site. Import the GitHub repository into Vercel or Netlify and use:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Install command:** `npm install`

Both platforms detect Vite automatically. After deployment, test the site using its public URL. LocalStorage stays in each visitor's own browser; it is not shared between users or devices.

## LinkedIn post idea

> Excited to share CampusDesk, a student registration and management dashboard I built for my Week 2 internship project!  
>  
> Built with React, Vite, JavaScript, and CSS, it supports student registration, form validation, search, editing, confirmed deletion, responsive layouts, and LocalStorage persistence. This project helped me practice React Hooks, props, component composition, and browser storage.  
>  
> Live demo: [add your deployment link]  
> GitHub: [add your repository link]  
>  
> #ReactJS #FrontendDevelopment #Vite #WebDevelopment #InternshipProject
