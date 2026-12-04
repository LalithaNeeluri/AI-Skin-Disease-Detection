
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BrainCircuit,
  Target,
  Activity,
  BarChart3,
  TrendingUp,
  Info,
  ShieldCheck,
} from "lucide-react";

const metrics = [
  {
    title: "Accuracy",
    value: "—",
    description: "Overall correct predictions",
    icon: Target,
  },
  {
    title: "Precision",
    value: "—",
    description: "Correct positive predictions",
    icon: ShieldCheck,
  },
  {
    title: "Recall",
    value: "—",
    description: "Actual positives identified",
    icon: Activity,
  },
  {
    title: "F1-Score",
    value: "—",
    description: "Balance of precision and recall",
    icon: TrendingUp,
  },
];

export default function ModelEvaluation() {
  return (
    <div className="min-h-screen bg-[#F5F8F8] px-5 py-12">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-9">
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 text-sm text-teal-700 font-medium mb-6 hover:text-teal-900"
          >
            <ArrowLeft size={17} />
            Back to Upload
          </Link>

          <p className="text-sm font-semibold tracking-wider text-teal-700 mb-3">
            SKIN AI / MODEL PERFORMANCE
          </p>

          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Model Evaluation
          </h1>

          <p className="text-slate-500 mt-3 max-w-2xl">
            Evaluate the performance of the MobileNetV2 skin disease
            classification model using standard machine learning metrics.
          </p>
        </div>

        {/* Model Information */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-7 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">

            <div className="flex items-center gap-4">
              <div className="p-3 bg-teal-50 rounded-xl">
                <BrainCircuit size={27} className="text-teal-700" />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  MobileNetV2
                </h2>
                <p className="text-sm text-slate-500">
                  Transfer Learning · Image Classification
                </p>
              </div>
            </div>

            <span className="text-sm bg-amber-50 text-amber-700 px-4 py-2 rounded-full font-medium w-fit">
              Evaluation pending
            </span>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="mb-7">
          <h2 className="text-xl font-bold text-slate-900 mb-5">
            Performance Metrics
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <div
                  key={metric.title}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-medium text-slate-500">
                      {metric.title}
                    </p>

                    <div className="p-2 bg-teal-50 rounded-lg">
                      <Icon size={21} className="text-teal-700" />
                    </div>
                  </div>

                  <h3 className="text-3xl font-bold text-slate-900 mt-5">
                    {metric.value}
                  </h3>

                  <p className="text-xs text-slate-500 mt-2">
                    {metric.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Training Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-7">

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <TrendingUp className="text-teal-700" size={23} />

              <div>
                <h2 className="font-semibold text-slate-900">
                  Training vs Validation Accuracy
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Accuracy across training epochs
                </p>
              </div>
            </div>

            <div className="h-52 flex flex-col items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-300 text-center p-5">
              <BarChart3 size={36} className="text-slate-400 mb-3" />
              <p className="text-sm font-medium text-slate-700">
                Accuracy chart will appear here
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Waiting for actual training history.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <Activity className="text-purple-700" size={23} />

              <div>
                <h2 className="font-semibold text-slate-900">
                  Training vs Validation Loss
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Loss across training epochs
                </p>
              </div>
            </div>

            <div className="h-52 flex flex-col items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-300 text-center p-5">
              <TrendingUp size={36} className="text-slate-400 mb-3" />
              <p className="text-sm font-medium text-slate-700">
                Loss chart will appear here
              </p>
              <p className="text-xs text-slate-500 mt-2">
                Waiting for actual training history.
              </p>
            </div>
          </div>
        </div>

        {/* Confusion Matrix */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm mb-7">

          <h2 className="text-xl font-bold text-slate-900 mb-2">
            Confusion Matrix
          </h2>

          <p className="text-sm text-slate-500 mb-6">
            Compare actual disease classes with model-predicted classes.
          </p>

          <div className="min-h-48 bg-slate-50 border border-dashed border-slate-300 rounded-xl flex flex-col items-center justify-center text-center p-6">
            <BarChart3 size={40} className="text-teal-600 mb-3" />

            <h3 className="font-semibold text-slate-800">
              Confusion Matrix Not Available
            </h3>

            <p className="text-sm text-slate-500 mt-2 max-w-md">
              The confusion matrix will be generated after evaluating
              the trained model on the test dataset.
            </p>
          </div>
        </div>

        {/* Evaluation Information */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <Info className="text-blue-700 mt-1 shrink-0" size={21} />

            <div>
              <h3 className="font-semibold text-blue-900">
                About Model Evaluation
              </h3>

              <p className="text-sm text-blue-800 leading-6 mt-2">
                Accuracy measures overall correct predictions.
                Precision measures the correctness of positive predictions.
                Recall measures how many actual positive cases are identified.
                F1-score provides a balance between precision and recall.
              </p>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-xs text-slate-500 mt-8">
          Skin AI · MobileNetV2 · Explainable Artificial Intelligence
        </p>

      </div>
    </div>
  );
}
