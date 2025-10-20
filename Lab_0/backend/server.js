const express = require('express');
const cors = require('cors');
require('dotenv').config();

const DatabaseManager = require('./database/db');
const flagRoutes = require('./routes/flags');

class ExpressServer {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 5000;
    this.dbManager = new DatabaseManager();
    this.db = this.dbManager.getDB();
    
    this.initializeMiddleware();
    this.initializeDatabase();
    this.initializeRoutes();
    this.initializeVulnerableRoutes();
  }

  async initializeDatabase() {
    try {
      await this.dbManager.initializeTables();
      console.log('✅ Database initialized successfully');
    } catch (error) {
      console.error('❌ Database initialization failed:', error);
    }
  }

  initializeMiddleware() {
    this.app.use(cors());
    this.app.use(express.json());
  }

  initializeRoutes() {
    this.app.use('/api/flags', flagRoutes);
    
    this.app.get('/api/health', this.healthCheck.bind(this));
  }

  // XSS Training Routes - Clearly marked as vulnerable
  initializeVulnerableRoutes() {
    this.initializeSignupRoutes();
    this.initializeAuthRoutes();
    this.initializeUserRoutes();
  }

  initializeAuthRoutes() {
    this.app.post('/api/auth/login', this.loginUser.bind(this));
  }

  initializeUserRoutes() {
    this.app.get('/api/user/:id', this.getUser.bind(this));
    this.app.put('/api/user/:id', this.updateUser.bind(this)); // VULNERABLE: No sanitization
    this.app.put('/api/user/:id/reset', this.resetUser.bind(this)); // Reset endpoint
  }

  initializeSignupRoutes() {
    // Signup Profiles Routes (XSS vulnerable)
    this.app.get('/api/Signup/profiles', this.getProfiles.bind(this));
    this.app.post('/api/Signup/create-profile', this.createProfile.bind(this));
    this.app.delete('/api/Signup/reset', this.resetProfiles.bind(this));

    // Legacy Signup Routes
    this.app.get('/api/Signup/users', this.getUsers.bind(this));
    this.app.post('/api/Signup/signup', this.signupUser.bind(this));
    this.app.delete('/api/Signup/reset-users', this.resetUsers.bind(this));
  }

  // Route Handlers
  async loginUser(req, res) {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'نام کاربری و رمز عبور الزامی هستند' });
    }

    try {
      // Check if user exists with the given credentials
      const user = await this.query(
        'SELECT * FROM users WHERE username = ? AND password = ?',
        [username, password]
      );

      if (user.length > 0) {
        res.json({ 
          message: 'ورود موفقیت‌آمیز بود!',
          user: {
            id: user[0].id,
            username: user[0].username,
            email: user[0].email,
            bio: user[0].bio || '',
            website: user[0].website || ''
          }
        });
      } else {
        res.status(401).json({ error: 'نام کاربری یا رمز عبور اشتباه است' });
      }
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'خطا در ورود به سیستم' });
    }
  }

  async getUser(req, res) {
    const { id } = req.params;

    try {
      const user = await this.query(
        'SELECT id, username, email, bio, website, created_at FROM users WHERE id = ?',
        [id]
      );

      if (user.length > 0) {
        res.json({ user: user[0] });
      } else {
        res.status(404).json({ error: 'کاربر یافت نشد' });
      }
    } catch (error) {
      console.error('Get user error:', error);
      res.status(500).json({ error: 'خطا در دریافت اطلاعات کاربر' });
    }
  }

  async updateUser(req, res) {
    const { id } = req.params;
    const { username, email, bio, website } = req.body;

    if (!username || !email) {
      return res.status(400).json({ error: 'نام کاربری و ایمیل الزامی هستند' });
    }

    try {
      // VULNERABLE: Direct insertion without sanitization - XSS training
      const result = await this.runQuery(
        'UPDATE users SET username = ?, email = ?, bio = ?, website = ? WHERE id = ?',
        [username, email, bio, website, id]
      );

      if (result.changes > 0) {
        res.json({ 
          message: 'اطلاعات کاربر با موفقیت به‌روزرسانی شد!',
          user: {
            id: parseInt(id),
            username,
            email,
            bio,
            website
          }
        });
      } else {
        res.status(404).json({ error: 'کاربر یافت نشد' });
      }
    } catch (error) {
      console.error('Update user error:', error);
      res.status(500).json({ error: 'خطا در به‌روزرسانی اطلاعات کاربر' });
    }
  }

  async resetUser(req, res) {
    const { id } = req.params;

    try {
      // Reset user data to default values (keep username, email, password)
      const result = await this.runQuery(
        'UPDATE users SET bio = NULL, website = NULL WHERE id = ?',
        [id]
      );

      if (result.changes > 0) {
        // Get the updated user
        const user = await this.query(
          'SELECT id, username, email, bio, website FROM users WHERE id = ?',
          [id]
        );

        if (user.length > 0) {
          res.json({ 
            message: 'پروفایل با موفقیت بازنشانی شد!',
            user: user[0]
          });
        } else {
          res.status(404).json({ error: 'کاربر یافت نشد' });
        }
      } else {
        res.status(404).json({ error: 'کاربر یافت نشد' });
      }
    } catch (error) {
      console.error('Reset user error:', error);
      res.status(500).json({ error: 'خطا در بازنشانی پروفایل' });
    }
  }

  async getProfiles(req, res) {
    try {
      const rows = await this.query('SELECT * FROM Signup_profiles ORDER BY created_at DESC');
      res.json({ profiles: rows });
    } catch (error) {
      res.status(500).json({ error: 'خطا در دریافت اطلاعات پروفایل‌ها' });
    }
  }

  async createProfile(req, res) {
    const { username, email, website } = req.body;

    if (!username || !email) {
      return res.status(400).json({ error: 'نام کاربری و ایمیل الزامی هستند' });
    }

    try {
      // VULNERABLE: No sanitization - for XSS training
      const result = await this.runQuery(
        'INSERT INTO Signup_profiles (username, email, website) VALUES (?, ?, ?)',
        [username, email, website]
      );

      res.json({ 
        message: 'پروفایل با موفقیت ایجاد شد!',
        profileId: result.lastID
      });
    } catch (error) {
      res.status(500).json({ error: 'خطا در ایجاد پروفایل' });
    }
  }

  async resetProfiles(req, res) {
    try {
      await this.runQuery('DELETE FROM Signup_profiles');
      res.json({ message: 'تمام پروفایل‌ها پاک شدند' });
    } catch (error) {
      res.status(500).json({ error: 'خطا در پاک کردن داده‌ها' });
    }
  }

  async getUsers(req, res) {
    try {
      const rows = await this.query('SELECT * FROM Signup_users ORDER BY created_at DESC');
      res.json({ users: rows });
    } catch (error) {
      res.status(500).json({ error: 'خطا در دریافت اطلاعات کاربران' });
    }
  }

  async signupUser(req, res) {
    const { username, email, bio } = req.body;

    if (!username || !email) {
      return res.status(400).json({ error: 'نام کاربری و ایمیل الزامی هستند' });
    }

    try {
      const result = await this.runQuery(
        'INSERT INTO Signup_users (username, email, bio) VALUES (?, ?, ?)',
        [username, email, bio]
      );

      res.json({ 
        message: 'کاربر با موفقیت ثبت شد!',
        userId: result.lastID
      });
    } catch (error) {
      res.status(500).json({ error: 'خطا در ثبت کاربر' });
    }
  }

  async resetUsers(req, res) {
    try {
      await this.runQuery('DELETE FROM Signup_users');
      res.json({ message: 'تمام کاربران پاک شدند' });
    } catch (error) {
      res.status(500).json({ error: 'خطا در پاک کردن داده‌ها' });
    }
  }

  healthCheck(req, res) {
    res.json({ 
      message: 'XSS Training API is running!',
      tasks: {
        task1: 'HTML Modification Challenge',
        Signup: 'Profile Form XSS', 
        dashboard: 'User Dashboard XSS',
        endpoints: {
          auth: {
            login: 'POST /api/auth/login'
          },
          user: {
            get: '/api/user/:id',
            update: 'PUT /api/user/:id',
            reset: 'PUT /api/user/:id/reset'
          },
          Signup_profiles: {
            get: '/api/Signup/profiles',
            create: '/api/Signup/create-profile',
            reset: 'DELETE /api/Signup/reset'
          },
        },
        test_credentials: {
          admin: { username: 'admin', password: 'admin123' },
          david: { username: 'david', password: '123456' },
          mike: { username: 'mike', password: 'abcd123' }
        }
      }
    });
  }

  // Database helper methods
  query(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  runQuery(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.run(sql, params, function(err) {
        if (err) reject(err);
        else resolve({ lastID: this.lastID, changes: this.changes });
      });
    });
  }

  start() {
    this.app.listen(this.port, () => {
      console.log(`🚀 Server running on http://localhost:${this.port}`);
      console.log(`📊 API Health: http://localhost:${this.port}/api/health`);
      console.log(`🔐 Login: POST http://localhost:${this.port}/api/auth/login`);
      console.log(`👤 User Dashboard: PUT http://localhost:${this.port}/api/user/:id`);
      console.log(`🔄 User Reset: PUT http://localhost:${this.port}/api/user/:id/reset`);
      console.log(`🎯 Signup Profiles: http://localhost:${this.port}/api/Signup/profiles`);
      console.log('⚠️  This server contains intentional XSS vulnerabilities for training purposes');
      console.log('\nTest Credentials:');
      console.log('👤 admin / admin');
      console.log('👤 david / 1234');
    });
  }
}

// Start the server
const server = new ExpressServer();
server.start();

module.exports = ExpressServer;