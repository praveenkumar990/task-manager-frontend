import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle 
} from 'lucide-react';
import { useTasks } from '../context/TaskContext';

const TaskCard = ({ task }) => {
  const { toggleTaskStatus, deleteTask } = useTasks();
  const navigate = useNavigate();

  // Color mappings for Priority badge
  const priorityColors = {
    Low: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30',
    Medium: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30',
    High: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30'
  };

  // Color mappings for Status badge
  const statusColors = {
    Pending: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/40 dark:text-slate-400 dark:border-slate-800',
    'In Progress': 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-900/30',
    Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30'
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = () => {
    if (task.status === 'Completed') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return new Date(task.dueDate) < today;
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task._id);
    }
  };

  return (
    <div className={`glass-card flex flex-col justify-between p-6 overflow-hidden border-t-4 ${
      task.status === 'Completed' 
        ? 'border-t-emerald-500' 
        : isOverdue() 
          ? 'border-t-rose-500' 
          : 'border-t-primary-500'
    }`}>
      {/* Upper Content */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          {/* Priority Badge */}
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${priorityColors[task.priority]}`}>
            {task.priority} Priority
          </span>
          {/* Status Badge */}
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusColors[task.status]}`}>
            {task.status}
          </span>
        </div>

        {/* Title */}
        <h3 className={`text-lg font-bold tracking-tight mb-2 truncate ${
          task.status === 'Completed' ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-slate-150'
        }`}>
          {task.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-500 dark:text-slate-450 line-clamp-3 mb-5">
          {task.description}
        </p>
      </div>

      {/* Footer Content */}
      <div className="border-t border-slate-100 dark:border-slate-800/60 pt-4 mt-auto">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between mb-4">
          {/* Dates */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500">
              <Calendar size={13} />
              <span>Created: {formatDate(task.createdAt)}</span>
            </div>
            <div className={`flex items-center gap-1.5 text-xs font-medium ${
              isOverdue() ? 'text-rose-600 dark:text-rose-400' : 'text-slate-500 dark:text-slate-400'
            }`}>
              {isOverdue() ? <AlertTriangle size={13} /> : <Clock size={13} />}
              <span>Due: {formatDate(task.dueDate)}</span>
              {isOverdue() && <span className="text-[10px] font-bold uppercase">(Overdue)</span>}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => toggleTaskStatus(task._id, task.status)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
              task.status === 'Completed'
                ? 'bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-350'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-900/20'
            }`}
            title={task.status === 'Completed' ? 'Mark Pending' : 'Mark Completed'}
          >
            <CheckCircle2 size={14} />
            {task.status === 'Completed' ? 'Completed' : 'Complete'}
          </button>

          <button
            onClick={() => navigate(`/tasks/edit/${task._id}`)}
            className="p-1.5 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800 rounded-lg transition-colors duration-150"
            title="Edit Task"
          >
            <Edit3 size={14} />
          </button>

          <button
            onClick={handleDelete}
            className="p-1.5 text-rose-500 hover:text-rose-700 dark:text-rose-450 dark:hover:text-rose-350 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/25 dark:hover:bg-rose-950/40 rounded-lg transition-colors duration-150"
            title="Delete Task"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
