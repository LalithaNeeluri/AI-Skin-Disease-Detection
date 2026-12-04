
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  User,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

const API_URL = "http://127.0.0.1:5000";

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // Handle account registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          password: form.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Account registration failed."
        );
      }

      setSuccess(
        "Account created successfully! Redirecting to login..."
      );

      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      console.error("Registration error:", err);

      if (err.message === "Failed to fetch") {
        setError(
          "Cannot connect to the backend. Please check whether Flask is running."
        );
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-lg border border-[#DCE6DF] bg-white py-3.5 pl-11 pr-4 text-sm text-[#23443D] outline-none transition placeholder:text-[#A0ADA5] focus:border-[#398C79] focus:ring-2 focus:ring-[#398C79]/10";

  return (
    <div className="min-h-screen bg-[#F4F8F5]">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT PANEL */}
        <div className="relative hidden overflow-hidden bg-[#153F39] px-14 py-12 text-white lg:flex lg:flex-col lg:justify-between">

          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30">
              <span className="text-2xl font-semibold">S</span>
            </div>

            <div>
              <p className="text-xl font-semibold">Skin AI</p>
              <p className="text-[9px] tracking-[0.22em] text-white/60">
                INTELLIGENT SKIN ANALYSIS
              </p>
            </div>
          </Link>

          <div className="relative z-10 max-w-lg">

            <p className="text-xs font-semibold tracking-[0.25em] text-[#A5D9C5]">
              INTELLIGENT SKIN DISEASE DETECTION
            </p>

            <h1 className="mt-7 text-5xl font-medium leading-tight">
              Discover a smarter approach to
              <span className="font-serif italic text-[#8CC9B1]">
                {" "}skin analysis.
              </span>
            </h1>

            <p className="mt-7 max-w-md text-sm leading-8 text-white/65">
              Explore an academic AI application combining
              MobileNetV2-based image classification and
              explainable AI through Grad-CAM.
            </p>

            <div className="mt-12 space-y-5">
              {[
                "Deep learning image classification",
                "Visual explanations using Grad-CAM",
                "Model performance evaluation",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <ShieldCheck
                    size={19}
                    className="text-[#9ED5BF]"
                  />
                  <span className="text-sm text-white/80">
                    {item}
                  </span>
                </div>
              ))}
            </div>

          </div>

          <p className="text-xs text-white/40">
            © 2026 Skin AI · Academic Research Project
          </p>

          <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#397F6C]/30 blur-3xl" />

          <div className="absolute -top-40 -right-20 h-80 w-80 rounded-full bg-[#397F6C]/20 blur-3xl" />

        </div>

        {/* RIGHT PANEL */}
        <div className="flex items-center justify-center px-6 py-12 sm:px-12">

          <div className="w-full max-w-md">

            <div className="mb-9 lg:hidden">
              <Link
                to="/"
                className="text-2xl font-semibold text-[#155E55]"
              >
                Skin AI
              </Link>
            </div>

            <div>

              <p className="text-xs font-bold tracking-[0.2em] text-[#428A78]">
                CREATE YOUR ACCOUNT
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#20453B]">
                Get started with Skin AI
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#84938B]">
                Create your account to explore the intelligent skin analysis platform.
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="mt-9 space-y-5"
            >

              {/* NAME */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-[#36564B]">
                  Full Name
                </label>

                <div className="relative">

                  <User
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91A198]"
                    size={18}
                  />

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputStyle}
                    required
                    maxLength={100}
                  />

                </div>
              </div>

              {/* EMAIL */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-[#36564B]">
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91A198]"
                    size={18}
                  />

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={inputStyle}
                    required
                  />

                </div>
              </div>

              {/* PASSWORD */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-[#36564B]">
                  Password
                </label>

                <div className="relative">

                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91A198]"
                    size={18}
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Minimum 8 characters"
                    className={inputStyle}
                    required
                    minLength={8}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#91A198]"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-[#36564B]">
                  Confirm Password
                </label>

                <div className="relative">

                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91A198]"
                    size={18}
                  />

                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-enter your password"
                    className={inputStyle}
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#91A198]"
                    aria-label="Toggle confirm password visibility"
                  >
                    {showConfirm ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* SUCCESS MESSAGE */}
              {success && (
                <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                  {success}
                </p>
              )}

              {/* CREATE ACCOUNT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-3 bg-[#155E55] py-4 text-sm font-semibold text-white transition hover:bg-[#10483F] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create Account"}

                {!loading && <ArrowRight size={18} />}

              </button>

            </form>

            {/* LOGIN LINK */}
            <p className="mt-8 text-center text-sm text-[#84938B]">
              Already have an account?{" "}

              <Link
                to="/login"
                className="font-semibold text-[#167467] hover:underline"
              >
                Sign in
              </Link>
            </p>

            <div className="mt-9 border-t border-[#E3EAE4] pt-6 text-center">

              <p className="text-xs leading-6 text-[#9AA79F]">
                Skin AI is an academic research prototype.
                It does not provide a medical diagnosis.
              </p>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
