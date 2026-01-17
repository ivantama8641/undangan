import { create } from "zustand";
import { Invitation, Guest, RSVPResponse } from "./types";

interface InvitationStore {
  currentInvitation: Invitation | null;
  setCurrentInvitation: (invitation: Invitation) => void;
  updateInvitation: (fields: Partial<Invitation>) => void;
  addGuest: (guest: Guest) => void;
  removeGuest: (guestId: string) => void;
  updateGuest: (guestId: string, fields: Partial<Guest>) => void;
  resetInvitation: () => void;
}

const defaultInvitation: Invitation = {
  id: "",
  userId: "",
  title: "Undangan Pernikahan",
  groom: "",
  bride: "",
  date: "",
  time: "",
  location: "",
  template: "elegant",
  colors: {
    primary: "#e91e63",
    secondary: "#2c3e50",
    background: "#ffffff",
  },
  images: {
    cover: "",
    groom: "",
    bride: "",
    gallery: [],
  },
  customText: {
    welcome: "Dengan hormat, kami mengundang Anda...",
    invitation: "Merupakan kehormatan bagi kami menghadirkan...",
    rsvpMessage: "Mohon konfirmasi kehadiran Anda",
  },
  rsvp: {
    enabled: true,
    deadline: "",
    confirmationMessage: "Terima kasih atas konfirmasi Anda",
  },
  guests: [],
  createdAt: new Date(),
  updatedAt: new Date(),
  published: false,
  shareUrl: "",
  statistics: {
    views: 0,
    rsvpResponses: 0,
    shares: 0,
  },
};

export const useInvitationStore = create<InvitationStore>((set) => ({
  currentInvitation: null,

  setCurrentInvitation: (invitation: Invitation) => set({ currentInvitation: invitation }),

  updateInvitation: (fields: Partial<Invitation>) =>
    set((state) => ({
      currentInvitation: state.currentInvitation ? { ...state.currentInvitation, ...fields, updatedAt: new Date() } : null,
    })),

  addGuest: (guest: Guest) =>
    set((state) => ({
      currentInvitation: state.currentInvitation
        ? {
            ...state.currentInvitation,
            guests: [...state.currentInvitation.guests, guest],
          }
        : null,
    })),

  removeGuest: (guestId: string) =>
    set((state) => ({
      currentInvitation: state.currentInvitation
        ? {
            ...state.currentInvitation,
            guests: state.currentInvitation.guests.filter((g) => g.id !== guestId),
          }
        : null,
    })),

  updateGuest: (guestId: string, fields: Partial<Guest>) =>
    set((state) => ({
      currentInvitation: state.currentInvitation
        ? {
            ...state.currentInvitation,
            guests: state.currentInvitation.guests.map((g) => (g.id === guestId ? { ...g, ...fields } : g)),
          }
        : null,
    })),

  resetInvitation: () =>
    set({
      currentInvitation: {
        ...defaultInvitation,
        id: `inv_${Date.now()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    }),
}));
