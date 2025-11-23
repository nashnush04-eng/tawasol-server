const cors = require("cors");
const express = require("express");
const connectDB = require("./config/db.js");

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/users", require("./routes/users.js"));
app.use("/api/profiles", require("./routes/profiles.js"));
app.use("/api/posts", require("./routes/posts.js"));

// Connect to DB
connectDB();

// Serve React build
app.use(express.static(__dirname + "/public"));

// Redirect all other routes to React
app.get("*", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server has started on port ${PORT}`);
});
