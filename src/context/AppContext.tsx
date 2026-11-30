'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Profile, 
  UserSettings, 
  Device, 
  SwimmingSession, 
  SensorReading, 
  EmergencyContact, 
  EmergencyEvent, 
  NotificationLog 
} from '@/types/database';
import { 
  DEMO_USER_ID, 
  INITIAL_DEMO_USER, 
  INITIAL_USER_SETTINGS, 
  INITIAL_DEVICES, 
  INITIAL_PAIRING_TOKENS, 
  INITIAL_CONTACTS, 
  INITIAL_SESSIONS, 
  INITIAL_EMERGENCY_EVENTS, 
  INITIAL_NOTIFICATIONS 
} from '@/lib/mockData';

interface TelemetryPoint {
  time: string;
  heartRate: number;
  spo2: number;
  depth: number;
  temperature: number;
  activity: string;
}

interface AppContextType {
  user: Profile | null;
  settings: UserSettings;
  devices: Device[];
  connectedDevice: Device | null;
  contacts: EmergencyContact[];
  sessions: SwimmingSession[];
  activeSession: SwimmingSession | null;
  emergencyEvents: EmergencyEvent[];
  notifications: NotificationLog[];
  currentTelemetry: SensorReading | null;
  telemetryHistory: TelemetryPoint[];
  isDemoMode: boolean;
  activeAlert: EmergencyEvent | null;
  countdownTimer: number | null;
  
  // Actions
  login: (email: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<Profile>) => void;
  updateSettings: (updates: Partial<UserSettings>) => void;
  toggleDemoMode: () => void;
  pairDeviceWithToken: (token: string) => { success: boolean; message: string; device?: Device };
  disconnectDevice: (deviceId: string) => void;
  triggerFlotation: (deviceId: string) => void;
  resetFlotation: (deviceId: string) => void;
  triggerManualEmergency: (reason?: string) => void;
  acknowledgeEmergency: (eventId: string) => void;
  resolveEmergency: (eventId: string) => void;
  cancelEmergencyCountdown: () => void;
  addEmergencyContact: (contact: Omit<EmergencyContact, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => void;
  removeEmergencyContact: (id: string) => void;
  sendTestAlert: (contactId: string) => void;
  startSession: (title: string) => void;
  endSession: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Profile | null>(INITIAL_DEMO_USER);
  const [settings, setSettings] = useState<UserSettings>(INITIAL_USER_SETTINGS);
  const [devices, setDevices] = useState<Device[]>(INITIAL_DEVICES);
  const [contacts, setContacts] = useState<EmergencyContact[]>(INITIAL_CONTACTS);
  const [sessions, setSessions] = useState<SwimmingSession[]>(INITIAL_SESSIONS);
  const [emergencyEvents, setEmergencyEvents] = useState<EmergencyEvent[]>(INITIAL_EMERGENCY_EVENTS);
  const [notifications, setNotifications] = useState<NotificationLog[]>(INITIAL_NOTIFICATIONS);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);
  
  const [currentTelemetry, setCurrentTelemetry] = useState<SensorReading | null>({
    id: 1,
    session_id: 'sess-today',
    device_id: 'dev-aquasence-01',
    user_id: DEMO_USER_ID,
    heart_rate: 82,
    spo2: 98.4,
    water_depth: 2.4,
    body_temperature: 36.5,
    motion_activity: 'active_swimming',
    battery_level: 94,
    is_simulated: true,
    created_at: new Date().toISOString(),
  });

  const [telemetryHistory, setTelemetryHistory] = useState<TelemetryPoint[]>([
    { time: '16:00', heartRate: 78, spo2: 99, depth: 1.2, temperature: 36.6, activity: 'surface_rest' },
    { time: '16:05', heartRate: 85, spo2: 98, depth: 1.8, temperature: 36.5, activity: 'active_swimming' },
    { time: '16:10', heartRate: 92, spo2: 98, depth: 2.1, temperature: 36.5, activity: 'active_swimming' },
    { time: '16:15', heartRate: 88, spo2: 97.8, depth: 2.4, temperature: 36.4, activity: 'active_swimming' },
    { time: '16:20', heartRate: 82, spo2: 98.4, depth: 2.4, temperature: 36.5, activity: 'active_swimming' },
  ]);

  const [activeAlert, setActiveAlert] = useState<EmergencyEvent | null>(null);
  const [countdownTimer, setCountdownTimer] = useState<number | null>(null);

  const connectedDevice = devices.find(d => d.current_user_id === user?.id && d.status === 'active') || null;
  const activeSession = sessions.find(s => s.is_active && s.user_id === user?.id) || null;

  // Real-time Telemetry Simulator Loop in Demo Mode
  useEffect(() => {
    if (!isDemoMode || !connectedDevice) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      // Generate realistic natural fluctuations
      const baseHr = activeSession ? 120 : 75;
      const hrJitter = Math.floor(Math.random() * 11) - 5;
      const newHr = Math.max(55, Math.min(185, (currentTelemetry?.heart_rate || baseHr) + hrJitter));
      
      const spo2Jitter = (Math.random() * 0.4 - 0.2);
      const newSpo2 = Math.min(100, Math.max(92, Number(((currentTelemetry?.spo2 || 98.2) + spo2Jitter).toFixed(1))));

      const depthJitter = (Math.random() * 0.3 - 0.15);
      const newDepth = Math.max(0.2, Number(((currentTelemetry?.water_depth || 2.2) + depthJitter).toFixed(2)));

      const tempJitter = (Math.random() * 0.1 - 0.05);
      const newTemp = Number(((currentTelemetry?.body_temperature || 36.5) + tempJitter).toFixed(1));

      const newReading: SensorReading = {
        id: Date.now(),
        session_id: activeSession ? activeSession.id : 'standby',
        device_id: connectedDevice.id,
        user_id: user?.id || DEMO_USER_ID,
        heart_rate: newHr,
        spo2: newSpo2,
        water_depth: newDepth,
        body_temperature: newTemp,
        motion_activity: newHr > 100 ? 'active_swimming' : 'surface_rest',
        battery_level: connectedDevice.battery_percentage,
        is_simulated: true,
        created_at: now.toISOString(),
      };

      setCurrentTelemetry(newReading);

      setTelemetryHistory(prev => {
        const next = [...prev, {
          time: timeStr,
          heartRate: newHr,
          spo2: newSpo2,
          depth: newDepth,
          temperature: newTemp,
          activity: newReading.motion_activity,
        }];
        if (next.length > 25) next.shift();
        return next;
      });

      // Automated Rule Engine Check
      if (newHr >= settings.hr_max_critical) {
        triggerEmergency('level_3_critical', `Dangerous Tachycardia detected: Heart rate peaked at ${newHr} BPM.`);
      } else if (newSpo2 <= settings.spo2_critical_threshold) {
        triggerEmergency('level_3_critical', `Severe Hypoxia indicator: SpO2 dropped to ${newSpo2}%.`);
      } else if (newDepth > settings.max_depth_meters) {
        triggerEmergency('level_2_high_risk', `Depth ceiling exceeded: Current depth ${newDepth}m (Safety limit: ${settings.max_depth_meters}m).`);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isDemoMode, connectedDevice, activeSession, settings, currentTelemetry]);

  // Countdown timer handler for false alarm prevention
  useEffect(() => {
    if (countdownTimer === null) return;
    if (countdownTimer <= 0) {
      // Countdown expired: dispatch full notifications
      setCountdownTimer(null);
      if (activeAlert) {
        dispatchNotifications(activeAlert);
      }
      return;
    }

    const timer = setTimeout(() => {
      setCountdownTimer(prev => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdownTimer, activeAlert]);

  const dispatchNotifications = (event: EmergencyEvent) => {
    const newLogs: NotificationLog[] = contacts.map(c => ({
      id: `notif-${Date.now()}-${c.id}`,
      user_id: user?.id || DEMO_USER_ID,
      emergency_event_id: event.id,
      recipient_name: c.contact_name,
      recipient_contact: c.phone_number,
      channel: 'sms',
      delivery_status: isDemoMode ? 'simulated' : 'delivered',
      message_content: `AQUASENCE ALERT: ${user?.full_name} triggered ${event.severity.toUpperCase().replace(/_/g, ' ')}. Reason: ${event.trigger_reason}. Last depth: ${event.depth_at_trigger}m, HR: ${event.heart_rate_at_trigger} BPM. Please initiate immediate swimmer check.`,
      sent_at: new Date().toISOString(),
    }));

    setNotifications(prev => [...newLogs, ...prev]);
  };

  const triggerEmergency = (severity: EmergencyEvent['severity'], reason: string) => {
    if (activeAlert) return; // avoid duplicate cascading triggers

    const newEvent: EmergencyEvent = {
      id: `emg-${Date.now()}`,
      session_id: activeSession ? activeSession.id : null,
      user_id: user?.id || DEMO_USER_ID,
      device_id: connectedDevice ? connectedDevice.id : null,
      severity,
      trigger_reason: reason,
      heart_rate_at_trigger: currentTelemetry?.heart_rate || 82,
      spo2_at_trigger: currentTelemetry?.spo2 || 98.0,
      depth_at_trigger: currentTelemetry?.water_depth || 2.4,
      flotation_deployed: connectedDevice?.flotation_pack_deployed || false,
      status: 'triggered',
      triggered_at: new Date().toISOString(),
    };

    setEmergencyEvents(prev => [newEvent, ...prev]);
    setActiveAlert(newEvent);

    if (severity === 'level_3_critical') {
      // Critical immediately dispatches without cancellation window
      setCountdownTimer(null);
      dispatchNotifications(newEvent);
    } else {
      // Warning/High risk starts configurable safety cancellation countdown
      setCountdownTimer(settings.cancellation_countdown_sec);
    }
  };

  const triggerManualEmergency = (reason = 'Manual Swimmer SOS Activated via Platform/Band') => {
    triggerEmergency('level_3_critical', reason);
  };

  const acknowledgeEmergency = (eventId: string) => {
    setEmergencyEvents(prev => prev.map(e => e.id === eventId ? { ...e, status: 'acknowledged', acknowledged_at: new Date().toISOString() } : e));
    if (activeAlert?.id === eventId) {
      setActiveAlert(prev => prev ? { ...prev, status: 'acknowledged' } : null);
    }
  };

  const resolveEmergency = (eventId: string) => {
    setEmergencyEvents(prev => prev.map(e => e.id === eventId ? { ...e, status: 'resolved', resolved_at: new Date().toISOString() } : e));
    if (activeAlert?.id === eventId) {
      setActiveAlert(null);
      setCountdownTimer(null);
    }
  };

  const cancelEmergencyCountdown = () => {
    if (activeAlert) {
      setEmergencyEvents(prev => prev.map(e => e.id === activeAlert.id ? { ...e, status: 'cancelled_by_user' } : e));
    }
    setActiveAlert(null);
    setCountdownTimer(null);
  };

  const pairDeviceWithToken = (token: string) => {
    const cleanToken = token.trim().toUpperCase();
    const foundToken = INITIAL_PAIRING_TOKENS.find(t => t.pairing_token === cleanToken);
    
    // Also allow direct pairing by serial number or general AQUA- format
    const foundBySerial = devices.find(d => d.serial_number.toUpperCase() === cleanToken);
    const targetDevice = foundToken ? devices.find(d => d.id === foundToken.device_id) : foundBySerial;

    if (!targetDevice) {
      // Allow dynamic creation if it matches demo pairing format
      if (cleanToken.startsWith('AQ-') || cleanToken.startsWith('AQUA-')) {
        const newDevice: Device = {
          id: `dev-${Date.now()}`,
          serial_number: cleanToken,
          device_name: cleanToken.includes('RING') ? 'AquaSence Smart Ring' : 'AquaSence Pro Band',
          device_type: cleanToken.includes('RING') ? 'smart_ring' : 'smart_band',
          mac_address: 'F0:4B:3A:91:22:EE',
          current_user_id: user?.id || DEMO_USER_ID,
          status: 'active',
          firmware_version: 'v1.4.2-prod',
          battery_percentage: 98,
          has_flotation_pack: true,
          flotation_pack_deployed: false,
          flotation_deployed_at: null,
          last_synced_at: new Date().toISOString(),
          registered_at: new Date().toISOString(),
        };
        setDevices(prev => [newDevice, ...prev]);
        return { success: true, message: 'AquaSence device successfully verified and paired!', device: newDevice };
      }
      return { success: false, message: 'Invalid or expired QR pairing code. Please inspect code and retry.' };
    }

    if (targetDevice.current_user_id && targetDevice.current_user_id !== user?.id) {
      return { success: false, message: 'Device is currently locked to another account. Ownership transfer required.' };
    }

    // Pair target device
    setDevices(prev => prev.map(d => d.id === targetDevice.id ? { ...d, current_user_id: user?.id || DEMO_USER_ID, status: 'active', last_synced_at: new Date().toISOString() } : d));
    return { success: true, message: `Successfully connected ${targetDevice.device_name}!`, device: targetDevice };
  };

  const disconnectDevice = (deviceId: string) => {
    setDevices(prev => prev.map(d => d.id === deviceId ? { ...d, current_user_id: null, status: 'offline' } : d));
  };

  const triggerFlotation = (deviceId: string) => {
    setDevices(prev => prev.map(d => d.id === deviceId ? { 
      ...d, 
      flotation_pack_deployed: true, 
      flotation_deployed_at: new Date().toISOString() 
    } : d));
    triggerManualEmergency('Emergency Flotation Pack Manually Deployed by Swimmer');
  };

  const resetFlotation = (deviceId: string) => {
    setDevices(prev => prev.map(d => d.id === deviceId ? { 
      ...d, 
      flotation_pack_deployed: false, 
      flotation_deployed_at: null 
    } : d));
  };

  const addEmergencyContact = (contact: Omit<EmergencyContact, 'id' | 'user_id' | 'created_at' | 'updated_at'>) => {
    const newContact: EmergencyContact = {
      ...contact,
      id: `contact-${Date.now()}`,
      user_id: user?.id || DEMO_USER_ID,
      is_verified: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setContacts(prev => [...prev, newContact]);
  };

  const removeEmergencyContact = (id: string) => {
    setContacts(prev => prev.filter(c => c.id !== id));
  };

  const sendTestAlert = (contactId: string) => {
    const c = contacts.find(item => item.id === contactId);
    if (!c) return;

    const testLog: NotificationLog = {
      id: `test-notif-${Date.now()}`,
      user_id: user?.id || DEMO_USER_ID,
      emergency_event_id: null,
      recipient_name: c.contact_name,
      recipient_contact: c.phone_number,
      channel: 'sms',
      delivery_status: isDemoMode ? 'simulated' : 'delivered',
      message_content: `AquaSence Diagnostic Test: This is a verified test notification for ${user?.full_name}. In a real swimming emergency, critical coordinates and sensor telemetry will be relayed immediately.`,
      sent_at: new Date().toISOString(),
    };
    setNotifications(prev => [testLog, ...prev]);
  };

  const startSession = (title: string) => {
    const newSession: SwimmingSession = {
      id: `sess-${Date.now()}`,
      user_id: user?.id || DEMO_USER_ID,
      device_id: connectedDevice ? connectedDevice.id : null,
      session_title: title || 'Live Swimming Session',
      started_at: new Date().toISOString(),
      ended_at: null,
      duration_seconds: 0,
      avg_heart_rate: 80,
      max_heart_rate: 80,
      avg_spo2: 98.5,
      max_depth_meters: 1.0,
      distance_meters: 0,
      is_active: true,
      alerts_count: 0,
      created_at: new Date().toISOString(),
    };
    setSessions(prev => [newSession, ...prev]);
  };

  const endSession = () => {
    setSessions(prev => prev.map(s => s.is_active ? { 
      ...s, 
      is_active: false, 
      ended_at: new Date().toISOString(),
      duration_seconds: Math.floor((Date.now() - new Date(s.started_at).getTime()) / 1000),
      avg_heart_rate: 132,
      max_heart_rate: 165,
      avg_spo2: 98.2,
      max_depth_meters: 2.6,
      distance_meters: 1100,
    } : s));
  };

  const login = async (email: string) => {
    setUser({
      ...INITIAL_DEMO_USER,
      email,
      full_name: email.split('@')[0].replace('.', ' ').replace(/^./, str => str.toUpperCase()),
    });
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updates: Partial<Profile>) => {
    setUser(prev => prev ? { ...prev, ...updates, updated_at: new Date().toISOString() } : null);
  };

  const updateSettings = (updates: Partial<UserSettings>) => {
    setSettings(prev => ({ ...prev, ...updates, updated_at: new Date().toISOString() }));
  };

  const toggleDemoMode = () => {
    setIsDemoMode(prev => !prev);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        settings,
        devices,
        connectedDevice,
        contacts,
        sessions,
        activeSession,
        emergencyEvents,
        notifications,
        currentTelemetry,
        telemetryHistory,
        isDemoMode,
        activeAlert,
        countdownTimer,
        login,
        logout,
        updateProfile,
        updateSettings,
        toggleDemoMode,
        pairDeviceWithToken,
        disconnectDevice,
        triggerFlotation,
        resetFlotation,
        triggerManualEmergency,
        acknowledgeEmergency,
        resolveEmergency,
        cancelEmergencyCountdown,
        addEmergencyContact,
        removeEmergencyContact,
        sendTestAlert,
        startSession,
        endSession,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
