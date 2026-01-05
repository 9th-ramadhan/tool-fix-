// LocalStorage Manager for TomoTask
// Persistent storage untuk users, tasks, dan classes

export interface User {
  id: number;
  name: string;
  email: string;
  password: string; // Basic hash
  profilePhoto?: string; // Base64 image
  createdAt: string;
}

// Storage Keys
const STORAGE_KEYS = {
  USERS: 'tomotask_users',
  TASKS: 'tomotask_tasks',
  CLASSES: 'tomotask_classes',
  CURRENT_USER: 'tomotask_current_user',
};

// ============= USERS =============

export function getAllUsers(): User[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading users:', error);
    return [];
  }
}

export function saveUsers(users: User[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users:', error);
  }
}

export function getUserByEmail(email: string): User | null {
  const users = getAllUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase()) || null;
}

export function registerUser(name: string, email: string, password: string): User | null {
  const users = getAllUsers();
  
  // Check if user already exists
  if (getUserByEmail(email)) {
    return null; // User already exists
  }
  
  const newUser: User = {
    id: Date.now(),
    name,
    email,
    password: btoa(password), // Basic encoding (not secure, but ok for demo)
    createdAt: new Date().toISOString(),
  };
  
  users.push(newUser);
  saveUsers(users);
  
  return newUser;
}

export function validateLogin(email: string, password: string): User | null {
  const user = getUserByEmail(email);
  
  if (!user) {
    return null; // User not found
  }
  
  // Validate password
  const decodedPassword = atob(user.password);
  if (decodedPassword !== password) {
    return null; // Wrong password
  }
  
  return user;
}

export function updateUserProfile(userId: number, updates: Partial<User>): boolean {
  try {
    const users = getAllUsers();
    const index = users.findIndex(u => u.id === userId);
    
    if (index === -1) return false;
    
    users[index] = { ...users[index], ...updates };
    saveUsers(users);
    
    return true;
  } catch (error) {
    console.error('Error updating user:', error);
    return false;
  }
}

// ============= CURRENT USER =============

export function setCurrentUser(user: User): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } catch (error) {
    console.error('Error saving current user:', error);
  }
}

export function getCurrentUser(): User | null {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading current user:', error);
    return null;
  }
}

export function clearCurrentUser(): void {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

// ============= TASKS =============

export function getAllTasks(): any[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.TASKS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading tasks:', error);
    return [];
  }
}

export function saveTasks(tasks: any[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error saving tasks:', error);
  }
}

export function addTask(task: any): void {
  const tasks = getAllTasks();
  tasks.push(task);
  saveTasks(tasks);
}

export function updateTask(taskId: number, updates: any): void {
  const tasks = getAllTasks();
  const index = tasks.findIndex(t => t.id === taskId);
  
  if (index !== -1) {
    tasks[index] = { ...tasks[index], ...updates };
    saveTasks(tasks);
  }
}

export function deleteTask(taskId: number): void {
  const tasks = getAllTasks();
  const filtered = tasks.filter(t => t.id !== taskId);
  saveTasks(filtered);
}

// ============= CLASSES =============

export function getAllClasses(): any[] {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CLASSES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading classes:', error);
    return [];
  }
}

export function saveClasses(classes: any[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(classes));
  } catch (error) {
    console.error('Error saving classes:', error);
  }
}

export function addClass(classData: any): void {
  const classes = getAllClasses();
  classes.push(classData);
  saveClasses(classes);
}

export function deleteClass(classId: number): void {
  const classes = getAllClasses();
  const filtered = classes.filter(c => c.id !== classId);
  saveClasses(filtered);
}

// ============= INITIALIZATION =============

export function initializeDefaultData(): void {
  // Only initialize if no data exists
  const users = getAllUsers();
  const tasks = getAllTasks();
  const classes = getAllClasses();
  
  // Initialize default demo user if no users exist
  if (users.length === 0) {
    const demoUser: User = {
      id: 1,
      name: 'Demo User',
      email: 'demo@tomotask.com',
      password: btoa('password'), // "password"
      createdAt: new Date().toISOString(),
    };
    saveUsers([demoUser]);
  }
  
  // Initialize default classes if no classes exist
  if (classes.length === 0) {
    const defaultClasses = [
      {
        id: 1,
        name: 'Web Development',
        icon: '💻',
        color: '#0EA5E9',
        lecturer: 'Dr. Smith',
        day: 'Monday',
        time: '09:00',
      },
      {
        id: 2,
        name: 'Database Systems',
        icon: '🗄️',
        color: '#10B981',
        lecturer: 'Prof. Johnson',
        day: 'Wednesday',
        time: '13:00',
      },
      {
        id: 3,
        name: 'Mobile Programming',
        icon: '📱',
        color: '#F59E0B',
        lecturer: 'Dr. Williams',
        day: 'Friday',
        time: '10:00',
      },
    ];
    saveClasses(defaultClasses);
  }
  
  // Initialize default tasks if no tasks exist
  if (tasks.length === 0) {
    const defaultTasks = [
      {
        id: 1,
        classId: 1,
        title: 'Create React Portfolio Website',
        description: 'Build a personal portfolio using React and Tailwind CSS',
        deadline: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString().slice(0, 16).replace('T', ' '),
        difficulty: 'medium',
        status: 'in-progress',
      },
      {
        id: 2,
        classId: 2,
        title: 'Database Design Project',
        description: 'Design ERD for e-commerce system',
        deadline: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 16).replace('T', ' '),
        difficulty: 'hard',
        status: 'pending',
      },
      {
        id: 3,
        classId: 1,
        title: 'JavaScript Assignment',
        description: 'Complete ES6+ exercises',
        deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16).replace('T', ' '),
        difficulty: 'easy',
        status: 'pending',
      },
      {
        id: 4,
        classId: 3,
        title: 'Flutter App Development',
        description: 'Build a todo app with Flutter',
        deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16).replace('T', ' '),
        difficulty: 'medium',
        status: 'pending',
      },
      {
        id: 5,
        classId: 2,
        title: 'SQL Query Optimization',
        description: 'Optimize slow queries in the database',
        deadline: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString().slice(0, 16).replace('T', ' '),
        difficulty: 'hard',
        status: 'completed',
      },
    ];
    saveTasks(defaultTasks);
  }
}

// ============= CLEAR ALL DATA =============

export function clearAllData(): void {
  localStorage.removeItem(STORAGE_KEYS.USERS);
  localStorage.removeItem(STORAGE_KEYS.TASKS);
  localStorage.removeItem(STORAGE_KEYS.CLASSES);
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

// ============= EXPORT DATA =============

export function exportData(): string {
  return JSON.stringify({
    users: getAllUsers(),
    tasks: getAllTasks(),
    classes: getAllClasses(),
  }, null, 2);
}

// ============= IMPORT DATA =============

export function importData(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString);
    
    if (data.users) saveUsers(data.users);
    if (data.tasks) saveTasks(data.tasks);
    if (data.classes) saveClasses(data.classes);
    
    return true;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
}
