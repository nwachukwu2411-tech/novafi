import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const location = useLocation(); // To check if we are on the homepage

  // Define the links and where they go
  const navLinks = [
    { name: "Products", href: "/#products" },
    { name: "Market", href: "/#market" },
    { name: "Learn", href: "/#learn" },
    { name: "Company", href: "/#company" },
  ];

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) setIsDark(true);
    else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-dark/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center space-x-2 rtl:space-x-reverse"
        >
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <span className="self-center text-2xl font-bold whitespace-nowrap text-slate-900 dark:text-white">
            NovaFi
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary font-medium transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex md:order-2 space-x-3 md:space-x-4 rtl:space-x-reverse items-center">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Show "Get Started" if not logged in, otherwise show "Dashboard" */}
          <Link to="/login">
            <button className="hidden md:block bg-primary hover:bg-blue-600 text-white font-medium rounded-full text-sm px-5 py-2.5 text-center transition-all shadow-lg shadow-blue-500/30">
              Get Started
            </button>
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Animated Mobile Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="items-center justify-between w-full md:hidden overflow-hidden"
            >
              <div className="mt-4 border-t border-gray-100 dark:border-gray-800 pt-4">
                <ul className="flex flex-col space-y-4 font-medium p-4 bg-gray-50 dark:bg-slate-800/50 rounded-lg">
                  {navLinks.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="block py-2 px-3 text-slate-900 dark:text-white rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                  <li>
                    <Link to="/login" onClick={() => setIsOpen(false)}>
                      <button className="w-full text-center mt-2 bg-primary hover:bg-blue-600 text-white font-medium rounded-lg text-sm px-5 py-2.5 shadow-lg shadow-blue-500/30">
                        Get Started
                      </button>
                    </Link>
                  </li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
