
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Brand({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-3">
      <div className={`flex h-11 w-11 items-center justify-center rounded-full border ${
        light ? "border-white/30 text-white" : "border-[#0C625C] text-[#0C625C]"
      }`}>
        <span className="text-xl font-semibold">S</span>
      </div>
      <div>
        <div className={`text-xl font-semibold tracking-tight ${
          light ? "text-white" : "text-[#173D39]"
        }`}>
          Skin AI
        </div>
        <div className={`text-[9px] tracking-[0.22em] ${
          light ? "text-white/60" : "text-[#81928B]"
        }`}>
          INTELLIGENT SKIN ANALYSIS
        </div>
      </div>
    </Link>
  );
}

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function ScanVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[570px]">
      <div className="absolute -inset-8 rounded-full bg-[#D7EAE3]/70 blur-3xl" />

      <div className="relative overflow-hidden rounded-[26px] border border-[#E2E9E4] bg-white p-3 shadow-[0_25px_80px_rgba(23,61,57,0.12)] sm:p-5">
        <div className="flex items-center justify-between px-2 py-3">
          <div>
            <p className="text-sm font-semibold text-[#244640]">Skin Analysis</p>
            <p className="mt-1 text-[11px] text-[#8A9A93]">
              Illustrative interface preview
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-[#EFF6F2] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#368D78]" />
            <span className="text-[10px] font-semibold text-[#47766A]">
              AI WORKSPACE
            </span>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[18px] bg-[#193F3B]">
          <div className="relative flex min-h-[330px] items-center justify-center overflow-hidden">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
                backgroundSize: "36px 36px"
              }}
            />
            <div className="relative h-[245px] w-[245px] overflow-hidden rounded-full border border-white/30 shadow-[0_0_55px_rgba(180,218,195,0.16)]">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background: "radial-gradient(ellipse at 45% 38%, #D8A995 0%, #BD8976 25%, #986A60 48%, #704F4A 67%, #294C45 100%)"
                }}
              />
              <div
                className="absolute inset-0 opacity-35"
                style={{
                  backgroundImage: "radial-gradient(#513C37 1px, transparent 1.5px)",
                  backgroundSize: "9px 9px"
                }}
              />
              <div className="absolute left-[38%] top-[35%] h-20 w-20 rounded-full border border-[#E8D0AD]/80" />
              <div className="absolute left-[43%] top-[40%] h-10 w-10 rounded-full border-2 border-[#F4D5A6] shadow-[0_0_20px_rgba(244,213,166,.65)]" />
              <div className="absolute inset-4 rounded-full border border-dashed border-white/30" />
            </div>
            <div className="absolute left-5 top-5 text-[10px] tracking-[0.15em] text-white/70">
              DERMATOLOGY IMAGE VIEW
            </div>
            <div className="absolute bottom-5 right-5 text-[10px] tracking-widest text-white/70">
              VISUAL PREVIEW
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 p-2 pt-4">
          <div className="border-l-2 border-[#4B9986] pl-3">
            <p className="text-[10px] tracking-widest text-[#899B93]">DEEP LEARNING</p>
            <p className="mt-1 text-sm font-semibold text-[#244640]">MobileNetV2</p>
          </div>
          <div className="border-l-2 border-[#B8A17B] pl-3">
            <p className="text-[10px] tracking-widest text-[#899B93]">EXPLAINABLE AI</p>
            <p className="mt-1 text-sm font-semibold text-[#244640]">Grad-CAM</p>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-3 rounded-xl border border-[#E4EBE6] bg-white px-5 py-3 shadow-lg sm:-left-8">
        <p className="text-[9px] font-semibold tracking-widest text-[#81948A]">
          PROJECT TECHNOLOGY
        </p>
        <p className="mt-1 text-sm font-semibold text-[#24534A]">
          AI + Visual Interpretation
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const features = [
    {
      number: "01",
      title: "Image Classification",
      description: "A MobileNetV2-based deep learning model processes skin images and predicts the corresponding dataset category.",
      tag: "DEEP LEARNING",
    },
    {
      number: "02",
      title: "Visual Interpretation",
      description: "Grad-CAM generates heatmaps to visualize image regions that contribute to the model's prediction.",
      tag: "EXPLAINABLE AI",
    },
    {
      number: "03",
      title: "Model Evaluation",
      description: "Evaluate classification performance using accuracy, precision, recall, F1-score and a confusion matrix.",
      tag: "PERFORMANCE",
    },
  ];

  const steps = [
    ["01", "Image input", "Upload a skin image through the application."],
    ["02", "Preprocessing", "Prepare the image for the trained model."],
    ["03", "Classification", "MobileNetV2 generates a predicted category."],
    ["04", "Explanation", "Grad-CAM visualizes influential image regions."],
  ];

  // Desktop and mobile navigation
  const navigation = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Technology", "#technology"],
    ["Features", "#features"],
    ["Workflow", "#process"],
    ["Prediction History", "/history"],
  ];

  return (
    <div className="min-h-screen bg-[#FBFCFA] font-sans text-[#23443D]">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#E8EDE8] bg-[#FBFCFA]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-14">
          <Brand />

          {/* Desktop navigation */}
          <div className="hidden items-center gap-9 text-[13px] font-medium text-[#657B72] lg:flex">
            {navigation.map(([label, link]) =>
              link.startsWith("/") ? (
                <Link
                  key={label}
                  to={link}
                  className="hover:text-[#138071]"
                >
                  {label}
                </Link>
              ) : (
                <a
                  key={label}
                  href={link}
                  className="hover:text-[#138071]"
                >
                  {label}
                </a>
              )
            )}
          </div>

          <div className="hidden items-center gap-6 lg:flex">
            <Link to="/login" className="text-sm font-semibold text-[#315B51] hover:text-[#138071]">
              Sign in
            </Link>
            <Link to="/register" className="bg-[#155E55] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#10483F]">
              Get started <Arrow />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="text-2xl text-[#155E55] lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </nav>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="border-t border-[#E8EDE8] bg-white px-6 py-6 lg:hidden">
            <div className="flex flex-col gap-5 text-sm font-medium">
              {navigation.map(([label, link]) =>
                link.startsWith("/") ? (
                  <Link
                    key={label}
                    to={link}
                    onClick={closeMenu}
                  >
                    {label}
                  </Link>
                ) : (
                  <a
                    key={label}
                    href={link}
                    onClick={closeMenu}
                  >
                    {label}
                  </a>
                )
              )}
              <Link to="/login" onClick={closeMenu}>Login</Link>
              <Link to="/register" onClick={closeMenu}>Register</Link>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="relative overflow-hidden">
          <div className="mx-auto grid max-w-[1400px] items-center gap-16 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-14 lg:py-32">
            <div className="relative z-10">
              <div className="mb-8 flex items-center gap-3">
                <div className="h-px w-10 bg-[#3E9B83]" />
                <span className="text-[10px] font-bold tracking-[0.23em] text-[#438577]">
                  ARTIFICIAL INTELLIGENCE · SKIN ANALYSIS
                </span>
              </div>

              <h1 className="max-w-[650px] text-[46px] font-medium leading-[1.12] tracking-[-0.045em] text-[#173D36] sm:text-6xl lg:text-[76px]">
                A new perspective on
                <span className="font-serif italic text-[#338878]"> skin intelligence.</span>
              </h1>

              <p className="mt-8 max-w-[510px] text-[15px] leading-[2] text-[#778A81]">
                Skin AI brings deep learning and explainable artificial intelligence together to explore skin image classification through intelligent technology and visual interpretation.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Link to="/register" className="bg-[#155E55] px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-[#10483F]">
                  Explore Skin AI <Arrow />
                </Link>
                <a href="#technology" className="group flex items-center gap-3 text-sm font-semibold text-[#345D52]">
                  Discover the technology <span className="transition group-hover:translate-x-1">→</span>
                </a>
              </div>

              <div className="mt-16 flex flex-wrap gap-x-12 gap-y-5 border-t border-[#E4EAE4] pt-7">
                <div>
                  <p className="text-lg font-semibold text-[#23483F]">MobileNetV2</p>
                  <p className="mt-1 text-[11px] tracking-wide text-[#91A198]">TRANSFER LEARNING</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-[#23483F]">Grad-CAM</p>
                  <p className="mt-1 text-[11px] tracking-wide text-[#91A198]">VISUAL EXPLANATION</p>
                </div>
              </div>
            </div>

            <div className="relative py-8 lg:py-0">
              <ScanVisual />
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="border-y border-[#E8EDE8] bg-white">
          <div className="mx-auto grid max-w-[1400px] gap-8 px-6 py-12 md:grid-cols-3 lg:px-14">
            {[
              ["01", "The challenge", "Skin conditions may share similar visual characteristics."],
              ["02", "The approach", "Deep learning supports automated image classification."],
              ["03", "The insight", "Explainable AI helps visualize influential image regions."],
            ].map(([number, title, description]) => (
              <div key={number} className="flex gap-5">
                <span className="pt-1 text-xs font-bold text-[#3B9681]">{number}</span>
                <div>
                  <h3 className="text-sm font-semibold text-[#294C42]">{title}</h3>
                  <p className="mt-2 max-w-xs text-[13px] leading-7 text-[#87968E]">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-24 px-6 py-24 lg:px-14 lg:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-2">
            <div>
              <p className="text-[10px] font-bold tracking-[0.22em] text-[#428A78]">THE PROJECT</p>
              <h2 className="mt-6 max-w-xl text-4xl font-medium leading-[1.2] tracking-tight text-[#20453B] sm:text-5xl">
                Making skin image analysis more
                <span className="font-serif italic text-[#338878]"> understandable.</span>
              </h2>
            </div>
            <div className="pt-2">
              <p className="text-[15px] leading-8 text-[#74877D]">
                Skin AI: Intelligent Skin Disease Detection is a deep learning-based academic project that classifies skin disease images using MobileNetV2 transfer learning.
              </p>
              <p className="mt-6 text-[15px] leading-8 text-[#74877D]">
                The project also integrates Grad-CAM to produce visual explanations of the regions influencing the model's predictions, making its classification process easier to interpret.
              </p>
              <div className="mt-9 border-l-2 border-[#4C9D86] pl-5">
                <p className="text-sm font-medium leading-7 text-[#365B4F]">
                  Combining classification capability with visual interpretability in one integrated application.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TECHNOLOGY */}
        <section id="technology" className="scroll-mt-24 bg-[#153F39] px-6 py-24 text-white lg:px-14 lg:py-28">
          <div className="mx-auto max-w-[1400px]">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold tracking-[0.22em] text-[#A2D3C0]">TECHNOLOGY FOUNDATION</p>
              <h2 className="mt-6 text-4xl font-medium leading-tight tracking-tight sm:text-5xl">The intelligence behind Skin AI.</h2>
              <p className="mt-5 text-sm leading-8 text-[#BDD0C8]">
                Two complementary technologies support image classification and visual interpretation.
              </p>
            </div>
            <div className="mt-16 grid gap-14 border-t border-white/20 pt-10 md:grid-cols-2">
              <div>
                <p className="text-xs tracking-[0.2em] text-[#A5D9C5]">01 / CLASSIFICATION</p>
                <h3 className="mt-6 text-3xl font-semibold">MobileNetV2</h3>
                <p className="mt-5 max-w-md text-sm leading-8 text-[#C1D4CB]">
                  A lightweight convolutional neural network used with transfer learning to extract image features and classify skin image categories.
                </p>
                <p className="mt-8 text-xs font-semibold tracking-widest text-[#A5D9C5]">DEEP LEARNING · TRANSFER LEARNING</p>
              </div>
              <div className="md:border-l md:border-white/20 md:pl-12">
                <p className="text-xs tracking-[0.2em] text-[#A5D9C5]">02 / INTERPRETABILITY</p>
                <h3 className="mt-6 text-3xl font-semibold">Grad-CAM</h3>
                <p className="mt-5 max-w-md text-sm leading-8 text-[#C1D4CB]">
                  A visual explanation technique that generates heatmaps highlighting image regions that contribute to a model's prediction.
                </p>
                <p className="mt-8 text-xs font-semibold tracking-widest text-[#A5D9C5]">EXPLAINABLE AI · VISUAL HEATMAPS</p>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="scroll-mt-24 px-6 py-24 lg:px-14 lg:py-32">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-bold tracking-[0.22em] text-[#428A78]">APPLICATION CAPABILITIES</p>
                <h2 className="mt-5 text-4xl font-medium tracking-tight text-[#20453B] sm:text-5xl">Built for intelligent analysis.</h2>
              </div>
              <p className="max-w-sm text-sm leading-7 text-[#84938B]">
                Core capabilities designed around image classification, explainability and model assessment.
              </p>
            </div>
            <div className="mt-16 grid border-t border-[#E1E9E2] md:grid-cols-3">
              {features.map((feature, index) => (
                <article key={feature.number} className={`py-9 md:pr-9 ${index > 0 ? "md:border-l md:border-[#E1E9E2] md:pl-9" : ""} ${index < 2 ? "border-b border-[#E1E9E2] md:border-b-0" : ""}`}>
                  <p className="text-xs font-bold tracking-widest text-[#4B9983]">{feature.number}</p>
                  <h3 className="mt-8 text-xl font-semibold text-[#294C42]">{feature.title}</h3>
                  <p className="mt-4 text-sm leading-8 text-[#83938A]">{feature.description}</p>
                  <p className="mt-8 text-[10px] font-bold tracking-[0.16em] text-[#4A8A78]">{feature.tag}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section id="process" className="scroll-mt-24 border-y border-[#E5EBE5] bg-[#F3F7F3] px-6 py-24 lg:px-14 lg:py-28">
          <div className="mx-auto max-w-[1400px]">
            <p className="text-[10px] font-bold tracking-[0.22em] text-[#428A78]">SYSTEM WORKFLOW</p>
            <h2 className="mt-5 max-w-2xl text-4xl font-medium tracking-tight text-[#20453B] sm:text-5xl">From image input to visual insight.</h2>
            <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([number, title, description]) => (
                <div key={number} className="border-t border-[#B9D0C3] pt-6">
                  <span className="text-xs font-bold tracking-widest text-[#4B9983]">STEP {number}</span>
                  <h3 className="mt-6 text-lg font-semibold text-[#294C42]">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#83938A]">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-24 lg:px-14 lg:py-28">
          <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-10 bg-[#E9F2ED] px-8 py-14 sm:px-14 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[10px] font-bold tracking-[0.2em] text-[#438C78]">EXPLORE THE APPLICATION</p>
              <h2 className="mt-5 text-4xl font-medium leading-tight tracking-tight text-[#20453B]">Discover the capabilities of Skin AI.</h2>
              <p className="mt-5 text-sm leading-7 text-[#71867A]">
                Explore an academic project combining deep learning and explainable artificial intelligence.
              </p>
            </div>
            <Link to="/register" className="shrink-0 bg-[#155E55] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#10483F]">
              Get started <Arrow />
            </Link>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#153F39] px-6 py-12 text-white lg:px-14">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div>
              <Brand light />
              <p className="mt-5 max-w-xs text-xs leading-7 text-white/55">
                Intelligent Skin Disease Detection. An academic project exploring deep learning and explainable artificial intelligence.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest text-white/70">EXPLORE</p>
              <div className="mt-5 flex flex-col gap-4 text-sm text-white/60">
                <a href="#about" className="hover:text-white">About</a>
                <a href="#technology" className="hover:text-white">Technology</a>
                <a href="#features" className="hover:text-white">Features</a>
                <Link to="/history" className="hover:text-white">Prediction History</Link>
                <Link to="/login" className="hover:text-white">Login</Link>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-white/15 pt-7">
            <p className="max-w-3xl text-xs leading-7 text-white/50">
              Skin AI is an academic project intended for educational and preliminary screening purposes. Its predictions are not medical diagnoses and do not replace professional medical advice or consultation.
            </p>
            <p className="mt-6 text-[11px] text-white/40">
              © 2026 Skin AI · Intelligent Skin Disease Detection
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
