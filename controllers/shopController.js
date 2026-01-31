const Shop = require("../models/Shop");
const Notify = require("../models/Notify");
const jwt = require("jsonwebtoken");
const { generateOTP, saveOTP, verifyOTP } = require("../utils/otpStore");

// USER
const getShops = async (req, res) => {
  const { category } = req.query;
  const shops = await Shop.find({ category, isVerified: true });
  res.json(shops);
};

const getShopById = async (req, res) => {
  const shop = await Shop.findById(req.params.id);
  res.json(shop);
};

// CREATE SHOP
const createShop = async (req, res) => {
  const shop = await Shop.create(req.body);
  res.json(shop);
};

// OTP
const requestOTP = async (req, res) => {
  const { phone } = req.body;
  const otp = generateOTP();
  saveOTP(phone, otp);
  console.log("OTP:", otp);
  res.json({ message: "OTP sent" });
};

const verifyOTPController = async (req, res) => {
  const { phone, otp } = req.body;

  if (!verifyOTP(phone, otp)) {
    return res.status(401).json({ message: "Invalid OTP" });
  }

  const shop = await Shop.findOne({ phone });
  if (!shop) {
    return res.status(404).json({ message: "No shop linked to this phone" });
  }

  const token = jwt.sign({ shopId: shop._id }, process.env.JWT_SECRET, {
    expiresIn: "24h",
  });

  shop.activeSessionId = token;
  await shop.save();

  res.json({ sessionId: token });
};

// 🔔 NOTIFY (WITH DUPLICATE PREVENTION)
const notifyMe = async (req, res) => {
  const { shopId, phone } = req.body;

  const existing = await Notify.findOne({ shopId, phone });
  if (existing) {
    return res.json({ status: "already" });
  }

  await Notify.create({ shopId, phone });
  res.json({ status: "saved" });
};

// SHOPKEEPER
const toggleShop = async (req, res) => {
  const token = req.headers.authorization;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const shop = await Shop.findById(decoded.shopId);

  shop.isOpen = req.body.isOpen;
  await shop.save();

  // (Notification delivery mocked – no cost)
  if (shop.isOpen) {
    const requests = await Notify.find({ shopId: shop._id });
    for (const r of requests) {
      console.log(`📲 Notify ${r.phone}: ${shop.name} is now OPEN`);
    }
    await Notify.deleteMany({ shopId: shop._id });
  }

  res.json({ isOpen: shop.isOpen });
};

const getMyShop = async (req, res) => {
  const token = req.headers.authorization;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const shop = await Shop.findById(decoded.shopId);
  res.json(shop);
};

module.exports = {
  getShops,
  getShopById,
  createShop,
  requestOTP,
  verifyOTP: verifyOTPController,
  notifyMe,
  toggleShop,
  getMyShop,
};
