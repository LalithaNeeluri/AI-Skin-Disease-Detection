
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Image as ImageIcon,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Eye,
  RefreshCw,
} from "lucide-react";

const API_URL = "http://127.0.0.1:5000";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPrediction, setSelectedPrediction] = useState(null);

  const fetchHistory = async () => {
    setLoading(true);
    setError("");

    // Check both localStorage and sessionStorage
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    if (!token) {
      setError("Please login to view your prediction history.");
      setHistory([]);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/history`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || data.message || "Unable to load history."
        );
      }

      setHistory(Array.isArray(data.history) ? data.history : []);
    } catch (err) {
      setError(err.message || "Cannot connect to the backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatConfidence = (confidence) => {
    const value = Number(confidence);
    return Number.isFinite(value) ? value.toFixed(2) : "0.00";
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              to="/dashboard"
              className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600"
            >
              <ArrowLeft size={17} />
              Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold text-slate-900">
              Prediction History
            </h1>

            <p className="mt-2 text-slate-500">
              View your previous Skin AI disease predictions.
            </p>
          </div>

          <button
            onClick={fetchHistory}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {/* Summary */}
        <div className="mb-8 rounded-2xl border border-blue-100 bg-blue-50 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 text-blue-600">
              <ShieldCheck size={25} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Total saved predictions
              </p>

              <h2 className="text-2xl font-bold text-slate-900">
                {history.length}
              </h2>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center py-20 text-slate-500">
            <Loader2 size={35} className="mb-3 animate-spin text-blue-600" />
            Loading your prediction history...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <AlertCircle className="mx-auto mb-3 text-red-500" size={30} />

            <p className="font-medium text-red-700">{error}</p>

            <button
              onClick={fetchHistory}
              className="mt-4 rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty History */}
        {!loading && !error && history.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <ImageIcon
              size={45}
              className="mx-auto mb-4 text-slate-400"
            />

            <h2 className="text-xl font-semibold text-slate-800">
              No predictions yet
            </h2>

            <p className="mt-2 text-slate-500">
              Upload a skin image to create your first prediction.
            </p>

            <Link
              to="/upload"
              className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
            >
              Upload Skin Image
            </Link>
          </div>
        )}

        {/* History Cards */}
        {!loading && !error && history.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {history.map((item, index) => (
              <div
                key={item.id || item._id || index}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="flex gap-4 p-5">

                  {/* Image */}
                  <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt="Uploaded skin"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <ImageIcon className="text-slate-400" />
                      </div>
                    )}
                  </div>

                  {/* Prediction Information */}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium uppercase tracking-wide text-blue-600">
                      Predicted Disease
                    </p>

                    <h3 className="mt-1 break-words text-lg font-bold text-slate-900">
                      {item.disease || "Unknown"}
                    </h3>

                    <p className="mt-2 font-semibold text-green-600">
                      {formatConfidence(item.confidence)}% Confidence
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                      <Clock size={14} />
                      {formatDate(item.date)}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3">
                  <span className="text-xs text-slate-400">
                    {item.image_filename || "Skin image"}
                  </span>

                  <button
                    onClick={() => setSelectedPrediction(item)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800"
                  >
                    <Eye size={16} />
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Details Modal */}
        {selectedPrediction && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setSelectedPrediction(null)}
          >
            <div
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">
                  Prediction Details
                </h2>

                <button
                  onClick={() => setSelectedPrediction(null)}
                  className="rounded-lg px-3 py-2 text-slate-500 hover:bg-slate-100"
                >
                  ✕
                </button>
              </div>

              <h3 className="mb-2 text-lg font-semibold text-blue-700">
                {selectedPrediction.disease || "Unknown"}
              </h3>

              <p className="mb-4 text-sm text-green-600">
                Confidence:{" "}
                {formatConfidence(selectedPrediction.confidence)}%
              </p>

              <p className="mb-4 text-sm text-slate-500">
                Date: {formatDate(selectedPrediction.date)}
              </p>

              <h4 className="mb-2 font-semibold text-slate-800">
                Uploaded Skin Image
              </h4>

              {selectedPrediction.image ? (
                <img
                  src={selectedPrediction.image}
                  alt="Uploaded skin"
                  className="mb-5 max-h-72 w-full rounded-xl bg-slate-100 object-contain"
                />
              ) : (
                <p className="mb-5 text-sm text-slate-400">
                  Image unavailable
                </p>
              )}

              {selectedPrediction.gradcam && (
                <>
                  <h4 className="mb-2 font-semibold text-slate-800">
                    Grad-CAM Visualization
                  </h4>

                  <img
                    src={selectedPrediction.gradcam}
                    alt="Grad-CAM heatmap"
                    className="max-h-72 w-full rounded-xl bg-slate-100 object-contain"
                  />
                </>
              )}

              <p className="mt-5 rounded-lg bg-amber-50 p-3 text-xs text-amber-800">
                This AI prediction is for informational and preliminary
                screening purposes only. It is not a medical diagnosis.
                Please consult a qualified dermatologist.
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
