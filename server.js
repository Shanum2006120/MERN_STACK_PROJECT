// Enable JSON body parsing
app.use(express.json());

// -------------------------------------
// Root Route (Health Check)
// -------------------------------------
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Book Management API is running 🚀"
  });
});

// --------------------------------------------------
// ROUTE REGISTRATION
// --------------------------------------------------

// Import authentication-related routes
const authRoutes = require("./routes/authRoutes");

// Import book-related routes
const bookRoutes = require("./routes/bookRoutes");

// Register routes
app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
