# Harambee: Crowdfunding Platform

A Kickstarter-style crowdfunding web app for creative projects and business ideas. Creators post a project with a goal amount and a deadline. Backers browse projects, comment, and pledge using **M-Pesa**.

> School project. Replace "Harambee" with the final app name.

## Why this exists

Global crowdfunding platforms are expensive, don't support local payment methods, and show backers little about how funds are used. This app gives people in Kenya a simple, trustworthy way to launch and support campaigns, paid for with M-Pesa.


# Team structure

| Feature | Backend | Frontend | Initial owner from project brief |
|---|---|---|---|
| Authentication | `backend/features/auth/` | `frontend/src/features/auth/` | Brovince |
| Projects page | `backend/features/projects/` | `frontend/src/features/projects/` | Steve |
| Project detail page | `backend/features/project_detail/` | `frontend/src/features/project_detail/` | John Paul |
| Profile page | `backend/features/profile/` | `frontend/src/features/profile/` | Joseph |
| Payments page | `backend/features/payments/` | `frontend/src/features/payments/` | Eugene |

Each developer owns their feature folder. The central route registries are shared integration points: `backend/routes/urls.py` and `frontend/src/routes/AppRoutes.jsx`. Avoid changing another feature's files; coordinate shared-interface changes.


# Frontend
Run `npm install` then `npm run dev`. `src/pages/HomePage.jsx` is the feature hub, `src/routes/AppRoutes.jsx` is the shared route integration point, and `src/features/` contains empty feature pages and local component/service/hook folders.


## Features

**Public (no account needed)**
- Browse and search all projects (search and filter run in the React frontend)
- View project details, progress, updates and comments

**Signed-in users**
- Sign up and sign in with email and password
- Comment on a project
- Pledge to a project with M-Pesa (STK push via Paystack)
- Profile page with three tabs: **Pledged projects**, **My projects**, **Create project**
- Create a project: name, amount needed (KES), support deadline, image link (URL) and a short description
- Post updates on your own projects and mark them completed

**User journey:** a signed-out user can see all projects and project details. When they try to comment or pledge they are sent to the auth page, then returned to the project.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, Fetch API, Tailwind CSS |
| Backend | Python, Django (REST API) |
| Database | Firebase (Firestore), accessed from Django with the Firebase Admin SDK |
| Auth | Email and password. The backend returns a token and the frontend sends it as `Authorization: Bearer <token>` |
| Payments | Paystack Charge API (M-Pesa STK push, currency KES) |
| Hosting | Vercel (frontend) |
| Source control | GitHub |

## Project structure

```
/
├── backend/            # Django project
│   ├── manage.py
│   ├── config/         # settings, urls
│   └── apps/           # users, projects, pledges, comments
├── frontend/           # React app
│   └── src/
│       ├── components/ # Navbar, Button, Input, ProjectCard, ProgressBar
│       ├── pages/      # Home, ProjectDetails, Auth, Profile
│       ├── context/    # AuthContext (token in localStorage)
│       └── lib/        # fetch helper that adds the bearer token
├── .gitignore
└── README.md
```

## Getting started

### Prerequisites
- Python 3.11+ and Node.js 18+
- A Firebase project with a service account key
- A Paystack account (use **test mode** keys)

### 1. Clone
```bash
git clone <repo-url>
cd <repo-folder>
```

### 2. Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # then fill in the values below
python manage.py runserver
```

`backend/.env`
```
DJANGO_SECRET_KEY=
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
FIREBASE_CREDENTIALS_PATH=./firebase-service-account.json
PAYSTACK_SECRET_KEY=
```

### 3. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

`frontend/.env`
```
VITE_API_URL=http://localhost:8000
```

### Secrets
Never commit `.env` files or the Firebase service account JSON. The Paystack secret key lives only in the backend.

## API overview (draft contract, agree on changes in a PR)

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| POST | `/auth/signup` | No | Create an account |
| POST | `/auth/login` | No | Sign in, returns a token |
| GET | `/projects` | No | List all projects |
| GET | `/projects/<id>` | No | Project details |
| POST | `/projects` | Yes | Create a project |
| PUT/DELETE | `/projects/<id>` | Yes (owner) | Update or delete a project |
| GET | `/me/projects` | Yes | The user's own projects with progress |
| GET | `/me/pledges` | Yes | Projects the user has pledged to |
| GET/POST | `/projects/<id>/comments` | GET public, POST yes | Comments |
| POST | `/pledges/initiate` | Yes | Start an M-Pesa pledge |
| GET | `/pledges/<reference>/status` | Yes | Poll the pledge status |
| POST | `/webhooks/paystack` | Paystack signature | Confirm payments |

## Pledge flow (M-Pesa via Paystack)

1. The backer enters an amount and their M-Pesa phone number (with country code, for example `+2547...`).
2. The frontend calls `POST /pledges/initiate`. The backend saves a `pending` pledge with a unique reference and calls Paystack's Charge endpoint (currency `KES`, `mobile_money` with provider `mpesa`).
3. The backer receives an STK push on their phone and has 180 seconds to enter their PIN.
4. Paystack sends a `charge.success` webhook to `/webhooks/paystack`. The backend verifies the signature, marks the pledge `success`, and adds the amount to the project's total.
5. The frontend polls `GET /pledges/<reference>/status` and shows success or failure. If no webhook arrives after 180 seconds, the backend verifies the transaction with Paystack.

Rules: only count a pledge after the webhook (or a verified transaction), ignore duplicate webhook events, and reject pledges after the project deadline. Check Paystack's docs for the unit the `amount` field expects.

Paystack cannot reach `localhost`. For local webhook testing, expose the backend with a tunnel such as ngrok and set that URL as the webhook URL in the Paystack dashboard.

## Data model (Firebase collections)

- `users`: id, name, email
- `projects`: id, name, description, goalAmount, deadline, imageUrl, creatorId, status (`active` or `completed`), amountRaised
- `pledges`: id, projectId, userId, amount, phone, reference, status (`pending`, `success`, `failed`), createdAt
- `comments`: id, projectId, userId, text, createdAt
- `updates`: id, projectId, text, createdAt

## Design

UI mockups for Home, Project details, Sign in / Sign up, and the three Profile tabs are on the team's design board and in Figma. Follow them for layout, colors (green `#0F7B5F`, Inter font) and spacing.

## Team and ownership

Each person owns one section of the app end to end (backend and frontend). Everyone touches both sides.

| Member | Section | Backend | Frontend |
|---|---|---|---|
| Joseph Njuguna (project lead) | Profile | Repo, Firebase, CORS, environment variables and deployment setup. Create, update and delete project endpoints. `/me/projects`. `/me/pledges`. | Profile page layout, tabs and log out. Pledged projects tab. My projects tab with "Post update". Create project form. |
| Brovince | Auth | Sign up. Login and token. Auth middleware. Current-user endpoint. | Sign in / sign up pages. `AuthContext` (token in localStorage). Protected route with redirect back. Fetch helper with the bearer token. |
| John Paul | Project details | Project detail endpoint. Comments endpoints. Updates endpoints. Permission rules (signed-in comments, owner-only updates). | Details page layout and tabs. Comments list and form. Updates feed. Signed-out prompts. |
| Steve Musili | Home | Public projects list endpoint. Progress and amount-raised calculation. Seed data script. Firebase security rules. | Shared components (Navbar, Button, Input, ProjectCard, ProgressBar). Home page. Search and filter in React. Loading and empty states. |
| Eugene | Payments (pledge flow) | `POST /pledges/initiate`. Paystack webhook with signature check. Pledge status endpoint. Verify-transaction fallback after 180 seconds. | Pledge box and phone entry. Waiting-for-STK screen that polls status. Success and failed screens with retry. |

## Git workflow

- `main` is always deployable. Work on `dev`; open feature branches from `dev` (for example `feature/auth-pages`).
- Every change goes through a pull request with at least one review.
- Write clear commit messages and pull before you push.

## Definition of done for a task

Works against the real API (no hard-coded data), handles loading, empty and error states, looks right on mobile and desktop, and has been merged through a reviewed PR.
