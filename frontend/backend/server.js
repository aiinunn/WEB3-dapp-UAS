const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const dummyTransactions = [
    { id: 1, from: "0x123...", to: "0x456...", amount: "0.5 ETH" },
    { id: 2, from: "0x789...", to: "0xabc...", amount: "1.2 ETH" },

];

app.get("/api/transactions", (req, res) => {
    res.json({
        success: true,
        data: dummyTransactions
    });
 });

 app.listen(5000, () => {
    console.log("Backend running on http://localhost:5000");
    });