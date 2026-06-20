import React from 'react';
import { Menu, User, Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { useLocation } from 'react-router-dom';

const Navbar = ({ toggleSidebar }) => {
  const { user } = useAuth();
  const location = useLocation();

  // Dynamically set page title based on path
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/dashboard') return 'Dashboard';
    if (path === '/tasks') return 'My Tasks';
    if (path === '/tasks/add') return 'Add New Task';
    if (path.startsWith('/tasks/edit')) return 'Edit Task';
    return 'Task Portal';
  };

  const getTodayDate = () => {
    const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
    return new Date().toLocaleDateString('en-US', options);
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/80">
      {/* Left side: Hamburger (mobile) + Page Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200 lg:hidden"
          aria-label="Toggle Navigation Menu"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-lg font-bold text-slate-900 dark:text-slate-50">
            {getPageTitle()}
          </h1>
          <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:flex sm:items-center sm:gap-1.5 mt-0.5">
            <Calendar size={12} />
            {getTodayDate()}
          </p>
        </div>
      </div>

      {/* Right side: Theme Toggle & User Info */}
      <div className="flex items-center gap-4">
        <ThemeToggle />

        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />

        <div className="flex items-center gap-2.5">
          <div className="hidden text-right sm:block">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              {user?.name}
            </p>
            <p className="text-[10px] text-slate-400 dark:text-slate-500">
              Workspace Owner
            </p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-350">
            <User size={18} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
