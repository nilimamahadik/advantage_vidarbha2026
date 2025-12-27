import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import rateLimit from "express-rate-limit";
import connectDB from "./config/database.js";
import errorHandler from "./middleware/errorHandler.js";

// Route imports
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import stateRoutes from "./routes/stateRoutes.js";
import cityRoutes from "./routes/cityRoutes.js";
import venueRoutes from "./routes/venueRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import eventDayRoutes from "./routes/eventDayRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";
import presenterRoutes from "./routes/presenterRoutes.js";
import sponsorRoutes from "./routes/sponsorRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import cuponRoutes from "./routes/cuponRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import roleRoutes from "./routes/roleRoutes.js";
import screenRoutes from "./routes/screenRoutes.js";
import eventSponsorRoutes from "./routes/eventSponsorRoutes.js";
import popupImageRoutes from "./routes/popupImageRoutes.js";
import appSettingRoutes from "./routes/appSettingRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";
import hallZoneRoutes from "./routes/hallZoneRoutes.js";
import boothRoutes from "./routes/boothRoutes.js";
import exhibitorRoutes from "./routes/exhibitorRoutes.js";
import visitorRoutes from "./routes/visitorRoutes.js";
import speakerRoutes from "./routes/speakerRoutes.js";
import vendorRoutes from "./routes/vendorRoutes.js";
import helpTicketRoutes from "./routes/helpTicketRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(compression());
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Rate limiting - general API rate limit
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 500, // increased for development - limit each IP to 500 requests per windowMs
  message: {
    success: false,
    message: "Too many requests, please try again later.",
  },
});
app.use("/api/", limiter);

// Specific rate limiter for auth endpoints (login/signup)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // limit login/signup attempts to 20 per 15 minutes
  message: {
    success: false,
    message: "Too many login attempts, please try again after 15 minutes.",
  },
  skipSuccessfulRequests: true, // don't count successful requests
});
app.use("/api/admin/login", authLimiter);
app.use("/api/admin/signup", authLimiter);

// Static files
app.use("/uploads", express.static("uploads"));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running" });
});

// API Routes
app.use("/api/admin", authRoutes);
app.use("/api/admin/user", userRoutes);
app.use("/api/admin/event", eventRoutes);
app.use("/api/state", stateRoutes);
app.use("/api/city", cityRoutes);
app.use("/api/venue", venueRoutes);
app.use("/api/admin/category", categoryRoutes);
app.use("/api/admin/day", eventDayRoutes);
app.use("/api/admin/session", sessionRoutes);
app.use("/api/admin/presenter", presenterRoutes);
app.use("/api/admin/sponsor", sponsorRoutes);
app.use("/api/admin/blog", blogRoutes);
app.use("/api/admin/contectus", contactRoutes);
app.use("/api/admin/cuponcode", cuponRoutes);
app.use("/api/admin/order", orderRoutes);
app.use("/api/app/order", orderRoutes);
app.use("/api/admin/dashbord", dashboardRoutes);
app.use("/api/roles", roleRoutes);
// console.log("Registering screen routes");
app.use("/api/screens", screenRoutes);
app.use("/api/admin/eventsponsor", eventSponsorRoutes);
app.use("/api/admin/popupimage", popupImageRoutes);
app.use("/api/admin/appsetting", appSettingRoutes);
app.use("/api/app/user", appSettingRoutes);
app.use("/api/admin/ticket", ticketRoutes);
app.use("/api/admin/hall", hallZoneRoutes);
app.use("/api/admin/booth", boothRoutes);
app.use("/api/admin/exhibitor", exhibitorRoutes);
app.use("/api/admin/visitor", visitorRoutes);
app.use("/api/admin/speaker", speakerRoutes);
app.use("/api/admin/vendor", vendorRoutes);
app.use("/api/admin/helpticket", helpTicketRoutes);
app.use("/api/admin/notification", notificationRoutes);

// App routes (public/user-facing)
app.use("/api/app/category", categoryRoutes);
app.use("/api/app/city", cityRoutes);
app.use("/api/app/state", stateRoutes);
app.use("/api/app/event", eventRoutes);
app.use("/api/app/blog", blogRoutes);
app.use("/api/app/sponser", sponsorRoutes);

// Error handler (must be last)
app.use(errorHandler);

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
});

export default app;
