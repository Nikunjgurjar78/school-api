const express = require("express");
require("dotenv").config();
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("School Management API is Running...");
});

// Routes
app.use("/api/schools", require("./routes/schoolRoute"));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});