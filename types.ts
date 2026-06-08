
export type Language = 'en' | 'kn' | 'hi';

export interface Service {
  id: string;
  title: string;
  waitTime: string; 
  statusColor: 'green' | 'orange' | 'red';
  icon: string;
  currentQueue: number;
  activeCounters: number;
  processingTimeMinutes: number; 
}

export interface Token {
  id: string;
  serviceId: string;
  serviceName: string;
  number: string;
  position: number;
  estTime: string;
  counter: string;
  timestamp: string;
  notified?: boolean;
  proximityNotified?: boolean; 
  residentName?: string;
  isScheduled?: boolean;
  appointmentDate?: string;
  appointmentTime?: string;
  isDelayed?: boolean;
  delayReason?: string;
  pacingStatus?: 'On Time' | 'Delayed' | 'Ahead';
  processingTimeMinutes?: number;
  activeCounters?: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'sms' | 'email' | 'system' | 'update';
  isRead: boolean;
}

export interface User {
  name: string;
  email: string;
  phone?: string;
  role: 'citizen' | 'official';
  id: string;
  isVerified: boolean;
  avatar?: string;
  emailNotifications: boolean;
  smsNotifications: boolean; 
  pushNotifications: boolean; 
}

export interface NotificationToast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'email' | 'help' | 'warning' | 'sms';
}

export type ViewState = 'login' | 'home' | 'token' | 'history' | 'chat' | 'profile' | 'notifications' | 'dashboard';
