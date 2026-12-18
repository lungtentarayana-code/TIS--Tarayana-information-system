const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    annualEventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "AnnualEvent",
      required: true
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);