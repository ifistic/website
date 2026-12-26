
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { neon } = require("@neondatabase/serverless");

const app = express();

const sql = neon(process.env.DATABASE_URL);

app.use(cors({
  origin: [
    "https://ubokobong.com",
    "https://www.ubokobong.com"
  ]
}));

app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => {
  res.json({
    status: "Ifistic backend is running"
  });
});

app.post("/api/contacts", async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      address,
      email,
      phone_number,
      country,
      message
    } = req.body;

    const fields = {
      first_name,
      last_name,
      address,
      email,
      phone_number,
      country,
      message
    };

    for (const [key, value] of Object.entries(fields)) {
      if (typeof value !== "string" || !value.trim()) {
        return res.status(400).json({
          error: `${key.replaceAll("_", " ")} is required`
        });
      }
    }

    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      return res.status(400).json({
        error: "Invalid email address"
      });
    }

    if (!/^\+?[0-9\s()-]{7,20}$/.test(phone_number.trim())) {
      return res.status(400).json({
        error: "Invalid phone number"
      });
    }

    if (message.trim().length < 10) {
      return res.status(400).json({
        error: "Message must be at least 10 characters"
      });
    }

    const result = await sql`
      INSERT INTO contacts (
        first_name,
        last_name,
        address,
        email,
        phone_number,
        country,
        message
      )
      VALUES (
        ${first_name.trim()},
        ${last_name.trim()},
        ${address.trim()},
        ${email.trim()},
        ${phone_number.trim()},
        ${country.trim()},
        ${message.trim()}
      )
      RETURNING id, created_at
    `;

    res.status(201).json({
      success: true,
      message: "Message submitted successfully!",
      contact: result[0]
    });

  } catch (error) {
    console.error("Database error:", error.message);

    res.status(500).json({
      error: "Unable to submit your message."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Ifistic API running on port ${PORT}`);
});
