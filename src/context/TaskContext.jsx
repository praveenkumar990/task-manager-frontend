import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import API from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    totalTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0
  });
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [loadingStats, setLoadingStats] = useState(false);

  // Filter state
  const [filters, setFiltersState] = useState({
    q: '',
    status: '',
    priority: '',
    sort: 'createdAt',
    order: 'desc',
    page: 1,
    limit: 6
  });

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalTasks: 0
  });

  const setFilters = (newFilters) => {
    setFiltersState((prev) => ({ ...prev, ...newFilters }));
  };

  // Fetch all tasks with filters
  const fetchTasks = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoadingTasks(true);
    try {
      const params = {};
      if (filters.q) params.q = filters.q;
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      if (filters.sort) params.sort = filters.sort;
      if (filters.order) params.order = filters.order;
      if (filters.page) params.page = filters.page;
      if (filters.limit) params.limit = filters.limit;

      const res = await API.get('/tasks', { params });
      if (res.data.success) {
        setTasks(res.data.tasks);
        setPagination({
          currentPage: res.data.currentPage,
          totalPages: res.data.totalPages,
          totalTasks: res.data.totalTasks
        });
      }
    } catch (err) {
      toast.error(err || 'Failed to fetch tasks');
    } finally {
      setLoadingTasks(false);
    }
  }, [filters, isAuthenticated]);

  // Fetch Dashboard Stats
  const fetchStats = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoadingStats(true);
    try {
      const res = await API.get('/tasks/stats');
      if (res.data.success) {
        setStats({
          totalTasks: res.data.totalTasks,
          pendingTasks: res.data.pendingTasks,
          inProgressTasks: res.data.inProgressTasks,
          completedTasks: res.data.completedTasks
        });
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    } finally {
      setLoadingStats(false);
    }
  }, [isAuthenticated]);

  // Fetch tasks when filters or auth state changes
  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
    } else {
      setTasks([]);
      setStats({
        totalTasks: 0,
        pendingTasks: 0,
        inProgressTasks: 0,
        completedTasks: 0
      });
    }
  }, [fetchTasks, isAuthenticated]);

  // Create task
  const createTask = async (taskData) => {
    try {
      const res = await API.post('/tasks', taskData);
      if (res.data.success) {
        toast.success('Task created successfully');
        fetchTasks();
        fetchStats();
        return true;
      }
    } catch (err) {
      toast.error(err || 'Failed to create task');
      return false;
    }
  };

  // Update task
  const updateTask = async (id, taskData) => {
    try {
      const res = await API.put(`/tasks/${id}`, taskData);
      if (res.data.success) {
        toast.success('Task updated successfully');
        fetchTasks();
        fetchStats();
        return true;
      }
    } catch (err) {
      toast.error(err || 'Failed to update task');
      return false;
    }
  };

  // Toggle status shortcut (e.g. Mark Complete)
  const toggleTaskStatus = async (id, currentStatus) => {
    const nextStatus = currentStatus === 'Completed' ? 'Pending' : 'Completed';
    try {
      const res = await API.put(`/tasks/${id}`, { status: nextStatus });
      if (res.data.success) {
        toast.success(`Task marked as ${nextStatus}`);
        fetchTasks();
        fetchStats();
        return true;
      }
    } catch (err) {
      toast.error(err || 'Failed to update status');
      return false;
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      const res = await API.delete(`/tasks/${id}`);
      if (res.data.success) {
        toast.success('Task deleted successfully');
        fetchTasks();
        fetchStats();
        return true;
      }
    } catch (err) {
      toast.error(err || 'Failed to delete task');
      return false;
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,
        loadingTasks,
        loadingStats,
        filters,
        pagination,
        setFilters,
        fetchTasks,
        fetchStats,
        createTask,
        updateTask,
        toggleTaskStatus,
        deleteTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
