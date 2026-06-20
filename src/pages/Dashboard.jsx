import React, { useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import StatCard from '../components/StatCard';
import { 
  ListTodo, 
  Clock, 
  Activity, 
  CheckCircle2, 
  CalendarDays, 
  Inbox 
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from 'recharts';

const Dashboard = () => {
  const { stats, fetchStats, loadingStats } = useTasks();

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  // Data mapping for Pie Chart
  const pieData = [
    { name: 'Pending', value: stats.pendingTasks, color: '#f59e0b' },
    { name: 'In Progress', value: stats.inProgressTasks, color: '#3b82f6' },
    { name: 'Completed', value: stats.completedTasks, color: '#10b981' }
  ].filter(item => item.value > 0);

  // Data mapping for Bar Chart
  const barData = [
    { name: 'Active', count: stats.pendingTasks + stats.inProgressTasks, fill: '#6366f1' },
    { name: 'Completed', count: stats.completedTasks, fill: '#10b981' }
  ];

  const hasTasks = stats.totalTasks > 0;

  return (
    <div className="space-y-6">
      {/* Page Description */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">
          Welcome to your Workspace
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Here is a summary of your schedules and progress metrics.
        </p>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid gap-5 grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Tasks"
          value={stats.totalTasks}
          icon={ListTodo}
          colorClass="primary"
          loading={loadingStats}
        />
        <StatCard
          title="Pending"
          value={stats.pendingTasks}
          icon={Clock}
          colorClass="amber"
          loading={loadingStats}
        />
        <StatCard
          title="In Progress"
          value={stats.inProgressTasks}
          icon={Activity}
          colorClass="blue"
          loading={loadingStats}
        />
        <StatCard
          title="Completed"
          value={stats.completedTasks}
          icon={CheckCircle2}
          colorClass="green"
          loading={loadingStats}
        />
      </div>

      {/* Charts Grid */}
      {loadingStats ? (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="glass-card p-6 h-80 animate-pulse"></div>
          <div className="glass-card p-6 h-80 animate-pulse"></div>
        </div>
      ) : hasTasks ? (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Status Pie Chart */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <h3 className="text-base font-bold text-slate-700 dark:text-slate-300 mb-4">
              Status Breakdown
            </h3>
            <div className="h-64 flex justify-center items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '12px', 
                      border: 'none', 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                    }} 
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Completion Bar Chart */}
          <div className="glass-card p-6 flex flex-col justify-between">
            <h3 className="text-base font-bold text-slate-700 dark:text-slate-300 mb-4">
              Task Completion Comparison
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} allowDecimals={false} />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ 
                      borderRadius: '12px', 
                      border: 'none', 
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
                    }}
                  />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]} maxBarSize={50}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ) : (
        /* Empty Dashboard State */
        <div className="glass-card flex flex-col items-center justify-center p-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500 mb-4">
            <Inbox size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">
            No statistics available yet
          </h3>
          <p className="max-w-xs text-sm text-slate-400 dark:text-slate-500 mt-1">
            Create tasks first to visualize your completion rates and priority distributions.
          </p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
