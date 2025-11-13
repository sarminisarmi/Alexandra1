const mongoose = require("mongoose");

const extraServiceSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["electricity", "water", "others"],
    required: true
  },
  ratePerUnit: { type: Number, default: 0 },
  checkInReading: { type: Number, default: 0 },
  checkOutReading: { type: Number, default: 0 },
  totalUnits: { type: Number, default: 0 },
  usageUnit: { type: Number, default: 0 },
  pricePerUnit: { type: Number, default: 0 },
  serviceName: { type: String, default: "" },
  rate: { type: Number, default: 0 },
  unit: { type: Number, default: 0 },
  amount: { type: Number, default: 0 }
});

const bookingSchema = new mongoose.Schema({
  guest: {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    guestType: { type: String, required: true, enum: ["local", "foreign"] },
    placeOrCountry: { type: String, trim: true },
    introduced: { type: String, enum: ["yes", "no"], default: "no" },
    introducedBy: { type: String, trim: true }
  },
  stay: {
    from: { type: Date, required: true },
    to: { type: Date, required: true },
    days: { type: Number, required: true, min: 1 },
    season: { type: String, enum: ["regular", "peak", "offpeak"], default: "regular" },
    apartment: { type: String, required: true },
    floor: { type: String, default: "" },
    unit: { type: String, default: "" },
    bookingStatus: { type: String, default: "pending" },
    customStatus: { type: String, default: "" },
    extras: { type: [extraServiceSchema], default: [] }
  },
  pricing: {
    tierLabel: { type: String, default: "" },
    baseDaily: { type: Number, default: 0 },
    seasonLabel: { type: String, default: "" },
    seasonMultiplier: { type: Number, default: 1 },
    subtotal: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    discountType: { type: String, enum: ["amount", "percent"], default: "amount" },
    tax: { type: Number, default: 0 },
    grandTotal: { type: Number, required: true, default: 0 },
    paymentType: { type: String, enum: ["full", "advance", "other"], default: "full" },
    amountPaid: { type: Number, default: 0 },
    paymentStatus: { type: String, enum: ["pending", "partial", "done"], default: "pending" },
    balance: { type: Number, default: 0 }
  },
  receiptNo: { type: String, unique: true }
}, { timestamps: true });

// Pre-save middleware to generate unique receipt number safely
bookingSchema.pre('save', function(next) {
  if (!this.receiptNo) {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0'); // more digits for uniqueness
    this.receiptNo = `AH${year}${month}${day}${random}`;
  }
  next();
});

// Virtual to get final booking status safely
bookingSchema.virtual('finalBookingStatus').get(function() {
  return this.stay?.bookingStatus === "other"
    ? this.stay?.customStatus || "other"
    : this.stay?.bookingStatus || "pending";
});

// Method to calculate extra service amount safely
bookingSchema.methods.calculateExtraAmount = function(extra) {
  if (!extra?.type) return 0;

  switch (extra.type) {
    case "electricity": {
      const units = extra.totalUnits ?? ((extra.checkOutReading ?? 0) - (extra.checkInReading ?? 0));
      const rate = extra.ratePerUnit ?? 0;
      return (units || 0) * (rate || 0);
    }
    case "water": {
      const units = extra.usageUnit ?? 0;
      const rate = extra.pricePerUnit ?? 0;
      return units * rate;
    }
    case "others": {
      const units = extra.unit ?? 0;
      const rate = extra.rate ?? 0;
      return units * rate;
    }
    default:
      return 0;
  }
};

module.exports = mongoose.model("Booking", bookingSchema);
