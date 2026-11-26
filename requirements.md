# Smart Campus Room Availability Checker: Requirement Sheet

## 1. User story
As a student, I want to enter a date, a start time and a duration for a
campus room, so that I can see whether the room is available and why.

## 2. Acceptance criteria
- AC1: Start time must be in the future.
- AC2: Duration must be greater than 0 and at most 120 minutes.
- AC3: Overlapping bookings are unavailable.
- AC4: A blocked room is unavailable.
- AC5: A clear decision is displayed; existing bookings are not changed.
- AC6: Invalid input receives an understandable message.

## 3. Inputs
| Input       | Type    | Rule                                    |
|-------------|---------|-----------------------------------------|
| date        | date    | required                                |
| time        | time    | required; date+time must be in future   |
| duration    | integer | 1..120 minutes                          |
| blocked     | boolean | checkbox, default false                 |
| bookings    | list    | fictional, fixed, read-only             |

## 4. Fictional bookings (room A-101, fictional)
1. 2026-11-27, 10:00-11:00
2. 2026-11-27, 13:00-14:30
3. 2026-11-28, 09:00-10:00

## 5. Outputs
| Reason code   | Available | Message                                        |
|---------------|-----------|------------------------------------------------|
| OK            | true      | Available: Room is free!                       |
| INVALID_INPUT | false     | Validation error: Enter date and time.         |
| BAD_DURATION  | false     | Validation error: Duration must be 1-120 minutes. |
| PAST_TIME     | false     | Validation error: Start time must be in the future. |
| BLOCKED       | false     | Unavailable: Room is blocked.                  |
| OVERLAP       | false     | Unavailable: Existing booking overlaps.        |

## 6. Check order
INVALID_INPUT -> BAD_DURATION -> PAST_TIME -> [BLOCKED / OVERLAP: confirm in script.js] -> OK

## 7. Overlap rule
Interval [start, end) overlaps booking [bStart, bEnd) if start < bEnd AND end > bStart.
Adjacent intervals do NOT overlap.

## 8. Shared test inputs
| ID | Date       | Start | Dur | Blocked | Expected    | Reason       |
|----|------------|-------|-----|---------|-------------|--------------|
| T1 | 2026-11-27 | 11:30 | 60  | no      | Available   | OK           |
| T2 | 2026-11-27 | 10:30 | 60  | no      | Unavailable | OVERLAP      |
| T3 | 2026-11-27 | 11:30 | 60  | yes     | Unavailable | BLOCKED      |
| T4 | 2026-11-27 | 11:30 | 0   | no      | Error       | BAD_DURATION |
| T5 | 2026-11-27 | 11:30 | 121 | no      | Error       | BAD_DURATION |
| T6 | 2026-11-26 | 10:00 | 60  | no      | Error       | PAST_TIME    |
| T7 | 2026-11-27 | 11:00 | 60  | no      | Available   | OK (adjacent)|
| T8 | any        | any   | any | any     | bookings identical before/after | n/a |