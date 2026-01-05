import { useState, useEffect } from 'react';
import { UserProvider, useUser } from './contexts/UserContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Sidebar } from './components/Sidebar';
import { LoginPage } from './components/LoginPage';
import { SignUpPage } from './components/SignUpPage';
import { Dashboard } from './components/Dashboard';
import { CalendarView } from './components/CalendarView';
import { TaskDetail } from './components/TaskDetail';
import { AddTaskForm } from './components/AddTaskForm';
import { AddClassForm } from './components/AddClassForm';
import { ProfilePage } from './components/ProfilePage';
import { Task, TaskClass } from './types';
import {
  getCurrentUser,
  setCurrentUser as saveCurrentUser,
  clearCurrentUser,
  getAllTasks,
  saveTasks,
  getAllClasses,
  saveClasses,
  initializeDefaultData,
  getUserByEmail,
} from '../utils/storage';

type Page = 'login' | 'signup' | 'dashboard' | 'calendar' | 'profile' | 'task-detail' | 'add-task' | 'add-class';

function AppContent() {
  const { user, setUser } = useUser();
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);
  const [preselectedDate, setPreselectedDate] = useState<Date | null>(null);

  // Load data from localStorage
  const [classes, setClasses] = useState<TaskClass[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  // Initialize app - load data from localStorage
  useEffect(() => {
    console.log('🚀 Initializing TomoTask...');
    
    // Initialize default data if first time
    initializeDefaultData();
    
    // Load classes and tasks from localStorage
    const loadedClasses = getAllClasses();
    const loadedTasks = getAllTasks();
    
    console.log('📚 Loaded classes:', loadedClasses.length);
    console.log('📝 Loaded tasks:', loadedTasks.length);
    
    setClasses(loadedClasses);
    setTasks(loadedTasks);
    
    // Check if user is already logged in
    const currentUser = getCurrentUser();
    if (currentUser) {
      console.log('✅ User already logged in:', currentUser.email);
      setUser(currentUser.name);
      setCurrentPage('dashboard');
    } else {
      console.log('❌ No user logged in');
      setCurrentPage('login');
    }
  }, [setUser]);

  // Auto-save tasks to localStorage whenever tasks change
  useEffect(() => {
    if (tasks.length > 0) {
      console.log('💾 Auto-saving tasks to localStorage...');
      saveTasks(tasks);
    }
  }, [tasks]);

  // Auto-save classes to localStorage whenever classes change
  useEffect(() => {
    if (classes.length > 0) {
      console.log('💾 Auto-saving classes to localStorage...');
      saveClasses(classes);
    }
  }, [classes]);

  const handleLogin = (email: string, password: string) => {
    // Get user from localStorage and save as current user
    const userData = getUserByEmail(email);
    if (userData) {
      saveCurrentUser(userData);
      setUser(userData.name);
      setCurrentPage('dashboard');
    } else {
      alert('Invalid email or password');
    }
  };

  const handleSignUp = (email: string, password: string, name: string) => {
    // User already registered by SignUpPage, just login
    const userData = getUserByEmail(email);
    if (userData) {
      saveCurrentUser(userData);
      setUser(userData.name);
      setCurrentPage('dashboard');
    }
  };

  const handleShowSignUp = () => {
    setCurrentPage('signup');
  };

  const handleBackToLogin = () => {
    setCurrentPage('login');
  };

  const handleLogout = () => {
    clearCurrentUser();
    setUser(null);
    setCurrentPage('login');
  };

  const handleNavigate = (page: 'dashboard' | 'calendar' | 'profile') => {
    setCurrentPage(page);
  };

  const handleTaskClick = (taskId: number) => {
    setSelectedTaskId(taskId);
    setCurrentPage('task-detail');
  };

  const handleAddTask = () => {
    setPreselectedDate(null);
    setCurrentPage('add-task');
  };

  const handleAddTaskWithDate = (date: Date) => {
    setPreselectedDate(date);
    setCurrentPage('add-task');
  };

  const handleAddClass = () => {
    setCurrentPage('add-class');
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const handleDeleteTask = (taskId: number) => {
    setTasks(tasks.filter(t => t.id !== taskId));
    if (currentPage === 'task-detail') {
      setCurrentPage('dashboard');
    }
  };

  const handleDeleteClass = (classId: number) => {
    setClasses(classes.filter(c => c.id !== classId));
    // Also delete all tasks associated with this class
    setTasks(tasks.filter(t => t.classId !== classId));
  };

  const handleSubmitNewTask = (newTask: Omit<Task, 'id'>) => {
    const task: Task = {
      ...newTask,
      id: Math.max(...tasks.map(t => t.id), 0) + 1
    };
    setTasks([...tasks, task]);
    setPreselectedDate(null);
  };

  const handleSubmitNewClass = (newClass: Omit<TaskClass, 'id'>) => {
    const taskClass: TaskClass = {
      ...newClass,
      id: Math.max(...classes.map(c => c.id), 0) + 1
    };
    setClasses([...classes, taskClass]);
  };

  const selectedTask = selectedTaskId ? tasks.find(t => t.id === selectedTaskId) : null;
  const taskClass = selectedTask ? classes.find(c => c.id === selectedTask.classId) : undefined;

  // Login/SignUp pages
  if (!user) {
    if (currentPage === 'signup') {
      return <SignUpPage onSignUp={handleSignUp} onBackToLogin={handleBackToLogin} />;
    }
    return <LoginPage onLogin={handleLogin} onSignUp={handleShowSignUp} />;
  }

  return (
    <div className="flex min-h-screen bg-[#F3F4F6]">
      {/* Sidebar */}
      <Sidebar 
        currentPage={currentPage === 'task-detail' || currentPage === 'add-task' || currentPage === 'add-class' ? 'dashboard' : currentPage as any} 
        onNavigate={handleNavigate} 
      />

      {/* Main Content */}
      {currentPage === 'dashboard' && (
        <Dashboard
          tasks={tasks}
          classes={classes}
          onTaskClick={handleTaskClick}
          onAddTask={handleAddTask}
          currentUser={user.name}
        />
      )}

      {currentPage === 'calendar' && (
        <CalendarView
          tasks={tasks}
          classes={classes}
          onTaskClick={handleTaskClick}
          onAddTask={handleAddTask}
          onAddTaskWithDate={handleAddTaskWithDate}
          onDeleteTask={handleDeleteTask}
        />
      )}

      {currentPage === 'profile' && (
        <ProfilePage
          user={user}
          classes={classes}
          onLogout={handleLogout}
          onAddClass={handleAddClass}
          onDeleteClass={handleDeleteClass}
        />
      )}

      {currentPage === 'task-detail' && selectedTask && (
        <TaskDetail
          task={selectedTask}
          taskClass={taskClass}
          onBack={() => setCurrentPage('dashboard')}
          onUpdateTask={handleUpdateTask}
          onDeleteTask={handleDeleteTask}
        />
      )}

      {/* Modals */}
      {currentPage === 'add-task' && (
        <AddTaskForm
          classes={classes}
          preselectedDate={preselectedDate}
          onClose={() => setCurrentPage('dashboard')}
          onAddTask={handleSubmitNewTask}
        />
      )}

      {currentPage === 'add-class' && (
        <AddClassForm
          onClose={() => setCurrentPage('profile')}
          onAddClass={handleSubmitNewClass}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <UserProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </UserProvider>
  );
}

export default App;