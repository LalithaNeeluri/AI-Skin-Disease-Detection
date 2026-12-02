
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Import Pages
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";

// About Page
function About() {
  return (
    <div className="min-h-screen bg-[#F5F8F8] p-10">
      <h1 className="text-3xl font-semibold text-teal-900">
        About Skin AI
      </h1>
      <p className="mt-3 text-slate-600">
        Intelligent Skin Disease Detection using MobileNetV2
        and Grad-CAM.
      </p>
    </div>
  );
}

// Model Evaluation Page
function ModelEvaluation() {
  return (
    <div className="min-h-screen bg-[#F5F8F8] p-10">
      <h1 className="text-3xl font-semibold text-teal-900">
        Model Evaluation
      </h1>
      <p className="mt-3 text-slate-600">
        Model performance metrics will be displayed here.
      </p>
    </div>
  );
}

// Prediction Page
function Prediction() {
  return (
    <div className="min-h-screen bg-[#F5F8F8] p-10">
      <h1 className="text-3xl font-semibold text-teal-900">
        Prediction
      </h1>
      <p className="mt-3 text-slate-600">
        AI prediction results will appear here after backend
        integration.
      </p>
    </div>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        {/* Main Features */}
        <Route path="/upload" element={<Upload />} />
        <Route path="/evaluation" element={<ModelEvaluation />} />
        <Route path="/prediction" element={<Prediction />} />
        <Route path="/about" element={<About />} />

        {/* Invalid URL */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
