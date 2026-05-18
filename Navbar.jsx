import { Link } from 'react-router-dom';

export default function EmptyState({ filtered = false }) {
  return (
    <div className="text-center py-16 border border-dashed border-slate-300 dark:border-slate-700 rounded-xl">
      <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 grid place-items-center mb-4 text-2xl">
        📭
      </div>
      <h2 className="text-lg font-semibold mb-1">
        {filtered ? 'No tasks match your filters' : 'No tasks yet'}
      </h2>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
        {filtered
          ? 'Try clearing the search or selecting a different status.'
          : 'Create your first task to get started.'}
      </p>
      {!filtered && (
        <Link
          to="/create"
          className="inline-flex items-center px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition"
        >
          + New Task
        </Link>
      )}
    </div>
  );
}
