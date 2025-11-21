import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {/* Brand / About */}
        <div>
          <h3 className="text-white font-bold text-xl mb-2">Painter</h3>
          <p>
            We bring color to your world with creative and professional painting
            solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <Link
                to="/"
                className="hover:text-orange-400 transition duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="hover:text-orange-400 transition duration-200"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/portfolio"
                className="hover:text-orange-400 transition duration-200"
              >
                Portfolio
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-orange-400 transition duration-200"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <p>
            Email:{" "}
            <a
              href="mailto:painter@example.com"
              className="hover:text-orange-400 transition"
            >
              painter@example.com
            </a>
          </p>
          <p>
            Phone:{" "}
            <a
              href="tel:+919876543210"
              className="hover:text-orange-400 transition"
            >
              +91 0123456789
            </a>
          </p>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center border-t border-gray-700 mt-6 pt-4 text-sm text-gray-400">
        © 2025 <span className="text-orange-400 font-semibold">Painter</span>.
        All rights reserved.
      </div>
    </footer>
  );
}
