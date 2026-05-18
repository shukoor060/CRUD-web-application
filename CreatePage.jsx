import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TASK_STATUSES } from '../services/api.js';

const EMPTY = {
  title: '',
  description: '',
  status: 'pending',
  dueDate: '',
};

// Convert an ISO date string from the API to the yyyy-mm-dd value an
// <input type="date"> expects.
function toDateInput(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export default function TaskForm({ initialValues, submitLabel, onSubmit }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (initialValues) {
      setValues({
        title: initialValues.title || '',
        description: initialValues.description || '',
        status: initialValues.status || 'pending',
        dueDate: toDateInput(initialValues.dueDate),
      });
    }
  }, [initialValues]);

  const handleChange = (field) => (e) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    setErrors({});
    setSubmitting(true);
    try {
      const payload = {
        title: values.title.trim(),
        description: values.description.trim(),
        status: values.status,
        dueDate: values.dueDate ? values.dueDate : null,
      };
      await onSubmit(payload);
    } catch (err) {
      if (err && err.fields) setErrors(err.fields);
      setFormError(err?.message || 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = (field) =>
    `w-full px-3 py-2 rounded-md border bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
      errors[field]
        ? 'border-red-500'
        : 'border-slate-300 dark:border-slate-700'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {formError && (
        <div className="rounded-md border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-200 px-3 py-2 text-sm">
          {formError}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="title">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={handleChange('title')}
          className={fieldClass('title')}
          maxLength={120}
          required
        />
        {errors.title && (
          <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.title}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          value={values.description}
          onChange={handleChange('description')}
          rows={4}
          maxLength={1000}
          className={fieldClass('description')}
        />
        {errors.description && (
          <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.description}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="status">
            Status
          </label>
          <select
            id="status"
            value={values.status}
            onChange={handleChange('status')}
            className={fieldClass('status')}
          >
            {TASK_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.status && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.status}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="dueDate">
            Due date
          </label>
          <input
            id="dueDate"
            type="date"
            value={values.dueDate}
            onChange={handleChange('dueDate')}
            className={fieldClass('dueDate')}
          />
          {errors.dueDate && (
            <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.dueDate}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="px-4 py-2 rounded-md border border-slate-300 dark:border-slate-700 text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          disabled={submitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
          disabled={submitting}
        >
          {submitting ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
