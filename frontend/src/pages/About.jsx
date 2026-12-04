
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  ScanSearch,
  Microscope,
  ShieldCheck,
  Image,
  Activity,
  Target,
  Eye,
  Cpu,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "MobileNetV2",
    description:
      "A lightweight deep learning architecture used for skin disease image classification through transfer learning.",
  },
  {
    icon: Eye,
    title: "Explainable AI",
    description:
      "Grad-CAM generates visual heatmaps to highlight image regions that influence the model's prediction.",
  },
  {
    icon: ScanSearch,
    title: "Image Analysis",
    description:
      "Processes uploaded skin images to identify visual patterns associated with different skin disease classes.",
  },
  {
    icon: ShieldCheck,
    title: "User Awareness",
    description:
      "Provides informative AI-generated results to support preliminary screening and awareness.",
  },
];

const workflow = [
  {
    number: "01",
    title: "Image Upload",
    description: "The user uploads a skin image through the application.",
  },
  {
    number: "02",
    title: "Preprocessing",
    description: "The image is resized and prepared for model analysis.",
  },
  {
    number: "03",
    title: "AI Classification",
    description: "MobileNetV2 analyzes the image and predicts a disease class.",
  },
  {
    number: "04",
    title: "Visual Explanation",
    description: "Grad-CAM highlights image regions that influence the prediction.",
  },
  {
    number: "05",
    title: "Results",
    description: "The application presents the prediction and visual explanation.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-[#F5F8F8]">

      {/* Hero Section */}
      <section className="bg-[#0B292B] text-white px-6 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <p className="text-teal-300 text-sm font-semibold tracking-[3px] mb-5">
            ABOUT OUR PROJECT
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl">
            Making Skin Disease Detection
            <span className="text-teal-300"> Smarter and Explainable.</span>
          </h1>

          <p className="text-slate-300 mt-7 text-base md:text-lg leading-8 max-w-2xl">
            Skin AI is an intelligent skin disease detection system
            that combines deep learning and Explainable Artificial
            Intelligence to analyze skin images and provide
            understandable prediction results.
          </p>

          <Link
            to="/upload"
            className="inline-flex items-center gap-3 mt-9 bg-teal-500 hover:bg-teal-400 text-white px-7 py-3.5 rounded-xl font-semibold transition"
          >
            Explore Skin AI
            <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* Project Overview */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-teal-700 font-semibold text-sm tracking-wider mb-3">
              PROJECT OVERVIEW
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Intelligent Skin Disease Detection
            </h2>

            <p className="text-slate-600 leading-8 mt-6">
              Skin conditions can have similar visual characteristics,
              making image-based identification challenging.
              Differences in skin texture, colour, shape and lighting
              can also affect image analysis.
            </p>

            <p className="text-slate-600 leading-8 mt-4">
              Skin AI aims to address this challenge using
              MobileNetV2-based image classification and Grad-CAM
              visualization. The system provides an AI-generated
              prediction along with a visual explanation of the
              regions influencing the model's decision.
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <div className="grid grid-cols-2 gap-5">

              <div className="bg-teal-50 rounded-2xl p-6">
                <BrainCircuit size={32} className="text-teal-700 mb-4" />
                <h3 className="font-bold text-slate-900">
                  Deep Learning
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  MobileNetV2 architecture
                </p>
              </div>

              <div className="bg-blue-50 rounded-2xl p-6">
                <Eye size={32} className="text-blue-700 mb-4" />
                <h3 className="font-bold text-slate-900">
                  Explainability
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Grad-CAM heatmaps
                </p>
              </div>

              <div className="bg-purple-50 rounded-2xl p-6">
                <Image size={32} className="text-purple-700 mb-4" />
                <h3 className="font-bold text-slate-900">
                  Image Analysis
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Skin image classification
                </p>
              </div>

              <div className="bg-amber-50 rounded-2xl p-6">
                <Activity size={32} className="text-amber-700 mb-4" />
                <h3 className="font-bold text-slate-900">
                  Performance
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Model evaluation metrics
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="bg-white px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-teal-700 text-sm font-semibold tracking-wider">
              OUR OBJECTIVES
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-3">
              What Skin AI Aims to Achieve
            </h2>

            <p className="text-slate-500 mt-4">
              Combining intelligent image classification with
              understandable visual explanations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {[
              "Develop a skin disease image classification system using MobileNetV2.",
              "Apply transfer learning to improve image classification.",
              "Generate visual explanations using Grad-CAM.",
              "Evaluate model performance using standard evaluation metrics.",
              "Build a user-friendly interface for image upload and prediction.",
              "Support preliminary skin health awareness through AI-generated results.",
            ].map((objective, index) => (
              <div
                key={index}
                className="border border-slate-200 rounded-2xl p-6 hover:border-teal-300 hover:shadow-md transition"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-700 font-bold">
                  {index + 1}
                </div>

                <p className="text-slate-700 leading-7 mt-5">
                  {objective}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto">

          <div className="mb-10">
            <p className="text-teal-700 text-sm font-semibold tracking-wider">
              TECHNOLOGY STACK
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-3">
              Technologies Behind Skin AI
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                >
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-5">
                    <Icon size={25} className="text-teal-700" />
                  </div>

                  <h3 className="font-bold text-slate-900 text-lg">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-slate-500 leading-7 mt-3">
                    {feature.description}
                  </p>
                </div>
              );
            })}

          </div>

          <div className="mt-7 bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="font-semibold text-slate-900 mb-4">
              Application Technologies
            </h3>

            <div className="flex flex-wrap gap-3">
              {[
                "React.js",
                "Tailwind CSS",
                "Python",
                "Flask",
                "TensorFlow / Keras",
                "MongoDB Atlas",
                "MobileNetV2",
                "Grad-CAM",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="bg-white px-6 py-20">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-teal-700 text-sm font-semibold tracking-wider">
              SYSTEM WORKFLOW
            </p>

            <h2 className="text-3xl font-bold text-slate-900 mt-3">
              How Skin AI Works
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">

            {workflow.map((step, index) => (
              <div
                key={step.number}
                className="relative border border-slate-200 rounded-2xl p-6"
              >
                <span className="text-3xl font-bold text-teal-200">
                  {step.number}
                </span>

                <h3 className="font-bold text-slate-900 mt-5">
                  {step.title}
                </h3>

                <p className="text-sm text-slate-500 leading-6 mt-3">
                  {step.description}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto bg-amber-50 border border-amber-200 rounded-2xl p-7 flex gap-4">
          <ShieldCheck className="text-amber-700 shrink-0" size={27} />

          <div>
            <h3 className="font-bold text-amber-900">
              Important Medical Disclaimer
            </h3>

            <p className="text-sm text-amber-800 leading-7 mt-2">
              Skin AI is developed for educational, research and
              preliminary screening purposes. Its predictions are
              not a medical diagnosis and should not replace
              consultation with a qualified dermatologist.
            </p>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-[#0B292B] px-6 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <Cpu size={36} className="text-teal-300 mx-auto mb-5" />

          <h2 className="text-3xl font-bold text-white">
            Explore Intelligent Skin Analysis
          </h2>

          <p className="text-slate-300 mt-4 leading-7">
            Experience the Skin AI image classification interface
            and explore its explainable AI approach.
          </p>

          <Link
            to="/upload"
            className="inline-flex items-center gap-2 mt-8 bg-teal-500 hover:bg-teal-400 text-white px-7 py-3.5 rounded-xl font-semibold transition"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}
