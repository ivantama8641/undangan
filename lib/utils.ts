import { v4 as uuidv4 } from "uuid";
import { Template } from "./types";

export const INVITATION_TEMPLATES: Template[] = [
  {
    id: "elegant",
    name: "Elegant",
    description: "Desain elegan dan klasik untuk pernikahan formal",
    thumbnail: "/templates/elegant.jpg",
    category: "elegant",
    defaultColors: {
      primary: "#e91e63",
      secondary: "#2c3e50",
      background: "#ffffff",
    },
  },
  {
    id: "modern",
    name: "Modern",
    description: "Desain minimalis dan kontemporer",
    thumbnail: "/templates/modern.jpg",
    category: "modern",
    defaultColors: {
      primary: "#667eea",
      secondary: "#764ba2",
      background: "#f5f7fa",
    },
  },
  {
    id: "traditional",
    name: "Traditional",
    description: "Desain tradisional Jawa dengan sentuhan modern",
    thumbnail: "/templates/traditional.jpg",
    category: "traditional",
    defaultColors: {
      primary: "#d4af37",
      secondary: "#8b0000",
      background: "#faf5f0",
    },
  },
  {
    id: "romantic",
    name: "Romantic",
    description: "Desain romantis dengan bunga dan warna lembut",
    thumbnail: "/templates/romantic.jpg",
    category: "romantic",
    defaultColors: {
      primary: "#ff69b4",
      secondary: "#ffb6c1",
      background: "#fff0f5",
    },
  },
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Desain sederhana dan bersih",
    thumbnail: "/templates/minimalist.jpg",
    category: "minimalist",
    defaultColors: {
      primary: "#000000",
      secondary: "#808080",
      background: "#ffffff",
    },
  },
];

export const generateShareUrl = (invitationId: string): string => {
  return `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/undangan/${invitationId}`;
};

export const formatDate = (date: string | Date): string => {
  if (typeof date === "string") {
    return new Date(date).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }
  return date.toLocaleDateString("id-ID", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const formatTime = (time: string): string => {
  return time.replace(/(\d{2}):(\d{2})/, "$1.$2 WIB");
};

export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const re = /^(\+62|0)[0-9]{9,12}$/;
  return re.test(phone);
};
