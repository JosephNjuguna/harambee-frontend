import { Route, Routes } from "react-router-dom";
import HomePage from "../pages/HomePage.jsx";
function FeaturePlaceholder(){return <main style={{padding:32}}><h1>Feature workspace</h1><p>This is a placeholder. The feature developer will connect their page here.</p></main>}
export default function AppRoutes(){return <Routes>
  <Route path="/" element={<HomePage/>}/>
  {/* Import each completed feature page and connect it with an exact Route here. */}
  <Route path="/auth/*" element={<FeaturePlaceholder/>}/>
  <Route path="/projects/*" element={<FeaturePlaceholder/>}/>
  <Route path="/project-detail/*" element={<FeaturePlaceholder/>}/>
  <Route path="/profile/*" element={<FeaturePlaceholder/>}/>
  <Route path="/payments/*" element={<FeaturePlaceholder/>}/>
  <Route path="*" element={<HomePage/>}/>
</Routes>}
