// Site configuration from environment variables
export const siteConfig = {
  doctor: {
    name: process.env.NEXT_PUBLIC_DOCTOR_NAME || 'Dr. Poonam Dubey',
    qualification: process.env.NEXT_PUBLIC_DOCTOR_QUALIFICATION || 'BHMS Doctor',
    yearsExperience: process.env.NEXT_PUBLIC_YEARS_EXPERIENCE || '10',
    specialty1: process.env.NEXT_PUBLIC_SPECIALTY_1 || 'Ayurveda',
    specialty2: process.env.NEXT_PUBLIC_SPECIALTY_2 || 'Homeopathy',
    heroSubtext: process.env.NEXT_PUBLIC_HERO_SUBTEXT || 'Transforming lives through natural healing and holistic wellness',
  },
  contact: {
    phone: process.env.NEXT_PUBLIC_PHONE || '+91 9673777998',
    email: process.env.NEXT_PUBLIC_EMAIL || 'dubeypooname3112@gmail.com',
    location: process.env.NEXT_PUBLIC_LOCATION || 'Mumbai, India',
    sectionTitle: process.env.NEXT_PUBLIC_CONTACT_TITLE || 'Get In Touch',
    sectionSubtext: process.env.NEXT_PUBLIC_CONTACT_SUBTEXT || 'Ready to begin your healing journey? Contact us today',
    infoTitle: process.env.NEXT_PUBLIC_CONTACT_INFO_TITLE || 'Contact Information',
  },
  site: {
    title: process.env.NEXT_PUBLIC_SITE_TITLE || 'Dr. Poonam Dubey - Ayurveda & Homeopathy Specialist',
    description: process.env.NEXT_PUBLIC_SITE_DESCRIPTION || 'Expert BHMS doctor with 10 years of experience in Ayurveda and Homeopathy treatments',
  },
  about: {
    description: process.env.NEXT_PUBLIC_ABOUT_DESCRIPTION || 'With a decade of dedicated practice, I combine the ancient wisdom of Ayurveda with the precision of Homeopathy to provide comprehensive, natural healing solutions.',
  },
  conditions: {
    sectionTitle: process.env.NEXT_PUBLIC_CONDITIONS_TITLE || 'Conditions Treated',
    sectionDescription: process.env.NEXT_PUBLIC_CONDITIONS_DESCRIPTION || 'Comprehensive care for various health concerns using time-tested natural remedies',
  },
}

