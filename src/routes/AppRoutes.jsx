import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage.jsx";
import { PaymentPage } from "../features/payments";

function FeaturePlaceholder() {
  return (
    <main style={{ padding: 32 }}>
      <h1>Feature workspace</h1>
      <p>
        This is a placeholder. The feature developer will connect their page
        here.
      </p>
    </main>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth/*" element={<FeaturePlaceholder />} />
      <Route path="/projects/*" element={<FeaturePlaceholder />} />
      <Route path="/project-detail/*" element={<FeaturePlaceholder />} />
      <Route path="/profile/*" element={<FeaturePlaceholder />} />
      <Route path="/payments/*" element={<PaymentPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
