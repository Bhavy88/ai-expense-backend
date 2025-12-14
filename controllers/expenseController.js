const Expense = require("../models/Expense");

exports.addExpense = async (req, res) => {
  try {
    const { amount, note } = req.body;
    const text = note.toLowerCase();

    let category = "Other";
    let type = "Need";
    let advice = "Track your expenses regularly";

    if (text.includes("chai") || text.includes("coffee") || text.includes("pizza") || text.includes("food")) {
      category = "Food";
      advice = "Small food expenses add up over time";
    } 
    else if (text.includes("uber") || text.includes("bus") || text.includes("auto") || text.includes("travel")) {
      category = "Travel";
      advice = "Consider public transport to save money";
    } 
    else if (text.includes("rent") || text.includes("room")) {
      category = "Rent";
      advice = "Keep rent within 30% of your income";
    } 
    else if (text.includes("shopping") || text.includes("clothes")) {
      category = "Shopping";
      type = "Want";
      advice = "Avoid impulse buying";
    }

    const expense = await Expense.create({
      amount,
      note,
      category,
      type,
      advice
    });

    res.json(expense);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};


exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch expenses" });
  }
};
