

const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const bodyParser = require("body-parser");
const cors = require("cors"); // ✅ Added
const authRoutes = require("./routes/authRoutes");
require("./config/passportConfig")(passport);
require("dotenv").config();

const app = express();
app.use(cors()); // ✅ Enable CORS



// ====== 🧩 Connect to MongoDB Atlas ======
const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://keerthanamadhu998_db_user:keer@123@cluster0.w1ovhzg.mongodb.net/?appName=Cluster0";

mongoose
  .connect(
    "mongodb+srv://keerthanamadhu998_db_user:keer%40123@cluster0.w1ovhzg.mongodb.net/authSystem?retryWrites=true&w=majority",
    { useNewUrlParser: true }
  )
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));


// ====== ⚙️ Middleware ======
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(
  session({
    secret: "secretKey",
    resave: false,
    saveUninitialized: true,
  })
);
app.use(passport.initialize());
app.use(passport.session());

// ====== 🚪 Routes ======
app.use("/auth", authRoutes);

// ====== 🩵 Default Route ======
app.get("/", (req, res) => {
  res.send("✅ Backend is running! Use /auth/register or /auth/login endpoints.");
});

// ====== 🚀 Start Server ======
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
