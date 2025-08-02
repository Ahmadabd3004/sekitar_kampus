const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./models");

// Import Rute
const userRoutes = require("./routes/userRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const authRoutes = require("./routes/authRoutes");
const serviceTypeRoutes = require("./routes/serviceTypeRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Gunakan Rute
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/servicetypes", serviceTypeRoutes);
// Jalankan Server
db.sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server berjalan lancar di port ${PORT}.`);
  });
});
