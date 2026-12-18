![Harambee](./images/image1.png)

# Harambee

**Pull together. Fund together.** A crowdfunding web app for creative projects, community causes and business ideas in Kenya. Creators post a project with a goal and a deadline. Backers browse, comment and pledge with **M-Pesa**.

---

## What does "Harambee" mean?

**Harambee** is a Swahili word meaning **"let's all pull together."**

It is deeply rooted in Kenyan life. A harambee is a community fundraising gathering where neighbours, friends and family each give what they can to help someone pay school fees, cover medical bills, build a classroom or start a small business. It is also Kenya's national motto, chosen at independence in 1963 to call people to build the nation together.

This app takes that spirit online: one person's idea, supported by many small contributions.

## Why this exists and where to find it?

Global crowdfunding platforms are expensive, rarely support local payment methods, and show backers little about how funds are used. Harambee gives people in Kenya a simple, trustworthy way to launch and support campaigns, paid for with M-Pesa.

# Hosted on Vercel:
https://harambee-frontend-sage.vercel.app/

## Code(FrontEnd):
https://github.com/JosephNjuguna/harambee-frontend

## Code(BackEnd):
https://github.com/JosephNjuguna/harambee-backend

## Figma Design:
https://www.figma.com/design/tWEmmrBxFrXXezqKdXqjEl/Harambee-%E2%80%93-Crowdfunding-App-UI?node-id=0-1&t=AdQbaqoMbWDSdO8u-1

## Team Organization:
https://github.com/users/JosephNjuguna/projects/10

## Features

**Public (no account needed)**
- Browse and search all projects (search and filter run in the React frontend)
- View project details, progress, updates and comments

**Signed-in users**
- Sign up and sign in with email and password
- Comment on a project
- Pledge to a project with M-Pesa (STK push via the Safaricom Daraja API)
- Profile page with three tabs: Pledged projects, My projects, Create project
- Create a project: name, amount needed (KES), support deadline, image link (URL) and a short description
- Post updates on your own projects and mark them completed

**User journey:** a signed-out user can see all projects and project details. When they try to comment or pledge they are sent to the auth page, then returned to the project.

![Harambee](./images/image2.png)

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React, Fetch API, Tailwind CSS |
| Backend | Python, Django (REST API) |
| Database | Firebase (Firestore), accessed from Django with the Firebase Admin SDK |
| Auth | Email and password. The backend returns a token and the frontend sends it as `Authorization: Bearer <token>` |
| Payments | Safaricom **Daraja API**: M-Pesa Express (STK push), currency KES |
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
├── banner.svg
├── .gitignore
└── README.md
```

## Getting started

### Prerequisites
- Python 3.11+ and Node.js 18+
- A Firebase project with a service account key
- A Safaricom Developer account at [developer.safaricom.co.ke](https://developer.safaricom.co.ke) with a Daraja sandbox app (gives you a consumer key and secret)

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

# Daraja (M-Pesa)
DARAJA_ENV=sandbox                  # sandbox or production
DARAJA_CONSUMER_KEY=
DARAJA_CONSUMER_SECRET=
DARAJA_SHORTCODE=174379             # sandbox test shortcode
DARAJA_PASSKEY=                     # from the Daraja simulator / go-live details
DARAJA_CALLBACK_URL=                # public https URL, e.g. https://<ngrok-id>.ngrok.app/webhooks/mpesa/<DARAJA_CALLBACK_SECRET>
DARAJA_CALLBACK_SECRET=             # random string used in the callback path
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
Never commit `.env` files or the Firebase service account JSON. Daraja keys live only in the backend.

## API overview (draft contract, agree on changes in a PR)

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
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
| GET | `/pledges/<checkoutRequestId>/status` | Yes | Poll the pledge status |
| POST | `/webhooks/mpesa/<secret>` | Secret in path | Daraja callback that confirms payments |

## Pledge flow (M-Pesa via Daraja)

1. The backer enters an amount and their M-Pesa phone number (format `2547XXXXXXXX`).
2. The frontend calls `POST /pledges/initiate`. The backend gets a Daraja OAuth access token, then calls the **M-Pesa Express** endpoint `/mpesa/stkpush/v1/processrequest` with the shortcode, a timestamp, a password (`base64(shortcode + passkey + timestamp)`), the amount (whole KES), the phone number and the callback URL. It saves a `pending` pledge keyed by the returned `CheckoutRequestID`.
3. The backer receives an STK push on their phone and enters their M-Pesa PIN.
4. Daraja sends the result to the callback URL. The backend checks the secret in the path and the `CheckoutRequestID`. `ResultCode: 0` marks the pledge `success`, stores the M-Pesa receipt number and adds the amount to the project's total. Any other code marks it `failed`.
5. The frontend polls `GET /pledges/<checkoutRequestId>/status` and shows success or failure. If no callback arrives after about 60 seconds, the backend asks Daraja directly with the **STK Push Query** endpoint `/mpesa/stkpushquery/v1/query`.

Rules: only count a pledge after a successful callback (or a successful query), ignore duplicate callbacks for the same `CheckoutRequestID`, and reject pledges after the project deadline.

Daraja cannot reach `localhost`, and the callback URL must be public HTTPS. For local testing, expose the backend with a tunnel such as ngrok and use that URL in `DARAJA_CALLBACK_URL`.

## Data model (Firebase collections)

- **users**: id, name, email
- **projects**: id, name, description, goalAmount, deadline, imageUrl, creatorId, status (active or completed), amountRaised
- **pledges**: id, projectId, userId, amount, phone, checkoutRequestId, mpesaReceipt, status (pending, success, failed), createdAt
- **comments**: id, projectId, userId, text, createdAt
- **updates**: id, projectId, text, createdAt

## Design

UI mockups for Home, Project details, Sign in / Sign up, and the three Profile tabs are on the team's design board and in Figma. Follow them for layout, colors (green `#0F7B5F`, Inter font) and spacing.

## Team and ownership

Each person owns one section of the app end to end (backend and frontend). Everyone touches both sides.

| Member | Section | Backend | Frontend |
| --- | --- | --- | --- |
| Joseph Njuguna (project lead) | Profile | Repo, Firebase, CORS, environment variables and deployment setup. Create, update and delete project endpoints. `/me/projects`. `/me/pledges`. | Profile page layout, tabs and log out. Pledged projects tab. My projects tab with "Post update". Create project form. |
| Brovince | Auth | Sign up. Login and token. Auth middleware. Current-user endpoint. | Sign in / sign up pages. AuthContext (token in localStorage). Protected route with redirect back. Fetch helper with the bearer token. |
| John Paul | Project details | Project detail endpoint. Comments endpoints. Updates endpoints. Permission rules (signed-in comments, owner-only updates). | Details page layout and tabs. Comments list and form. Updates feed. Signed-out prompts. |
| Steve Musili | Home | Public projects list endpoint. Progress and amount-raised calculation. Seed data script. Firebase security rules. | Shared components (Navbar, Button, Input, ProjectCard, ProgressBar). Home page. Search and filter in React. Loading and empty states. |
| Eugene | Payments (pledge flow) | `POST /pledges/initiate`. Daraja OAuth token and STK push. Callback endpoint with secret check. Pledge status endpoint. STK Push Query fallback. | Pledge box and phone entry. Waiting-for-STK screen that polls status. Success and failed screens with retry. |

## Git workflow

- `main` is always deployable. Work on `dev`; open feature branches from `dev` (for example `feature/auth-pages`).
- Every change goes through a pull request with at least one review.
- Write clear commit messages and pull before you push.

## Definition of done for a task

Works against the real API (no hard-coded data), handles loading, empty and error states, looks right on mobile and desktop, and has been merged through a reviewed PR.