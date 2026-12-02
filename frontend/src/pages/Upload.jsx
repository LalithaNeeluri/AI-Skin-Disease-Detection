
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  UploadCloud,
  Image as ImageIcon,
  X,
  ArrowRight,
  ShieldCheck,
  FileImage,
} from "lucide-react";

export default function Upload() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");

  const handleImage = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Image size must be less than 10 MB.");
      return;
    }

    setError("");
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);
    setImage(null);
    setPreview(null);
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#F5F8F8] px-5 py-14">
      <div className="mx-auto max-w-5xl">

        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Skin AI Workspace
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">
            Skin Image Analysis
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600 leading-7">
            Upload a skin image to explore the AI-powered image
            classification workflow.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">

          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">

              <div className="mb-7">
                <h2 className="text-xl font-semibold text-slate-900">
                  Upload Image
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Select a clear skin image from your device.
                </p>
              </div>

              {!preview ? (
                <label className="flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-teal-300 bg-[#F5FAF9] p-8 text-center transition hover:border-teal-600 hover:bg-teal-50">
                  <div className="rounded-2xl bg-white p-4 text-teal-800 shadow-sm">
                    <UploadCloud size={34} />
                  </div>

                  <h3 className="mt-5 font-semibold text-slate-800">
                    Drag and drop your image
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    or click to browse files
                  </p>

                  <span className="mt-5 rounded-lg bg-teal-800 px-6 py-3 text-sm font-semibold text-white">
                    Choose Image
                  </span>

                  <p className="mt-4 text-xs text-slate-400">
                    JPG, JPEG or PNG · Maximum 10 MB
                  </p>

                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/jpg"
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>
              ) : (
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <div className="flex items-center justify-between border-b border-slate-100 p-4">
                    <div className="flex items-center gap-3">
                      <FileImage className="text-teal-700" />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          Selected Image
                        </p>
                        <p className="text-xs text-slate-500">
                          {(image.size / (1024 * 1024)).toFixed(2)} MB
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={removeImage}
                      className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                      aria-label="Remove image"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="flex min-h-72 items-center justify-center bg-slate-50 p-4">
                    <img
                      src={preview}
                      alt="Selected skin image preview"
                      className="max-h-80 max-w-full rounded-lg object-contain"
                    />
                  </div>

                  <div className="bg-teal-50 px-4 py-3 text-sm font-medium text-teal-800">
                    Image selected successfully.
                  </div>
                </div>
              )}

              {error && (
                <p className="mt-4 text-sm text-red-600">{error}</p>
              )}

              <div className="mt-7">
                <button
                  disabled={!image}
                  onClick={() => alert("Backend connection will be added in the next step.")}
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-teal-800 px-6 py-4 text-sm font-semibold text-white transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  Continue to Analysis
                  <ArrowRight size={18} />
                </button>
                <p className="mt-3 text-center text-xs text-slate-400">
                  Prediction will be enabled after backend integration.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-teal-50 p-3 text-teal-800">
                  <ImageIcon size={23} />
                </div>
                <h2 className="font-semibold text-slate-900">
                  Image Guidelines
                </h2>
              </div>

              <ul className="mt-6 space-y-5 text-sm leading-6 text-slate-600">
                <li>• Use a clear, well-focused skin image.</li>
                <li>• Ensure sufficient lighting.</li>
                <li>• Avoid blurry or heavily filtered images.</li>
                <li>• Keep the affected skin area visible.</li>
                <li>• Upload JPG, JPEG or PNG files.</li>
              </ul>

              <div className="mt-8 rounded-xl bg-[#F3F8F7] p-5">
                <ShieldCheck className="text-teal-800" size={25} />
                <h3 className="mt-3 font-semibold text-slate-800">
                  Research Disclaimer
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  This academic prototype is designed for research
                  and educational purposes. It does not provide a
                  medical diagnosis.
                </p>
              </div>
            </div>
          </div>

        </div>

        <div className="mt-8 text-center">
          <Link to="/home" className="text-sm font-medium text-teal-800 hover:underline">
            Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}
