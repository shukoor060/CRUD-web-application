import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';

function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function TaskTable({ tasks, onDelete }) {
  return (
    <>
      {/* Desktop table */}
      <div className="hidden md:block overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-900">
            <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Due</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-950">
            {tasks.map((t) => (
              <tr key={t._id} className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-900 dark:text-slate-100">{t.title}</div>
                  {t.description && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                      {t.description}
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={t.status} />
                </td>
                <td className="px-4 py-3 text-sm">{formatDate(t.dueDate)}</td>
                <td className="px-4 py-3 text-sm text-slate-500 dark:text-slate-400">
                  {formatDate(t.createdAt)}
                </td>
                <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                  <Link
                    to={`/edit/${t._id}`}
                    className="inline-flex items-center px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => onDelete(t)}
                    className="inline-flex items-center px-3 py-1.5 rounded-md text-sm text-white bg-red-600 hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <ul className="md:hidden space-y-3">
        {tasks.map((t) => (
          <li
            key={t._id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="font-semibold">{t.title}</h3>
              <StatusBadge status={t.status} />
            </div>
            {t.description && (
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-3 line-clamp-2">
                {t.description}
              </p>
            )}
            <div className="text-xs text-slate-500 dark:text-slate-400 mb-3 flex gap-4">
              <span>Due: {formatDate(t.dueDate)}</span>
              <span>Created: {formatDate(t.createdAt)}</span>
            </div>
            <div className="flex gap-2">
              <Link
                to={`/edit/${t._id}`}
                className="flex-1 text-center px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                Edit
              </Link>
              <button
                type="button"
                onClick={() => onDelete(t)}
                className="flex-1 px-3 py-1.5 rounded-md text-sm text-white bg-red-600 hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
