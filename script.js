
const bookings = [
    {
        date: "2026-11-27",
        start: "10:00",
        end: "11:00"
    },
    {
        date: "2026-11-27",
        start: "13:00",
        end: "14:30"
    },
    {
        date: "2026-11-28",
        start: "09:00",
        end: "10:00"
    }
];

function checkAvailability() {

    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const duration = Number(
        document.getElementById("duration").value
    );
    const blocked = document.getElementById("blocked").checked;

    const result = document.getElementById("result");

    function show(message) {
        result.textContent = message;
    }

    // AC6: Validate input
    if (!date || !time) {
        show("Validation error: Enter date and time.");
        return;
    }

    // AC2: Duration validation
    if (!Number.isFinite(duration) ||
        duration <= 0 || duration > 120) {
        show("Validation error: Duration must be 1-120 minutes.");
        return;
    }

    const start = new Date(`${date}T${time}:00`);

    // AC1: Start must be in the future
    if (start <= new Date()) {
        show("Validation error: Start time must be in the future.");
        return;
    }

    const end = new Date(
        start.getTime() + duration * 60000
    );

    // AC4: Check blocked room
    if (blocked) {
        show("Unavailable: Room is blocked.");
        return;
    }

    // AC3: Check overlapping bookings
    const overlap = bookings.some(booking => {

        if (booking.date !== date) {
            return false;
        }

        const bookingStart = new Date(
            `${booking.date}T${booking.start}:00`
        );

        const bookingEnd = new Date(
            `${booking.date}T${booking.end}:00`
        );

        return start < bookingEnd && end > bookingStart;
    });

    if (overlap) {
        show("Unavailable: Existing booking overlaps.");
    } else {
        show("Available: Room is free!");
    }

    // AC5: Existing bookings remain unchanged
}
