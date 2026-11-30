// AquaSence Database & Storage Adapter
// Supports real Supabase when env variables are provided,
// and full-fidelity resilient Mock Storage (in-memory & LocalStorage) for seamless offline/standalone demo mode.

import { 
  Profile, 
  UserSettings, 
  Device, 
  DevicePairingToken, 
  SwimmingSession, 
  SensorReading, 
  EmergencyContact, 
  EmergencyEvent, 
  NotificationLog 
} from '@/types/database';

export const DEMO_USER_ID = 'demo-user-aquasence-001';

export const INITIAL_DEMO_USER: Profile = {
  id: DEMO_USER_ID,
  user_id: DEMO_USER_ID,
  full_name: 'Alex Rivera',
  email: 'alex.rivera@aquasence.io',
  avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  date_of_birth: '1996-06-15',
  role: 'swimmer',
  preferred_units: 'metric',
  is_onboarded: true,
  health_data_consent: true,
  emergency_sharing_consent: true,
  created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
  updated_at: new Date().toISOString(),
};

export const INITIAL_USER_SETTINGS: UserSettings = {
  id: 'settings-001',
  user_id: DEMO_USER_ID,
  hr_min_warning: 50,
  hr_max_warning: 180,
  hr_max_critical: 200,
  spo2_warning_threshold: 92.0,
  spo2_critical_threshold: 88.0,
  max_inactivity_seconds: 20,
  max_depth_meters: 3.5,
  email_alerts_enabled: true,
  sms_alerts_enabled: true,
  simulation_mode_active: true,
  cancellation_countdown_sec: 10,
  updated_at: new Date().toISOString(),
};

export const INITIAL_DEVICES: Device[] = [
  {
    id: 'dev-aquasence-01',
    serial_number: 'AQ-BAND-8821X',
    device_name: 'AquaSence Pro Band (Ocean Blue)',
    device_type: 'smart_band',
    mac_address: 'C4:72:9D:3A:88:21',
    current_user_id: DEMO_USER_ID,
    status: 'active',
    firmware_version: 'v1.4.2-prod',
    battery_percentage: 94,
    has_flotation_pack: true,
    flotation_pack_deployed: false,
    flotation_deployed_at: null,
    last_synced_at: new Date().toISOString(),
    registered_at: new Date(Date.now() - 14 * 86400000).toISOString(),
  },
  {
    id: 'dev-aquasence-02',
    serial_number: 'AQ-RING-4019K',
    device_name: 'AquaSence Core Ring (Graphite)',
    device_type: 'smart_ring',
    mac_address: 'D8:33:1B:77:40:19',
    current_user_id: null,
    status: 'registered',
    firmware_version: 'v1.4.2-prod',
    battery_percentage: 100,
    has_flotation_pack: true,
    flotation_pack_deployed: false,
    flotation_deployed_at: null,
    last_synced_at: null,
    registered_at: new Date().toISOString(),
  }
];

export const INITIAL_PAIRING_TOKENS: DevicePairingToken[] = [
  {
    id: 'token-01',
    device_id: 'dev-aquasence-02',
    pairing_token: 'AQUA-PAIR-9984-XQ',
    is_used: false,
    expires_at: new Date(Date.now() + 86400000).toISOString(),
    created_at: new Date().toISOString(),
  }
];

export const INITIAL_CONTACTS: EmergencyContact[] = [
  {
    id: 'contact-01',
    user_id: DEMO_USER_ID,
    contact_name: 'Sarah Rivera',
    relationship: 'Spouse',
    phone_number: '+1 (555) 234-8901',
    email: 'sarah.rivera@example.com',
    priority_order: 1,
    is_verified: true,
    created_at: new Date(Date.now() - 25 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'contact-02',
    user_id: DEMO_USER_ID,
    contact_name: 'Coach Marcus Vance',
    relationship: 'Head Swim Coach',
    phone_number: '+1 (555) 876-5432',
    email: 'marcus.vance@swimclub.org',
    priority_order: 2,
    is_verified: true,
    created_at: new Date(Date.now() - 20 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  }
];

export const INITIAL_SESSIONS: SwimmingSession[] = [
  {
    id: 'sess-today',
    user_id: DEMO_USER_ID,
    device_id: 'dev-aquasence-01',
    session_title: 'Afternoon Ocean Bay Endurance Swim',
    started_at: new Date(Date.now() - 28 * 60000).toISOString(),
    ended_at: null,
    duration_seconds: 1680,
    avg_heart_rate: 136,
    max_heart_rate: 168,
    avg_spo2: 97.8,
    max_depth_meters: 2.8,
    distance_meters: 1450,
    is_active: true,
    alerts_count: 0,
    notes: 'Mild current, maintaining consistent freestyle cadence.',
    created_at: new Date(Date.now() - 28 * 60000).toISOString(),
  },
  {
    id: 'sess-yesterday',
    user_id: DEMO_USER_ID,
    device_id: 'dev-aquasence-01',
    session_title: '50m Olympic Pool Interval Training',
    started_at: new Date(Date.now() - 86400000).toISOString(),
    ended_at: new Date(Date.now() - 86400000 + 45 * 60000).toISOString(),
    duration_seconds: 2700,
    avg_heart_rate: 148,
    max_heart_rate: 182,
    avg_spo2: 98.1,
    max_depth_meters: 2.1,
    distance_meters: 2200,
    is_active: false,
    alerts_count: 1,
    notes: 'Sprint intervals. Warning alert triggered on high HR peak.',
    created_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'sess-prev-3',
    user_id: DEMO_USER_ID,
    device_id: 'dev-aquasence-01',
    session_title: 'Coastal Recovery Swim',
    started_at: new Date(Date.now() - 3 * 86400000).toISOString(),
    ended_at: new Date(Date.now() - 3 * 86400000 + 35 * 60000).toISOString(),
    duration_seconds: 2100,
    avg_heart_rate: 122,
    max_heart_rate: 142,
    avg_spo2: 99.0,
    max_depth_meters: 1.8,
    distance_meters: 1600,
    is_active: false,
    alerts_count: 0,
    notes: 'Calm water, steady breathing exercises.',
    created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
  }
];

export const INITIAL_EMERGENCY_EVENTS: EmergencyEvent[] = [
  {
    id: 'emg-001',
    session_id: 'sess-yesterday',
    user_id: DEMO_USER_ID,
    device_id: 'dev-aquasence-01',
    severity: 'level_1_warning',
    trigger_reason: 'Heart rate exceeded warning limit (182 BPM vs 180 BPM configured)',
    heart_rate_at_trigger: 182,
    spo2_at_trigger: 96.5,
    depth_at_trigger: 2.0,
    flotation_deployed: false,
    status: 'resolved',
    triggered_at: new Date(Date.now() - 86400000 + 20 * 60000).toISOString(),
    acknowledged_at: new Date(Date.now() - 86400000 + 20 * 60000 + 15000).toISOString(),
    resolved_at: new Date(Date.now() - 86400000 + 20 * 60000 + 60000).toISOString(),
    notes: 'High interval sprint exertion. Heart rate normalized within 60s.',
  }
];

export const INITIAL_NOTIFICATIONS: NotificationLog[] = [
  {
    id: 'notif-01',
    user_id: DEMO_USER_ID,
    emergency_event_id: 'emg-001',
    recipient_name: 'Sarah Rivera',
    recipient_contact: '+1 (555) 234-8901',
    channel: 'sms',
    delivery_status: 'simulated',
    message_content: 'AquaSence Notice: Alex Rivera registered elevated HR during training. Condition normalized.',
    sent_at: new Date(Date.now() - 86400000 + 20 * 60000).toISOString(),
  }
];
