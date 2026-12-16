export const BRAND_CONFIG = {
  businessName: 'LEO Play School',
  shortName: 'LEO',
  tagline: 'Little Steps. Big Discoveries.',
  industry: 'Early Childhood Education, Preschool Learning, Play-Based Education, Kindergarten Readiness & Child Development',
  creativeConcept: 'The Little Wonder Garden — A Childhood Full of Discovery',
  officialLogoUrl: 'https://www.legendaryone.in/logo.png',
  localLogoPath: '/assets/branding/logo.png',
  demonstrationNotice: 'Fictional Early Childhood Education Demonstration Website',
  location: {
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    country: 'India',
    label: 'Coimbatore, Tamil Nadu — Demo Play School',
    fullPlaceholder: 'Coimbatore, Tamil Nadu, India',
    addressNote: 'Full school address to be provided by the client.',
    regionalAudiences: [
      'Coimbatore',
      'Erode',
      'Tiruppur',
      'Gobichettipalayam',
      'Pollachi',
      'Salem',
    ],
  },
  contact: {
    phone: '+91 XXXXX XXXXX',
    generalEmail: 'hello@leoplayschool.example',
    admissionsEmail: 'admissions@leoplayschool.example',
    parentsEmail: 'parents@leoplayschool.example',
    officeHours: [
      { days: 'Monday – Friday', hours: '8:30 AM – 5:00 PM' },
      { days: 'Saturday', hours: '9:00 AM – 1:00 PM' },
      { days: 'Sunday', hours: 'Closed' },
    ],
  },
  socialMedia: [
    { name: 'Instagram', handle: '@leoplayschool.demo', note: 'Demonstration Placeholder' },
    { name: 'Facebook', handle: 'LEO Play School Demo', note: 'Demonstration Placeholder' },
    { name: 'YouTube', handle: 'LEO Play School Stories Demo', note: 'Demonstration Placeholder' },
  ],
  developer: {
    prefix: 'Crafted By',
    name: 'Legendary One',
    url: 'https://www.legendaryone.in/',
    gradient:
      'linear-gradient(90deg, #0066E6 0%, #22C8F4 28%, #65D6B1 55%, #91D66A 78%, #C9EE48 100%)',
  },
  navigation: [
    { label: 'Our Story', href: '#our-story' },
    {
      label: 'Programmes',
      href: '#programmes',
      dropdown: [
        { label: 'Toddler Discovery', href: '#programmes', programmeId: 'toddler-discovery', age: '1.5–2.5 Yrs' },
        { label: 'Playgroup', href: '#programmes', programmeId: 'playgroup', age: '2–3 Yrs' },
        { label: 'Nursery / Pre-KG', href: '#programmes', programmeId: 'nursery', age: '3–4 Yrs' },
        { label: 'Lower Kindergarten (LKG)', href: '#programmes', programmeId: 'lkg', age: '4–5 Yrs' },
        { label: 'Upper Kindergarten (UKG)', href: '#programmes', programmeId: 'ukg', age: '5–6 Yrs' },
        { label: 'Daycare Concepts', href: '#programmes', programmeId: 'daycare-concepts', age: '2–6 Yrs' },
        { label: 'Creative Workshops', href: '#programmes', programmeId: 'creative-workshops', age: '3–6 Yrs' },
      ],
    },
    { label: 'Learning Through Play', href: '#play-philosophy' },
    { label: 'Our Spaces', href: '#learning-spaces' },
    {
      label: 'Parent Corner',
      href: '#parent-resources',
      dropdown: [
        { label: 'Daily Routine', href: '#daily-routine' },
        { label: 'Safety and Wellbeing', href: '#safety-wellbeing' },
        { label: 'Settling-In', href: '#settling-in' },
        { label: 'Parent Resources', href: '#parent-resources' },
        { label: 'Admission Information', href: '#admission-journey' },
        { label: 'Frequently Asked Questions', href: '#faq' },
      ],
    },
  ],
  disclaimers: {
    institutional:
      'LEO Play School is a fictional early childhood education website created solely for portfolio and demonstration purposes. All programmes, age ranges, fees, activities, schedules, facilities, educator profiles, care arrangements, testimonials and contact information are illustrative. No actual preschool services, childcare arrangements, accreditation, verified safety certification, admission availability or developmental outcomes are represented.',
    childPrivacy:
      'This demonstration website does not collect, process or store children\'s or families\' personal information. Representative photography and illustrations do not depict actual LEO Play School pupils or verified school activities.',
  },
};
