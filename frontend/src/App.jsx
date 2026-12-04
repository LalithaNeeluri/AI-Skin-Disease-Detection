
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Import Pages
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import Register from "./pages/Register";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Prediction from "./pages/Prediction";
import ModelEvaluation from "./pages/ModelEvaluation";
import About from "./pages/About";
import History from "./pages/History";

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
        <Route path="/prediction" element={<Prediction />} />
        <Route path="/history" element={<History />} />

        {/* Model Evaluation */}
        <Route
          path="/evaluation"
          element={<ModelEvaluation />}
        />

        {/* About */}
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
