const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class DatabaseManager {
  constructor() {
    this.dbPath = path.join(__dirname, 'shopping.db');
    this.db = new sqlite3.Database(this.dbPath);
  }

  initializeTables() {
    return new Promise((resolve, reject) => {
      this.db.serialize(() => {
        try {
          this.createUsersTable();
          this.createSignupTables();
          this.createTestUsers();
          resolve();
        } catch (error) {
          reject(error);
        }
      });
    });
  }

  createUsersTable() {
    const query = `
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        bio TEXT,
        website TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;
    this.db.run(query);
  }

  createSignupTables() {
    const signupProfilesQuery = `
      CREATE TABLE IF NOT EXISTS Signup_profiles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        email TEXT NOT NULL,
        website TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    const signupUsersQuery = `
      CREATE TABLE IF NOT EXISTS Signup_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        email TEXT NOT NULL,
        bio TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `;

    this.db.run(signupProfilesQuery);
    this.db.run(signupUsersQuery);
  }

  createTestUsers() {
  const testUsers = [
    { username: 'admin', email: 'admin@example.com', password: 'admin123', bio: 'مدیر سیستم', website: 'https://admin.example.com' },
    { username: 'david', email: 'david@example.com', password: '123456', bio: 'کاربر عادی', website: 'https://david.example.com' },
    { username: 'mike', email: 'mike@example.com', password: 'abcd123', bio: 'علاقه‌مند به تکنولوژی', website: 'https://mike.example.com' }
  ];

  testUsers.forEach(user => {
    const query = `INSERT OR IGNORE INTO users (username, email, password, bio, website) VALUES (?, ?, ?, ?, ?)`;
    this.db.run(query, [user.username, user.email, user.password, user.bio, user.website], (err) => {
      if (err) {
        console.error('Error creating test user:', err);
      } else {
        console.log(`Test user created: ${user.username}`);
      }
    });
  });
}

  getDB() {
    return this.db;
  }

  close() {
    this.db.close();
  }
}

module.exports = DatabaseManager;