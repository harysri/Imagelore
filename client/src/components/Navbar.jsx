// client/src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { LogOut, ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState({ fullName: "", email: "" });
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = location.pathname;
  const isLoginPage = currentPath === "/login";
  const isSignupPage = currentPath === "/signup";

  useEffect(() => {
    checkAuthStatus();
  }, [currentPath]);

  const checkAuthStatus = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setIsAuthenticated(false);
        return;
      }

      const response = await fetch("http://localhost:5000/api/auth/profile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        const person = data.Person || data.user || data;
        setUserData({
          fullName: person.fullName || person.fullname || person.name || "User",
          email: person.email || "",
        });
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem("token");
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
      setIsAuthenticated(false);
    }
  };

  const getAvatarInitials = () => {
    if (!userData.fullName) return "U";
    const firstName = userData.fullName.trim().split(" ")[0];
    return firstName.charAt(0).toUpperCase();
  };

  // A stable tint per person, drawn from the brand swatches.
  const avatarSwatches = [
    "swatch-pink",
    "swatch-yellow",
    "swatch-green",
    "swatch-orange",
    "swatch-violet",
  ];

  const getAvatarColor = () => {
    if (!userData.fullName) return "swatch-orange";
    const name = userData.fullName.split(" ")[0];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return avatarSwatches[Math.abs(hash) % avatarSwatches.length];
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    setUserData({ fullName: "", email: "" });
    setIsProfileOpen(false);
    setIsOpen(false);
    navigate("/login");
    toast.success("Logged out successfully");
  };

  const navLink =
    "font-mono text-[12px] uppercase tracking-[0.14em] text-ink-60 hover:text-ink transition-colors duration-200";

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-ink-12">
      <div className="shell">
        <div className="flex items-center justify-between h-[72px]">
          {/* Wordmark */}
          <Link to="/" className="flex items-baseline gap-2 group">
            <span className="font-display text-2xl font-extrabold tracking-[-0.05em] text-ink">
              ImageLore
            </span>
            <span className="hidden sm:inline w-2 h-2 rounded-full bg-orange-deep group-hover:scale-125 transition-transform duration-200" />
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <Link to="/" className={navLink}>
              Home
            </Link>

            {isAuthenticated ? (
              <>
                <Link to="/imagecreation" className={navLink}>
                  Studio
                </Link>
                <Link to="/askademia" className={navLink}>
                  Askademia
                </Link>

                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 pl-4 border-l border-ink-12"
                  >
                    <span
                      className={`w-9 h-9 rounded-full ${getAvatarColor()} flex items-center justify-center font-mono text-sm font-semibold`}
                    >
                      {getAvatarInitials()}
                    </span>
                    <span className="text-sm font-medium text-ink max-w-[120px] truncate">
                      {userData.fullName.split(" ")[0]}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-ink-50 transition-transform duration-200 ${
                        isProfileOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-3 w-64 bg-white border border-ink-12 rounded-soft shadow-card overflow-hidden animate-fade-in">
                      <div className="px-5 py-4 border-b border-ink-08">
                        <p className="font-medium text-ink truncate">
                          {userData.fullName}
                        </p>
                        <p className="font-mono text-[11px] text-ink-50 truncate">
                          {userData.email}
                        </p>
                      </div>
                      <Link
                        to="/profile"
                        onClick={() => setIsProfileOpen(false)}
                        className="block px-5 py-3 text-sm text-ink hover:bg-paper transition-colors duration-200"
                      >
                        Gallery & account
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-5 py-3 text-sm text-brand-danger hover:bg-paper transition-colors duration-200 flex items-center gap-2 border-t border-ink-08"
                      >
                        <LogOut className="w-4 h-4" />
                        Log out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                {!isSignupPage && (
                  <Link to="/signup" className={navLink}>
                    Sign up
                  </Link>
                )}
                {!isLoginPage && (
                  <Link
                    to="/login"
                    className="btn btn-ink !py-3 !px-5 !text-sm"
                  >
                    Log in
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Mobile trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 -mr-2 text-ink"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            isOpen
              ? "max-h-[calc(100dvh-88px)] opacity-100 overflow-y-auto"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="pb-6 pt-2 space-y-1 border-t border-ink-08">
            <Link
              to="/"
              className="block px-1 py-3 text-base text-ink"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>

            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-3 py-3 px-1">
                  <span
                    className={`w-10 h-10 rounded-full ${getAvatarColor()} flex items-center justify-center font-mono text-sm font-semibold`}
                  >
                    {getAvatarInitials()}
                  </span>
                  <div className="min-w-0">
                    <p className="text-ink font-medium truncate">
                      {userData.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-ink-50 truncate">
                      {userData.email}
                    </p>
                  </div>
                </div>

                <Link
                  to="/imagecreation"
                  className="block px-1 py-3 text-base text-ink"
                  onClick={() => setIsOpen(false)}
                >
                  Studio
                </Link>
                <Link
                  to="/askademia"
                  className="block px-1 py-3 text-base text-ink"
                  onClick={() => setIsOpen(false)}
                >
                  Askademia
                </Link>
                <Link
                  to="/profile"
                  className="block px-1 py-3 text-base text-ink"
                  onClick={() => setIsOpen(false)}
                >
                  Gallery & account
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-1 py-3 text-base text-brand-danger flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Log out
                </button>
              </>
            ) : (
              <div className="pt-2 flex flex-col gap-3">
                {!isSignupPage && (
                  <Link
                    to="/signup"
                    onClick={() => setIsOpen(false)}
                    className="btn btn-quiet w-full"
                  >
                    Sign up
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                )}
                {!isLoginPage && (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="btn btn-primary w-full"
                  >
                    Log in
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
