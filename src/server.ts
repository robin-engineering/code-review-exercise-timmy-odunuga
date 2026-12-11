import express from "express";
import cors from "cors";
import * as db from "./db";

const app = express();
app.use(cors());
app.use(express.json());

// GET /api/desks?date=2024-03-15
app.get("/api/desks", async (req, res) => {
  const { date } = req.query;

  const desks = await db.query(
    `SELECT * FROM desks WHERE is_enabled = true`
  );

  const results = [];
  for (const desk of desks) {
    const bookings = await db.query(
      `SELECT * FROM bookings WHERE desk_id = ${desk.id} AND date = '${date}'`
    );
    results.push({
      ...desk,
      isBooked: bookings.length > 0,
    });
  }

  res.json(results);
});

// POST /api/desks/:id/book
app.post("/api/desks/:id/book", async (req, res) => {
  const deskId = req.params.id;
  const { userId, date } = req.body;

  const desks = await db.query(
    `SELECT * FROM desks WHERE id = ${deskId}`
  );

  if (desks.length === 0) {
    res.status(404).json({ error: "Desk not found" });
    return;
  }

  const existing = await db.query(
    `SELECT * FROM bookings WHERE desk_id = ${deskId} AND date = '${date}'`
  );

  if (existing.length > 0) {
    res.status(409).json({ error: "Desk already booked for this date" });
    return;
  }

  const result = await db.query(
    `INSERT INTO bookings (desk_id, user_id, date)
     VALUES (${deskId}, ${userId}, '${date}')
     RETURNING *`
  );

  res.json(result[0]);
});

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
