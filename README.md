# Desk Booking — Code Review Exercise

A small desk booking feature with a React frontend and an Express API backed by Postgres.

## Files

| File | Description |
|------|-------------|
| `types.ts` | Shared type definitions for desks and bookings |
| `db.ts` | Postgres database client |
| `server.ts` | Express API — list available desks and book a desk |
| `DeskBooking.tsx` | React component for browsing and booking desks |

## How It Works

- Users pick a date and see which desks are available
- Each desk shows its name, floor, and amenities
- Users can book an available desk for the selected date

<img src="desk-booking.png" alt="The DeskBooking component with sample desks" width="500">

## The Exercise

Take some time to read through the code. Walk us through what it does and call out anything you'd raise in a PR review — bugs, security concerns, performance issues, UX problems, or anything else you think is worth discussing. We'll talk through it together as you go.
