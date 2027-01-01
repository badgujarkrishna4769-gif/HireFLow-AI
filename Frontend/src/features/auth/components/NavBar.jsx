
import React, { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { Link, NavLink } from "react-router";
import { CircleUserRound, Menu, X, Home, Sparkles, FileUser, LogOut, LogIn } from "lucide-react";

const NavBar = () => {
    const { loading, user, handleLogout } = useAuth();
    const [menuOpen, setMenuOpen] = useState(false);

    const navButton = "group flex items-center justify-center gap-2 px-1 py-2 text-sm sm:text-base font-medium text-[#a7a7a7] hover:text-[#bf57ff] transition-all duration-150 ease-in-out  whitespace-nowrap relative";

    const navLinks = [
        { name: "Home", path: "/", icon: Home },
        { name: "Gen Report", path: "/interview-report", icon: Sparkles },
        { name: "Build Resume", path: "/build-resume", icon: FileUser },
    ];

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const closeMenu = () => {
        setMenuOpen(false);
    }

    return ( 
        <>
            {menuOpen && (
                <div onClick={closeMenu} className="fixed inset-0 z-[90] bg-black/30 backdrop-blur-md md:hidden"
                />
            )}
            <nav className={`navbar fixed top-[20px] z-99 flex min-h-[65px] w-[90vw] items-center justify-between bg-[#2222223a] backdrop-blur-[5px] rounded-full px-4 py-3 sm:px-6 lg:px-[2vw]`}>
                <Link to="/" className="h-[48px] shrink-0 h-full font-bold">
                    {/* <img src="/assets/Logo.png" className="h-full w-auto object-contain" alt="HireFlow AI"/> */}
                    <span className="text-2xl">HireFlow <span className="text-[#d900f6]">AI</span></span>
                </Link>

                {!loading && (
                <>
                    <div className="hidden items-center gap-[2vw] md:flex">
                        {user ? (
                            <>
                                {navLinks.map(({ name, path, icon: Icon }) => (
                                     <NavLink key={name} to={path} end={path === "/"} className={({ isActive }) => `${navButton} ${isActive ? "text-[#bf57ff]" : ""}`}>
                                        {({ isActive }) => (
                                            <>
                                                <div
                                                    className={`border-bg absolute h-full top-0 right-0 border-b-1 border-[#bf57ff] transition-all duration-250 ease-in-out ${
                                                        isActive
                                                            ? "left-0 w-full"
                                                            : "w-0 group-hover:left-0 group-hover:w-full"
                                                    }`}
                                                />
                                                <Icon size={19} />
                                                {name}
                                            </>
                                        )}
                                    </NavLink>
                                ))}

                                <div className="user-acc flex items-center justify-center gap-2 px-4 bg-white rounded-full py-2 text-sm sm:text-base font-medium text-[#222222] whitespace-nowrap relative">
                                    <CircleUserRound />
                                    <span className="line-clamp-1 font-medium">
                                        {user.username}
                                    </span>
                                </div>

                                <button onClick={handleLogout} className={navButton}
                                >
                                    <div className="border-bg h-full w-0 absolute top-0 right-0 border-b-1 border-[#bf57ff] group-hover:left-0 group-hover:w-full transition-all duration-250 ease-in-out"></div>
                                    <LogOut size={19} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/" className={({ isActive }) => `${navButton} ${isActive ? "text-[#bf57ff]" : ""}`}>
                                    {({ isActive }) => (
                                        <>
                                            <div
                                                className={`border-bg absolute h-full top-0 right-0 border-b-1 border-[#bf57ff] transition-all duration-250 ease-in-out ${
                                                    isActive
                                                        ? "left-0 w-full"
                                                        : "w-0 group-hover:left-0 group-hover:w-full"
                                                }`}
                                            />
                                            <Home size={19} />
                                            Home
                                        </>
                                    )}
                                </NavLink>

                                <NavLink to="/login" className={navButton}>
                                    <div className="border-bg h-full w-0 absolute top-0 right-0 border-b-1 border-[#bf57ff] group-hover:left-0 group-hover:w-full transition-all duration-250 ease-in-out"></div>
                                    <LogIn size={19} />
                                    Login
                                </NavLink>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="flex items-center justify-center rounded-lg bg-[#333333] p-2 text-[#fff] hover:text-[#bf57ff] transition-all duration-150 ease-in-out md:hidden"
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
                                        <NavLink key={name} to={path} end={path === "/"} onClick={closeMenu} className={({ isActive }) => `${navButton} ${isActive ? "text-[#bf57ff]" : ""}`}>
                                            {({ isActive }) => (
                                                <>
                                                    <div className={`border-bg h-full absolute top-0 right-0 border-b-1 border-[#bf57ff] transition-all duration-250 ease-in-out ${isActive ? "left-0 w-full" : "w-0 group-hover:left-0 group-hover:w-full"}`}/>
                                                    <Icon size={19} />
                                                    {name}
                                                </>
                                            )}
                                        </NavLink>
                                    ))}

                                    <div className="user-acc flex items-center justify-center gap-2 px-4 bg-white rounded-full py-2 text-sm sm:text-base font-medium text-[#222222] whitespace-nowrap relative">
                                        <CircleUserRound size={24} />
                                        <span className="max-w-[180px] truncate font-medium">{user.username}</span>
                                    </div>
                                    <button onClick={handleLogout} className={navButton}>
                                        <div className="border-bg h-full w-0 absolute top-0 right-0 border-b-1 border-[#bf57ff] group-hover:left-0 group-hover:w-full transition-all duration-250 ease-in-out"></div>
                                        <LogOut size={19} />
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/" onClick={closeMenu} className={navButton}>
                                        <Home size={19} />
                                        Home
                                    </Link>
                                    <Link to="/login" onClick={closeMenu} className={navButton}>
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
        </>
    );
};

export default NavBar;