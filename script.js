// ===== DATA (fictional, read-only) =====
const bookings = Object.freeze([
    Object.freeze({ date: "2026-11-27", start: "10:00", end: "11:00" }),
    Object.freeze({ date: "2026-11-27", start: "13:00", end: "14:30" }),
    Object.freeze({ date: "2026-11-28", start: "09:00", end: "10:00" })
]);

// ===== LAYER 1: VALIDATION (AC1, AC2, AC6) =====
// Returns null if input is valid, otherwise { reason, message }.
function validateInput({ date, time, duration }, now) {
    if (!date || !time) {
        return { reason: "INVALID_INPUT",
                 message: "Validation error: Enter date and time." };
    }
    if (!Number.isFinite(duration) || duration <= 0 || duration > 120) {
        return { reason: "BAD_DURATION",
                message: "Booking duration must be between 1 and 120 minutes. Please enter a value within this range." };
    }
    const start = new Date(`${date}T${time}:00`);
    if (start <= now) {
        return { reason: "PAST_TIME",
                 message: "Validation error: Start time must be in the future." };
    }
    return null;
}

// ===== LAYER 2: AVAILABILITY RULES (AC3, AC4, AC5) =====
// Pure function: no DOM access, does not modify bookings.
function hasOverlap({ date, time, duration }, bookingList) {
    const start = new Date(`${date}T${time}:00`);
    const end = new Date(start.getTime() + duration * 60000);
    return bookingList.some(b => {
        if (b.date !== date) return false;
        const bStart = new Date(`${b.date}T${b.start}:00`);
        const bEnd = new Date(`${b.date}T${b.end}:00`);
        return start < bEnd && end > bStart;
    });
}

function calculateAvailability(input, bookingList, now) {
    const invalid = validateInput(input, now);
    if (invalid) {
        return { available: false, ...invalid };
    }
    if (input.blocked) {
        return { available: false, reason: "BLOCKED",
                 message: "Unavailable: Room is blocked." };
    }
    if (hasOverlap(input, bookingList)) {
        return { available: false, reason: "OVERLAP",
                 message: "Unavailable: Existing booking overlaps." };
    }
    return { available: true, reason: "OK",
             message: "Available: Room is free!" };
}

// ===== LAYER 3: UI =====
function readForm() {
    return {
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        duration: Number(document.getElementById("duration").value),
        blocked: document.getElementById("blocked").checked
    };
}

function render(result) {
    // textContent (not innerHTML) -> no XSS via output
    document.getElementById("result").textContent = result.message;
}

function checkAvailability() {
    render(calculateAvailability(readForm(), bookings, new Date()));
}

// Export for Node tests (ignored in the browser)
if (typeof module !== "undefined") {
    module.exports = { bookings, validateInput, hasOverlap, calculateAvailability };
}