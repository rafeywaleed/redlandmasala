import { site } from '../config/site';
export const wa = (text: string) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
export const mailto = (subject: string, body = '') => `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;
