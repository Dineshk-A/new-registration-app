const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet({
  crossOriginOpenerPolicy: false,
  crossOriginResourcePolicy: false,
  originAgentCluster: false
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Initialize SQLite database
const db = new sqlite3.Database('./database.db');

// Create tables if they don't exist
db.serialize(() => {
  // Visitor counter table
  db.run(`CREATE TABLE IF NOT EXISTS visitors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    count INTEGER DEFAULT 0,
    last_updated DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
  
  // Registration table
  db.run(`CREATE TABLE IF NOT EXISTS registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
  
  // Initialize visitor count if not exists
  db.get("SELECT count FROM visitors WHERE id = 1", (err, row) => {
    if (!row) {
      db.run("INSERT INTO visitors (id, count) VALUES (1, 0)");
    }
  });
});

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Get visitor count
app.get('/api/visitors', (req, res) => {
  db.get("SELECT count FROM visitors WHERE id = 1", (err, row) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
      return;
    }
    res.json({ count: row ? row.count : 0 });
  });
});

// Increment visitor count
app.post('/api/visitors/increment', (req, res) => {
  db.run("UPDATE visitors SET count = count + 1, last_updated = CURRENT_TIMESTAMP WHERE id = 1", (err) => {
    if (err) {
      res.status(500).json({ error: 'Database error' });
      return;
    }
    
    db.get("SELECT count FROM visitors WHERE id = 1", (err, row) => {
      if (err) {
        res.status(500).json({ error: 'Database error' });
        return;
      }
      res.json({ count: row.count });
    });
  });
});

// Registration endpoint
app.post('/api/register', (req, res) => {
  const { name, email, phone } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ error: 'Name and email are required' });
  }
  
  db.run("INSERT INTO registrations (name, email, phone) VALUES (?, ?, ?)", 
    [name, email, phone], function(err) {
    if (err) {
      if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
        return res.status(400).json({ error: 'Email already registered' });
      }
      return res.status(500).json({ error: 'Database error' });
    }
    
    res.json({ 
      message: 'Registration successful', 
      id: this.lastID 
    });
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to view the application`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed.');
    }
    process.exit(0);
  });
});
