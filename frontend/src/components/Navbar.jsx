import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
  };

  const navClass = ({ isActive }) =>
    `text-sm font-semibold uppercase tracking-wider transition ${
      isActive
        ? "text-blue-600"
        : "text-slate-600 hover:text-blue-600"
    }`;

  const onboardingClass = ({ isActive }) =>
    `rounded-md px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-md transition ${
      isActive
        ? "bg-green-600"
        : "bg-blue-600 hover:bg-blue-700"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center border-4 border-green-700 font-bold text-green-700">
            GFA
          </div>

          <div className="hidden sm:block">
            <h1 className="text-sm font-extrabold tracking-[0.25em]">
              <span className="text-green-700">
                GLOZON
              </span>{" "}

              <span className="text-blue-800">
                FINTAX
              </span>{" "}

              <span className="text-amber-500">
                & ADVISORY
              </span>
            </h1>

            <p className="text-[10px] text-slate-500">
              Finance, Tax & Advisory Solutions
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">

          <NavLink
            to="/"
            className={navClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            className={navClass}
          >
            About
          </NavLink>

          <NavLink
            to="/services"
            className={navClass}
          >
            Services
          </NavLink>

          <NavLink
            to="/career"
            className={navClass}
          >
            Career
          </NavLink>

          <NavLink
            to="/contact"
            className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-blue-700"
          >
            Contact
          </NavLink>

          {/* FIXED CLIENT ONBOARDING */}
          <NavLink
            to="/client-onboarding"
            className={onboardingClass}
          >
            Client Onboarding
          </NavLink>

        </nav>

        {/* Mobile Button */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="text-2xl text-slate-700 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="border-t bg-white px-5 py-5 md:hidden">

          <nav className="flex flex-col gap-4">

            <NavLink
              to="/"
              onClick={closeMenu}
              className={navClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              onClick={closeMenu}
              className={navClass}
            >
              About
            </NavLink>

            <NavLink
              to="/services"
              onClick={closeMenu}
              className={navClass}
            >
              Services
            </NavLink>

            <NavLink
              to="/career"
              onClick={closeMenu}
              className={navClass}
            >
              Career
            </NavLink>

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className="rounded-md bg-blue-600 px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white transition hover:bg-blue-700"
            >
              Contact
            </NavLink>

            {/* FIXED MOBILE CLIENT ONBOARDING */}
            <NavLink
              to="/client-onboarding"
              onClick={closeMenu}
              className={({ isActive }) =>
                `rounded-md px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-white transition ${
                  isActive
                    ? "bg-green-600"
                    : "bg-blue-600 hover:bg-blue-700"
                }`
              }
            >
              Client Onboarding
            </NavLink>

          </nav>

        </div>
      )}

    </header>
  );
}

export default Navbar;