export interface Invitation {
  id: string;
  userId: string;
  title: string;
  groom: string;
  bride: string;
  date: string;
  time: string;
  location: string;
  template: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
  };
  images: {
    cover: string;
    groom: string;
    bride: string;
    gallery: string[];
  };
  customText: {
    welcome: string;
    invitation: string;
    rsvpMessage: string;
  };
  rsvp: {
    enabled: boolean;
    deadline: string;
    confirmationMessage: string;
  };
  guests: Guest[];
  createdAt: Date;
  updatedAt: Date;
  published: boolean;
  shareUrl: string;
  statistics: {
    views: number;
    rsvpResponses: number;
    shares: number;
  };
}

export interface Guest {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  group: string;
  attended?: boolean;
  notes?: string;
}

export interface RSVPResponse {
  id: string;
  invitationId: string;
  guestName: string;
  email?: string;
  phone?: string;
  attending: boolean;
  mealOption?: string;
  notes?: string;
  respondedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
  createdAt: Date;
  invitations: string[];
  profile?: {
    phone?: string;
    address?: string;
  };
}

export interface Template {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: "elegant" | "modern" | "traditional" | "minimalist" | "romantic";
  defaultColors: {
    primary: string;
    secondary: string;
    background: string;
  };
}
