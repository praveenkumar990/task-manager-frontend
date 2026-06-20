import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import API from '../services/api';
import toast from 'react-hot-toast';
import { 
  ArrowLeft, 
  Save, 
  CheckSquare, 
  AlertCircle 
} from 'lucide-react';

const TaskForm = () => {
  const { createTask, updateTask } = useTasks();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending',
    priority: 'Medium',
    dueDate: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [fetchingTask, setFetchingTask] = useState(false);

  // Fetch task if in Edit Mode
  useEffect(() => {
    if (isEditMode) {
      const fetchTaskDetails = async () => {
        setFetchingTask(true);
        try {
          const res = await API.get(`/tasks/${id}`);
          if (res.data.success) {
            const task = res.data.data;
            setFormData({
              title: task.title,
              description: task.description,
              status: task.status,
              priority: task.priority,
              dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : ''
            });
          }
        } catch (err) {
          toast.error(err || 'Failed to load task details');
          navigate('/tasks');
        } finally {
          setFetchingTask(false);
        }
      };

      fetchTaskDetails();
    }
  }, [id, isEditMode, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { title, description, dueDate, status, priority } = formData;

    // Frontend validations
    if (!title || !description || !dueDate) {
      return toast.error('Please fill in all required fields');
    }

    if (title.trim().length < 5) {
      return toast.error('Title must be at least 5 characters');
    }

    if (description.trim().length < 20) {
      return toast.error('Description must be at least 20 characters');
    }

    // Due date check (cannot be in the past)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(dueDate);
    if (selectedDate < today) {
      return toast.error('Due date cannot be in the past');
    }

    setLoading(true);
    let success;
    if (isEditMode) {
      success = await updateTask(id, { title, description, dueDate, status, priority });
    } else {
      success = await createTask({ title, description, dueDate, status, priority });
    }
    setLoading(false);

    if (success) {
      navigate('/tasks');
    }
  };

  if (fetchingTask) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-primary-600"></div>
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading task details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/tasks')}
        className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-450 dark:hover:text-slate-200 transition-colors duration-200"
      >
        <ArrowLeft size={16} />
        Back to Task List
      </button>

      {/* Form Card */}
      <div className="glass-card p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-600 dark:bg-slate-850 dark:text-primary-400">
            <CheckSquare size={20} />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">
            {isEditMode ? 'Edit Task Details' : 'Create New Task'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-350 mb-1.5">
              Task Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Complete Chemistry Lab Report"
              className="input-field"
              required
            />
            <p className="text-[10.5px] text-slate-400 dark:text-slate-500 mt-1">
              Minimum 5 characters.
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-600 dark:text-slate-350 mb-1.5">
              Task Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Write a clear summary of what needs to be achieved in this task..."
              rows={4}
              className="input-field resize-none"
              required
            />
            <p className="text-[10.5px] text-slate-400 dark:text-slate-500 mt-1">
              Minimum 20 characters. Explain requirements and criteria.
            </p>
          </div>

          {/* Grid for Dropdowns & Due Date */}
          <div className="grid gap-4 sm:grid-cols-3">
            {/* Status */}
            <div>
              <label className="block text-sm font-semibold text-slate-600 dark:text-slate-350 mb-1.5">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="input-field"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Priority */}
            <div>
              <label className="block text-sm font-semibold text-slate-600 dark:text-slate-350 mb-1.5">
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="input-field"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            {/* Due Date */}
            <div>
              <label className="block text-sm font-semibold text-slate-600 dark:text-slate-350 mb-1.5">
                Due Date <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800/60 mt-6">
            <button
              type="button"
              onClick={() => navigate('/tasks')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center justify-center gap-1.5"
            >
              {loading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              ) : (
                <>
                  <Save size={18} />
                  <span>{isEditMode ? 'Update Task' : 'Save Task'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
