import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import compress from "compression";
import helmet from "helmet";
import cors from "cors";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import projectRoutes from "./routes/project.routes.js";
import educationRoutes from "./routes/education.routes.js";

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compress());
app.use(helmet());
app.use(cors());

app.use("/", userRoutes);
app.use("/", authRoutes);
app.use("/", contactRoutes); // Contact
app.use("/", projectRoutes); // Project
app.use("/", educationRoutes); // Education

// --- 3. Xử lý Lỗi Cuối cùng ---
app.use((err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    // Lỗi JWT token
    res.status(401).json({ error: err.name + ": " + err.message });
  } else if (err) {
    // Các lỗi khác
    res.status(400).json({ error: err.name + ": " + err.message });
    console.log(err);
  }
});

export default app;