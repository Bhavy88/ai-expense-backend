module.exports = (note, amount) => `
Expense: ${note}
Amount: ₹${amount}

Return JSON:
{
  "category": "",
  "type": "Need or Want",
  "advice": ""
}
`;
