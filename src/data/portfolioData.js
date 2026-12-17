export const SITE_URL = 'https://karthik-profolio.vercel.app';

export const PROFILE = {
  name: 'Karthik S',
  splashName: 'KARTHIK S',
  role: 'Full Stack Developer',
  resumeRole: 'Python Full Stack Developer',
  location: 'Coimbatore, TN',
  fullLocation: 'Coimbatore, TN, India',
  resumeLocation: 'Coimbatore, Tamil Nadu',
  degree: 'B.E. Computer Science',
  focus: 'Full Stack · RPA · Cloud',
  email: 'karthik.tech92@gmail.com',
  phoneDisplay: '+91 8590378371',
  phoneHref: 'tel:8590378371',
  whatsappHref: 'https://wa.me/918590378371',
  linkedinHref: 'https://www.linkedin.com/in/karthiks-developer/',
  linkedinShortHref: 'https://linkedin.com/in/karthiks-developer',
  linkedinLabel: 'linkedin.com/in/karthiks-developer',
  githubHref: 'https://github.com/Karthiachu01?tab=repositories',
  githubLabel: 'github.com/Karthiachu01',
  gmailComposeHref: 'https://mail.google.com/mail/?view=cm&fs=1&to=karthik.tech92@gmail.com',
  heroAvatar: '/images/karthik.webp',
  fullBodyAvatar: '/images/karthik-fullbody.webp',
  aboutHeroAvatar: '/images/karthik-about-hoodie.webp',
  aboutAvatar: '/images/karthi.webp',
};

export const PERSON_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Karthik S',
  url: SITE_URL,
  image: `${SITE_URL}/images/karthik.webp`,
  jobTitle: 'Full Stack Developer & Web Developer',
  description:
    'Full Stack Developer and Web Developer in Coimbatore, Tamil Nadu specializing in React.js, Python, Node.js, PHP, MySQL, and Firebase web application development.',
  email: 'mailto:karthik.tech92@gmail.com',
  telephone: '+91-8590378371',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Anna University',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'Techvolt Software Pvt. Ltd.',
  },
  sameAs: [
    'https://www.linkedin.com/in/karthiks-developer/',
    'https://github.com/Karthiachu01',
  ],
  knowsAbout: [
    'Python',
    'JavaScript',
    'PHP',
    'HTML5',
    'CSS3',
    'React.js',
    'Bootstrap',
    'Node.js',
    'REST APIs',
    'MySQL',
    'Firebase',
    'Cloud Firestore',
    'NumPy',
    'Pandas',
    'Website Development',
    'Web Application Development',
    'Backend Development',
  ],
};

export const SERVICE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Karthik S — Web & Full Stack Development Services',
  url: SITE_URL,
  image: `${SITE_URL}/images/karthik.webp`,
  description:
    'Website development, custom web application development, responsive React frontend development, and Python/Node.js/PHP backend development in Coimbatore and Tamil Nadu.',
  telephone: '+91-8590378371',
  email: 'mailto:karthik.tech92@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Coimbatore' },
    { '@type': 'State', name: 'Tamil Nadu' },
    { '@type': 'Country', name: 'India' },
  ],
  provider: {
    '@type': 'Person',
    name: 'Karthik S',
  },
  serviceType: [
    'Website Development',
    'Web Application Development',
    'Frontend Development',
    'Backend Development',
    'Full Stack Development',
  ],
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Enquiry / Hire Me', to: '/contact' },
];

export const HERO_CHIPS = [
  { id: 'chip-1', text: 'Open TO Work' },
  { id: 'chip-3', text: 'Ready To Learn' },
  { id: 'chip-2', text: 'Ready To Build' },
  { id: 'chip-4', text: 'Develop & Deploy' },
];

export const QUICK_FACTS = [
  { label: 'Location', value: 'Coimbatore, TN', type: 'text' },
  { label: 'Degree', value: 'B.E. Computer Science', type: 'text' },
  { label: 'Role', value: 'Full Stack Developer', type: 'text' },
  { label: 'Email', value: 'karthik.tech92@gmail.com', href: 'mailto:karthik.tech92@gmail.com', type: 'link' },
  { label: 'Phone', value: '+91 8590378371', href: 'tel:8590378371', type: 'link' },
  { label: 'Focus', value: 'Full Stack · RPA · Cloud', type: 'text' },
];

export const EDUCATION_LIST = [
  {
    icon: 'grad',
    badge: 'Completed',
    region: 'Tamil Nadu',
    degree: 'Bachelor of Engineering',
    stream: 'Computer Science and Engineering',
    school: 'Anna University',
    schoolSub: "One of India's premier technical universities",
    desc: 'Comprehensive education in Computer Science, focusing on software development, algorithms, data structures, and modern web technologies.',
    tags: ['Data Structures', 'Algorithms', 'Database Systems', 'Web Dev', 'OS', 'Networks'],
  },
  {
    icon: 'book',
    badge: 'Completed',
    region: 'Tamil Nadu',
    degree: 'Higher Secondary Certificate',
    stream: 'Computer Science Stream',
    school: 'Govt. Higher Secondary School',
    schoolSub: 'Palukal, Tamil Nadu',
    desc: 'Completed higher secondary education with a focus on Computer Science, Mathematics, and Physics.',
    tags: ['Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Programming'],
  },
  {
    icon: 'award',
    badge: 'Completed',
    region: 'Tamil Nadu',
    degree: 'SSLC — State Board',
    stream: 'Secondary School Leaving Certificate',
    school: 'Govt. Higher Secondary School',
    schoolSub: 'Palukal, Tamil Nadu',
    desc: 'Successfully completed secondary schooling with strong performance across core subjects.',
    tags: ['Mathematics', 'Science', 'Social Studies', 'English', 'Tamil'],
  },
];

export const SKILL_CATEGORIES = [
  {
    num: '01',
    device: 'laptop-frontend',
    title: 'Programming Languages',
    subtitle: 'Core languages for web, backend & scripting workflows',
    items: ['Python', 'JavaScript', 'PHP', 'HTML5', 'CSS3'],
  },
  {
    num: '02',
    device: 'monitor-backend',
    title: 'Frameworks, Frontend & Backend',
    subtitle: 'Responsive UI frameworks, server-side runtime & REST APIs',
    items: ['React.js', 'Bootstrap', 'Node.js', 'REST APIs'],
  },
  {
    num: '03',
    device: 'database',
    title: 'Databases',
    subtitle: 'Structured storage, SQL queries & real-time cloud sync',
    items: ['MySQL', 'Firebase', 'Cloud Firestore'],
  },
  {
    num: '04',
    device: 'laptop-tools',
    title: 'Developer Tools & Hosting',
    subtitle: 'Editors, version control, web hosting & productivity software',
    items: ['VS Code', 'PyCharm', 'Git & GitHub', 'hPanel', 'cPanel', 'MS Office'],
  },
  {
    num: '05',
    device: 'laptop-ml',
    title: 'Data Science & ML Libraries',
    subtitle: 'Data analysis, visualization & predictive modeling workflows',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'ML Algorithms', 'Predictions'],
  },
];

export const HOME_PROJECTS = [
  {
    num: '01',
    cat: 'Full Stack · Python',
    title: 'Grocery Store Inventory & Employee Tracking System',
    desc: 'Offline Grocery Store Management Web Application featuring modules for Admin, Employee Management, Inventory, Billing, and Analytics. Backend powered by Python with MySQL for database management and real-time operational tracking.',
    stack: ['Python', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MySQL'],
  },
  {
    num: '02',
    cat: 'Cloud · Firebase',
    title: 'EduNexus — Academic Performance & Attendance Management',
    desc: 'Cloud-based Academic Management System with Firebase Authentication and Cloud Firestore. Role-based dashboards for Admin, HOD, Staff, and Parents, with real-time attendance, marks tracking, and comprehensive reporting.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Firebase', 'Firestore'],
  },
  {
    num: '03',
    cat: 'Client Work · Responsive',
    title: 'Delivered Multiple Business Websites',
    desc: 'Successfully designed and developed multiple responsive websites for various businesses, including educational institutions, retail stores, service providers, and small enterprises. Built modern, user-friendly, SEO-optimized multi-page websites.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Backend', 'Responsive', 'SEO'],
  },
];

export const CERTIFICATIONS = [
  { brand: 'novitech', title: 'Full Stack Development Certified', issuer: 'NoviTech R&D Pvt. Ltd.' },
  { brand: 'ibm', title: 'Generative AI Fundamentals', issuer: 'IBM SkillsBuild' },
  { brand: 'tcs', title: 'TCS Career Edge — Young Professional', issuer: 'TCS · Communication & Soft Skills' },
  { brand: 'guvi', title: 'GUVI–HCL Full Stack Development Certified', issuer: 'GUVI · Built a Web Application' },
  { brand: 'uipath', title: 'Diploma — Robotic Process Automation', issuer: 'UiPath · Naan Mudhalvan' },
  { brand: 'nsdc', title: 'Security Analyst Certification', issuer: 'Skill India / NSDC' },
  { brand: 'aws', title: 'AWS Solutions Architecture Virtual Experience', issuer: 'Amazon Web Services · Forage' },
  { brand: 'techvolt', title: 'Full Stack Development Certified', issuer: 'Techvolt Software Pvt. Ltd.' },
];

export const SERVICES = [
  {
    image: '/images/service-website.webp',
    title: 'Website Development Services',
    desc: 'SEO-ready business and institutional websites across Coimbatore & Tamil Nadu — responsive, fast, and easy to manage.',
  },
  {
    image: '/images/service-webapp.webp',
    title: 'Web Application Development',
    desc: 'Custom web applications including inventory, CRM, academic portals, and billing systems built with React, Python, PHP, and MySQL.',
  },
  {
    image: '/images/service-business-app.webp',
    title: 'Frontend Development',
    desc: 'Clean, mobile-friendly user interfaces crafted with React.js, JavaScript, HTML5, CSS3, and Bootstrap for smooth everyday workflows.',
  },
  {
    image: '/images/service-backend.webp',
    title: 'Backend Development',
    desc: 'Reliable Python, Node.js, and PHP server architecture, REST APIs, authentication, and MySQL/Firebase database integration.',
  },
];

export const STRENGTHS = [
  'Quick Learner',
  'Adaptable',
  'Problem Solver',
  'Team Player',
  'Communication',
];

export const ABOUT_VALUES = [
  {
    num: '01',
    icon: 'app',
    title: 'Full Stack Development',
    desc: 'End-to-end web apps — dynamic frontends, secure backends, and databases that stay in sync, built to scale.',
  },
  {
    num: '02',
    icon: 'database',
    title: 'Database Management',
    desc: 'Schema design, optimized queries, and dependable data operations with MySQL — keeping every record consistent, secure, and fast.',
  },
  {
    num: '03',
    icon: 'server',
    title: 'Backend & APIs',
    desc: 'Robust server-side logic, REST APIs, and database operations powering production-grade systems.',
  },
  {
    num: '04',
    icon: 'layout',
    title: 'Frontend Development',
    desc: 'Responsive, accessible interfaces built with HTML5, CSS3, JavaScript, and Bootstrap — pixel-tight, smooth, and quick to load.',
  },
];

export const JOURNEY_EXPERIENCE = [
  {
    date: 'Internship',
    title: 'Software Developer — Full Stack Developer',
    sub: 'Techvolt Software Pvt. Ltd.',
    desc: 'Built and maintained full-stack web apps, handled database operations and server-side logic for production systems, and debugged & optimized features alongside cross-functional teams.',
  },
  {
    date: 'Client Work',
    title: 'Full Stack & DS&ML Projects',
    sub: 'Grocery Inventory · EduNexus · Client Sites',
    desc: 'Designed and shipped offline management apps, cloud-based academic platforms with Firebase, and SEO-optimized multi-page client websites.',
  },
];

export const JOURNEY_EDUCATION = [
  {
    date: 'Completed',
    title: 'B.E. — Computer Science & Engineering',
    sub: 'Anna University · Tamil Nadu',
    desc: 'Comprehensive study of software development, algorithms, data structures, database systems, OS, networks, and modern web technologies.',
  },
  {
    date: 'Completed',
    title: 'Higher Secondary — Computer Science Stream',
    sub: 'Govt. Higher Secondary School · Palukal',
    desc: 'Focused on Computer Science, Mathematics, and Physics — where the first lines of code were written.',
  },
  {
    date: 'Completed',
    title: 'SSLC — State Board',
    sub: 'Govt. Higher Secondary School · Palukal',
    desc: 'Strong performance across core subjects with an early pull toward math, science, and problem-solving.',
  },
];

export const CASE_STUDIES = [
  {
    num: '01',
    cat: 'Full Stack · Python',
    title: 'FreshMart — Supermarket Maintenance System',
    sub: 'Retail Operations · Web Application',
    desc: 'A complete supermarket operations platform covering stock, staff, billing, and equipment maintenance in one dashboard. Built with a Python backend and MySQL, it keeps inventory accurate, tracks maintenance requests across departments, and gives managers real-time visibility into store performance.',
    stack: ['Python', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'MySQL'],
    modulesLabel: 'Modules',
    modules: [
      'Admin & Role Management',
      'Inventory & Stock Control',
      'Employee / Staff Tracking',
      'Billing & POS Counter',
      'Maintenance Request Handling',
      'Reports & Analytics',
    ],
    image: '/images/projects/project-01-freshmart.webp',
    video: '/video/freshmart.mp4',
  },
  {
    num: '02',
    cat: 'Multi-Vendor · E-Commerce',
    title: 'HomeGrid — Multi-Vendor Home Appliance Marketplace',
    sub: '7 Modules · Buy · Sell · Deliver',
    desc: 'An online marketplace where multiple vendors list and sell home appliances to customers — with a fully-managed delivery module from order confirmation to doorstep hand-off. Includes vendor onboarding, product catalogues, cart & checkout, order lifecycle tracking, delivery assignment, mail notifications, and a central admin console.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Python', 'MySQL', 'Mail API'],
    modulesLabel: '7 Modules',
    modules: [
      'Vendor Registration & Management',
      'Product Catalogue & Listings',
      'Customer Cart & Checkout',
      'Order Processing & Tracking',
      'Delivery Management Module',
      'Mail & Notification System',
      'Admin Dashboard & Reports',
    ],
    image: '/images/projects/project-02-homegrid.webp',
    video: '/video/hOMEGRID VIDEO.mp4',
  },
  {
    num: '03',
    cat: 'Full Stack · GPS Location',
    title: 'Wheel on Meals — Restaurant Locator & Table Reservation System',
    sub: '3 Modules · Locate · Explore · Reserve',
    desc: 'A dynamic web application that overcomes the limitations of the existing system by letting users locate restaurants nearby based on their current location using GPS and location services, explore detailed menus with pricing and availability, and reserve tables directly through the app — ensuring convenience and time efficiency. Users can also place food orders for delivery where supported by the restaurant.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Python', 'MySQL', 'Geolocation API', 'GPS / Maps'],
    modulesLabel: 'Modules',
    modules: [
      'Admin Module — Restaurant & User Management',
      'Owner Account Creation & Approval',
      'Restaurant Owner Registration & Profile',
      'Menu Management — Pricing & Availability',
      'GPS Location-Based Restaurant Search',
      'Table Reservation & Booking Records',
      'User Orders & Delivery Requests',
    ],
    image: '/images/projects/project-03-wheelonmeals.webp',
    video: '/video/wheel on meals.mp4',
  },
  {
    num: '04',
    cat: 'Full Stack · E-Commerce',
    title: 'KYV Jewels — Online Jewellery Shopping Website',
    sub: 'Gold · Silver · Diamond · Bridal Collections',
    desc: 'A complete e-commerce website built for a jewellery brand — showcasing gold, silver, diamond and bridal collections with high-resolution product galleries, weight & purity details, live price calculation, and a secure checkout flow. Customers can browse by category, filter by metal, stone, price and occasion, add items to their wishlist or cart, and track their orders — while the admin console manages inventory, offers, orders and customer enquiries from a single dashboard.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Python', 'MySQL', 'Payment Gateway'],
    modulesLabel: 'Modules',
    modules: [
      'Admin Dashboard & Inventory Control',
      'Category & Collection Management',
      'Product Gallery — Weight, Purity & Price',
      'Search, Filter & Sort by Metal / Stone',
      'Wishlist, Cart & Secure Checkout',
      'Order Placement & Tracking',
      'Customer Accounts & Enquiries',
    ],
    image: '/images/projects/project-04-kyvjewels.webp',
    video: '/video/jewlary.mp4',
  },
  {
    num: '05',
    cat: 'Client Work · School Website',
    title: "St Mary's Academy — School Website",
    sub: 'Responsive · SEO-Optimised',
    desc: "A modern, fully responsive multi-page website built for St Mary's Academy — presenting the school's academics, admissions, faculty, and campus life with a clean, mobile-first layout. Includes an admissions enquiry form, photo gallery, notice board, and SEO-optimised structure for better discoverability.",
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Responsive', 'SEO'],
    modulesLabel: 'Sections',
    modules: [
      'Home & Hero Showcase',
      'About & Vision / Mission',
      'Academics & Curriculum',
      'Admissions & Enquiry Form',
      'Gallery & Campus Life',
      'Notice Board & Contact',
    ],
    image: '/images/projects/project-05-stmarys.webp',
    video: '/video/ST MARY ACADAMY.mp4',
  },
];

export const EMAILJS_CONFIG = {
  publicKey: 'HGY3McePt4nKJfAV5',
  serviceId: 'service_khh9nw6',
  templateId: 'template_tss4ush',
};
