const { Schema, default: mongoose } = require("mongoose");

const userSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true, min: 3 },
    email: { type: String, required: true, lowerCase: true, unique: true },
    phone: { type: String, required: true, unique: true },
    walletBalance: { type: Number, default: 0, min: 0 },
    isBlocked: { type: Boolean, default: false },
    kycStatus: {
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
    deviceInfoIpAddress: String,
    deviceInfoDeviceType: String,
    deviceInfoOs: String,
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

module.exports = User;
