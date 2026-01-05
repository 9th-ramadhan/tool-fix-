export interface Task {
  id: number;
  classId: number;
  title: string;
  deadline: string;
  difficulty: 'easy' | 'medium' | 'hard';
  status: 'pending' | 'in-progress' | 'completed';
  description?: string;
  filePath?: string;
  fileName?: string;
}

export interface TaskClass {
  id: number;
  name: string;
  lecturer: string;
  day: string;
  time: string;
  icon: string;
  color: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  profilePic?: string;
}
