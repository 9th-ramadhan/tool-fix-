import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Minus, Calendar as CalendarIcon } from 'lucide-react';
import { Task, TaskClass } from '../types';

interface CalendarViewProps {
  tasks: Task[];
  classes: TaskClass[];
  onTaskClick: (taskId: number) => void;
  onAddTask: () => void;
  onAddTaskWithDate?: (date: Date) => void;
  onDeleteTask: (taskId: number) => void;
}

export function CalendarView({ tasks, classes, onTaskClick, onAddTask, onAddTaskWithDate, onDeleteTask }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showTaskList, setShowTaskList] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const currentMonth = monthNames[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();

  const today = new Date();
  const todayString = today.toLocaleDateString('en-US', { 
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  // Get first day of month and number of days
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
  const lastDay = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  // Generate calendar days
  const calendarDays = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  // Check if a day has tasks
  const hasTasksOnDay = (day: number) => {
    const dateToCheck = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return tasks.some(task => {
      const taskDate = new Date(task.deadline);
      return taskDate.getDate() === day &&
             taskDate.getMonth() === currentDate.getMonth() &&
             taskDate.getFullYear() === currentDate.getFullYear();
    });
  };

  // Get tasks for selected date
  const getTasksForDate = (date: Date | null) => {
    if (!date) return tasks.filter(t => t.status !== 'completed');
    
    return tasks.filter(task => {
      const taskDate = new Date(task.deadline);
      return taskDate.getDate() === date.getDate() &&
             taskDate.getMonth() === date.getMonth() &&
             taskDate.getFullYear() === date.getFullYear();
    });
  };

  const handleDateClick = (day: number) => {
    const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(clickedDate);
  };

  const handleAddTaskForDate = () => {
    if (selectedDate && onAddTaskWithDate) {
      onAddTaskWithDate(selectedDate);
    } else {
      onAddTask();
    }
  };

  const filteredTasks = getTasksForDate(selectedDate);
  const isToday = (day: number) => {
    return day === today.getDate() &&
           currentDate.getMonth() === today.getMonth() &&
           currentDate.getFullYear() === today.getFullYear();
  };

  const isSelectedDate = (day: number) => {
    if (!selectedDate) return false;
    return day === selectedDate.getDate() &&
           currentDate.getMonth() === selectedDate.getMonth() &&
           currentDate.getFullYear() === selectedDate.getFullYear();
  };

  return (
    <div className="flex-1 bg-[var(--tomo-gray-bg)] dark:bg-[var(--tomo-gray-bg)] min-h-screen p-6 smooth-transition">
      <div className="max-w-7xl mx-auto">
        {/* Header Info */}
        <div className="flex items-center gap-4 mb-6 animate-fade-in">
          <div className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-xl px-5 py-3 shadow-md hover-lift border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10">
            <p className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] text-sm font-semibold">
              {todayString.split(',')[0]}
            </p>
            <p className="text-[#0EA5E9] text-xl font-bold mt-1">
              {today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>

          {/* Selected Date Info */}
          {selectedDate && (
            <div className="bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white rounded-xl px-5 py-3 shadow-lg flex items-center gap-3 animate-scale-in hover-lift">
              <CalendarIcon className="w-5 h-5" />
              <div>
                <p className="text-xs text-white/80">Selected Date</p>
                <p className="font-bold">{selectedDate.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric', 
                  year: 'numeric' 
                })}</p>
              </div>
              <button
                onClick={() => setSelectedDate(null)}
                className="ml-2 text-xs bg-white/20 px-3 py-1.5 rounded-lg hover:bg-white/30 transition-all font-semibold"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className={`${showTaskList ? 'lg:col-span-2' : 'lg:col-span-3'} bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-2xl p-6 shadow-lg hover-lift animate-fade-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10`} style={{ animationDelay: '0.1s' }}>
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-2 hover:bg-[var(--tomo-gray-bg)] dark:hover:bg-[var(--tomo-gray-light)] rounded-lg transition-all hover-lift"
              >
                <ChevronLeft className="w-5 h-5 text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]" />
              </button>
              <h2 className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-bold">{currentMonth} {currentYear}</h2>
              <button
                onClick={() => navigateMonth('next')}
                className="p-2 hover:bg-[var(--tomo-gray-bg)] dark:hover:bg-[var(--tomo-gray-light)] rounded-lg transition-all hover-lift"
              >
                <ChevronRight className="w-5 h-5 text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]" />
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {/* Week day headers */}
              {weekDays.map(day => (
                <div key={day} className="text-center pb-2">
                  <span className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-semibold text-sm">{day}</span>
                </div>
              ))}

              {/* Calendar days */}
              {calendarDays.map((day, index) => (
                <button
                  key={index}
                  onClick={() => day && handleDateClick(day)}
                  disabled={!day}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center p-2 transition-all duration-300 relative ${
                    day 
                      ? isSelectedDate(day)
                        ? 'bg-[#0EA5E9] text-white shadow-lg scale-105 font-bold hover-lift'
                        : isToday(day)
                        ? 'bg-[#9EDA39] text-white shadow-md font-bold hover-lift'
                        : 'bg-[var(--tomo-gray-bg)] dark:bg-[var(--tomo-gray-light)] hover:bg-[var(--tomo-gray-light)] dark:hover:bg-[var(--tomo-gray-light)]/70 cursor-pointer hover-lift text-[var(--tomo-text)] dark:text-[var(--tomo-text)]'
                      : 'bg-transparent'
                  }`}
                >
                  {day && (
                    <>
                      <span className={`${isSelectedDate(day) || isToday(day) ? 'text-white' : 'text-[var(--tomo-text)] dark:text-[var(--tomo-text)]'}`}>
                        {day}
                      </span>
                      {hasTasksOnDay(day) && (
                        <div className={`absolute bottom-1 w-1.5 h-1.5 rounded-full ${
                          isSelectedDate(day) || isToday(day) ? 'bg-white' : 'bg-[#0EA5E9]'
                        }`} />
                      )}
                    </>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-4 text-center flex items-center justify-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9]" />
                <span className="text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">Has tasks</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#9EDA39]" />
                <span className="text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">Today</span>
              </div>
            </div>
          </div>

          {/* Task List Panel */}
          {showTaskList && (
            <div className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-2xl p-6 shadow-lg hover-lift animate-fade-in border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-[var(--tomo-text)] dark:text-[var(--tomo-text)] font-bold">
                    {selectedDate ? 'Tasks for Date' : 'All Tasks'}
                  </h3>
                  <p className="text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mt-1">
                    {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <button
                  onClick={() => setShowTaskList(false)}
                  className="p-1 hover:bg-[var(--tomo-gray-bg)] dark:hover:bg-[var(--tomo-gray-light)] rounded transition-all"
                >
                  <ChevronRight className="w-5 h-5 text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]" />
                </button>
              </div>

              <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((task, index) => {
                    const taskClass = classes.find(c => c.id === task.classId);
                    return (
                      <div key={task.id} className="flex items-center gap-2 stagger-item" style={{ animationDelay: `${index * 0.05}s` }}>
                        <button
                          onClick={() => onTaskClick(task.id)}
                          className="flex-1 rounded-xl p-4 text-left hover:shadow-lg dark:hover:shadow-xl transition-all duration-300 group relative overflow-hidden hover-lift border border-white/50 dark:border-[var(--tomo-gray-light)]"
                          style={{ backgroundColor: taskClass?.color || '#9EDA39' }}
                        >
                          <div className="flex items-center gap-3 relative z-10">
                            {taskClass && (
                              <span className="text-3xl flex-shrink-0">{taskClass.icon}</span>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-white font-semibold mb-1">
                                {task.title}
                              </p>
                              <p className="text-xs text-white/80 flex items-center gap-1">
                                <span>⏰</span>
                                {new Date(task.deadline).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </div>
                          {/* Background pattern */}
                          <div className="absolute inset-0 opacity-10 bg-white/10" />
                        </button>
                        <button
                          onClick={() => onDeleteTask(task.id)}
                          className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center hover:shadow-xl dark:hover:shadow-red-500/30 transition-all duration-300 hover-lift flex-shrink-0"
                        >
                          <Minus className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-8">
                    <CalendarIcon className="w-12 h-12 text-[var(--tomo-gray-light)] dark:text-[var(--tomo-gray-light)] mx-auto mb-2" />
                    <p className="text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] text-sm">
                      {selectedDate ? 'No tasks for this date' : 'No tasks available'}
                    </p>
                    <p className="text-xs text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mt-1 opacity-70">📝 Add some tasks!</p>
                  </div>
                )}
              </div>

              <button
                onClick={handleAddTaskForDate}
                className="w-full bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] rounded-xl px-4 py-3 flex items-center justify-between hover:shadow-xl dark:hover:shadow-[#0EA5E9]/30 transition-all duration-300 group text-white font-semibold hover-lift"
              >
                <span>
                  {selectedDate ? 'Add task for this date' : 'Add task'}
                </span>
                <Plus className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          )}

          {!showTaskList && (
            <button
              onClick={() => setShowTaskList(true)}
              className="fixed right-6 top-1/2 -translate-y-1/2 bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-l-xl p-3 shadow-lg hover:shadow-xl transition-all z-10 hover-lift border border-[var(--tomo-gray-light)]/20 dark:border-[var(--tomo-gray-light)]/10"
            >
              <ChevronLeft className="w-5 h-5 text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}