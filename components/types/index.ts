import data from "../data/data.json";

export interface LinkType {
  name: string;
  href: string;
}

export interface HeaderData {
  logo: string;
  logo_text: string;
  logo_sub: string;
  links: LinkType[];
  phone: string;
  phone_href: string;
  menu_open: string;
  menu_close: string;
  nav_label: string;
  mobile_nav_label: string;
  top_bar: {
    emergency_label: string;
    phone: string;
    phone_href: string;
    email_label: string;
    email: string;
    email_href: string;
    location_label: string;
    address: string;
  };
}

export interface FooterData {
  logo: string;
  logo_text: string;
  logo_sub: string;
  phone: string;
  phone_href: string;
  email: string;
  email_href: string;
  address: string;
  copyright: string;
  powered_by: LinkType;
  powered_label: string;
}

export interface BackToTopData {
  aria_label: string;
}

export interface HeroSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  primary_button: string;
  primary_href: string;
  secondary_button: string;
  secondary_href: string;
  image: string;
  image_alt: string;
}

export interface FeaturesSectionData {
  icon: string;
  title: string;
  items: { icon: string; title: string; text: string; badge?: string }[];
}

export interface AboutSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  image: string;
  image_alt: string;
  image_secondary: string;
  image_secondary_alt: string;
  stats: { icon: string; value: string; label: string }[];
}

export interface ServicesSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  card_href: string;
  items: { title: string; image: string; alt: string }[];
}

export interface WhySectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  image: string;
  image_alt: string;
  points: { icon: string; title: string; description: string }[];
}

export interface FaqSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  items: { question: string; answer: string }[];
}

export interface ContactSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  first_name_label: string;
  last_name_label: string;
  email_label: string;
  phone_label: string;
  subject_label: string;
  message_label: string;
  button_text: string;
}

export const siteJson = data;
export const common = data.common;
export const template = data.categories.Maintenance.templateComponents["template-1"];
export const pages = template.pages;
export const sections = template.sections;
