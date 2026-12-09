// Centralized Event & Design Configuration
// Single source of truth for website, PDF tickets, transactional emails, and admin dashboard

export interface EventConfig {
  eventName: string;
  headline: string;
  celebrantName: string;
  date: string;
  time: string;
  isoDateTime: string; // ISO 8601 for countdown
  venueName: string;
  venueAddress: string;
  colorOfTheDay: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  directionsUrl: string;
  theme: {
    emerald: string;
    emeraldDark: string;
    emeraldLight: string;
    ivory: string;
    ivoryMuted: string;
    textDark: string;
    textMuted: string;
    borderMuted: string;
    goldAccent: string;
  };
  heroImage: string;
}

export const EVENT_CONFIG: EventConfig = {
  eventName: "FUNMILAYO OGUNBANWO'S 60TH BIRTHDAY",
  headline: "FABULOUS FUNMI @ 60",
  celebrantName: "Funmilayo Ogunbanwo",
  date: "January 27, 2027",
  time: "2:00 PM WAT",
  isoDateTime: "2027-01-27T14:00:00+01:00",
  venueName: "De-Signature Tower Hotels and Suites, Ibadan",
  venueAddress:
    "Plot 153 GRA, Jericho Roundabout, beside Manhattan Hall, Jericho Ibadan",
  colorOfTheDay: "Gold Gele on Emerald Attire",
  coordinates: {
    lat: 7.4015,
    lng: 3.8727,
  },
  // OpenStreetMap directions URL
  directionsUrl:
    "https://www.openstreetmap.org/directions?engine=fossgis_osrm_car&route=%3B7.4015%2C3.8727",
  theme: {
    emerald: "#145A45",
    emeraldDark: "#0E3F30",
    emeraldLight: "#1D755B",
    ivory: "#F7F2E8",
    ivoryMuted: "#ECE6D8",
    textDark: "#171A17",
    textMuted: "#60665F",
    borderMuted: "#D6CEBF",
    goldAccent: "#C5A059",
  },
  heroImage: "/Funmi1.jpg",
};

export const CELEBRATION_COPY = {
  introTitle: "A Milestone of Grace and Gratitude",
  introBody:
    "Six decades of life, steadfast love, cherished family, enduring friendship, and boundless grace. We gather with joy to honour Funmilayo Ogunbanwo as she enters a magnificent new chapter.",
  invitationMessage:
    "You are cordially invited to celebrate this special milestone with us in Ibadan.",
  ticketInvitationNotice:
    "This ticket admits one honored guest. Please present this document and/or QR code upon arrival at the venue.",
};

export const GUEST_OF_OPTIONS = [
  "Celebrant",
  "Abiola Ogunbanwo",
  "Olamide Ogunbanwo Atayese and Sheriff Atayese",
  "Abimbola Ogunbanwo Adeyi and Tomisin Adeyi",
  "Feyikemi Ogunbanwo",
  "Yinka Ogunbanwo (Junior)",
] as const;
