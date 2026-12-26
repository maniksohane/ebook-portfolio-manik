// Registered details of the business, from its Shops and Establishments
// (Gumasta), Udyam and IEC certificates. Used by the footer, About, Contact
// and legal pages so every page states the same facts.
export const business = {
  name: "Consultancy Services",
  nature: "Sole proprietorship",
  grievanceOfficer: "Grievance Officer, Consultancy Services",
  addressLines: ["Scheme 94", "Indore, Madhya Pradesh 452016", "India"],
  phone: "+91 83497 06598",
  phoneHref: "tel:+918349706598",
  whatsappHref: "https://wa.me/918349706598",
  whatsappMessage: "Hello Consultancy Services, I would like to discuss",
  email: "admin@consultancyservices.in",
  instagram: "consultancyservicesindore",
  shopsRegistration: "INDO261208SE001368",
  udyamRegistration: "UDYAM-MP-23-0326763",
  jurisdiction: "Indore, Madhya Pradesh",
  legalUpdated: "26 December 2026",
};

// Official social profiles, shown in the footer and the Contact page.
export const socialLinks = [
  { label: "Instagram", handle: "@consultancyservicesindore", href: "https://www.instagram.com/consultancyservicesindore" },
  { label: "Facebook", handle: "Consultancy Services", href: "https://www.facebook.com/profile.php?id=61597898318520" },
];

export const legalLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund and Cancellation", href: "/refund-policy" },
  { label: "Delivery Policy", href: "/delivery-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
];
