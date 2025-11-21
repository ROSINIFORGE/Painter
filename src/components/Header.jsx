import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="bg-white shadow-md fixed w-full z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* 🔸 Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange-500 rounded-md flex justify-center items-center text-white font-bold text-xl">
            P
          </div>
          <span className="font-playfair text-xl font-bold text-gray-800">
            Painter
          </span>
        </Link>

        {/* 🧭 Desktop Nav */}
        <nav className="hidden md:flex gap-6 font-semibold text-gray-600">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`hover:text-orange-500 transition ${
                pathname === link.path ? "text-orange-500" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* ✉️ Quote Button (Desktop) */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="bg-orange-500 text-white px-4 py-2 rounded-md font-medium hover:bg-orange-600 transition"
          >
            Get a Quote
          </Link>
        </div>

        {/* 🍔 Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* 📱 Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t border-gray-200 animate-slideDown">
          <nav className="flex flex-col items-center gap-4 py-6 font-medium text-gray-700">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`hover:text-orange-500 transition ${
                  pathname === link.path ? "text-orange-500" : ""
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="bg-orange-500 text-white px-5 py-2 rounded-md font-semibold hover:bg-orange-600 transition"
            >
              Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
