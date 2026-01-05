# TomoTask - Installation Guide

Production-ready Task Management System for Students

## 📋 Prerequisites

Before installation, ensure you have:

- **Node.js** v18.0.0 or higher
- **MySQL** v8.0 or higher
- **npm** or **yarn** package manager
- **Git** (optional, for cloning)

## 🚀 Quick Start

### 1. Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Create database and import schema
source database/schema.sql

# Or manually:
CREATE DATABASE tomotask;
USE tomotask;
# Then paste the contents of database/schema.sql
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database credentials
nano .env  # or use your preferred editor
```

**Edit `.env` file:**
```env
PORT=5000
NODE_ENV=production

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=tomotask

CORS_ORIGIN=http://localhost:5173
```

```bash
# Start backend server
npm start

# For development with auto-reload:
npm run dev
```

Backend will run on: `http://localhost:5000`

### 3. Frontend Setup

```bash
# Go back to root directory
cd ..

# Install frontend dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on: `http://localhost:5173`

## 🗄️ Database Configuration

### Default Demo Account

- **Email:** demo@tomotask.com
- **Password:** demo123

### Database Tables

The system creates 3 main tables:

1. **users** - User accounts and profiles
2. **classes** - Academic classes/courses
3. **tasks** - Student tasks and assignments

## 🔧 Configuration

### Backend API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/users/:id` - Get user profile
- `POST /api/users/:id/photo` - Upload profile photo
- `PUT /api/users/:id/theme` - Update theme preference
- `GET /api/users/:userId/classes` - Get user classes
- `POST /api/users/:userId/classes` - Create new class
- `DELETE /api/classes/:id` - Delete class
- `GET /api/users/:userId/tasks` - Get user tasks
- `POST /api/users/:userId/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `POST /api/tasks/:id/file` - Upload task file
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/users/:userId/stats` - Get dashboard statistics

### File Upload

- **Profile Photos:** Max 20MB
- **Task Files:** Max 20MB
- **Allowed Types:** JPG, PNG, GIF, PDF, DOC, DOCX, TXT, ZIP
- **Storage:** `/backend/uploads/`

## 📁 Project Structure

```
tomotask/
├── backend/
│   ├── server.js          # Express API server
│   ├── package.json       # Backend dependencies
│   ├── .env.example       # Environment template
│   └── uploads/           # File uploads directory
│
├── database/
│   └── schema.sql         # MySQL database schema
│
├── src/
│   ├── app/
│   │   ├── components/    # React components
│   │   ├── contexts/      # React contexts (User, Theme)
│   │   ├── App.tsx        # Main app component
│   │   └── types.ts       # TypeScript types
│   │
│   └── styles/
│       ├── animations.css # Smooth animations
│       ├── theme.css      # Light/Dark theme
│       ├── tailwind.css   # Tailwind setup
│       └── index.css      # Main CSS file
│
├── package.json           # Frontend dependencies
└── vite.config.ts         # Vite configuration
```

## 🎨 Features

### 1. Authentication
- Email-based registration and login
- Password validation
- Persistent sessions

### 2. Profile Management
- Upload profile photo (max 20MB)
- Photo syncs across all pages
- Edit user information

### 3. Theme System
- Light mode
- Dark mode
- Saves preference to database
- Smooth theme transitions

### 4. Task Management
- Create, edit, and delete tasks
- Upload task files
- Mark tasks as complete
- Filter by class
- Calendar view with deadlines
- Real-time deadline tracking

### 5. Class Management
- Create and manage classes
- Custom class colors and icons
- Associate tasks with classes
- Delete classes (cascades to tasks)

### 6. Dashboard
- Task statistics
- Completion percentage
- Upcoming deadlines
- Quick task access
- Interactive task wheel

### 7. Calendar
- Real-time calendar
- Visual deadline indicators
- Click date to create tasks
- Filter tasks by date

### 8. UI/UX
- Smooth animations
- Hidden scrollbars
- Hover effects
- Micro-interactions
- Responsive design
- Clean, modern interface

## 🚢 Production Deployment

### Option 1: Traditional Server

```bash
# Build frontend
npm run build

# Serve frontend with backend
cd backend
npm install -g serve
serve -s ../dist -l 3000

# Run backend on different port
node server.js
```

### Option 2: Docker (Recommended)

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: your_password
      MYSQL_DATABASE: tomotask
    ports:
      - "3306:3306"
    volumes:
      - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql
      - mysql_data:/var/lib/mysql

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    depends_on:
      - mysql
    environment:
      DB_HOST: mysql
      DB_USER: root
      DB_PASSWORD: your_password
      DB_NAME: tomotask

  frontend:
    build: .
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mysql_data:
```

```bash
docker-compose up -d
```

### Option 3: Cloud Hosting (Vercel + Railway)

**Frontend (Vercel):**
```bash
npm install -g vercel
vercel --prod
```

**Backend (Railway):**
1. Connect GitHub repository
2. Add MySQL database
3. Set environment variables
4. Deploy

## 🔒 Security Notes

⚠️ **Important for Production:**

1. **Password Hashing** - The demo uses plain text passwords. Use bcrypt:
```javascript
const bcrypt = require('bcrypt');
const hashedPassword = await bcrypt.hash(password, 10);
```

2. **JWT Authentication** - Add JWT tokens for secure sessions:
```bash
npm install jsonwebtoken
```

3. **HTTPS** - Always use HTTPS in production

4. **Environment Variables** - Never commit `.env` files

5. **SQL Injection** - The current code uses parameterized queries (safe)

6. **CORS** - Configure CORS for your production domain

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check MySQL is running
mysql -u root -p -e "SHOW DATABASES;"

# Check port 5000 is available
lsof -i :5000

# Check .env configuration
cat backend/.env
```

### Frontend can't connect to backend
```bash
# Verify backend is running
curl http://localhost:5000/api/users/1

# Check CORS settings in backend/server.js
# Update frontend API_URL if needed
```

### Database connection errors
```bash
# Test MySQL connection
mysql -h localhost -u root -p tomotask

# Reset database
mysql -u root -p -e "DROP DATABASE tomotask;"
mysql -u root -p < database/schema.sql
```

### File upload fails
```bash
# Check uploads directory exists and is writable
mkdir -p backend/uploads
chmod 755 backend/uploads
```

## 📞 Support

For issues or questions:
- Check the troubleshooting section above
- Review the code comments in `/backend/server.js`
- Check database schema in `/database/schema.sql`

## 📄 License

MIT License - Free to use and modify

## 🎉 Credits

Built with:
- React + TypeScript
- Tailwind CSS
- Express.js
- MySQL
- Vite

---

**Ready to host!** All files included. No additional setup required beyond database and environment configuration.
