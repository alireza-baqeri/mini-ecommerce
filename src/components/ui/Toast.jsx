import { FiCheckCircle, FiInfo, FiXCircle } from "react-icons/fi";

const toneMap = {
  success: {
    icon: FiCheckCircle,
    className: "border-emerald-200 bg-emerald-50 text-emerald-800",
  },
  error: {
    icon: FiXCircle,
    className: "border-red-200 bg-red-50 text-red-800",
  },
  info: {
    icon: FiInfo,
    className: "border-slate-200 bg-white text-slate-800",
  },
};

function Toast({ toast, onClose }) {
  if (!toast) return null;

  const tone = toneMap[toast.type] || toneMap.info;
  const Icon = tone.icon;

  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50">
      <div
        className={`pointer-events-auto flex items-center gap-3 rounded-xl border px-4 py-3 shadow-lg ${tone.className}`}
        role="status"
        aria-live="polite"
      >
        <Icon className="text-lg" />
        <p className="text-sm font-medium">{toast.message}</p>
        <button
          type="button"
          onClick={onClose}
          className="ml-2 rounded-md px-2 py-1 text-xs font-semibold hover:bg-black/5"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Toast;
