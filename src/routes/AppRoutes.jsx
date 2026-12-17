import { Component, lazy, Suspense } from "react";
import { Link, Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage.jsx";
import ProtectedRoute from "../components/ProtectedRoute.jsx";
import { PaymentPage } from "../features/payments";

const AuthPage = lazy(() => import("../features/auth/pages/AuthPage.jsx"));
const ProjectsPage = lazy(
  () => import("../features/projects/pages/ProjectsPage.jsx"),
);
const ProjectDetailPage = lazy(
  () => import("../features/project_detail/pages/ProjectDetailPage.jsx"),
);
const ProfilePage = lazy(
  () => import("../features/profile/pages/ProfilePage.jsx"),
);

// If a feature page is empty or crashes, show a message here instead of a blank app
class PageGuard extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <main style={{ padding: 32, fontFamily: "Arial,sans-serif" }}>
          <Link to="/">← Back home</Link>
          <h2>This page has an error</h2>
          <p>Check that the file has a default export and no code errors.</p>
          <pre style={{ color: "crimson", whiteSpace: "pre-wrap" }}>
            {String(this.state.error)}
          </pre>
        </main>
      );
    }
    return this.props.children;
  }
}

function Page({ children }) {
  return (
    <PageGuard>
      <Suspense fallback={<p style={{ padding: 32 }}>Loading...</p>}>
        {children}
      </Suspense>
    </PageGuard>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Page>
            <ProjectsPage />
          </Page>
        }
      />
      <Route
        path="/auth/*"
        element={
          <Page>
            <AuthPage />
          </Page>
        }
      />
      <Route
        path="/projects/*"
        element={
          <Page>
            <ProjectsPage />
          </Page>
        }
      />
      <Route
        path="/project-detail/:projectId"
        element={
          <Page>
            <ProjectDetailPage />
          </Page>
        }
      />
      <Route
        path="/profile/*"
        element={
          <ProtectedRoute>
            <Page>
              <ProfilePage />
            </Page>
          </ProtectedRoute>
        }
      />
      <Route
        path="/payments/:projectId/*"
        element={
          <ProtectedRoute>
            <Page>
              <PaymentPage />
            </Page>
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
