
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowLeft, ShieldCheck, Activity } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    setMessage(
      "Password recovery will be connected to the backend soon."
    );
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] flex items-center justify-center p-5">

      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-[0_20px_70px_rgba(20,60,55,0.08)] overflow-hidden grid lg:grid-cols-2">

        {/* LEFT PANEL */}
        <div className="hidden lg:flex flex-col justify-between bg-[#153F39] text-white p-12">

          <Link to="/" className="flex items-center gap-3">
            <Activity size={28} />
            <div>
              <h1 className="text-xl font-semibold">Skin AI</h1>
              <p className="text-xs text-white/60 tracking-widest">
                INTELLIGENT SKIN ANALYSIS
              </p>
            </div>
          </Link>

          <div>
            <p className="text-xs tracking-[0.25em] text-[#A9C8C1] mb-5">
              ACCOUNT RECOVERY
            </p>

            <h2 className="text-4xl font-medium leading-tight">
              A secure way back to your account.
            </h2>

            <p className="mt-6 text-sm text-white/65 leading-7">
              Recover access to your Skin AI account and
              continue exploring intelligent skin image analysis.
            </p>

            <div className="mt-9 flex gap-3 items-center border border-white/15 bg-white/5 rounded-2xl p-4">
              <ShieldCheck size={25} />
              <div>
                <p className="text-sm font-medium">Account Security</p>
                <p className="text-xs text-white/55 mt-1">
                  Protecting your account matters.
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-white/40">
            © 2026 Skin AI. All rights reserved.
          </p>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex items-center justify-center px-6 py-16 sm:px-12">

          <div className="w-full max-w-md">

            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm text-[#347B70] hover:text-[#153F39] mb-10"
            >
              <ArrowLeft size={17} />
              Back to Login
            </Link>

            <div className="w-14 h-14 rounded-2xl bg-[#EAF4F1] text-[#276B61] flex items-center justify-center mb-7">
              <Mail size={25} />
            </div>

            <p className="text-sm font-medium text-[#548078] mb-3">
              PASSWORD RECOVERY
            </p>

            <h2 className="text-3xl font-semibold text-[#183F39]">
              Forgot password?
            </h2>

            <p className="text-sm text-slate-500 mt-3 leading-6">
              Enter your registered email address. We will
              help you recover access to your account.
            </p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-5">

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your registered email"
                    className="w-full py-3 pl-11 pr-4 rounded-xl border border-slate-200 bg-[#FCFDFD] text-sm outline-none focus:border-[#347B70] focus:ring-4 focus:ring-[#347B70]/10"
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
                  {error}
                </p>
              )}

              {message && (
                <p className="text-sm text-teal-800 bg-teal-50 border border-teal-100 rounded-lg p-3">
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-[#1D554C] hover:bg-[#153F39] text-white rounded-xl font-medium text-sm transition shadow-lg"
              >
                Continue
              </button>

            </form>

            <div className="mt-8 text-center text-sm text-slate-500">
              Remember your password?{" "}
              <Link
                to="/login"
                className="text-[#276B61] font-semibold hover:underline"
              >
                Sign in
              </Link>
            </div>

            <p className="mt-10 pt-6 border-t border-slate-100 text-center text-xs text-slate-400 leading-6">
              Skin AI provides AI-assisted skin image analysis
              for educational and preliminary screening purposes.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}
