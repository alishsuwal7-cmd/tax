import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 px-5 py-12 text-white lg:px-8">

      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}

        <div>

          <h2 className="text-xl font-bold">
            <span className="text-green-500">
              Glozon
            </span>{" "}

            <span className="text-blue-400">
              FinTax
            </span>
          </h2>

          <p className="mt-4 text-sm leading-6 text-slate-400">
            Finance, tax and advisory solutions for
            modern businesses.
          </p>

        </div>

        {/* Quick Links */}

        <div>

          <h3 className="font-bold">
            Quick Links
          </h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">

            <Link
              to="/"
              className="hover:text-white"
            >
              Home
            </Link>

            <Link
              to="/about"
              className="hover:text-white"
            >
              About
            </Link>

            <Link
              to="/services"
              className="hover:text-white"
            >
              Services
            </Link>

            <Link
              to="/contact"
              className="hover:text-white"
            >
              Contact
            </Link>

          </div>

        </div>

        {/* Services */}

        <div>

          <h3 className="font-bold">
            Services
          </h3>

          <div className="mt-4 space-y-3 text-sm text-slate-400">

            <p>Tax Advisory</p>
            <p>Accounting</p>
            <p>Financial Advisory</p>
            <p>Business Advisory</p>

          </div>

        </div>

        {/* Contact */}

        <div>

          <h3 className="font-bold">
            Contact
          </h3>

          <div className="mt-4 space-y-3 text-sm text-slate-400">

            <p>Lalitpur, Nepal</p>
            <p>+977 9800000000</p>
            <p>info@example.com</p>

          </div>

        </div>

      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-800 pt-6 text-center text-sm text-slate-500">

        © 2026 Glozon FinTax & Advisory. All rights reserved.

      </div>

    </footer>
  );
}

export default Footer;