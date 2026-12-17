import { Link, useNavigate } from "react-router-dom";
import Button from "./Button";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/projects", { replace: true});
    }

    return (
        <nav className="bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-3">

                {/* Logo */}
                <Link
                    to="/"
                    className="text-lg font-bold text-[#10765D]"
                >
                    Harambee
                </Link>

                {/* Navigation links */}
                <div className="flex items-center gap-3 sm:gap-5 text-sm">

                    <Link
                        to="/projects"
                        className="text-[#202622] hover:text-[#10765D]"
                    >
                        Projects
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <Link
                                to="/profile"
                                className="text-[#202622] hover:text-[#10765D]"
                            >
                                Profile
                            </Link>

                            <Button
                                variant="primary"
                                onClick={handleLogout}
                            >
                                Log Out
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/auth?mode=signin&redirect=/projects"
                                className="text-sm font-medium text-[#202622] hover:text-[#10765D]"
                            >
                                Sign in
                            </Link>

                            <Link
                                to="/auth?mode=signup&redirect=/projects"
                                className="bg-[#10765D] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-[#0B5C49] transition-colors"
                            >
                                Sign up
                            </Link>
                        </>
                    )}

                </div>
            </div>
        </nav>
    );
}

export default Navbar;