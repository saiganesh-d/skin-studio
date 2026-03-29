import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
export const PUBLIC_CLINIC_SLUG = process.env.NEXT_PUBLIC_CLINIC_SLUG || 'default-clinic';

// Create a common Axios instance
export const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-Clinic-ID': process.env.NEXT_PUBLIC_CLINIC_ID || '',
  },
});

export function setPatientTokens(tokens: { access_token: string; refresh_token: string }) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('patient_access_token', tokens.access_token);
    localStorage.setItem('patient_refresh_token', tokens.refresh_token);
  }
}

// Support for the older booking-store.ts usage
export async function api<T>(endpoint: string, options?: { method?: string; body?: any; requiresAuth?: boolean }): Promise<T> {
  const method = options?.method || 'GET';
  const headers: Record<string, string> = {};
  
  if (options?.requiresAuth && typeof window !== 'undefined') {
    const token = localStorage.getItem('patient_access_token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await axiosInstance.request<T>({
    url: endpoint,
    method,
    data: options?.body,
    headers,
  });
  
  return response.data;
}

export interface Concern {
  id: string;
  name: string;
  slug: string;
}

export interface Speciality {
  id: string;
  name: string;
  concerns: Concern[];
}

export interface SlotResult {
  date: string;
  results: Array<{
    doctor: {
      id: string;
      display_name: string;
      specialities: string[];
    };
    available_slots: Array<{
      start_time: string;
      status: string;
    }>;
  }>;
}

export interface PublicAppointmentRequest {
  name: string;
  phone: string;
  email?: string;
  date: string;
  time?: string;
  service?: string;
  treatment?: string;
  message?: string;
}

// Fetch treatments/concerns categorized by speciality
export async function getTreatments(): Promise<Speciality[]> {
  try {
    const response = await axiosInstance.get('/taxonomy/specialities');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch treatments', error);
    return [];
  }
}

// Fetch available slots for a specific date and concern
export async function getSlots(date: string, concernId?: string): Promise<SlotResult | null> {
  try {
    const params: Record<string, string> = { date };
    if (concernId) params.concern_id = concernId;
    
    const response = await axiosInstance.get('/slots', { params });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch slots', error);
    return null;
  }
}

// Submit the final public booking request
export async function createPublicBooking(data: PublicAppointmentRequest) {
  const response = await axiosInstance.post('/appointments/request', data);
  return response.data;
}
