const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Routes
app.use("/api/auth", require("./Routes/AuthRoute"));
app.use("/api/admin", require("./Routes/AdminRoute"));
app.use("/api/players", require("./Routes/PlayerRoute"));
/*app.use("/api/events", require("./Routes/eventRoutes"));
app.use("/api/stats", require("./Routes/statRoutes"));
app.use("/api/announcements", require("./Routes/announcementRoutes"));
*/
// Error handler (optional but recommended)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Server Error" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));