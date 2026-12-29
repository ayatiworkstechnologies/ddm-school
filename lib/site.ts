export const site = {
  name: 'D.D.M Public School',
  tagline: 'Excellence in education',
  description:
    'D.D.M Public School is dedicated to fostering academic distinction, intellectual curiosity, moral integrity, and athletic prowess since 2001 in Korba, Chhattisgarh.',
  email: 'ddmpublicschool@gmail.com',
  /** Admission helpline as shown on ddmgroup.in (chosen by the client). The CBSE disclosure lists +91 9109138010. */
  phone: { label: '+91 777-123-4567', href: 'tel:+917771234567' },
  /** Second office number for the footer and Contact page, as shown on ddmgroup.in. Set to null to hide it. */
  phone2: { label: '+91 777-123-4568', href: 'tel:+917771234568' } as { label: string; href: string } | null,
  location: 'Korba, Chhattisgarh',
  address: 'D.D.M Public School, Korba, Chhattisgarh — 495677',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=D.D.M+Public+School+Korba+Chhattisgarh+495677',
  /** Paste the school's official page URLs. A social icon becomes a link once its URL is set. */
  socials: { facebook: '', instagram: '', youtube: '', twitter: '' },
  /** Login page opened by Staff Portal in the footer */
  staffPortalUrl: 'https://ddmgroup.in/wp-login.php?redirect_to=https%3A%2F%2Fddmgroup.in%2Fwp-admin%2F&reauth=1',
  hours: 'Mon – Sat: 7:30 AM – 2:30 PM',
  /** Put the brochure PDF in public/documents and set this to '/documents/<file>.pdf'. Until then visitors request it by email. */
  brochureUrl: '',
  /** Shown wherever admissions are announced. Update once a year. */
  admissionSession: '2027–2028',
  /** WhatsApp floating button. Use digits only with country code (no +, spaces, or dashes). */
  whatsapp: {
    number: '917771234567',
    message: 'Hello D.D.M Public School, I would like to enquire about admissions for 2027–28.',
  },
};
