import { useState, useEffect } from 'react';
import { Task, TaskClass } from '../types';

interface Notification {
  id: number;
  taskId: number;
  message: string;
  type: 'urgent' | 'warning' | 'info';
  timestamp: Date;
  read: boolean;
}

interface NotificationBellProps {
  tasks: Task[];
  classes: TaskClass[];
  onTaskClick: (taskId: number) => void;
}

export function NotificationBell({ tasks, classes, onTaskClick }: NotificationBellProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [shake, setShake] = useState(false);

  useEffect(() => {
    // Generate notifications for tasks approaching deadline
    const now = new Date();
    const newNotifications: Notification[] = [];

    tasks.forEach(task => {
      if (task.status === 'completed') return;

      const deadline = new Date(task.deadline);
      const hoursUntilDeadline = (deadline.getTime() - now.getTime()) / (1000 * 60 * 60);

      let notification: Notification | null = null;

      if (hoursUntilDeadline < 0) {
        // Overdue
        notification = {
          id: task.id,
          taskId: task.id,
          message: `⚠️ OVERDUE: "${task.title}"`,
          type: 'urgent',
          timestamp: new Date(),
          read: false
        };
      } else if (hoursUntilDeadline <= 2) {
        // Less than 2 hours
        notification = {
          id: task.id,
          taskId: task.id,
          message: `🚨 URGENT: "${task.title}" deadline in ${Math.floor(hoursUntilDeadline)} hours!`,
          type: 'urgent',
          timestamp: new Date(),
          read: false
        };
      } else if (hoursUntilDeadline <= 24) {
        // Less than 24 hours
        notification = {
          id: task.id,
          taskId: task.id,
          message: `⏰ "${task.title}" deadline in ${Math.floor(hoursUntilDeadline)} hours`,
          type: 'warning',
          timestamp: new Date(),
          read: false
        };
      } else if (hoursUntilDeadline <= 72) {
        // Less than 3 days
        const days = Math.floor(hoursUntilDeadline / 24);
        notification = {
          id: task.id,
          taskId: task.id,
          message: `📅 "${task.title}" deadline in ${days} day${days > 1 ? 's' : ''}`,
          type: 'info',
          timestamp: new Date(),
          read: false
        };
      }

      if (notification) {
        newNotifications.push(notification);
      }
    });

    // Sort by urgency
    newNotifications.sort((a, b) => {
      const urgencyOrder = { urgent: 0, warning: 1, info: 2 };
      return urgencyOrder[a.type] - urgencyOrder[b.type];
    });

    setNotifications(newNotifications);

    // Trigger shake animation if there are urgent notifications
    const hasUrgent = newNotifications.some(n => n.type === 'urgent' && !n.read);
    if (hasUrgent) {
      setShake(true);
      setTimeout(() => setShake(false), 1000);
    }
  }, [tasks]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNotificationClick = (notif: Notification) => {
    // Mark as read
    setNotifications(notifications.map(n => 
      n.id === notif.id ? { ...n, read: true } : n
    ));
    onTaskClick(notif.taskId);
    setShowDropdown(false);
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'urgent':
        return 'bg-red-50 border-red-200 hover:bg-red-100';
      case 'warning':
        return 'bg-orange-50 border-orange-200 hover:bg-orange-100';
      case 'info':
        return 'bg-blue-50 border-blue-200 hover:bg-blue-100';
      default:
        return 'bg-gray-50 border-gray-200 hover:bg-gray-100';
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className={`relative p-3 rounded-full hover:bg-gray-100 transition-all ${
          shake ? 'animate-shake' : ''
        }`}
      >
        <svg
          className="w-6 h-6 text-gray-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {showDropdown && (
        <div className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-lime-400 p-4 flex items-center justify-between">
            <h3 className="text-white font-bold text-lg">🔔 Notifications</h3>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-white text-sm hover:underline"
              >
                Mark all as read
              </button>
            )}
          </div>

          {/* Notifications List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-400">
                <svg
                  className="w-16 h-16 mx-auto mb-4 opacity-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="font-medium">All caught up! ✨</p>
                <p className="text-sm mt-1">No pending deadlines</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {notifications.map((notif) => (
                  <button
                    key={notif.id}
                    onClick={() => handleNotificationClick(notif)}
                    className={`w-full p-4 text-left border-l-4 transition-all ${
                      getNotificationColor(notif.type)
                    } ${!notif.read ? 'font-semibold' : 'opacity-60'}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <p className="text-sm text-gray-800">{notif.message}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Click to view task
                        </p>
                      </div>
                      {!notif.read && (
                        <span className="h-2 w-2 bg-blue-500 rounded-full flex-shrink-0 mt-1"></span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="p-3 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-center text-gray-500">
                {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
              </p>
            </div>
          )}
        </div>
      )}

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px) rotate(-5deg); }
          75% { transform: translateX(5px) rotate(5deg); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
