const { resolve } = require("path");
let db=require("../../db");
const { rejects } = require("assert");

exports.AddStore=(store_name,store_email,store_address,owner_id)=>{
    return new Promise((resolve,rejects)=>{
        db.query("insert into stores(store_name,store_email,store_address,owner_id) values (?,?,?,?)",[store_name,store_email,store_address,owner_id],(err,result)=>{
            if(err)
            {
                rejects(err);
                console.log(err);
            }
            else{
                resolve(result);
            }
        });
    });
}

exports.ViewStore = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `SELECT 
         s.sid,
         s.store_name,
         s.store_email,
         s.store_address,
         s.created_at,
         s.updated_at,
         u.id AS owner_id,
         u.name AS owner_name,
         u.email AS owner_email,
         COALESCE(AVG(r.rating_value), 0) AS avg_rating
       FROM stores s
       JOIN users u ON s.owner_id = u.id
       LEFT JOIN ratings r ON r.store_id = s.sid
       GROUP BY s.sid`,
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};

exports.addRating = (user_id, store_id, rating_value) => {
  return new Promise((resolve, reject) => {
    db.query(
      `INSERT INTO ratings (user_id, store_id, rating_value) 
       VALUES (?, ?, ?) 
       ON DUPLICATE KEY UPDATE rating_value = VALUES(rating_value), updated_at = CURRENT_TIMESTAMP`,
      [user_id, store_id, rating_value],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};


exports.getAllRatings = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `SELECT r.rid, r.rating_value, r.user_id, r.created_at,
              s.store_name,
              u.name AS user_name, u.email AS user_email
       FROM ratings r
       JOIN stores s ON r.store_id = s.sid
       JOIN users u ON r.user_id = u.id
       ORDER BY r.created_at DESC`,
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};

exports.getRatingsByStore = (store_id) => {
  return new Promise((resolve, reject) => {
    db.query(
      `SELECT r.rid, r.rating_value, r.user_id, r.created_at,
              s.store_name,
              u.name AS user_name, u.email AS user_email
       FROM ratings r
       JOIN stores s ON r.store_id = s.sid
       JOIN users u ON r.user_id = u.id
       WHERE r.store_id = ?
       ORDER BY r.created_at DESC`,
      [store_id],
      (err, result) => {
        if (err) return reject(err);
        resolve(result);
      }
    );
  });
};


exports.getTopStores = () => {
  return new Promise((resolve, reject) => {
    db.query(
      `SELECT s.sid, s.store_name, s.store_email, 
              COALESCE(AVG(r.rating_value), 0) AS avg_rating,
              COUNT(r.rid) AS total_ratings
       FROM stores s
       LEFT JOIN ratings r ON s.sid = r.store_id
       GROUP BY s.sid
       ORDER BY avg_rating DESC
       LIMIT 5`,
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};


exports.getStoresByOwner = (ownerId) => {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT s.sid, s.store_name, s.store_email, s.store_address,
             ROUND(AVG(r.rating_value), 2) AS avg_rating,
             COUNT(r.rid) AS total_ratings
      FROM stores s
      LEFT JOIN ratings r ON s.sid = r.store_id
      WHERE s.owner_id = ?
      GROUP BY s.sid, s.store_name, s.store_email, s.store_address
    `;
    db.query(query, [ownerId], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};

// Get all ratings for stores owned by this owner
exports.getRatingsByOwner = (ownerId) => {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT r.rid, r.rating_value, r.created_at,
             u.id AS user_id, u.name AS user_name, u.email AS user_email,
             s.sid AS store_id, s.store_name
      FROM ratings r
      INNER JOIN users u ON r.user_id = u.id
      INNER JOIN stores s ON r.store_id = s.sid
      WHERE s.owner_id = ?
      ORDER BY r.created_at DESC
    `;
    db.query(query, [ownerId], (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });
};
