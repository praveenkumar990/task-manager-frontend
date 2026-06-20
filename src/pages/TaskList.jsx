import React, { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Plus, 
  ArrowUpDown, 
  Inbox, 
  ChevronLeft, 
  ChevronRight,
  FilterX
} from 'lucide-react';

const TaskList = () => {
  const { 
    tasks, 
    loadingTasks, 
    filters, 
    pagination, 
    setFilters 
  } = useTasks();

  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState(filters.q || '');

  // Sync search input with global filter state if changed externally
  useEffect(() => {
    setSearchInput(filters.q || '');
  }, [filters.q]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setFilters({ q: searchInput, page: 1 });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ [name]: value, page: 1 });
  };

  const handleSortChange = (e) => {
    setFilters({ sort: e.target.value, page: 1 });
  };

  const toggleSortOrder = () => {
    const nextOrder = filters.order === 'asc' ? 'desc' : 'asc';
    setFilters({ order: nextOrder, page: 1 });
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages) {
      setFilters({ page: newPage });
    }
  };

  const handleClearFilters = () => {
    setSearchInput('');
    setFilters({
      q: '',
      status: '',
      priority: '',
      sort: 'createdAt',
      order: 'desc',
      page: 1
    });
  };

  return (
    <div className="space-y-6">
      {/* List Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">
            Task Workspace
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            View, search, filter, and track all your scheduled items.
          </p>
        </div>
        <button
          onClick={() => navigate('/tasks/add')}
          className="btn-primary flex items-center justify-center gap-1.5 self-start sm:self-auto"
        >
          <Plus size={18} />
          <span>New Task</span>
        </button>
      </div>

      {/* Control Bar (Search, Filters, Sort) */}
      <div className="glass-card p-5 space-y-4">
        {/* Row 1: Search Form + Sort Toggle */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search size={18} />
              </span>
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search by title or description..."
                className="input-field pl-9"
              />
            </div>
            <button type="submit" className="btn-primary py-2 px-4 shadow-none">
              Search
            </button>
          </form>

          {/* Sort & Order Controls */}
          <div className="flex items-center gap-2">
            <select
              value={filters.sort}
              onChange={handleSortChange}
              className="input-field py-2.5 max-w-[160px] md:max-w-none"
            >
              <option value="createdAt">Date Created</option>
              <option value="dueDate">Due Date</option>
            </select>

            <button
              onClick={toggleSortOrder}
              className="p-2.5 rounded-xl border border-slate-200 bg-white/50 hover:bg-white text-slate-500 dark:border-slate-850 dark:bg-slate-950/40 dark:hover:bg-slate-950 hover:scale-105 active:scale-95 transition-all duration-200"
              title={`Sort ${filters.order === 'asc' ? 'Ascending' : 'Descending'}`}
            >
              <ArrowUpDown size={18} className={`transition-transform duration-200 ${
                filters.order === 'asc' ? 'rotate-180' : ''
              }`} />
            </button>
          </div>
        </div>

        {/* Row 2: Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800/60">
          <div className="flex flex-wrap items-center gap-3">
            {/* Status Filter */}
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-450 uppercase tracking-wider">
                Status:
              </label>
              <select
                name="status"
                value={filters.status}
                onChange={handleFilterChange}
                className="input-field py-1.5 px-3 text-sm max-w-[130px] rounded-lg"
              >
                <option value="">All</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-450 uppercase tracking-wider">
                Priority:
              </label>
              <select
                name="priority"
                value={filters.priority}
                onChange={handleFilterChange}
                className="input-field py-1.5 px-3 text-sm max-w-[130px] rounded-lg"
              >
                <option value="">All</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          {/* Clear Filters Option */}
          {(filters.q || filters.status || filters.priority || filters.sort !== 'createdAt' || filters.order !== 'desc') && (
            <button
              onClick={handleClearFilters}
              className="flex items-center gap-1.5 text-xs font-semibold text-rose-500 hover:text-rose-600 transition-colors"
            >
              <FilterX size={14} />
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Task Cards Section */}
      {loadingTasks ? (
        <LoadingSkeleton count={6} />
      ) : tasks.length > 0 ? (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))}
          </div>

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800/80 pt-6 mt-4">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                Page <span className="font-semibold text-slate-700 dark:text-slate-350">{pagination.currentPage}</span> of{' '}
                <span className="font-semibold text-slate-700 dark:text-slate-350">{pagination.totalPages}</span>
              </span>
              
              <div className="flex gap-2">
                <button
                  onClick={() => handlePageChange(pagination.currentPage - 1)}
                  disabled={pagination.currentPage === 1}
                  className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-transparent dark:border-slate-800 dark:hover:bg-slate-850 dark:disabled:hover:bg-transparent transition-colors duration-200"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => handlePageChange(pagination.currentPage + 1)}
                  disabled={pagination.currentPage === pagination.totalPages}
                  className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-transparent dark:border-slate-800 dark:hover:bg-slate-850 dark:disabled:hover:bg-transparent transition-colors duration-200"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        /* Empty State */
        <div className="glass-card flex flex-col items-center justify-center p-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-450 dark:bg-slate-850 dark:text-slate-500 mb-4">
            <Inbox size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">
            No tasks found
          </h3>
          <p className="max-w-xs text-sm text-slate-400 dark:text-slate-500 mt-1 mb-6">
            Try resetting your search query or filters, or create a brand new task.
          </p>
          <button onClick={() => navigate('/tasks/add')} className="btn-primary">
            Create a Task
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskList;
