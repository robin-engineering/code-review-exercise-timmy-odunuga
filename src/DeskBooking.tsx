import { useState, useEffect } from "react";
import type { Desk } from "./types";

export default function DeskBooking() {
  const [desks, setDesks] = useState<Desk[]>([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [loading, setLoading] = useState(false);
  const [bookingDeskId, setBookingDeskId] = useState<number | null>(null);

  useEffect(() => {
    fetchDesks();
  }, []);

  const fetchDesks = async () => {
    setLoading(true);
    const response = await fetch(
      `http://localhost:3001/api/desks?date=${selectedDate}`
    );
    const data = (await response.json()) as Desk[];
    setDesks(data);
    setLoading(false);
  };

  const handleBookDesk = async (deskId: number) => {
    setBookingDeskId(deskId);

    const response = await fetch(
      `http://localhost:3001/api/desks/${deskId}/book`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: 1, date: selectedDate }),
      }
    );

    const booking = await response.json();
    alert(`Booked! Confirmation #${booking.id}`);
    setBookingDeskId(null);
    fetchDesks();
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>
      <h1>Desk Booking</h1>

      <div style={{ marginBottom: "20px" }}>
        <label>Date: </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
        />
        <button onClick={fetchDesks} style={{ marginLeft: "10px" }}>
          Search
        </button>
      </div>

      {loading && <p>Loading...</p>}

      <div>
        {desks.map((desk) => (
          <div
            style={{
              border: "1px solid #ccc",
              padding: "12px",
              marginBottom: "8px",
              borderRadius: "4px",
            }}
          >
            <div>
              <strong>{desk.name}</strong> — Floor {desk.floor}
            </div>
            <div>Amenities: {desk.amenities.join(", ")}</div>
            <button
              disabled={bookingDeskId === desk.id}
              onClick={() => handleBookDesk(desk.id)}
              style={{ marginTop: "8px" }}
            >
              {bookingDeskId === desk.id ? "Booking..." : "Book This Desk"}
            </button>
          </div>
        ))}
      </div>

      {!loading && desks.length === 0 && (
        <p>No desks available for this date.</p>
      )}
    </div>
  );
}
