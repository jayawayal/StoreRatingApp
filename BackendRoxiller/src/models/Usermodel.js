const db = require("../../db");
const bcrypt = require("bcryptjs");

// Add user
exports.adduser = (name, email, password, address, role) => {
  return new Promise(async (resolve, reject) => {
    try {
      db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
        if (err) return reject({ message: "Database error", code: 500 });
        if (result.length > 0) return reject({ message: "Email already exists", code: 409 });

        const hashedPassword = await bcrypt.hash(password, 10);
        db.query(
          "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)",
          [name, email, hashedPassword, address, role],
          (err2) => {
            if (err2) return reject({ message: "Database error", code: 500 });
            resolve({ message: "User added successfully", code: 200 });
          }
        );
      });
    } catch {
      reject({ message: "Password hashing failed", code: 500 });
    }
  });
};

// Validate login
exports.validateUser = (email, password) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT id AS user_id, name, email, password, role FROM users WHERE email = ?",
      [email],
      async (err, result) => {
        if (err) return reject(err);
        if (result.length === 0) return reject(new Error("Invalid Credentials"));

        const match = await bcrypt.compare(password, result[0].password);
        if (!match) return reject(new Error("Invalid Credentials"));

        resolve(result);
      }
    );
  });
};

// Get user profile
exports.getUserProfile = (userId) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT id, name, email, address, role FROM users WHERE id = ?",
      [userId],
      (err, result) => {
        if (err) return reject(err);
        resolve(result[0] || null);
      }
    );
  });
};

// Update user profile
exports.updateUserProfile = (userId, name, email, address) => {
  return new Promise((resolve, reject) => {
    db.query(
      "UPDATE users SET name = ?, email = ?, address = ?, updated_AT = NOW() WHERE id = ?",
      [name, email, address, userId],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

// Get user password
exports.getUserPassword = (userId) => {
  return new Promise((resolve, reject) => {
    db.query("SELECT password FROM users WHERE id = ?", [userId], (err, result) => {
      if (err) return reject(err);
      resolve(result[0] || null);
    });
  });
};

// Update user password
exports.updateUserPassword = (userId, hashedPassword) => {
  return new Promise((resolve, reject) => {
    db.query("UPDATE users SET password = ? WHERE id = ?", [hashedPassword, userId], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

// View All Users
exports.ViewAllUsers = () => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT id, name, email, address, role, created_AT, updated_AT FROM users",
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};

// View Users by Role
exports.ViewUserByRole = (role) => {
  return new Promise((resolve, reject) => {
    db.query(
      "SELECT id, name, email, address, role, created_AT, updated_AT FROM users WHERE role = ?",
      [role],
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};

// Check if Admin exists
exports.findAdmin = () => {
  return new Promise((resolve, reject) => {
    db.query("SELECT 1 FROM users WHERE role = 'ADMIN' LIMIT 1", (err, result) => {
      if (err) return reject(err);
      resolve(result.length > 0);
    });
  });
};
