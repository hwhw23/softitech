import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronDown } from "lucide-react";
import { NAVIGATION_DATA, type NavItem } from "@/src/constants/navigation";
import { cn } from "@/src/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveSubmenu(null);
  }, [location]);

  const navBgClass = isHomePage 
    ? (scrolled ? "bg-slate-900/95 backdrop-blur-md shadow-lg py-2" : "bg-transparent py-4")
    : "bg-slate-900 shadow-lg py-2";

  const textColorClass = isHomePage && !scrolled ? "text-white hover:text-blue-400" : "text-slate-200 hover:text-white";

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        navBgClass
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <img
              src="https://www.sit21c.com/logo/img_logo_med.png"
              alt="SOFTITECH"
              className="h-10 w-auto brightness-110"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex lg:space-x-8">
            {NAVIGATION_DATA.map((item) => (
              <div
                key={item.title}
                className="relative group"
                onMouseEnter={() => setActiveSubmenu(item.title)}
                onMouseLeave={() => setActiveSubmenu(null)}
              >
                <Link
                  to={item.href}
                  className={cn(
                    "inline-flex items-center px-1 pt-1 text-sm font-medium transition-colors",
                    textColorClass
                  )}
                >
                  {item.title}
                  {item.children && <ChevronDown className="ml-1 h-4 w-4 opacity-50" />}
                </Link>

                {/* Submenu */}
                <AnimatePresence>
                  {activeSubmenu === item.title && item.children && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-2 w-48 rounded-xl shadow-2xl bg-slate-800 border border-slate-700 overflow-hidden"
                    >
                      <div className="py-2">
                        {item.children.map((child) => (
                          <div key={child.title} className="relative group/sub">
                            <Link
                              to={child.href}
                              className="block px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                            >
                              {child.title}
                            </Link>
                            {child.children && (
                              <div className="pl-4 pb-2 bg-slate-900/30">
                                {child.children.map((subChild) => (
                                  <Link
                                    key={subChild.title}
                                    to={subChild.href}
                                    className="block px-4 py-1.5 text-xs text-slate-500 hover:text-blue-400 transition-colors"
                                  >
                                    • {subChild.title}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-900 border-b border-slate-800 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {NAVIGATION_DATA.map((item) => (
                <div key={item.title}>
                  <Link
                    to={item.href}
                    className="block px-3 py-2 rounded-md text-base font-medium text-slate-200 hover:text-white hover:bg-slate-800"
                  >
                    {item.title}
                  </Link>
                  {item.children && (
                    <div className="pl-4 space-y-1">
                      {item.children.map((child) => (
                        <div key={child.title}>
                          <Link
                            to={child.href}
                            className="block px-3 py-2 rounded-md text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800"
                          >
                            {child.title}
                          </Link>
                          {child.children && (
                            <div className="pl-4 space-y-1">
                              {child.children.map((subChild) => (
                                <Link
                                  key={subChild.title}
                                  to={subChild.href}
                                  className="block px-3 py-1 rounded-md text-xs text-slate-500 hover:text-blue-400"
                                >
                                  - {subChild.title}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
