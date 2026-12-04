
// Run: node tests.js

const { bookings, calculateAvailability } = require("./script.js");

const NOW = new Date("2026-11-26T15:00:00");
const originalBookings = JSON.stringify(bookings);

const tests = [
    {
        name: "T1 - Zero-minute duration is rejected",
        expected: "BAD_DURATION",
        run: () => {
            const result = calculateAvailability(
                { date: "2026-11-27", time: "11:30", duration: 0, blocked: false },
                bookings, NOW
            );
            return result.reason;
        }
    },
    {
        name: "T2 - 120-minute duration is accepted",
        expected: "OK",
        run: () => {
            const result = calculateAvailability(
                { date: "2026-11-29", time: "10:00", duration: 120, blocked: false },
                bookings, NOW
            );
            return result.reason;
        }
    },
    {
        name: "T3 - 121-minute duration is rejected",
        expected: "BAD_DURATION",
        run: () => {
            const result = calculateAvailability(
                { date: "2026-11-29", time: "10:00", duration: 121, blocked: false },
                bookings, NOW
            );
            return result.reason;
        }
    },
    {
        name: "T4 - 121-minute request displays updated validation message",
        expected: "Booking duration must be between 1 and 120 minutes. Please enter a value within this range.",
        run: () => {
            const result = calculateAvailability(
                { date: "2026-11-29", time: "10:00", duration: 121, blocked: false },
                bookings, NOW
            );
            return result.message;
        }
    },
    {
        name: "T5 - Overlapping booking is unavailable",
        expected: "OVERLAP",
        run: () => {
            const result = calculateAvailability(
                { date: "2026-11-27", time: "10:30", duration: 60, blocked: false },
                bookings, NOW
            );
            return result.reason;
        }
    },
    {
        name: "T6 - Blocked room is unavailable",
        expected: "BLOCKED",
        run: () => {
            const result = calculateAvailability(
                { date: "2026-11-27", time: "11:30", duration: 60, blocked: true },
                bookings, NOW
            );
            return result.reason;
        }
    },
    {
        name: "T7 - Adjacent booking interval is accepted",
        expected: "OK",
        run: () => {
            const result = calculateAvailability(
                { date: "2026-11-27", time: "11:00", duration: 60, blocked: false },
                bookings, NOW
            );
            return result.reason;
        }
    },
    {
        name: "T8 - Existing booking records remain unchanged",
        expected: originalBookings,
        run: () => JSON.stringify(bookings)
    }
];

let passed = 0;
let failed = 0;

console.log("SMART CAMPUS ROOM AVAILABILITY CHECKER");
console.log("STEP 4 - REGRESSION TEST RESULTS");
console.log("----------------------------------------");

for (const test of tests) {
    let actual;
    let status = "PASS";

    try {
        actual = test.run();

        if (actual !== test.expected) {
            status = "FAIL";
        }
    } catch (error) {
        actual = `ERROR: ${error.message}`;
        status = "FAIL";
    }

    if (status === "PASS") {
        passed++;
    } else {
        failed++;
    }

    console.log(`${test.name}`);
    console.log(`  Expected: ${test.expected}`);
    console.log(`  Actual:   ${actual}`);
    console.log(`  Status:   ${status}`);
}

console.log("----------------------------------------");
console.log(`TOTAL: ${passed + failed}`);
console.log(`PASSED: ${passed}`);
console.log(`FAILED: ${failed}`);
console.log(`RESULT: ${failed === 0 ? "ALL TESTS PASSED" : "TESTS FAILED"}`);

if (failed > 0) {
    process.exitCode = 1;
}
