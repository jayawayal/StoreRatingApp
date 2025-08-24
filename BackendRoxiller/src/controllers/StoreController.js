let Storemdl=require("../models/StoreModel");
let db=require("../../db");

exports.AddStore = async (req, res) => {
  try {
    const { store_name, store_email, store_address, owner_id } = req.body;

    
    if (!store_name || !store_email || !store_address || !owner_id) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    if (isNaN(Number(owner_id))) {
      return res
        .status(400)
        .json({ success: false, message: "owner_id must be a number" });
    }


    const [owners] = await db
      .promise()
      .query("SELECT id, role FROM users WHERE id = ?", [owner_id]);
    if (!owners || owners.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Owner (user) not found" });
    }
    if (owners[0].role !== "OWNER") {
      return res.status(400).json({
        success: false,
        message: "Given owner_id does not belong to a user with role OWNER",
      });
    }

    
    const result = await Storemdl.AddStore(
      store_name,
      store_email,
      store_address,
      Number(owner_id)
    );

    return res.status(201).json({
      success: true,
      message: "Store added successfully",
      data: { insertId: result.insertId },
    });
  } catch (err) {
    console.error("Error in addStore:", err);

 
    if (err && err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Store email already exists",
        code: err.code,
      });
    }
    if (err && err.code === "ER_NO_REFERENCED_ROW_2") {
      return res.status(400).json({
        success: false,
        message: "Invalid owner_id (foreign key failed)",
        code: err.code,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
};


exports.ViewStore = async (req, res) => {
  try {
    const result = await Storemdl.ViewStore();

    if (!result || result.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No stores found",
      });
    }

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (err) {
    console.error("Error in ViewStore:", err);
    res.status(500).json({
      success: false,
      message: "Error fetching stores",
      error: err.message,
    });
  }
};

exports.AddRating = async (req, res) => {
  try {
    console.log("Decoded User from JWT:", req.user); 
    const { store_id, rating_value } = req.body;
    const user_id = req.user?.user_id; // from JWT

    if (!user_id || !store_id || !rating_value) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    await Storemdl.addRating(user_id, store_id, rating_value);
    
    res.json({
      success: true,
      message: "Rating added or updated successfully",
    });
  } catch (err) {
    console.error("AddRating error:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};



exports.ViewRatings = async (req, res) => {
  try {
    const result = await Storemdl.getAllRatings();
    res.json({ success: true, data: result });
  } catch (err) {
    console.error( err); 
    res.status(500).json({ success: false, message: "Error fetching ratings", error: err.message });
  }
};

// Ratings for one store
exports.ViewRatingsByStore = async (req, res) => {
  try {
    const { store_id } = req.params;
    const result = await Storemdl.getRatingsByStore(store_id);

    if (!result.length) {
      return res.status(404).json({ success: false, message: "No ratings found" });
    }

    res.json({ success: true, data: result });
  } catch (err) {
    console.error( err); // full error log
    res.status(500).json({ success: false, message: "Error fetching ratings", error: err.message });
  }
};

exports.getTopStores = async (req, res) => {
  try {
    const result = await Storemdl.getTopStores();
    res.json({ success: true, data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching top stores" });
  }
};

exports.getOwnerDashboard = async (req, res) => {
  try {
    const ownerId = req.user.user_id; // Extracted from JWT

    const stores = await Storemdl.getStoresByOwner(ownerId);

    if (!stores || stores.length === 0) {
      return res.status(200).json({
        success: true,
        stores: [],
        ratings: [],
        message: "No stores found for this owner"
      });
    }

    
    const ratings = await Storemdl.getRatingsByOwner(ownerId);

    return res.status(200).json({
      success: true,
      stores,
      ratings
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch owner dashboard",
      error: err.message
    });
  }
};