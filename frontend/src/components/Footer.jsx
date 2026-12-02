
import React from "react";
import { Activity, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-8 md:flex-row md:items-center">

        <div className="flex items-center gap-3">
          <Activity className="text-teal-800" size={26} />
          <div>
            <h3 className="font-bold text-slate-900">Skin AI</h3>
            <p className="text-xs text-slate-500">
              Intelligent Skin Disease Detection
            </p>
          </div>
        </div>

        <div className="flex gap-6 text-sm text-slate-500">
          <Link to="/" className="hover:text-teal-700">Home</Link>
          <Link to="/about" className="hover:text-teal-700">About</Link>
          <Link to="/login" className="hover:text-teal-700">Login</Link>
        </div>

        <p className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck size={16} className="text-teal-700" />
          AI-assisted research application
        </p>
      </div>

      <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-400">
        © 2026 Skin AI | Academic Project | Not a medical diagnosis
      </div>
    </footer>
  );
}
