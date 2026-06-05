export const contactInfo = {
  phone: {
    display: "(740) 555-1234",
    href: "tel:+17405551234",
  },
  email: {
    display: "stay@cedargrovelodging.com",
    href: "mailto:stay@cedargrovelodging.com",
  },
  eventsEmail: {
    display: "events@cedargrovelodging.com",
    href: "mailto:events@cedargrovelodging.com",
  },
  address: {
    line1: "Cedar Grove Retreat",
    line2: "Hocking Hills, Ohio 43138",
    mapsQuery: "Hocking+Hills+Ohio",
  },
} as const;

export type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};
