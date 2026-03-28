import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { Brain, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const location = useLocation();

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Dashboard", to: "/dashboard" },
    { label: "Profile", to: "/profile" },
  ];

  const isLoggingIn = loginStatus === "logging-in";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2" data-ocid="nav.link">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              Prep<span className="text-gradient-blue">Master AI</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {identity ? (
              <>
                <Link to="/interview">
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                    data-ocid="nav.primary_button"
                  >
                    Start Mock Interview
                  </Button>
                </Link>
                <button
                  type="button"
                  onClick={clear}
                  className="text-muted-foreground hover:text-foreground text-xs transition-colors"
                >
                  Sign Out
                </button>
                <Avatar className="w-8 h-8 cursor-pointer">
                  <AvatarFallback className="bg-primary/20 text-primary text-xs">
                    {identity
                      .getPrincipal()
                      .toString()
                      .slice(0, 2)
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </>
            ) : (
              <Button
                size="sm"
                onClick={login}
                disabled={isLoggingIn}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                data-ocid="nav.primary_button"
              >
                {isLoggingIn ? "Signing in..." : "Sign In"}
              </Button>
            )}
          </div>

          <button
            type="button"
            className="md:hidden text-muted-foreground hover:text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-border"
            >
              <div className="py-3 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-foreground px-2"
                    onClick={() => setMenuOpen(false)}
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </Link>
                ))}
                {identity ? (
                  <>
                    <Link to="/interview" onClick={() => setMenuOpen(false)}>
                      <Button
                        size="sm"
                        className="w-full bg-primary text-primary-foreground"
                      >
                        Start Mock Interview
                      </Button>
                    </Link>
                    <button
                      type="button"
                      onClick={clear}
                      className="text-xs text-muted-foreground text-left px-2"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <Button
                    size="sm"
                    onClick={login}
                    className="bg-primary text-primary-foreground"
                  >
                    Sign In
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
