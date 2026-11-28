
import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router";
import { CircleUserRound, Menu, X, Home, FileText, FileUser, LogOut, LogIn } from "lucide-react";

const NavBar = () => {
    const { loading, user, logout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    const navButton =
        "flex items-center justify-center gap-2 rounded-full bg-[#FCF9EC] px-4 py-2 text-sm sm:text-base font-medium text-black shadow-[3px_3px_0px_1px_#8E1EA2] transition-all duration-200 hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_8px_0px_1px_#c743df] whitespace-nowrap";

    const navLinks = [
        { name: "Home", path: "/", icon: Home },
        { name: "Report", path: "/report", icon: FileText },
        { name: "Resume", path: "/resume", icon: FileUser },
    ];

    const closeMenu = () => setMenuOpen(false);

    const handleLogout = () => {
        closeMenu();
        logout();
    };

    return (
        <nav className="navbar fixed top-0 left-0 z-99 flex min-h-[65px] w-full items-center justify-between bg-[#0202023a] px-4 py-5 backdrop-blur-[5px] sm:px-6 lg:px-[3vw]">

            {/* Logo */}
            <Link to="/" className="h-[48px] shrink-0 sm:h-[60px]">
                <img
                    src="/assets/Logo.png"
                    className="h-full w-auto object-contain"
                    alt="HireFlow AI"
                />
            </Link>

            {!loading && (
                <>
                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-3 md:flex lg:gap-4">

                        {user ? (
                            <>
                                {navLinks.map(({ name, path, icon: Icon }) => (
                                    <Link
                                        key={name}
                                        to={path}
                                        className={navButton}
                                    >
                                        <Icon size={19} />
                                        {name}
                                    </Link>
                                ))}

                                {/* User Account */}
                                <div className="user-acc flex max-w-[200px] items-center gap-2 rounded-full bg-[#FCF9EC] p-[5px] pr-4 text-black shadow-[3px_3px_0px_1px_#8E1EA2] transition-all duration-200 hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[8px_8px_0px_1px_#c743df]">
                                    <CircleUserRound size={27} />
                                    <span className="line-clamp-1 font-medium">
                                        {user.username}
                                    </span>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className={navButton}
                                >
                                    <LogOut size={19} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/" className={navButton}>
                                    <Home size={19} />
                                    Home
                                </Link>

                                <Link to="/login" className={navButton}>
                                    <LogIn size={19} />
                                    Login
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="flex items-center justify-center rounded-lg bg-[#FCF9EC] p-2 text-black shadow-[3px_3px_0px_1px_#8E1EA2] md:hidden"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                    >
                        {menuOpen ? <X size={25} /> : <Menu size={25} />}
                    </button>

                    {/* Mobile Navigation */}
                    {menuOpen && (
                        <div className="absolute top-[calc(100%+10px)] right-4 left-4 flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#17121f] p-4 shadow-xl md:hidden">

                            {user ? (
                                <>
                                    {navLinks.map(({ name, path, icon: Icon }) => (
                                        <Link
                                            key={name}
                                            to={path}
                                            onClick={closeMenu}
                                            className={navButton}
                                        >
                                            <Icon size={19} />
                                            {name}
                                        </Link>
                                    ))}

                                    <div className="user-acc flex items-center justify-center gap-2 rounded-full bg-[#FCF9EC] p-2 text-black shadow-[3px_3px_0px_1px_#8E1EA2]">
                                        <CircleUserRound size={24} />
                                        <span className="max-w-[180px] truncate font-medium">
                                            {user.username}
                                        </span>
                                    </div>

                                    <button
                                        onClick={handleLogout}
                                        className={navButton}
                                    >
                                        <LogOut size={19} />
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/"
                                        onClick={closeMenu}
                                        className={navButton}
                                    >
                                        <Home size={19} />
                                        Home
                                    </Link>

                                    <Link
                                        to="/login"
                                        onClick={closeMenu}
                                        className={navButton}
                                    >
                                        <LogIn size={19} />
                                        Login
                                    </Link>
                                </>
                            )}
                        </div>
                    )}
                </>
            )}
        </nav>
    );
};

export default NavBar;
