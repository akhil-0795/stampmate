# StampMate architecture

Limits below were checked on 29 December 2026. Recheck before relying on them.

## 1. Architecture
```
Android app (Expo, React Native, TypeScript)
   | HTTPS, user's login token
Supabase: Auth | Postgres with Row Level Security | SQL functions | Edge Functions
                                                                      | (Phase 5)
                                                   Push service (FCM) -> phone
```
The app can read what Row Level Security allows. It can never write balances: stamping, unlocking
and redeeming happen only inside database functions.

## 2. Technology choices
| Choice | Why | Free for dev and testing? |
| --- | --- | --- |
| Expo + React Native + TypeScript | One codebase, camera, location and notification libraries | Yes, open source |
| Supabase | Postgres, auth and security policies together | Yes, with limits below |
| SQL functions for approve/redeem | Run in one database transaction, so they are atomic | Yes |
| Edge Functions | Only for sending notifications and scheduled jobs | Yes |
| FCM | Android push delivery | Yes |
| GitHub Actions / local Gradle | APK builds that do not depend on any AI builder | Yes (private repos have a monthly minute cap) |
| EAS Build | Optional cloud build | Yes: 15 Android builds a month, slow queue |

## 3. Free-plan limits and what cannot be done
- **Supabase free:** 2 active projects, 500 MB database, 5 GB egress. A project **pauses after a week of low
  activity** and there are **no automatic backups**. For real shops, export the database regularly.
- **Email:** the built-in Supabase mailer only delivers to your own team's addresses, at a very low rate. Real
  customers need a custom SMTP provider with a free tier (to be chosen and verified in Phase 2). Some
  require a domain, which would break the zero budget.
- **SMS / phone OTP:** needs a paid provider, so sign-in is by email.
- **Expo Go:** no remote push on Android and no background location. Phase 5 needs a development build.
- **Geofencing:** needs "Allow all the time" location permission, is limited to 100 areas per app on Android
  (so only the nearest or joined shops are registered), can be late, and can stop if the phone kills the app.
  It cannot be promised on every handset.
- **Maps:** Google Maps APIs need a billing account. Nearby search will sort by distance and open the phone's
  own maps app for directions.
- **Proof of purchase:** software cannot verify that a tea was sold. The owner's approval is the control.
- **Android developer verification:** enforced first in Brazil, Indonesia, Singapore and Thailand, with a global
  rollout announced for 2027 and no India date found. Options: a free limited-distribution account (up to 50
  devices); users completing Android's one-time "advanced flow"; or a full developer account (US$25, which
  breaks the zero budget). Decide before public distribution.
  Source: https://support.google.com/android-developer-console/answer/16561738

## 4. Database design (built in Phase 2)
```mermaid
erDiagram
  profiles ||--o{ business_members : "works at"
  businesses ||--o{ business_members : has
  businesses ||--o{ loyalty_programs : offers
  loyalty_programs ||--o{ loyalty_cards : "issued as"
  profiles ||--o{ loyalty_cards : holds
  loyalty_cards ||--o{ stamp_requests : receives
  stamp_requests ||--o| stamp_transactions : "approved into"
  loyalty_cards ||--o{ stamp_transactions : records
  loyalty_cards ||--o| rewards : unlocks
  rewards ||--o| reward_redemptions : "redeemed by"
  profiles ||--|| customer_preferences : sets
  profiles ||--o{ notification_history : receives
```
- `profiles` extends Supabase's `auth.users`; no separate password table.
- Owner rights come from `business_members`, never from a role the app claims.
- `loyalty_cards` is one row per cycle (`cycle_number`). A new cycle adds a row; old rows stay.
- Offers are versioned: changing a rule does not rewrite cards already in progress.
- `stamp_transactions` is append-only. A correction is a new reversing row with a reason and an actor.
- `business_hours`, `push_tokens` and `audit_log` will also be added.
- Every business table carries `business_id`, and policies isolate each business.

## 5. Security design (Phases 3 and 4)
- The QR code is public: `stampmate://shop/<uuid>`. Scanning only creates a request.
- A request expires after a few minutes. A unique index allows one pending request per customer per shop,
  and an idempotency key stops network retries creating duplicates.
- `approve_request` locks the row, checks the caller is staff of that shop and not the customer, and changes
  `pending` to `approved` once. A second attempt fails.
- Redemption locks the reward row, and a unique constraint on `reward_redemptions.reward_id` prevents reuse.
- The free item never creates a paid stamp.
- Spend-based offers: the owner confirms the amount when approving.

## 6. Screens
```
Welcome -> Log in / Register (customer or owner)
Customer tabs: My cards | Shops | Scan | History | Profile
Owner tabs:    Dashboard | Requests | Customers | Loyalty | Profile
Later:         shop details, business profile, opening hours, shop QR, notification settings
```

## 7. Roadmap
1. UI and navigation (done)
2. Supabase auth, schema, policies, business registration, loyalty offers
3. QR requests, approval, rewards, redemption, history
4. Security and failure testing
5. Notifications, reminders, geofencing, analytics
6. Signed release, GitHub Releases, final documentation
