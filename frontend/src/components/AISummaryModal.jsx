import React from "react";
import { X, Sparkles, HelpCircle, ListChecks } from "lucide-react";

export default function AISummaryModal({ isOpen, onClose, data, loading }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white w-full max-w-xl rounded-xl p-6 shadow-xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>
        <div className="flex items-center gap-2 text-indigo-600 mb-4">
          <Sparkles size={24} />
          <h2 className="text-xl font-bold">AI Note Insights</h2>
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-500">
            Generating AI summary & study material...
          </div>
        ) : data ? (
          <div className="space-y-6">
            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
              <h3 className="font-semibold text-indigo-900 mb-1 flex items-center gap-1.5">
                <Sparkles size={16} /> Summary
              </h3>
              <p className="text-gray-700 text-sm">{data.summary}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-1.5">
                <ListChecks size={18} className="text-green-600" /> Key Points
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                {data.keyPoints.map((kp, idx) => (
                  <li key={idx}>{kp}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-1.5">
                <HelpCircle size={18} className="text-amber-600" /> Revision
                Questions
              </h3>
              <ol className="list-decimal list-inside space-y-1.5 text-sm text-gray-700">
                {data.revisionQuestions.map((q, idx) => (
                  <li key={idx}>{q}</li>
                ))}
              </ol>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
