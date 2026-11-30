export type UserRole = 'swimmer' | 'coach' | 'admin' | 'system';
export type UnitPreference = 'metric' | 'imperial';
export type DeviceType = 'smart_band' | 'smart_ring';
export type DeviceStatus = 'registered' | 'paired' | 'active' | 'offline' | 'maintenance' | 'decommissioned';
export type EmergencySeverity = 'level_1_warning' | 'level_2_high_risk' | 'level_3_critical';
export type EmergencyStatus = 'triggered' | 'acknowledged' | 'resolved' | 'false_alarm' | 'cancelled_by_user';
export type NotificationChannel = 'in_app' | 'email' | 'sms' | 'push';
export type NotificationDeliveryStatus = 'pending' | 'delivered' | 'failed' | 'simulated';

export interface Profile {
  id: string;
  user_id: string;
  full_name: string;
  email: string;
  avatar_url?: string;
  date_of_birth?: string;
  role: UserRole;
  preferred_units: UnitPreference;
  is_onboarded: boolean;
  health_data_consent: boolean;
  emergency_sharing_consent: boolean;
  created_at: string;
  updated_at: string;
}

export interface UserSettings {
  id: string;
  user_id: string;
  hr_min_warning: number;
  hr_max_warning: number;
  hr_max_critical: number;
  spo2_warning_threshold: number;
  spo2_critical_threshold: number;
  max_inactivity_seconds: number;
  max_depth_meters: number;
  email_alerts_enabled: boolean;
  sms_alerts_enabled: boolean;
  simulation_mode_active: boolean;
  cancellation_countdown_sec: number;
  updated_at: string;
}

export interface Device {
  id: string;
  serial_number: string;
  device_name: string;
  device_type: DeviceType;
  mac_address: string;
  current_user_id: string | null;
  status: DeviceStatus;
  firmware_version: string;
  battery_percentage: number;
  has_flotation_pack: boolean;
  flotation_pack_deployed: boolean;
  flotation_deployed_at?: string | null;
  last_synced_at: string | null;
  registered_at: string;
}

export interface DevicePairingToken {
  id: string;
  device_id: string;
  pairing_token: string;
  is_used: boolean;
  expires_at: string;
  created_at: string;
}

export interface SwimmingSession {
  id: string;
  user_id: string;
  device_id: string | null;
  session_title: string;
  started_at: string;
  ended_at: string | null;
  duration_seconds: number;
  avg_heart_rate: number;
  max_heart_rate: number;
  avg_spo2: number;
  max_depth_meters: number;
  distance_meters: number;
  is_active: boolean;
  alerts_count: number;
  notes?: string;
  created_at: string;
}

export interface SensorReading {
  id: number;
  session_id: string;
  device_id: string | null;
  user_id: string;
  heart_rate: number;
  spo2: number;
  water_depth: number;
  body_temperature: number;
  motion_activity: 'active_swimming' | 'gliding' | 'treading_water' | 'inactive_alert' | 'surface_rest';
  battery_level: number;
  is_simulated: boolean;
  created_at: string;
}

export interface EmergencyContact {
  id: string;
  user_id: string;
  contact_name: string;
  relationship: string;
  phone_number: string;
  email: string;
  priority_order: number;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface EmergencyEvent {
  id: string;
  session_id: string | null;
  user_id: string;
  device_id: string | null;
  severity: EmergencySeverity;
  trigger_reason: string;
  heart_rate_at_trigger: number;
  spo2_at_trigger: number;
  depth_at_trigger: number;
  flotation_deployed: boolean;
  status: EmergencyStatus;
  triggered_at: string;
  acknowledged_at?: string | null;
  resolved_at?: string | null;
  notes?: string;
}

export interface NotificationLog {
  id: string;
  user_id: string;
  emergency_event_id: string | null;
  recipient_name: string;
  recipient_contact: string;
  channel: NotificationChannel;
  delivery_status: NotificationDeliveryStatus;
  message_content: string;
  sent_at: string;
}

export interface AuditLog {
  id: number;
  user_id: string | null;
  action: string;
  resource_type: string;
  resource_id?: string;
  ip_address?: string;
  user_agent?: string;
  timestamp: string;
}
