const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());
app.use(express.static(__dirname)); // Serves index.html + all files

// Temporary in-memory database
let users = [];
let orders = [];

/* =============================
   REGISTER API
============================== */
app.post("/api/register", (req, res) => {
    const { name, email, password } = req.body;

    if (users.find(u => u.email === email)) {
        return res.json({ success: false, error: "Email already exists" });
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);

    const userWithoutPass = { ...newUser };
    delete userWithoutPass.password;

    res.json({ success: true, user: userWithoutPass });
});

/* =============================
   LOGIN API
============================== */
app.post("/api/login", (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
        return res.json({ success: false, error: "Invalid email or password" });
    }

    const userWithoutPass = { ...user };
    delete userWithoutPass.password;

    res.json({ success: true, user: userWithoutPass });
});

/* =============================
   PAYMENT API
============================== */
app.post("/api/payment", (req, res) => {
    const { amount, method } = req.body;

    const success = Math.random() > 0.1; // 90% success rate
    if (!success) {
        return res.json({ success: false, error: "Payment failed. Try again." });
    }

    res.json({
        success: true,
        transactionId: "TXN" + Date.now()
    });
});

/* =============================
   CREATE ORDER
============================== */
app.post("/api/orders", (req, res) => {
    const order = {
        id: "ORD" + Date.now(),
        ...req.body,
        status: "confirmed",
        createdAt: new Date().toISOString()
    };

    orders.push(order);

    res.json({ success: true, order });
});

/* =============================
   SERVE FRONTEND FILE
============================== */
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

/* =============================
   START SERVER
============================== */
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
    console.log("Server running on port", PORT);
});