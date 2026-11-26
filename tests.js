// Run: node tests.js
const { bookings, calculateAvailability } = require("./script.js");
const NOW = new Date("2026-11-26T15:00:00");   // fixed "now" for repeatable tests
const before = JSON.stringify(bookings);

const cases = [
  ["T1", { date:"2026-11-27", time:"11:30", duration:60,  blocked:false }, true,  "OK"],
  ["T2", { date:"2026-11-27", time:"10:30", duration:60,  blocked:false }, false, "OVERLAP"],
  ["T3", { date:"2026-11-27", time:"11:30", duration:60,  blocked:true  }, false, "BLOCKED"],
  ["T4", { date:"2026-11-27", time:"11:30", duration:0,   blocked:false }, false, "BAD_DURATION"],
  ["T5", { date:"2026-11-27", time:"11:30", duration:121, blocked:false }, false, "BAD_DURATION"],
  ["T6", { date:"2026-11-26", time:"10:00", duration:60,  blocked:false }, false, "PAST_TIME"],
  ["T7", { date:"2026-11-27", time:"11:00", duration:60,  blocked:false }, true,  "OK"],
];

let passed = 0;
for (const [id, input, expAvail, expReason] of cases) {
  const r = calculateAvailability(input, bookings, NOW);
  const ok = r.available === expAvail && r.reason === expReason;
  if (ok) passed++;
  console.log(`${id}: ${ok ? "PASS" : "FAIL"}  -> ${r.reason} | ${r.message}`);
}
const t8 = JSON.stringify(bookings) === before;
if (t8) passed++;
console.log(`T8: ${t8 ? "PASS" : "FAIL"}  -> bookings unchanged`);
console.log(`\n${passed} / 8 passed`);