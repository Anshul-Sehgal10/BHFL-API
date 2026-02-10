import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routes from "./routes.js";

const app = express();

dotenv.config({quiet: true}); 
app.use(cors());
app.use(express.json());

app.use("/", routes);

// Global error handler (NO CRASHES)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    is_success: false,
    official_email: process.env.OFFICIAL_EMAIL,
    error: "Internal server error",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
