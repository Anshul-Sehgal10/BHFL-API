import express from "express";
import { fibonacci, primes, lcm, hcf } from "./utils.js";
import dotenv from "dotenv";
import { askAI } from "./ai.js";

dotenv.config({quiet: true}); 

const router = express.Router();
const EMAIL = process.env.OFFICIAL_EMAIL;

// GET /health
router.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
});

// POST /bfhl
router.post("/bfhl", async (req, res) => {
  try {
    const keys = Object.keys(req.body);
    
    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: EMAIL,
        error: "Exactly one key required"
      });
    }

    const key = keys[0];
    const value = req.body[key];

    let data;

    switch (key) {
      case "fibonacci":
        if (!Number.isInteger(value))
          return res.status(400).json({ 
            is_success: false, 
            official_email: EMAIL,
            error: "Invalid input: fibonacci requires an integer"
          });
        data = fibonacci(value);
        break;

      case "prime":
        if (!Array.isArray(value))
          return res.status(400).json({ 
            is_success: false, 
            official_email: EMAIL,
            error: "Invalid input: prime requires an array"
          });
        data = primes(value);
        break;

      case "lcm":
        data = lcm(value);
        break;

      case "hcf":
        data = hcf(value);
        break;

      case "AI":
        data = await askAI(value);
        break;

      default:
        return res.status(400).json({
          is_success: false,
          official_email: EMAIL,
          error: "Invalid key: must be one of fibonacci, prime, lcm, hcf, or AI"
        });
    }

    res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data
    });

  } catch (e) {
    console.error(e);
    res.status(500).json({
      is_success: false,
      official_email: EMAIL,
      error: "Internal server error"
    });
  }
});

export default router;