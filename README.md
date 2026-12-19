# Harambee Frontend

Frontend web application for the Harambee crowdfunding platform.

## Related Repositories & Links

- **Backend Repository:** [Harambee Backend](https://github.com/JosephNjuguna/harambee-backend) (`dev` branch)
- **Live Frontend App:** [Harambee Live](https://harambee-frontend-sage.vercel.app)
- **API Documentation:** [API_DOCS.md](https://github.com/JosephNjuguna/harambee-backend/blob/docs/endpoints-and-erd/docs/API_DOCS.md)
- **OpenAPI Spec:** [openapi.json](https://github.com/JosephNjuguna/harambee-backend/blob/docs/endpoints-and-erd/docs/openapi.json)
- **Database ERD:** [erd.png](https://github.com/JosephNjuguna/harambee-backend/blob/docs/endpoints-and-erd/docs/erd.png)

## Tech Stack

- Frontend framework & tooling (e.g., React, Vite, Tailwind CSS)
- Backend API integration (`JosephNjuguna/harambee-backend`, including auth, projects, profiles, and Safaricom Daraja payment routes)

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/JosephNjuguna/harambee-frontend.git
   cd harambee-frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   The app runs locally at `http://localhost:5173/`.
