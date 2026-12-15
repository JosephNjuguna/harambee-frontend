import { Link } from "react-router-dom";
import Button from "./Button";

function Navbar({ user = null, logout }) {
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

                    {user ? (
                        <>
                            <Link
                                to="/profile"
                                className="text-[#202622] hover:text-[#10765D]"
                            >
                                Profile
                            </Link>

                            <Button
                                variant="primary"
                                onClick={logout}
                            >
                                Log Out
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/auth/login"
                                className="text-[#202622] hover:text-[#10765D]"
                            >
                                Sign in
                            </Link>

                            <Link
                                to="/auth/register"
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