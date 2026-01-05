import { Plus, Clock, TrendingUp, Target, CheckCircle2, ListTodo, Paperclip, X, Bell } from 'lucide-react';
import { Task, TaskClass } from '../types';
import { useState } from 'react';
import { NotificationBell } from './NotificationBell';
import { TaskListModal } from './TaskListModal';

interface DashboardProps {
  tasks: Task[];
  classes: TaskClass[];
  onTaskClick: (taskId: number) => void;
  onAddTask: () => void;
  currentUser: string;
}

export function Dashboard({ tasks, classes, onTaskClick, onAddTask, currentUser }: DashboardProps) {
  const [selectedScenery, setSelectedScenery] = useState(0);
  const [showTaskModal, setShowTaskModal] = useState<'completed' | 'pending' | null>(null);
  const [selectedClassTasks, setSelectedClassTasks] = useState<{ class: TaskClass; tasks: Task[] } | null>(null);
  
  const sceneryImages = [
    {
      url: 'https://images.unsplash.com/photo-1597434429739-2574d7e06807?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBsYW5kc2NhcGUlMjBtb3VudGFpbnxlbnwxfHx8fDE3NjYzNjMzMDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Mountain'
    },
    {
      url: 'https://images.unsplash.com/photo-1598399929533-847def01aa41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMGJlYWNoJTIwc3Vuc2V0fGVufDF8fHx8MTc2NjI5ODMzNHww&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Beach'
    },
    {
      url: 'https://images.unsplash.com/photo-1656783208368-a7d176736535?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjB0cmVlcyUyMG5hdHVyZXxlbnwxfHx8fDE3NjYzNzg5MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Forest'
    },
    {
      url: 'https://images.unsplash.com/photo-1513563326940-e76e4641069e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwc2t5bGluZSUyMG5pZ2h0fGVufDF8fHx8MTc2NjMyMTI1MHww&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'City'
    }
  ];

  const currentDate = new Date();
  const dateString = currentDate.toLocaleDateString('en-US', { 
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Get upcoming tasks (not completed)
  const upcomingTasks = tasks.filter(t => t.status !== 'completed').slice(0, 3);
  const completedTasks = tasks.filter(t => t.status === 'completed');
  const pendingTasks = tasks.filter(t => t.status !== 'completed');
  
  // Calculate task completion percentage
  const completedCount = completedTasks.length;
  const totalCount = tasks.length;
  const completionPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  // Get tasks grouped by class for task indicators
  const tasksByClass = tasks.filter(t => t.status !== 'completed').reduce((acc, task) => {
    const existing = acc.find(item => item.classId === task.classId);
    if (existing) {
      existing.tasks.push(task);
    } else {
      const taskClass = classes.find(c => c.id === task.classId);
      if (taskClass) {
        acc.push({ classId: task.classId, class: taskClass, tasks: [task] });
      }
    }
    return acc;
  }, [] as { classId: number; class: TaskClass; tasks: Task[] }[]);

  return (
    <div className="flex-1 bg-[var(--tomo-gray-bg)] dark:bg-[var(--tomo-gray-bg)] min-h-screen p-6 smooth-transition">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with Notification Bell */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold text-[var(--tomo-text)] dark:text-[var(--tomo-text)] mb-2">
              Welcome back, {currentUser}! 👋
            </h1>
            <p className="text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">
              {dateString}
            </p>
          </div>
          <NotificationBell tasks={tasks} classes={classes} onTaskClick={onTaskClick} />
        </div>

        {/* Stats Cards Row - Clickable */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <button
            onClick={() => setShowTaskModal(null)}
            className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 text-left hover-lift group animate-fade-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#0EA5E9] to-[#0284C7] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Target className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-4xl font-bold text-[var(--tomo-text)] dark:text-[var(--tomo-text)] mb-1">{tasks.length}</p>
                <p className="text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">Total Tasks</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setShowTaskModal('completed')}
            className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 text-left hover-lift group animate-fade-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10"
            style={{ animationDelay: '0.1s' }}
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#9EDA39] to-[#84CC16] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-4xl font-bold text-[var(--tomo-text)] dark:text-[var(--tomo-text)] mb-1">{completedCount}</p>
                <p className="text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">Completed ✨</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setShowTaskModal('pending')}
            className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 text-left hover-lift group animate-fade-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#F59E0B] to-[#EF4444] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className="text-4xl font-bold text-[var(--tomo-text)] dark:text-[var(--tomo-text)] mb-1">{upcomingTasks.length}</p>
                <p className="text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">Pending 🔔</p>
              </div>
            </div>
          </button>
        </div>

        {/* Task Modal - Completed or Pending */}
        {showTaskModal && (
          <div className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center p-4 z-50 backdrop-blur-sm animate-fade-in">
            <div className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-3xl p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  {showTaskModal === 'completed' ? (
                    <>
                      <div className="w-12 h-12 bg-[#9EDA39]/10 dark:bg-[#9EDA39]/20 rounded-xl flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6 text-[#9EDA39]" />
                      </div>
                      <div>
                        <h2 className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-bold">Completed Tasks</h2>
                        <p className="text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">{completedTasks.length} task{completedTasks.length !== 1 ? 's' : ''} completed</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-12 h-12 bg-[#F59E0B]/10 dark:bg-[#F59E0B]/20 rounded-xl flex items-center justify-center">
                        <Clock className="w-6 h-6 text-[#F59E0B]" />
                      </div>
                      <div>
                        <h2 className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-bold">Pending Tasks</h2>
                        <p className="text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">{pendingTasks.length} task{pendingTasks.length !== 1 ? 's' : ''} pending</p>
                      </div>
                    </>
                  )}
                </div>
                <button
                  onClick={() => setShowTaskModal(null)}
                  className="p-2 hover:bg-[var(--tomo-gray-bg)] dark:hover:bg-[var(--tomo-gray-light)] rounded-lg transition-all"
                >
                  <X className="w-5 h-5 text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]" />
                </button>
              </div>

              <div className="space-y-3">
                {showTaskModal === 'completed' ? (
                  completedTasks.length > 0 ? (
                    completedTasks.map((task, index) => {
                      const taskClass = classes.find(c => c.id === task.classId);
                      return (
                        <button
                          key={task.id}
                          onClick={() => {
                            setShowTaskModal(null);
                            onTaskClick(task.id);
                          }}
                          className="w-full bg-gradient-to-r from-[#9EDA39]/5 to-transparent dark:from-[#9EDA39]/10 dark:to-transparent border border-[#9EDA39]/30 dark:border-[#9EDA39]/20 rounded-xl p-5 text-left hover:border-[#9EDA39] hover:shadow-lg dark:hover:shadow-[#9EDA39]/20 transition-all group stagger-item"
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          <div className="flex items-start gap-4">
                            {taskClass && (
                              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shadow-md" style={{ backgroundColor: `${taskClass.color}20` }}>
                                {taskClass.icon}
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-semibold mb-1 line-through opacity-70">
                                {task.title}
                              </p>
                              <div className="flex items-center gap-2 flex-wrap mb-2">
                                <span className="text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] bg-[var(--tomo-gray-bg)] dark:bg-[var(--tomo-gray-light)] px-2 py-1 rounded-full">{taskClass?.name}</span>
                                <span className="text-xs text-[#9EDA39] font-semibold">✅ Completed</span>
                              </div>
                              {task.fileName && (
                                <div className="flex items-center gap-1.5 text-xs text-[#0EA5E9] bg-[#0EA5E9]/10 dark:bg-[#0EA5E9]/20 px-3 py-1.5 rounded-lg inline-flex">
                                  <Paperclip className="w-3 h-3" />
                                  <span>{task.fileName.length > 20 ? task.fileName.substring(0, 20) + '...' : task.fileName}</span>
                                </div>
                              )}
                            </div>
                            <CheckCircle2 className="w-6 h-6 text-[#9EDA39] flex-shrink-0" />
                          </div>
                        </button>
                      );
                    })
                  ) : (
                    <div className="text-center py-12">
                      <ListTodo className="w-16 h-16 text-[var(--tomo-gray-light)] dark:text-[var(--tomo-gray-light)] mx-auto mb-3" />
                      <p className="text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">No completed tasks yet</p>
                      <p className="text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mt-2 opacity-70">Complete some tasks to see them here! 🎯</p>
                    </div>
                  )
                ) : (
                  pendingTasks.length > 0 ? (
                    pendingTasks.map((task, index) => {
                      const taskClass = classes.find(c => c.id === task.classId);
                      const isUrgent = new Date(task.deadline) < new Date(Date.now() + 24 * 60 * 60 * 1000);
                      return (
                        <button
                          key={task.id}
                          onClick={() => {
                            setShowTaskModal(null);
                            onTaskClick(task.id);
                          }}
                          className={`w-full bg-gradient-to-r ${
                            isUrgent ? 'from-red-50 to-transparent dark:from-red-900/20 dark:to-transparent border-red-200 dark:border-red-500/30' : 'from-[#F59E0B]/5 to-transparent dark:from-[#F59E0B]/10 dark:to-transparent border-[#F59E0B]/30 dark:border-[#F59E0B]/20'
                          } border rounded-xl p-5 text-left hover:border-[#F59E0B] hover:shadow-lg dark:hover:shadow-[#F59E0B]/20 transition-all group stagger-item`}
                          style={{ animationDelay: `${index * 0.05}s` }}
                        >
                          <div className="flex items-start gap-4">
                            {taskClass && (
                              <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shadow-md" style={{ backgroundColor: `${taskClass.color}20` }}>
                                {taskClass.icon}
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-semibold mb-1">
                                {task.title}
                              </p>
                              <div className="flex items-center gap-2 flex-wrap mb-2">
                                <span className="text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] bg-[var(--tomo-gray-bg)] dark:bg-[var(--tomo-gray-light)] px-2 py-1 rounded-full">{taskClass?.name}</span>
                                <span className={`text-xs ${isUrgent ? 'text-red-500' : 'text-[#F59E0B]'} font-semibold`}>
                                  {isUrgent ? '⚠️ Urgent' : '📌'} Due: {new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                </span>
                              </div>
                              {task.fileName && (
                                <div className="flex items-center gap-1.5 text-xs text-[#0EA5E9] bg-[#0EA5E9]/10 dark:bg-[#0EA5E9]/20 px-3 py-1.5 rounded-lg inline-flex">
                                  <Paperclip className="w-3 h-3" />
                                  <span>{task.fileName.length > 20 ? task.fileName.substring(0, 20) + '...' : task.fileName}</span>
                                </div>
                              )}
                            </div>
                            {isUrgent && (
                              <Clock className="w-6 h-6 text-red-500 flex-shrink-0 animate-pulse" />
                            )}
                          </div>
                        </button>
                      );
                    })
                  ) : (
                    <div className="text-center py-12">
                      <CheckCircle2 className="w-16 h-16 text-[var(--tomo-gray-light)] dark:text-[var(--tomo-gray-light)] mx-auto mb-3" />
                      <p className="text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">All tasks completed! 🎉</p>
                      <p className="text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mt-2 opacity-70">Great job! Time to add new challenges!</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* Banner with Full Scenery Photo */}
        <div className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-2xl shadow-lg mb-6 overflow-hidden hover-lift animate-fade-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10" style={{ animationDelay: '0.3s' }}>
          <div className="relative h-64">
            {/* Full Background Image */}
            <img
              src={sceneryImages[selectedScenery].url}
              alt={sceneryImages[selectedScenery].name}
              className="w-full h-full object-cover"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
            
            {/* Content */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <div>
                <h2 className="text-white mb-2 flex items-center gap-2">
                  <span>Welcome back, {currentUser}!</span>
                  <span className="text-2xl">👋</span>
                </h2>
                <p className="text-white/90 text-sm flex items-center gap-1.5">
                  <span>📋</span>
                  You have <span className="font-bold text-[#9EDA39]">{upcomingTasks.length}</span> tasks pending today
                </p>
                <p className="text-white/80 text-sm mt-1 flex items-center gap-1.5">
                  <span>📅</span>
                  {dateString}
                </p>
              </div>

              {/* Scenery Selector */}
              <div className="flex gap-2">
                {sceneryImages.map((scenery, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedScenery(index)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 hover-lift ${
                      selectedScenery === index 
                        ? 'bg-white text-[#0EA5E9] shadow-lg' 
                        : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
                    }`}
                  >
                    {scenery.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Task Reminder (Left) */}
          <div className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-2xl p-6 shadow-lg hover-lift animate-fade-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-1 h-8 bg-gradient-to-b from-[#0EA5E9] to-[#0284C7] rounded-full" />
              <h3 className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-bold">Task Reminder</h3>
            </div>
            
            {/* Donut Chart */}
            <div className="flex justify-center mb-6">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Background circle */}
                  <circle
                    cx="80"
                    cy="80"
                    r="65"
                    fill="none"
                    stroke="currentColor"
                    className="text-[var(--tomo-gray-light)]/30 dark:text-[var(--tomo-gray-light)]/20"
                    strokeWidth="20"
                  />
                  {/* Progress circle */}
                  <circle
                    cx="80"
                    cy="80"
                    r="65"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="20"
                    strokeDasharray={`${2 * Math.PI * 65}`}
                    strokeDashoffset={`${2 * Math.PI * 65 * (1 - completionPercentage / 100)}`}
                    className="transition-all duration-1000 ease-out"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0EA5E9" />
                      <stop offset="100%" stopColor="#0284C7" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-4xl font-bold text-[var(--tomo-text)] dark:text-[var(--tomo-text)]">{Math.round(completionPercentage)}%</span>
                  <span className="text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mt-1">Complete</span>
                </div>
              </div>
            </div>

            {/* Upcoming Tasks List */}
            <div className="space-y-2">
              {upcomingTasks.length > 0 ? (
                upcomingTasks.map((task, index) => {
                  const taskClass = classes.find(c => c.id === task.classId);
                  return (
                    <button
                      key={task.id}
                      onClick={() => onTaskClick(task.id)}
                      className="w-full bg-gradient-to-r from-[var(--tomo-gray-bg)] to-transparent dark:from-[var(--tomo-gray-light)]/30 dark:to-transparent border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10 rounded-xl px-4 py-3 text-left hover:border-[#0EA5E9] hover:shadow-md dark:hover:shadow-[#0EA5E9]/20 transition-all group stagger-item"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center gap-3">
                        {taskClass && (
                          <span className="text-2xl flex-shrink-0">{taskClass.icon}</span>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-medium truncate group-hover:text-[#0EA5E9] transition-colors">
                            {task.title}
                          </p>
                          <p className="text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mt-0.5">{new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                        </div>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="text-center py-6">
                  <p className="text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] text-sm">No upcoming tasks 🎉</p>
                </div>
              )}
            </div>
          </div>

          {/* Task Wheel (Center-Right) */}
          <div className="lg:col-span-2 bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-2xl p-6 shadow-lg hover-lift animate-fade-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10" style={{ animationDelay: '0.5s' }}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-[#0EA5E9] to-[#0284C7] rounded-full" />
                <h3 className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-bold">Task Wheel</h3>
              </div>
              <button
                onClick={onAddTask}
                className="bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white rounded-xl px-5 py-2.5 flex items-center gap-2 hover:shadow-xl dark:hover:shadow-[#0EA5E9]/30 transition-all duration-300 text-sm font-semibold hover-lift"
              >
                <Plus className="w-4 h-4" />
                Add Task
              </button>
            </div>

            {/* Task Indicators with Class Icons */}
            <div className="flex flex-wrap justify-center gap-8 py-6">
              {tasksByClass.length > 0 ? (
                tasksByClass.slice(0, 6).map((item, index) => (
                  <div key={item.classId} className="relative group stagger-item" style={{ animationDelay: `${index * 0.1}s` }}>
                    <button
                      onClick={() => item.tasks.length > 0 && onTaskClick(item.tasks[0].id)}
                      className="relative transition-all duration-300 hover:scale-110"
                      style={{
                        width: '100px',
                        height: '100px',
                      }}
                    >
                      <div
                        className="w-full h-full rounded-full flex items-center justify-center text-5xl shadow-lg hover:shadow-2xl transition-all duration-300 border-4 border-white dark:border-[var(--tomo-gray-light)]"
                        style={{ backgroundColor: item.class.color }}
                      >
                        {item.class.icon}
                      </div>
                      {item.tasks.length > 1 && (
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-lg animate-pulse-glow">
                          {item.tasks.length}
                        </div>
                      )}
                    </button>
                    <p className="text-xs text-center mt-3 text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-medium">{item.class.name}</p>
                  </div>
                ))
              ) : (
                <p className="text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] py-8">No tasks available 📭</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}