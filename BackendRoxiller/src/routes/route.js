let express = require("express");
let router = express.Router();
let userCtrl = require("../controllers/UserController");
let storeCtrl = require("../controllers/StoreController");
const auth = require("../middleware/AuthMiddleware");


router.post("/api/register/user", userCtrl.UserAdd);
router.post("/api/login", userCtrl.validateUser);
router.put("/api/profile/update", auth.verifyToken, userCtrl.updateProfile);
router.post("/api/profile/updatePassword", auth.verifyToken, userCtrl.updatePassword);
router.get("/api/profile", auth.verifyToken, userCtrl.getProfile);

router.get("/api/viewUser", userCtrl.viewUser);
router.get("/api/viewOwners", userCtrl.viewOwners);


router.post("/api/addStore", storeCtrl.AddStore);
router.get("/api/ViewStore", storeCtrl.ViewStore);
router.post("/api/addRating", auth.verifyToken, storeCtrl.AddRating);
router.get("/api/viewRatings", storeCtrl.ViewRatings);
router.get("/api/viewRatings/:store_id", storeCtrl.ViewRatingsByStore);
router.get("/api/topStores", storeCtrl.getTopStores);


router.get("/api/owner/dashboard", auth.verifyToken, storeCtrl.getOwnerDashboard);

module.exports = router;
