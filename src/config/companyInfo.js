const env = import.meta.env;

const envValue = (key, fallback = "") => {
  const value = env[key];
  return value === undefined || value === "" ? fallback : value;
};

const envBoolean = (key, fallback = false) => {
  const value = env[key];
  if (value === undefined || value === "") return fallback;
  return value === "true";
};

const envNullable = (key, fallback = null) => {
  const value = env[key];
  return value === undefined || value === "" ? fallback : value;
};

const envList = (key, fallback = []) => {
  const value = env[key];
  if (value === undefined || value === "") return fallback;
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

const companyInfo = {
  // Company Identity
  name: envValue("VITE_COMPANY_NAME", "Your Construction Company"),
  tagline: envValue("VITE_COMPANY_TAGLINE", "You dream it, we build it."),
  description:
    envValue(
      "VITE_COMPANY_DESCRIPTION",
      "A construction and interiors portfolio website for showcasing services, project work, and contact channels.",
    ),

  // Contact Information
  contact: {
    email: envValue("VITE_COMPANY_EMAIL", "hello@example.com"),
    phone: envValue("VITE_COMPANY_PHONE", "+1 000 000 0000"),
    phoneRaw: envValue("VITE_COMPANY_PHONE_RAW", "10000000000"),
    whatsapp: envValue("VITE_COMPANY_WHATSAPP", "10000000000"),
    address: {
      city: envValue("VITE_COMPANY_CITY", "Your City"),
      state: envValue("VITE_COMPANY_STATE", "Your State"),
      country: envValue("VITE_COMPANY_COUNTRY", "Your Country"),
    },
  },

  // WhatsApp Configuration
  whatsapp: {
    number: envValue("VITE_COMPANY_WHATSAPP", "10000000000"),
    message: envValue(
      "VITE_COMPANY_WHATSAPP_MESSAGE",
      "Hello! I am interested in your construction services.",
    ),
    showTooltip: envBoolean("VITE_COMPANY_WHATSAPP_TOOLTIP", true),
    tooltipText: envValue("VITE_COMPANY_WHATSAPP_TOOLTIP_TEXT", "Chat with us!"),
  },

  // Logo Configuration
  logo: {
    useImage: envBoolean("VITE_COMPANY_LOGO_USE_IMAGE", true),
    path: null, // imported in Header.jsx
    alt: envValue("VITE_COMPANY_LOGO_ALT", "Construction company logo"),
    emoji: envValue("VITE_COMPANY_LOGO_EMOJI", "🏗️"),
  },

  // Statistics (for Home page)
  stats: {
    projectsCompleted: envValue("VITE_COMPANY_PROJECTS_COMPLETED", "0"),
    yearsExperience: envValue("VITE_COMPANY_YEARS_EXPERIENCE", "0+"),
    clientSatisfaction: envValue("VITE_COMPANY_CLIENT_SATISFACTION", "100%"),
  },

  // Social Media Links
  social: {
    facebook: envNullable("VITE_COMPANY_FACEBOOK"),
    instagram: envNullable("VITE_COMPANY_INSTAGRAM"),
    linkedin: envNullable("VITE_COMPANY_LINKEDIN"),
    twitter: envNullable("VITE_COMPANY_TWITTER"),
    youtube: envNullable("VITE_COMPANY_YOUTUBE"),
  },

  // Business Information
  business: {
    established: envValue("VITE_COMPANY_ESTABLISHED", "2024"),
    license: envValue("VITE_COMPANY_LICENSE", "Your License Number"),
    insurance: envValue("VITE_COMPANY_INSURANCE", "Your Insurance Info"),
    certifications: envList("VITE_COMPANY_CERTIFICATIONS", [
      "Certified Builder",
      "Licensed Contractor",
    ]),
  },

  // SEO & Meta Information
  seo: {
    title: envValue(
      "VITE_COMPANY_SEO_TITLE",
      "Construction Website - Building Excellence",
    ),
    description:
      envValue(
        "VITE_COMPANY_SEO_DESCRIPTION",
        "A modern construction portfolio website for residential builds, building construction, interiors, renovations, and landscape works.",
      ),
    keywords:
      envValue(
        "VITE_COMPANY_SEO_KEYWORDS",
        "construction, building, renovation, contractor, residential construction, commercial construction",
      ),
    themeColor: envValue("VITE_COMPANY_THEME_COLOR", "#4f8cff"),
  },
};

// Helper function to get full address as string
export const getFullAddress = () => {
  const { city, state, country } = companyInfo.contact.address;
  return `${city}, ${state}${country ? `, ${country}` : ""}`;
};

// Helper function to get WhatsApp URL
export const getWhatsAppURL = () => {
  const { number, message } = companyInfo.whatsapp;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

// Helper function to format phone for display
export const getFormattedPhone = () => {
  return companyInfo.contact.phone;
};

// Helper function to get phone link
export const getPhoneLink = () => {
  return `tel:${companyInfo.contact.phoneRaw}`;
};

// Helper function to get email link
export const getEmailLink = () => {
  return `mailto:${companyInfo.contact.email}`;
};

export default companyInfo;
