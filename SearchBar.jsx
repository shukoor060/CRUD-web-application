import { useEffect } from 'react';

const STYLES = {
  success:
    'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200',
  error:
    'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-200',
};

export default function FlashMessage({ type = 'success', message, onDismiss, autoDismissMs = 3000 }) {
  useEffect(() => {
    if (!message || !autoDismissMs) return undefined;
    const t = setTimeout(() => onDismiss?.(), autoDismissMs);
    return () => clearTimeout(t);
  }, [message, autoDismissMs, onDismiss]);

  if (!message) return null;

  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-md border px-3 py-2 text-sm mb-4 ${STYLES[type] || STYLES.success}`}
    >
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className="text-current opacity-70 hover:opacity-100"
      >
        ×
      </button>
    </div>
  );
}
