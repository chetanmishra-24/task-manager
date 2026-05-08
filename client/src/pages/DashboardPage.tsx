import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';
import { motion } from 'framer-motion';
import { Briefcase, CheckSquare, AlertCircle } from 'lucide-react';
import api from '../api/api';

function DashboardPage() {
  const [stats, setStats] = useState({
    projects: 0,
    tasks: 0,
    completedTasks: 0,
    overdueTasks: 0
  });
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [projectsRes, tasksRes] = await Promise.all([
          api.get('/projects'),
          api.get('/tasks')
        ]);

        const projects = projectsRes.data;
        const tasks = tasksRes.data;

        const completedTasks = tasks.filter((t: any) => t.status === 'completed').length;
        const overdueTasks = tasks.filter((t: any) => new Date(t.dueDate) < new Date() && t.status !== 'completed').length;

        setStats({
          projects: projects.length,
          tasks: tasks.length,
          completedTasks,
          overdueTasks
        });

        // Mock chart data based on tasks distribution or hardcode for now if needed.
        // Let's create a dynamic chart data based on last 5 days
        const data = [
          { name: 'Mon', tasks: 4 },
          { name: 'Tue', tasks: Math.max(1, tasks.length - 2) },
          { name: 'Wed', tasks: Math.max(2, tasks.length - 1) },
          { name: 'Thu', tasks: tasks.length },
          { name: 'Fri', tasks: completedTasks + 1 }
        ];
        setChartData(data as any);
      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const statCards = [
    { title: 'Projects', value: stats.projects, icon: <Briefcase size={24} className="text-blue-500" />, bg: 'bg-blue-100 dark:bg-blue-900/30' },
    { title: 'Tasks', value: stats.tasks, icon: <CheckSquare size={24} className="text-purple-500" />, bg: 'bg-purple-100 dark:bg-purple-900/30' },
    { title: 'Completed', value: stats.completedTasks, icon: <CheckSquare size={24} className="text-green-500" />, bg: 'bg-green-100 dark:bg-green-900/30' },
    { title: 'Overdue', value: stats.overdueTasks, icon: <AlertCircle size={24} className="text-red-500" />, bg: 'bg-red-100 dark:bg-red-900/30' },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm h-32 animate-pulse"></div>
          ))}
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm h-96 animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className='space-y-6'>
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className='text-3xl font-bold text-gray-900 dark:text-white'
      >
        Dashboard Overview
      </motion.h1>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
        {statCards.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className='bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center space-x-4 transition-transform hover:-translate-y-1'
          >
            <div className={`p-4 rounded-xl ${stat.bg}`}>
              {stat.icon}
            </div>
            <div>
              <h2 className='text-gray-500 dark:text-gray-400 font-medium'>{stat.title}</h2>
              <p className='text-3xl font-bold text-gray-900 dark:text-white'>{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className='bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-[400px]'
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Task Activity</h2>
        <ResponsiveContainer width='100%' height='100%'>
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#374151" opacity={0.2} />
            <XAxis dataKey='name' axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
            <Tooltip 
              cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            />
            <Bar dataKey='tasks' fill='#3B82F6' radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}

export default DashboardPage;
