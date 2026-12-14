import { Link } from "react-router-dom";
const features = [
    { title: "Authentication", path: "/auth", description: "Sign up, sign in and account access." },
    { title: "Projects", path: "/projects", description: "Browse and manage projects." },
    { title: "Project details", path: "/project-detail", description: "View an individual project." },
    { title: "Profile", path: "/profile", description: "User profile and personal activity." },
    { title: "Payments", path: "/payments", description: "Pledges and payment flow." },
];
export default function HomePage() {
    return <main style={{ maxWidth: 1000, margin: "48px auto", padding: "0 24px", fontFamily: "Arial,sans-serif" }}>
        <h1>Harambee</h1><p>Choose a feature workspace.</p>
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16, marginTop: 28 }}>
            {features.map(f => <Link key={f.path} to={f.path} style={{ display: "block", padding: 20, border: "1px solid #ddd", borderRadius: 10, color: "inherit", textDecoration: "none" }}><h2>{f.title}</h2><p>{f.description}</p><span>Open feature →</span></Link>)}
        </section></main>
}
