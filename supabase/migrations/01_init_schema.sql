-- ====================================================================
-- AquaSence Smart Swimming Safety Band & Connected Web Platform
-- Database Schema & Row Level Security (RLS) Migrations
-- Target: Supabase / PostgreSQL 14+
-- ====================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Enumerated Types
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('swimmer', 'coach', 'admin', 'system');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE unit_preference AS ENUM ('metric', 'imperial');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE device_type AS ENUM ('smart_band', 'smart_ring');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE device_status AS ENUM ('registered', 'paired', 'active', 'offline', 'maintenance', 'decommissioned');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE emergency_severity AS ENUM ('level_1_warning', 'level_2_high_risk', 'level_3_critical');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE emergency_status AS ENUM ('triggered', 'acknowledged', 'resolved', 'false_alarm', 'cancelled_by_user');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE notification_channel AS ENUM ('in_app', 'email', 'sms', 'push');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE notification_delivery_status AS ENUM ('pending', 'delivered', 'failed', 'simulated');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. Profiles Table (Extends auth.users or standalone mock)
CREATE TABLE IF NOT EXISTS profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE, -- references auth.users(id) in Supabase
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    avatar_url TEXT,
    date_of_birth DATE,
    role user_role DEFAULT 'swimmer',
    preferred_units unit_preference DEFAULT 'metric',
    is_onboarded BOOLEAN DEFAULT FALSE,
    health_data_consent BOOLEAN DEFAULT FALSE,
    emergency_sharing_consent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. User Settings Table
CREATE TABLE IF NOT EXISTS user_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
    hr_min_warning INT DEFAULT 50,
    hr_max_warning INT DEFAULT 180,
    hr_max_critical INT DEFAULT 200,
    spo2_warning_threshold NUMERIC(4, 1) DEFAULT 92.0,
    spo2_critical_threshold NUMERIC(4, 1) DEFAULT 88.0,
    max_inactivity_seconds INT DEFAULT 20,
    max_depth_meters NUMERIC(4, 1) DEFAULT 4.0,
    email_alerts_enabled BOOLEAN DEFAULT TRUE,
    sms_alerts_enabled BOOLEAN DEFAULT TRUE,
    simulation_mode_active BOOLEAN DEFAULT TRUE,
    cancellation_countdown_sec INT DEFAULT 10,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Devices Table
CREATE TABLE IF NOT EXISTS devices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    serial_number TEXT UNIQUE NOT NULL,
    device_name TEXT NOT NULL,
    device_type device_type DEFAULT 'smart_band',
    mac_address TEXT UNIQUE,
    current_user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    status device_status DEFAULT 'registered',
    firmware_version TEXT DEFAULT 'v1.4.2-prod',
    battery_percentage INT DEFAULT 96,
    has_flotation_pack BOOLEAN DEFAULT TRUE,
    flotation_pack_deployed BOOLEAN DEFAULT FALSE,
    flotation_deployed_at TIMESTAMPTZ,
    last_synced_at TIMESTAMPTZ,
    registered_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Device Pairing Tokens (Short-lived, single-use, secure QR tokens)
CREATE TABLE IF NOT EXISTS device_pairing_tokens (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    device_id UUID REFERENCES devices(id) ON DELETE CASCADE,
    pairing_token TEXT UNIQUE NOT NULL,
    is_used BOOLEAN DEFAULT FALSE,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Swimming Sessions Table
CREATE TABLE IF NOT EXISTS swimming_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    device_id UUID REFERENCES devices(id) ON DELETE SET NULL,
    session_title TEXT DEFAULT 'Open Water / Pool Session',
    started_at TIMESTAMPTZ DEFAULT NOW(),
    ended_at TIMESTAMPTZ,
    duration_seconds INT DEFAULT 0,
    avg_heart_rate INT,
    max_heart_rate INT,
    avg_spo2 NUMERIC(4, 1),
    max_depth_meters NUMERIC(4, 2),
    distance_meters NUMERIC(6, 1) DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    alerts_count INT DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Sensor Readings Telemetry Table (Time-series data)
CREATE TABLE IF NOT EXISTS sensor_readings (
    id BIGSERIAL PRIMARY KEY,
    session_id UUID REFERENCES swimming_sessions(id) ON DELETE CASCADE,
    device_id UUID REFERENCES devices(id) ON DELETE SET NULL,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    heart_rate INT NOT NULL,
    spo2 NUMERIC(4, 1) NOT NULL,
    water_depth NUMERIC(4, 2) NOT NULL,
    body_temperature NUMERIC(4, 1) NOT NULL,
    motion_activity TEXT DEFAULT 'active_swimming',
    battery_level INT,
    is_simulated BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Emergency Contacts Table
CREATE TABLE IF NOT EXISTS emergency_contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    contact_name TEXT NOT NULL,
    relationship TEXT NOT NULL,
    phone_number TEXT NOT NULL,
    email TEXT NOT NULL,
    priority_order INT DEFAULT 1,
    is_verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. Emergency Events Table
CREATE TABLE IF NOT EXISTS emergency_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES swimming_sessions(id) ON DELETE SET NULL,
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    device_id UUID REFERENCES devices(id) ON DELETE SET NULL,
    severity emergency_severity NOT NULL,
    trigger_reason TEXT NOT NULL,
    heart_rate_at_trigger INT,
    spo2_at_trigger NUMERIC(4, 1),
    depth_at_trigger NUMERIC(4, 2),
    flotation_deployed BOOLEAN DEFAULT FALSE,
    status emergency_status DEFAULT 'triggered',
    triggered_at TIMESTAMPTZ DEFAULT NOW(),
    acknowledged_at TIMESTAMPTZ,
    resolved_at TIMESTAMPTZ,
    notes TEXT
);

-- 11. Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    emergency_event_id UUID REFERENCES emergency_events(id) ON DELETE SET NULL,
    recipient_name TEXT NOT NULL,
    recipient_contact TEXT NOT NULL,
    channel notification_channel NOT NULL,
    delivery_status notification_delivery_status DEFAULT 'pending',
    message_content TEXT NOT NULL,
    provider_response JSONB,
    sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. Device Firmware Versions (Admin Management)
CREATE TABLE IF NOT EXISTS device_firmware (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    version_tag TEXT UNIQUE NOT NULL,
    release_notes TEXT,
    is_critical_update BOOLEAN DEFAULT FALSE,
    min_compatible_hardware TEXT DEFAULT 'v1.0',
    released_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. Audit Logs (Cybersecurity & Compliance)
CREATE TABLE IF NOT EXISTS audit_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID,
    action TEXT NOT NULL,
    resource_type TEXT NOT NULL,
    resource_id TEXT,
    ip_address TEXT,
    user_agent TEXT,
    metadata JSONB,
    timestamp TIMESTAMPTZ DEFAULT NOW()
);

-- ====================================================================
-- Indexes for High Performance
-- ====================================================================
CREATE INDEX IF NOT EXISTS idx_sensor_readings_session ON sensor_readings(session_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sensor_readings_user ON sensor_readings(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_swimming_sessions_user ON swimming_sessions(user_id, started_at DESC);
CREATE INDEX IF NOT EXISTS idx_emergency_events_user ON emergency_events(user_id, triggered_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, sent_at DESC);
CREATE INDEX IF NOT EXISTS idx_devices_user ON devices(current_user_id);
CREATE INDEX IF NOT EXISTS idx_pairing_tokens_lookup ON device_pairing_tokens(pairing_token, is_used, expires_at);

-- ====================================================================
-- Row Level Security (RLS) Setup
-- ====================================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE devices ENABLE ROW LEVEL SECURITY;
ALTER TABLE device_pairing_tokens ENABLE ROW LEVEL SECURITY;
ALTER TABLE swimming_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE sensor_readings ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE emergency_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Sample RLS Policies (For Supabase Auth)
-- Profiles: Users can view and update only their own profile
CREATE POLICY "Users can view own profile" ON profiles
    FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own profile" ON profiles
    FOR UPDATE USING (auth.uid() = user_id);

-- User Settings: View/update own settings
CREATE POLICY "Users view own settings" ON user_settings
    FOR ALL USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = user_settings.user_id));

-- Swimming Sessions: View/insert/update own sessions
CREATE POLICY "Users manage own sessions" ON swimming_sessions
    FOR ALL USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = swimming_sessions.user_id));

-- Sensor Readings: View own telemetry
CREATE POLICY "Users view own sensor telemetry" ON sensor_readings
    FOR ALL USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = sensor_readings.user_id));

-- Emergency Contacts: View/edit own contacts
CREATE POLICY "Users manage own emergency contacts" ON emergency_contacts
    FOR ALL USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = emergency_contacts.user_id));

-- Emergency Events: View own emergency events
CREATE POLICY "Users view own emergency events" ON emergency_events
    FOR ALL USING (auth.uid() = (SELECT user_id FROM profiles WHERE id = emergency_events.user_id));
