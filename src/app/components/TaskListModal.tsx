import { X, Clock, AlertCircle } from 'lucide-react';
import { Task, TaskClass } from '../types';

interface TaskListModalProps {
  taskClass: TaskClass;
  tasks: Task[];
  onClose: () => void;
  onTaskClick: (taskId: number) => void;
}

export function TaskListModal({ taskClass, tasks, onClose, onTaskClick }: TaskListModalProps) {
  // Sort tasks by deadline (nearest first)
  const sortedTasks = [...tasks].sort((a, b) => {
    const dateA = new Date(a.deadline).getTime();
    const dateB = new Date(b.deadline).getTime();
    return dateA - dateB;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'hard':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'in-progress':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'pending':
        return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400';
    }
  };

  const getTimeUntilDeadline = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diff = deadlineDate.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (diff < 0) {
      return { text: 'Overdue', urgent: true };
    } else if (hours < 2) {
      return { text: `${hours}h left`, urgent: true };
    } else if (hours < 24) {
      return { text: `${hours}h left`, urgent: false };
    } else {
      return { text: `${days} day${days > 1 ? 's' : ''} left`, urgent: false };
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-[var(--tomo-card)] dark:bg-[var(--tomo-card)] rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700" style={{ backgroundColor: taskClass.color }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/90 rounded-2xl flex items-center justify-center text-3xl shadow-lg">
                {taskClass.icon}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">{taskClass.name}</h2>
                <p className="text-white/90 text-sm">
                  {taskClass.lecturer} • {taskClass.day} {taskClass.time}
                </p>
                <p className="text-white/80 text-sm font-semibold mt-1">
                  {tasks.length} task{tasks.length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all hover:scale-110"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        {/* Task List */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          {sortedTasks.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📝</div>
              <p className="text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">
                No tasks yet for this class
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {sortedTasks.map((task, index) => {
                const timeInfo = getTimeUntilDeadline(task.deadline);
                return (
                  <button
                    key={task.id}
                    onClick={() => {
                      onTaskClick(task.id);
                      onClose();
                    }}
                    className="w-full text-left p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all hover:shadow-lg hover:scale-[1.02] group stagger-item border-2 border-transparent hover:border-[var(--tomo-blue)]"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-bold text-[var(--tomo-text)] dark:text-[var(--tomo-text)] group-hover:text-[var(--tomo-blue)]">
                            {task.title}
                          </h3>
                          {timeInfo.urgent && (
                            <div className="animate-pulse-glow">
                              <AlertCircle className="w-5 h-5 text-red-500" />
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(task.difficulty)}`}>
                            {task.difficulty}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(task.status)}`}>
                            {task.status}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                            timeInfo.urgent 
                              ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 animate-pulse' 
                              : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                          }`}>
                            <Clock className="w-3 h-3" />
                            {timeInfo.text}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)]">
                          <Clock className="w-4 h-4" />
                          <span>Deadline: {new Date(task.deadline).toLocaleDateString('en-US', { 
                            month: 'short', 
                            day: 'numeric', 
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}</span>
                        </div>

                        {task.description && (
                          <p className="text-sm text-[var(--tomo-text-light)] dark:text-[var(--tomo-text-light)] mt-2 line-clamp-2">
                            {task.description}
                          </p>
                        )}
                      </div>

                      <div className="text-2xl opacity-50 group-hover:opacity-100 transition-opacity">
                        →
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
