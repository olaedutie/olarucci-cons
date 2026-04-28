# Security Specification for Burnout Shield

## 1. Data Invariants
- A `DailyCheckIn` must belong to the authenticated user.
- A user can only read and write their own profile, check-ins, focus sessions, and chat messages.
- `burnoutRisk` calculation is client-side but must be one of the allowed enum values.
- `workHours` and `sleepHours` must be non-negative.
- `isPremium` field in User profile can only be updated by the system (simulated here as restricted, but in a real app would be via cloud function).

## 2. The "Dirty Dozen" Payloads (Attacker Payloads)

1. **Identity Theft (Profile):** User A tries to update User B's profile.
   - `PATCH /users/userB { "displayName": "Hacker" }` -> DENIED
2. **Privilege Escalation:** User A tries to set `isPremium: true` on their own profile.
   - `PATCH /users/userA { "isPremium": true }` -> DENIED
3. **Data Poisoning (Enum):** User sets invalid `burnoutRisk`.
   - `POST /checkins { "burnoutRisk": "極高" }` -> DENIED
4. **Data Poisoning (Type):** User sets `workHours` as a string.
   - `POST /checkins { "workHours": "all day" }` -> DENIED
5. **Orphaned Record:** User creates a check-in with a `userId` that doesn't match their UID.
   - `POST /checkins { "userId": "victimId", ... }` -> DENIED
6. **Shadow Field injection:** User adds `admin: true` to a focus session.
   - `POST /focus_sessions { "admin": true, ... }` -> DENIED
7. **Negative Sleep:** User logs -5 hours of sleep.
   - `POST /checkins { "sleepHours": -5, ... }` -> DENIED
8. **Future Session:** User logs a focus session with a future timestamp (manual spoof).
   - `POST /focus_sessions { "completedAt": "2099-01-01T00:00:00Z" }` -> DENIED (Strict use of `request.time`)
9. **Massive Payload:** User sends a 2MB task name.
   - `POST /focus_sessions { "task": "A".repeat(1024 * 1024 * 2) }` -> DENIED
10. **Unauthorized Chat Reading:** User A tries to list User B's chat messages.
    - `GET /chat_messages?where=userId==userB` -> DENIED
11. **Impersonating AI:** User A tries to post a message as `role: assistant`.
    - `POST /chat_messages { "role": "assistant", ... }` -> DENIED (Restricted to 'user' for clients)
12. **Spamming Check-ins:** User creates 100 check-ins for the same date.
    - (Policy: One check-in per user per day logic should be enforced, but here we enforce it by ID being YYYY-MM-DD)

## 3. Security Rules Draft

See `firestore.rules`.
