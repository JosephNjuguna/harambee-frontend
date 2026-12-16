import { Link, useNavigate } from "react-router-dom";

export default function PaymentNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("access_token");
    navigate("/auth");
  };

  return (
    <header className="pay-navbar">
      <Link to="/" className="pay-brand">
        Harambee
      </Link>
      <nav className="pay-nav-links">
        <Link to="/projects" className="pay-nav-link">
          Projects
        </Link>
        <Link to="/profile" className="pay-nav-link">
          Profile
        </Link>
        <button type="button" className="pay-logout-btn" onClick={handleLogout}>
          Log out
        </button>
      </nav>
    </header>
  );
}
