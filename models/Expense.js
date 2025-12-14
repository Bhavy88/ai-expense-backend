const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  amount: Number,
  note: String,
  category: String,
  type: String,
  advice: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Expense", expenseSchema);
