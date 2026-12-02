
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Activity, Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const loggedIn = localStorage.getItem("skinai_user");

  const links = [
    { name: "Home", path: "/" },
    ...(loggedIn
      ? [
          { name: "Dashboard", path: "/dashboard" },
          { name: "Upload", path: "/upload" },
          { name: "Model Evaluation", path: "/evaluation" },
        ]
      : []),
    { name: "About", path: "/about" },
  ];

  const logout = () => {
    localStorage.removeItem("skinai_user");
    navigate("/");
    window.location.reload();
  };

  const navStyle = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive
        ? "text-teal-800"
        : "text-slate-600 hover:text-teal-700"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link to="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-teal-800 p-2.5 text-white">
            <Activity size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              Skin<span className="text-teal-700">AI</span>
            </h1>
            <p className="text-[10px] tracking-widest text-slate-500">
              INTELLIGENT SKIN ANALYSIS
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={navStyle}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {loggedIn ? (
            <>
              <span className="text-sm text-slate-600">
                Welcome, {loggedIn}
              </span>
              <button
                onClick={logout}
                className="rounded-lg border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-semibold text-slate-700"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-900"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white p-6 md:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={navStyle}
              >
                {link.name}
              </NavLink>
            ))}

            {loggedIn ? (
              <button onClick={logout} className="text-left text-red-600">
                Logout
              </button>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
