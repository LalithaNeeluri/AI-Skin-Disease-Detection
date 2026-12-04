
import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  Microscope,
  BrainCircuit,
  Info,
  Image as ImageIcon,
  BarChart3,
  AlertCircle,
} from "lucide-react";

export default function Prediction() {
  const location = useLocation();
  const navigate = useNavigate();

  const prediction = location.state?.prediction;
  const originalImage = location.state?.originalImage;
  const imageName = location.state?.imageName;

  // Prevent displaying temporary or fabricated prediction data
  if (!prediction || !originalImage) {
    return (
      <div className="min-h-screen bg-[#F5F8F8] flex items-center justify-center px-5">
        <div className="max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">

          <AlertCircle size={42} className="mx-auto text-amber-600" />

          <h2 className="mt-5 text-xl font-semibold text-slate-900">
            No Prediction Available
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Please upload a skin image and complete the AI analysis
            before viewing the prediction results.
          </p>

          <button
            onClick={() => navigate("/upload")}
            className="mt-6 rounded-lg bg-teal-800 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-900"
          >
            Go to Image Upload
          </button>

        </div>
      </div>
    );
  }

  const disease = prediction.predicted_disease;
  const confidence = Number(prediction.confidence);

  const probabilities = Array.isArray(prediction.class_probabilities)
    ? prediction.class_probabilities
    : [];

  const gradcamImage = prediction.gradcam_image;

  const validConfidence = Number.isFinite(confidence)
    ? Math.min(100, Math.max(0, confidence))
    : 0;

  return (
    <div className="min-h-screen bg-[#F5F8F8] px-5 py-14">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8">

          <Link
            to="/upload"
            className="inline-flex items-center gap-2 text-sm font-medium text-teal-800 hover:underline"
          >
            <ArrowLeft size={17} />
            Back to Upload
          </Link>

          <p className="mt-7 text-sm font-semibold uppercase tracking-widest text-teal-700">
            Skin AI Workspace
          </p>

          <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Prediction Results
          </h1>

          <p className="mt-3 max-w-2xl leading-7 text-slate-600">
            Your skin image has been analyzed using the trained
            MobileNetV2 deep learning model.
          </p>

        </div>

        {/* Success Status */}
        <div className="mb-8 flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4">

          <CheckCircle2 className="shrink-0 text-teal-700" size={24} />

          <div>
            <p className="font-semibold text-teal-900">
              Analysis Completed Successfully
            </p>

            <p className="mt-1 text-sm text-teal-800">
              Actual prediction received from Flask backend.
            </p>
          </div>

        </div>

        {/* Prediction and Confidence */}
        <div className="grid gap-8 lg:grid-cols-5">

          <div className="lg:col-span-3">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-800">
                  <Microscope size={24} />
                </div>

                <h2 className="text-lg font-semibold text-slate-900">
                  Predicted Skin Condition
                </h2>
              </div>

              <p className="mt-7 text-sm text-slate-500">
                Model Prediction
              </p>

              <h3 className="mt-2 text-3xl font-bold text-slate-900">
                {disease}
              </h3>

              <div className="mt-8">

                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-slate-600">
                    Model Confidence
                  </p>

                  <p className="text-2xl font-bold text-teal-800">
                    {validConfidence.toFixed(2)}%
                  </p>
                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-teal-700 transition-all duration-700"
                    style={{ width: `${validConfidence}%` }}
                  />
                </div>

                <p className="mt-3 text-xs leading-5 text-slate-500">
                  Confidence represents the model's prediction score,
                  not a measure of medical certainty.
                </p>

              </div>

              <div className="mt-8 border-t border-slate-100 pt-6">

                <div className="flex items-center gap-3">
                  <BrainCircuit className="text-teal-800" size={23} />

                  <h3 className="font-semibold text-slate-900">
                    Model Information
                  </h3>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">

                  <div className="rounded-xl bg-[#F3F8F7] p-4">
                    <p className="text-xs text-slate-500">
                      Deep Learning Model
                    </p>

                    <p className="mt-2 font-semibold text-slate-800">
                      MobileNetV2
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F3F8F7] p-4">
                    <p className="text-xs text-slate-500">
                      Image Input Size
                    </p>

                    <p className="mt-2 font-semibold text-slate-800">
                      224 × 224
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F3F8F7] p-4">
                    <p className="text-xs text-slate-500">
                      Explainability Method
                    </p>

                    <p className="mt-2 font-semibold text-slate-800">
                      Grad-CAM
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F3F8F7] p-4">
                    <p className="text-xs text-slate-500">
                      Number of Classes
                    </p>

                    <p className="mt-2 font-semibold text-slate-800">
                      {probabilities.length}
                    </p>
                  </div>

                </div>
              </div>

            </div>
          </div>

          {/* Original Uploaded Image */}
          <div className="lg:col-span-2">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-800">
                  <ImageIcon size={23} />
                </div>

                <h2 className="font-semibold text-slate-900">
                  Original Skin Image
                </h2>
              </div>

              <div className="mt-6 flex min-h-64 items-center justify-center overflow-hidden rounded-xl bg-slate-50 p-3">
                <img
                  src={originalImage}
                  alt="Original uploaded skin image"
                  className="max-h-80 w-full rounded-lg object-contain"
                />
              </div>

              <p className="mt-4 break-all text-xs text-slate-500">
                {imageName || "Uploaded skin image"}
              </p>

            </div>
          </div>

        </div>

        {/* Grad-CAM Visualization */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-800">
              <BrainCircuit size={24} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Grad-CAM Visualization
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Explainable AI – Visual Interpretation
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-sm leading-7 text-slate-600">
            Grad-CAM (Gradient-weighted Class Activation Mapping)
            highlights image regions that contributed to the model's
            prediction. Warmer colors generally indicate stronger
            influence on the predicted class.
          </p>

          {gradcamImage ? (
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4">

              <img
                src={gradcamImage}
                alt="Actual Grad-CAM heatmap generated by Flask backend"
                className="mx-auto max-h-[500px] w-full rounded-lg object-contain"
              />

              <p className="mt-4 text-center text-xs text-slate-500">
                Generated by the backend using the MobileNetV2
                Conv_1 convolutional layer.
              </p>

            </div>
          ) : (
            <div className="mt-6 rounded-xl bg-amber-50 p-5 text-sm text-amber-800">
              Grad-CAM visualization is unavailable.
            </div>
          )}

        </div>

        {/* Class Probability Distribution */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-teal-50 p-3 text-teal-800">
              <BarChart3 size={24} />
            </div>

            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Class Probability Distribution
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Prediction scores for all six skin disease classes.
              </p>
            </div>
          </div>

          {probabilities.length > 0 ? (
            <div className="mt-7 space-y-6">

              {probabilities.map((item, index) => {
                const percentage = Number(item.probability);
                const validPercentage = Number.isFinite(percentage)
                  ? Math.min(100, Math.max(0, percentage))
                  : 0;

                const isPredicted = item.class_name === disease;

                return (
                  <div key={`${item.class_name}-${index}`}>

                    <div className="mb-2 flex items-center justify-between gap-3">

                      <div className="flex items-center gap-2">
                        <span className="font-medium text-slate-700">
                          {item.class_name}
                        </span>

                        {isPredicted && (
                          <span className="rounded-full bg-teal-100 px-2 py-1 text-xs font-semibold text-teal-800">
                            Predicted
                          </span>
                        )}
                      </div>

                      <span className="shrink-0 font-semibold text-teal-800">
                        {validPercentage.toFixed(2)}%
                      </span>

                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isPredicted ? "bg-teal-700" : "bg-teal-400"
                        }`}
                        style={{
                          width: `${validPercentage}%`,
                        }}
                      />
                    </div>

                  </div>
                );
              })}

            </div>
          ) : (
            <p className="mt-6 text-sm text-amber-700">
              Class probability information is unavailable.
            </p>
          )}

        </div>

        {/* Medical Disclaimer */}
        <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6">

          <div className="flex items-center gap-3">
            <ShieldCheck className="shrink-0 text-amber-800" size={25} />

            <h2 className="font-semibold text-amber-900">
              Medical Disclaimer
            </h2>
          </div>

          <p className="mt-4 text-sm leading-7 text-amber-900">
            Skin AI is an academic research prototype developed for
            educational and preliminary screening purposes. Its
            predictions are generated by an artificial intelligence
            model and should not be considered a professional medical
            diagnosis. Model confidence does not establish the presence
            or severity of a skin disease. Please consult a qualified
            dermatologist for medical evaluation and treatment.
          </p>

        </div>

        {/* Bottom Actions */}
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

          <button
            onClick={() => navigate("/upload")}
            className="flex items-center justify-center gap-2 rounded-lg bg-teal-800 px-7 py-3 font-semibold text-white transition hover:bg-teal-900"
          >
            <Activity size={18} />
            Analyze Another Image
          </button>

          <Link
            to="/home"
            className="flex items-center justify-center gap-2 rounded-lg border border-teal-700 px-7 py-3 font-semibold text-teal-800 transition hover:bg-teal-50"
          >
            Back to Home
          </Link>

        </div>

        <div className="mt-8 flex items-start justify-center gap-2 text-center text-xs leading-5 text-slate-400">
          <Info size={15} className="mt-0.5 shrink-0" />
          <p>
            Skin AI – Intelligent Skin Disease Detection
          </p>
        </div>

      </div>
    </div>
  );
}
