# SECURITY.md - AquaSence Cybersecurity & Privacy Policy

## 1. Security Architecture Overview
AquaSence processes biometric and location telemetry (Heart Rate, SpO2, hydrostatic depth, emergency contact phone numbers). We treat all physiological telemetry as sensitive protected health information.

### Principles:
1. **Zero Raw Token Exposure in QR Codes**:
   - AquaSence QR codes embed ephemeral, single-use 128-bit pairing tokens (`device_pairing_tokens`).
   - Private API keys, Wi-Fi credentials, or database keys are **never encoded** directly in the physical QR glyph.
2. **Row Level Security (RLS)**:
   - Every sensitive table in PostgreSQL (`profiles`, `sensor_readings`, `swimming_sessions`, `emergency_contacts`, `emergency_events`) enforces RLS policies checking `auth.uid() = user_id`.
   - Swimmers can never access another user's vitals or modify device ownership.
3. **Role-Based Access Control (RBAC)**:
   - Administrative interfaces (`/admin`) enforce `role = 'admin'` server-side checks.
   - Administrators cannot inspect identifiable raw sensor readings without specific authorized audit logs.
4. **Autonomous Mechanical Flotation Separation**:
   - Web application security vulnerabilities or network latency cannot impede physical life safety: the emergency flotation pack contains an independent manual mechanical pin mechanism.

## 2. Reporting Vulnerabilities
If you discover a security issue or vulnerability within AquaSence, please report it privately:
- Email: `security@aquasence.io`
- PGP Fingerprint: `4B89 12FE 99AC 8011`
