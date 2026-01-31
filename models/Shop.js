const mongoose = require("mongoose");

const shopSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      enum: ["kirana", "medical", "barber", "hardware", "food"],
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    whatsapp: {
      type: String,
    },

    village: {
      type: String,
      required: true,
    },

    servicesAvailable: {
      type: [String],
      default: [],
    },

    isOpen: {
      type: Boolean,
      default: false,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    activeSessionId: {
      type: String,
      default: null,
    },

    createdBy: {
      type: String,
      enum: ["admin", "self"],
      default: "admin",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Shop", shopSchema);
