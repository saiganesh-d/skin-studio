/**
 * DermaSync — Public Booking Flow Store.
 */

import { create } from "zustand";
import { api, PUBLIC_CLINIC_SLUG, setPatientTokens } from "@/lib/api";

interface Speciality {
  id: string;
  name: string;
  concerns: Concern[];
}

interface Concern { id: string; name: string; }

interface Doctor {
  id: string;
  display_name: string;
  qualifications: string | null;
}

interface SlotItem {
  start_time: string;
  end_time: string;
  doctor_id: string;
  doctor_name: string;
}

interface SlotLookupResponse {
  date: string;
  results: {
    doctor: { id: string; display_name: string };
    available_slots: { start_time: string; end_time: string }[];
  }[];
}

function getErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return fallback;
}

interface BookingState {
  // Step Data
  name: string;
  phone: string;
  concernId: string | null;
  doctorId: string | null;
  date: string;
  timeSlot: string;

  // API Data
  specialities: Speciality[];
  doctors: Doctor[];
  slots: SlotItem[];
  
  // Auth & Status
  otpSent: boolean;
  otpDebug: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;

  // Actions
  setName: (name: string) => void;
  setPhone: (phone: string) => void;
  setConcern: (id: string) => void;
  setDoctor: (id: string | null) => void;
  setDate: (date: string) => void;
  setTimeSlot: (slot: string, doctorId?: string) => void;
  
  // API Actions
  fetchTaxonomy: () => Promise<void>;
  fetchDoctors: (specialityId: string) => Promise<void>;
  fetchSlots: () => Promise<void>;
  sendOtp: () => Promise<boolean>;
  verifyOtp: (otp: string) => Promise<boolean>;
  createAppointment: () => Promise<boolean>;
  reset: () => void;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  name: "",
  phone: "",
  concernId: null,
  doctorId: null,
  date: new Date().toISOString().split("T")[0],
  timeSlot: "",

  specialities: [],
  doctors: [],
  slots: [],

  otpSent: false,
  otpDebug: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  setName: (name) => set({ name }),
  setPhone: (phone) => set({ phone }),
  setConcern: (id) => set({ concernId: id }),
  setDoctor: (id) => set({ doctorId: id }),
  setDate: (date) => set({ date, timeSlot: "" }),
  setTimeSlot: (slot, doctorId) =>
    set((state) => ({
      timeSlot: slot,
      doctorId: doctorId ?? state.doctorId,
    })),

  fetchTaxonomy: async () => {
    set({ loading: true, error: null });
    try {
      const data = await api<Speciality[]>("/taxonomy/specialities");
      set({ specialities: data });
    } catch (err: unknown) {
      set({ error: getErrorMessage(err, "Failed to load services") });
    } finally {
      set({ loading: false });
    }
  },

  fetchDoctors: async (specialityId) => {
    set({ loading: true, error: null });
    try {
      const data = await api<Doctor[]>(`/doctors?speciality_id=${specialityId}`);
      set({ doctors: data });
    } catch (err: unknown) {
      set({ error: getErrorMessage(err, "Failed to load doctors") });
    } finally {
      set({ loading: false });
    }
  },

  fetchSlots: async () => {
    const { concernId, doctorId, date } = get();
    if (!concernId || !date) return;
    
    set({ loading: true, error: null, slots: [] });
    try {
      let url = `/slots?date=${date}&concern_id=${concernId}`;
      if (doctorId) url += `&doctor_id=${doctorId}`;
      const data = await api<SlotLookupResponse>(url);
      const flattenedSlots = data.results.flatMap((result) =>
        result.available_slots.map((slot) => ({
          ...slot,
          doctor_id: result.doctor.id,
          doctor_name: result.doctor.display_name,
        }))
      );
      set({ slots: flattenedSlots });
    } catch (err: unknown) {
      set({ error: getErrorMessage(err, "Failed to load slots") });
    } finally {
      set({ loading: false });
    }
  },

  sendOtp: async () => {
    const { phone } = get();
    set({ loading: true, error: null });
    try {
      const data = await api<{ otp_debug?: string }>("/auth/send-otp", {
        method: "POST",
        body: { phone, clinic_slug: PUBLIC_CLINIC_SLUG },
      });
      set({ otpSent: true, otpDebug: data.otp_debug || null });
      return true;
    } catch (err: unknown) {
      set({ error: getErrorMessage(err, "Failed to send OTP") });
      return false;
    } finally {
      set({ loading: false });
    }
  },

  verifyOtp: async (otp) => {
    const { phone } = get();
    set({ loading: true, error: null });
    try {
      const data = await api<{ access_token: string; refresh_token: string }>("/auth/verify-otp", {
        method: "POST",
        body: { phone, otp, clinic_slug: PUBLIC_CLINIC_SLUG },
      });
      setPatientTokens({ access_token: data.access_token, refresh_token: data.refresh_token });
      set({ isAuthenticated: true });
      return true;
    } catch (err: unknown) {
      set({ error: getErrorMessage(err, "Invalid OTP") });
      return false;
    } finally {
      set({ loading: false });
    }
  },

  createAppointment: async () => {
    const { date, timeSlot, concernId, doctorId } = get();
    set({ loading: true, error: null });
    try {
      await api("/appointments", {
        method: "POST",
        requiresAuth: true,
        body: {
          appointment_date: date,
          start_time: timeSlot,
          concern_id: concernId,
          doctor_id: doctorId || undefined,
          source: "online",
        },
      });
      return true;
    } catch (err: unknown) {
      set({ error: getErrorMessage(err, "Failed to book appointment") });
      return false;
    } finally {
      set({ loading: false });
    }
  },

  reset: () => {
    set({
      name: "", phone: "", concernId: null, doctorId: null, timeSlot: "",
      slots: [], otpSent: false, isAuthenticated: false, error: null
    });
  }
}));
