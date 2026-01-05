-- TomoTask Database Schema
-- MySQL Database

CREATE DATABASE IF NOT EXISTS tomotask CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE tomotask;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  profile_photo VARCHAR(500) DEFAULT NULL,
  theme VARCHAR(20) DEFAULT 'light',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Classes Table
CREATE TABLE IF NOT EXISTS classes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  lecturer VARCHAR(255) DEFAULT NULL,
  day VARCHAR(50) DEFAULT NULL,
  time VARCHAR(50) DEFAULT NULL,
  icon VARCHAR(50) DEFAULT '📚',
  color VARCHAR(50) DEFAULT '#0EA5E9',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tasks Table
CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  class_id INT NOT NULL,
  title VARCHAR(500) NOT NULL,
  description TEXT DEFAULT NULL,
  deadline DATETIME NOT NULL,
  difficulty ENUM('easy', 'medium', 'hard') DEFAULT 'medium',
  status ENUM('pending', 'in-progress', 'completed') DEFAULT 'pending',
  file_name VARCHAR(500) DEFAULT NULL,
  file_path VARCHAR(1000) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_class_id (class_id),
  INDEX idx_deadline (deadline),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Demo User (password: demo123)
INSERT INTO users (name, email, password, theme) VALUES 
('Demo User', 'demo@tomotask.com', 'demo123', 'light');

-- Insert Demo Classes
INSERT INTO classes (user_id, name, lecturer, day, time, icon, color) VALUES
(1, 'Web Development', 'Dr. Smith', 'Monday', '09:00', '💻', '#0EA5E9'),
(1, 'Database Systems', 'Prof. Johnson', 'Wednesday', '13:00', '📊', '#9EDA39'),
(1, 'Mobile Programming', 'Dr. Williams', 'Friday', '10:00', '📱', '#F59E0B');

-- Insert Demo Tasks
INSERT INTO tasks (user_id, class_id, title, description, deadline, difficulty, status) VALUES
(1, 1, 'Create React Portfolio Website', 'Build a personal portfolio website using React and Tailwind CSS with responsive design.', '2025-01-15 23:59:00', 'medium', 'in-progress'),
(1, 2, 'Database Design Project', 'Design and implement a normalized database schema for an e-commerce system.', '2025-01-20 23:59:00', 'hard', 'pending'),
(1, 1, 'JavaScript ES6 Assignment', 'Complete exercises on arrow functions, destructuring, and async/await.', '2025-01-12 23:59:00', 'easy', 'pending'),
(1, 3, 'Flutter Todo App', 'Build a todo list application with local storage using Flutter.', '2025-01-18 23:59:00', 'medium', 'pending');
