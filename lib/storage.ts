// LocalStorage utilities untuk fully static version
import { Invitation } from "./types";

const INVITATIONS_KEY = "undangan_invitations";
const CURRENT_KEY = "undangan_current";

export const StorageManager = {
  // Ambil semua undangan
  getAllInvitations: (): Invitation[] => {
    if (typeof window === "undefined") return [];
    try {
      const data = localStorage.getItem(INVITATIONS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error reading invitations:", error);
      return [];
    }
  },

  // Ambil undangan by ID
  getInvitation: (id: string): Invitation | null => {
    const invitations = StorageManager.getAllInvitations();
    return invitations.find((inv) => inv.id === id) || null;
  },

  // Simpan undangan
  saveInvitation: (invitation: Invitation) => {
    if (typeof window === "undefined") return;
    try {
      const invitations = StorageManager.getAllInvitations();
      const index = invitations.findIndex((inv) => inv.id === invitation.id);

      if (index >= 0) {
        invitations[index] = { ...invitation, updatedAt: new Date() };
      } else {
        invitations.push(invitation);
      }

      localStorage.setItem(INVITATIONS_KEY, JSON.stringify(invitations));
      localStorage.setItem(CURRENT_KEY, JSON.stringify(invitation));
    } catch (error) {
      console.error("Error saving invitation:", error);
    }
  },

  // Hapus undangan
  deleteInvitation: (id: string) => {
    if (typeof window === "undefined") return;
    try {
      const invitations = StorageManager.getAllInvitations();
      const filtered = invitations.filter((inv) => inv.id !== id);
      localStorage.setItem(INVITATIONS_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error("Error deleting invitation:", error);
    }
  },

  // Ambil current invitation
  getCurrentInvitation: (): Invitation | null => {
    if (typeof window === "undefined") return null;
    try {
      const data = localStorage.getItem(CURRENT_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Error reading current invitation:", error);
      return null;
    }
  },

  // Export semua undangan sebagai JSON
  exportAsJSON: () => {
    const invitations = StorageManager.getAllInvitations();
    const dataStr = JSON.stringify(invitations, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `undangan_backup_${new Date().toISOString().split("T")[0]}.json`;
    link.click();
  },

  // Import undangan dari JSON
  importFromJSON: (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          if (Array.isArray(data)) {
            localStorage.setItem(INVITATIONS_KEY, JSON.stringify(data));
            resolve(true);
          } else {
            resolve(false);
          }
        } catch (error) {
          console.error("Error importing:", error);
          resolve(false);
        }
      };
      reader.readAsText(file);
    });
  },

  // Clear semua data (reset)
  clearAll: () => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(INVITATIONS_KEY);
    localStorage.removeItem(CURRENT_KEY);
  },
};
