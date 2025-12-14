const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// 👇👇 THIS LINE IS THE MAIN FIX 👇👇
app.use("/api/expenses", require("./routes/expenseRoutes"));

const connectDB = require("./config/db");
connectDB();

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
