export const company = {
  name: 'KODELYS',
  descriptor: 'TECHNOLOGIES',
  tagline: 'Des solutions numériques pensées pour vos ambitions.',
  location: 'Bénin',
  email: import.meta.env.VITE_CONTACT_EMAIL ?? '',
  phone: import.meta.env.VITE_PHONE ?? '',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER ?? '',
  socials: {
    linkedin: import.meta.env.VITE_LINKEDIN_URL ?? '',
    facebook: import.meta.env.VITE_FACEBOOK_URL ?? '',
  },
}
