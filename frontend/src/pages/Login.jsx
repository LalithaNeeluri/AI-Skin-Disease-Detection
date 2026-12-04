
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Activity,
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || data.message || "Invalid email or password.");
        return;
      }

      if (!data.token) {
        setError("Login failed. The server did not return an authentication token.");
        return;
      }

      // Save login token
      if (rememberMe) {
        localStorage.setItem("token", data.token);
        sessionStorage.removeItem("token");
      } else {
        sessionStorage.setItem("token", data.token);
        localStorage.removeItem("token");
      }

      // Save user details if returned by backend
      if (data.user) {
        const userData = JSON.stringify(data.user);

        if (rememberMe) {
          localStorage.setItem("user", userData);
          sessionStorage.removeItem("user");
        } else {
          sessionStorage.setItem("user", userData);
          localStorage.removeItem("user");
        }
      }

      navigate("/upload");

    } catch (err) {
      console.error("Login error:", err);
      setError(
        "Cannot connect to the backend. Please check whether Flask is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8F7] flex items-center justify-center p-4 sm:p-8">

      <div className="w-full max-w-6xl min-h-[650px] bg-white rounded-3xl overflow-hidden shadow-[0_20px_70px_rgba(20,60,55,0.08)] grid lg:grid-cols-2">

        {/* LEFT SECTION */}
        <div className="hidden lg:flex flex-col justify-between bg-[#153F39] text-white p-12 relative overflow-hidden">

          <div className="absolute w-80 h-80 rounded-full border border-white/10 -top-32 -right-28" />
          <div className="absolute w-96 h-96 rounded-full border border-white/10 -bottom-48 -left-24" />

          <Link to="/" className="relative z-10 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
              <Activity size={24} />
            </div>
            <div>
              <h1 className="text-xl font-semibold tracking-wide">
                Skin AI
              </h1>
              <p className="text-xs text-white/60 tracking-widest">
                INTELLIGENT SKIN ANALYSIS
              </p>
            </div>
          </Link>

          <div className="relative z-10 max-w-md">
            <p className="text-xs uppercase tracking-[0.25em] text-[#A9C8C1] mb-5">
              Welcome Back
            </p>

            <h2 className="text-4xl xl:text-5xl font-medium leading-tight">
              Your skin health journey starts here.
            </h2>

            <p className="mt-6 text-white/65 leading-7 text-sm">
              Access your Skin AI account to explore intelligent
              skin image analysis and AI-powered insights.
            </p>

            <div className="mt-10 flex items-center gap-3 border border-white/15 rounded-2xl p-4 bg-white/5">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <ShieldCheck size={21} />
              </div>
              <div>
                <p className="text-sm font-medium">
                  Secure Access
                </p>
                <p className="text-xs text-white/55 mt-1">
                  Your account and information matter.
                </p>
              </div>
            </div>
          </div>

          <p className="relative z-10 text-xs text-white/40">
            © 2026 Skin AI. Intelligent Skin Disease Detection.
          </p>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">

          <div className="w-full max-w-md">

            <Link
              to="/"
              className="lg:hidden flex items-center gap-2 text-[#153F39] font-semibold mb-10"
            >
              <Activity size={23} />
              Skin AI
            </Link>

            <div className="mb-9">
              <p className="text-sm font-medium text-[#548078] mb-3">
                ACCOUNT ACCESS
              </p>

              <h2 className="text-3xl font-semibold text-[#183F39]">
                Welcome back
              </h2>

              <p className="text-sm text-slate-500 mt-3">
                Sign in to continue to your Skin AI account.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* EMAIL */}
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
                    placeholder="Enter your email address"
                    className="w-full h-13 py-3 pl-11 pr-4 rounded-xl border border-slate-200 bg-[#FCFDFD] text-sm outline-none focus:border-[#347B70] focus:ring-4 focus:ring-[#347B70]/10 transition"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full h-13 py-3 pl-11 pr-12 rounded-xl border border-slate-200 bg-[#FCFDFD] text-sm outline-none focus:border-[#347B70] focus:ring-4 focus:ring-[#347B70]/10 transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#153F39]"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* REMEMBER AND FORGOT */}
              <div className="flex items-center justify-between text-sm">

                <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="accent-[#276B61] w-4 h-4"
                  />
                  Remember me
                </label>

                <Link
                  to="/forgot-password"
                  className="text-[#347B70] font-medium hover:underline"
                >
                  Forgot password?
                </Link>

              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
                  {error}
                </p>
              )}

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-13 bg-[#1D554C] hover:bg-[#153F39] disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition shadow-lg shadow-[#1D554C]/10"
              >
                {loading ? "Signing in..." : "Sign in"}
                {!loading && <ArrowRight size={18} />}
              </button>

            </form>

            {/* REGISTER LINK */}
            <div className="mt-8 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-[#276B61] font-semibold hover:underline"
              >
                Create an account
              </Link>
            </div>

            {/* FOOTER */}
            <div className="mt-10 pt-6 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-400 leading-6">
                Skin AI provides AI-assisted skin image analysis
                for educational and preliminary screening purposes.
                It is not a substitute for professional medical advice.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
