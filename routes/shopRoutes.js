const express = require("express");
const router = express.Router();

const {
  getShops,
  getShopById,
  createShop,
  requestOTP,
  verifyOTP,
  notifyMe,
  toggleShop,
  getMyShop,
} = require("../controllers/shopController");

// USER
router.get("/shops", getShops);
router.get("/shops/:id", getShopById);

// SHOP CREATE
router.post("/shops", createShop);

// OTP
router.post("/otp/request", requestOTP);
router.post("/otp/verify", verifyOTP);

// NOTIFY
router.post("/notify", notifyMe);

// SHOPKEEPER
router.get("/my-shop", getMyShop);
router.post("/shop/toggle", toggleShop);

module.exports = router;
