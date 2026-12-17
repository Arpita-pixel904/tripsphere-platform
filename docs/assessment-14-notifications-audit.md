# Assessment 14 — Notifications, Webhooks & Audit Trail

## Objective
Add a multi-channel notification dispatch API (`EMAIL`, `SMS`, `WHATSAPP`) and a centralized audit log service to track operational events across TripSphere.

## Endpoints
- `GET /api/notifications` — List dispatched notifications.
- `POST /api/notifications/send` — Dispatch a notification and automatically write a `NOTIFICATION_SENT` audit entry.
- `GET /api/audit` — Query audit logs with optional `action` and `actor` filters.
- `POST /api/audit` — Record a custom audit event.

## Verification
```bash
cd backend
npm test