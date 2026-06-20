import React from 'react';

const StatCard = ({ title, value, icon: Icon, colorClass = 'primary', loading }) => {
  if (loading) {
    return (
      <div className="glass-card p-6 animate-pulse">
        <div className="flex justify-between items-center">
          <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded"></div>
          <div className="h-10 w-10 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
        </div>
        <div className="mt-4 h-8 w-16 bg-slate-200 dark:bg-slate-800 rounded"></div>
      </div>
    );
  }

  // Pre-configured light/dark color mappings for card icons
  const colorVariants = {
    primary: 'from-primary-500/10 to-indigo-500/10 text-primary-600 dark:text-primary-400 border-primary-500/20',
    amber: 'from-amber-500/10 to-orange-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20',
    blue: 'from-blue-500/10 to-cyan-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    green: 'from-emerald-500/10 to-teal-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20'
  };

  const bgGradient = colorVariants[colorClass] || colorVariants.primary;

  return (
    <div className="glass-card p-6 hover:translate-y-[-2px]">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
          {title}
        </span>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr ${bgGradient} border`}>
          <Icon size={20} />
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
          {value}
        </h3>
      </div>
    </div>
  );
};

export default StatCard;
