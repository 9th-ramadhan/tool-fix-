const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const multer = require('multer');
const path = require('path');
const fs = require('fs').promises;
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Database connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'tomotask',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
fs.mkdir(uploadsDir, { recursive: true }).catch(console.error);

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const uploadPath = path.join(__dirname, 'uploads');
    await fs.mkdir(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt|zip/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type'));
    }
  }
});

// =====================
// AUTH ROUTES
// =====================

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Check if user exists
    const [existing] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    
    // Insert new user
    const [result] = await pool.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, password] // In production, hash the password!
    );
    
    const [user] = await pool.query(
      'SELECT id, name, email, profile_photo, theme FROM users WHERE id = ?',
      [result.insertId]
    );
    
    res.json({ success: true, user: user[0] });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const [users] = await pool.query(
      'SELECT id, name, email, profile_photo, theme FROM users WHERE email = ? AND password = ?',
      [email, password] // In production, compare hashed passwords!
    );
    
    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    res.json({ success: true, user: users[0] });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// =====================
// USER ROUTES
// =====================

// Update profile photo
app.post('/api/users/:id/photo', upload.single('photo'), async (req, res) => {
  try {
    const userId = req.params.id;
    const photoUrl = `/uploads/${req.file.filename}`;
    
    await pool.query('UPDATE users SET profile_photo = ? WHERE id = ?', [photoUrl, userId]);
    
    res.json({ success: true, photoUrl });
  } catch (error) {
    console.error('Photo upload error:', error);
    res.status(500).json({ error: 'Failed to upload photo' });
  }
});

// Update theme
app.put('/api/users/:id/theme', async (req, res) => {
  try {
    const userId = req.params.id;
    const { theme } = req.body;
    
    await pool.query('UPDATE users SET theme = ? WHERE id = ?', [theme, userId]);
    
    res.json({ success: true });
  } catch (error) {
    console.error('Theme update error:', error);
    res.status(500).json({ error: 'Failed to update theme' });
  }
});

// Get user profile
app.get('/api/users/:id', async (req, res) => {
  try {
    const [users] = await pool.query(
      'SELECT id, name, email, profile_photo, theme FROM users WHERE id = ?',
      [req.params.id]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json(users[0]);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// =====================
// CLASS ROUTES
// =====================

// Get all classes for user
app.get('/api/users/:userId/classes', async (req, res) => {
  try {
    const [classes] = await pool.query(
      'SELECT * FROM classes WHERE user_id = ? ORDER BY created_at DESC',
      [req.params.userId]
    );
    res.json(classes);
  } catch (error) {
    console.error('Get classes error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create class
app.post('/api/users/:userId/classes', async (req, res) => {
  try {
    const { name, lecturer, day, time, icon, color } = req.body;
    const userId = req.params.userId;
    
    const [result] = await pool.query(
      'INSERT INTO classes (user_id, name, lecturer, day, time, icon, color) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, name, lecturer, day, time, icon, color]
    );
    
    const [newClass] = await pool.query('SELECT * FROM classes WHERE id = ?', [result.insertId]);
    res.json(newClass[0]);
  } catch (error) {
    console.error('Create class error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete class
app.delete('/api/classes/:id', async (req, res) => {
  try {
    // Delete all tasks for this class first
    await pool.query('DELETE FROM tasks WHERE class_id = ?', [req.params.id]);
    
    // Delete the class
    await pool.query('DELETE FROM classes WHERE id = ?', [req.params.id]);
    
    res.json({ success: true });
  } catch (error) {
    console.error('Delete class error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// =====================
// TASK ROUTES
// =====================

// Get all tasks for user
app.get('/api/users/:userId/tasks', async (req, res) => {
  try {
    const [tasks] = await pool.query(
      'SELECT * FROM tasks WHERE user_id = ? ORDER BY deadline ASC',
      [req.params.userId]
    );
    res.json(tasks);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create task
app.post('/api/users/:userId/tasks', async (req, res) => {
  try {
    const { class_id, title, description, deadline, difficulty, status } = req.body;
    const userId = req.params.userId;
    
    const [result] = await pool.query(
      'INSERT INTO tasks (user_id, class_id, title, description, deadline, difficulty, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, class_id, title, description, deadline, difficulty, status || 'pending']
    );
    
    const [newTask] = await pool.query('SELECT * FROM tasks WHERE id = ?', [result.insertId]);
    res.json(newTask[0]);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update task
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const { title, description, deadline, difficulty, status } = req.body;
    
    await pool.query(
      'UPDATE tasks SET title = ?, description = ?, deadline = ?, difficulty = ?, status = ? WHERE id = ?',
      [title, description, deadline, difficulty, status, req.params.id]
    );
    
    const [updatedTask] = await pool.query('SELECT * FROM tasks WHERE id = ?', [req.params.id]);
    res.json(updatedTask[0]);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Upload task file
app.post('/api/tasks/:id/file', upload.single('file'), async (req, res) => {
  try {
    const taskId = req.params.id;
    const fileName = req.file.originalname;
    const filePath = `/uploads/${req.file.filename}`;
    
    await pool.query(
      'UPDATE tasks SET file_name = ?, file_path = ? WHERE id = ?',
      [fileName, filePath, taskId]
    );
    
    res.json({ success: true, fileName, filePath });
  } catch (error) {
    console.error('File upload error:', error);
    res.status(500).json({ error: 'Failed to upload file' });
  }
});

// Delete task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM tasks WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// =====================
// STATS ROUTES
// =====================

// Get dashboard stats
app.get('/api/users/:userId/stats', async (req, res) => {
  try {
    const userId = req.params.userId;
    
    const [total] = await pool.query('SELECT COUNT(*) as count FROM tasks WHERE user_id = ?', [userId]);
    const [completed] = await pool.query('SELECT COUNT(*) as count FROM tasks WHERE user_id = ? AND status = "completed"', [userId]);
    const [pending] = await pool.query('SELECT COUNT(*) as count FROM tasks WHERE user_id = ? AND status != "completed"', [userId]);
    
    res.json({
      total: total[0].count,
      completed: completed[0].count,
      pending: pending[0].count
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 TomoTask API Server running on port ${PORT}`);
  console.log(`📊 Database: ${process.env.DB_NAME || 'tomotask'}`);
});

// Handle graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, closing server...');
  await pool.end();
  process.exit(0);
});
