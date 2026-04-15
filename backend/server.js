const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [];
let orders = [];

/* ---------------- SIGNUP ---------------- */
app.post("/signup", (req, res) => {
  const { name, phone, email, address, password } = req.body;

  const existingUser = users.find(u => u.email === email);

  if (existingUser) {
    return res.json({ message: "User already exists" });
  }

  const newUser = { name, phone, email, address, password };
  users.push(newUser);

  console.log("✅ User Registered:", newUser);

  res.json({ message: "Signup successful" });
});

/* ---------------- LOGIN ---------------- */
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    console.log("✅ Login success:", email);
    res.json({ message: "Login successful" });
  } else {
    console.log("❌ Login failed:", email);
    res.status(401).json({ message: "Invalid credentials" });
  }
});

/* ---------------- PLACE ORDER ---------------- */
app.post("/order", (req, res) => {
  orders.push(req.body);
  console.log("🛒 New Order:", req.body);

  res.json({ message: "Order placed" });
});

/* ---------------- GET ORDERS ---------------- */
app.get("/orders", (req, res) => {
  res.json(orders);
});

/* ---------------- TEST ROUTE ---------------- */
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

/* ---------------- START SERVER ---------------- */
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});