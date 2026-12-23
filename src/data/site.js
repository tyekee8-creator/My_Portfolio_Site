import {
  siBootstrap,
  siCss,
  siExpress,
  siNodedotjs,
  siPwa,
  siSqlite,
  siDart,
  siFigma,
  siMysql,
  siPhpmyadmin,
  siReact,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLinktree,
  siOpenjdk,
  siPython,
} from 'simple-icons'
import { siLinkedin } from './linkedin'
import {
  Bug,
  BookOpen,
  ClipboardList,
  LifeBuoy,
  Lock,
  Search,
  ShieldCheck,
  Store,
  Webhook,
  Boxes,
  Bus,
  Database,
  GraduationCap,
  HeartPulse,
  Palette,
  PenTool,
  ShoppingBag,
  Smartphone,
  Wrench,
  Monitor,
  FileText,
  Image as ImageIcon,
  TestTube2,
  Workflow,
  Code2,
  ServerCog,
  Layers,
} from 'lucide-react'

export const profile = {
  name: 'Thomas S. Yekee',
  title: 'Full-Stack Web Developer | Mobile App Developer | Database Designer | Graphic Designer',
  headline: 'Building Practical Digital Solutions Through Technology and Innovation.',
  intro:
    'Software engineer based in Kigali, Rwanda. I design, build and deploy web applications for education, healthcare, business, transport and commerce.',
  location: 'Kigali, Rwanda',
  email: 'tyekee8@gmail.com',
  phone: '+250 793 233 604',
  phoneHref: 'tel:+250793233604',
  resume: 'Thomas_S_Yekee_Professional_Resume.pdf',
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/tyekee8-creator', icon: siGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/thomas-s-yekee-109bba378', icon: siLinkedin },
  { label: 'Linktree (all profiles)', href: 'https://linktr.ee/thomas_yekee', icon: siLinktree },
]

export const navItems = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

export const aboutParagraphs = [
  'I am a Software Engineer from Liberia, based in Kigali, Rwanda. I studied Software Engineering at the University of Lay Adventists of Kigali (UNILAK) and defended my thesis on 10 November 2026.',
  'I design, build and deploy web applications from the interface to the database behind it, across education, healthcare, business management, credential verification, transport and e-commerce. In 2026 I worked as a Software Development Intern at the Catholic University of Rwanda, building with React, MySQL and JavaScript.',
  'I like practical problems, and I care about how software looks as much as how it works. I have designed for a student association since 2024 and run a ministry website since 2022. I want to build useful, secure software that supports digital transformation in Liberia and beyond.',
]

export const aboutFacts = [
  { label: 'Based in', value: 'Kigali, Rwanda (Liberian)' },
  { label: 'Education', value: 'BSc Software Engineering, UNILAK' },
  { label: 'Thesis', value: 'Defense completed, 10 Nov 2026' },
  { label: 'Current role', value: 'Head of IT & Multimedia, Rootline: Citizens for Green Actions' },
  { label: 'Interests', value: 'Full-stack development, ed-tech, healthcare systems, digital transformation' },
  { label: 'Open to', value: 'Software engineering roles and collaborations, locally and internationally' },
]

export const skillGroups = [
  {
    title: 'Frontend and mobile',
    icon: Code2,
    items: [
      { name: 'HTML5', brand: siHtml5 },
      { name: 'CSS3', brand: siCss },
      { name: 'JavaScript (ES6+)', brand: siJavascript },
      { name: 'React', brand: siReact },
      { name: 'Bootstrap 5', brand: siBootstrap },
      { name: 'PWA development', brand: siPwa },
      { name: 'Flutter', brand: siFlutter },
      { name: 'Dart', brand: siDart },
    ],
  },
  {
    title: 'Backend and APIs',
    icon: ServerCog,
    items: [
      { name: 'Node.js', brand: siNodedotjs },
      { name: 'Express.js', brand: siExpress },
      { name: 'REST APIs', glyph: Webhook },
      { name: 'Authentication and authorization', glyph: Lock },
      { name: 'Python', brand: siPython },
      { name: 'Java', brand: siOpenjdk },
    ],
  },
  {
    title: 'Databases',
    icon: Database,
    items: [
      { name: 'Cloud Firestore', brand: siFirebase },
      { name: 'MySQL', brand: siMysql },
      { name: 'SQLite', brand: siSqlite },
      { name: 'phpMyAdmin', brand: siPhpmyadmin },
      { name: 'Database design', glyph: Layers },
    ],
  },
  {
    title: 'Tools and deployment',
    icon: Wrench,
    items: [
      { name: 'Git', brand: siGit },
      { name: 'GitHub', brand: siGithub },
      { name: 'VS Code', glyph: Monitor },
      { name: 'Firebase Hosting', brand: siFirebase },
      { name: 'GitHub Pages', brand: siGithub },
      { name: 'MS Office', glyph: FileText },
    ],
  },
  {
    title: 'Engineering practice',
    icon: Boxes,
    items: [
      { name: 'Requirements analysis', glyph: ClipboardList },
      { name: 'System design', glyph: Layers },
      { name: 'SDLC and project planning', glyph: Workflow },
      { name: 'Testing and debugging', glyph: Bug },
      { name: 'Technical documentation', glyph: BookOpen },
    ],
  },
  {
    title: 'Design',
    icon: Palette,
    items: [
      { name: 'UI/UX principles', glyph: PenTool },
      { name: 'Figma', brand: siFigma },
      { name: 'Graphic design', glyph: Palette },
      { name: 'Canva', glyph: ImageIcon },
      { name: 'Adobe Photoshop (basics)', glyph: ImageIcon },
    ],
  },
]

export const workingStyle = [
  'Independent project development',
  'Problem-solving',
  'Analytical thinking',
  'Technical research',
  'Adaptability',
  'Team collaboration',
  'Communication',
  'User-centered design',
]

/**
 * Add a `repo` URL to show a GitHub button, `image` (a file in /public/projects/)
 * to show a real screenshot, and `stack` (array of strings) to list technologies.
 * Nothing is rendered for fields that are left out.
 */
export const projects = [
  {
    id: 'ags',
    name: 'Automatic Grading System (AGS)',
    short: 'AGS',
    category: 'Education',
    icon: GraduationCap,
    description:
      'A web-based automated examination grading and results management system developed for the University of Lay Adventists of Kigali, Nyanza Campus. Admins, lecturers and students each get their own role-based workspace.',
    features: [
      'Exam creation, timed exams and objective auto-grading',
      'Administrator, lecturer and student roles',
      'Results management, analytics, GPA and transcripts',
      'Thesis defense score: 85%',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Firebase'],
    live: 'https://ags-project-57ed3.web.app/',
    deployedOn: 'Firebase Hosting',
    featured: true,
  },
  {
    id: 'unimanage',
    name: 'UniManage',
    category: 'Education',
    icon: GraduationCap,
    description:
      'A student management platform for UNILAK that runs the administrative side of a university from one dashboard.',
    features: [
      'Admissions, attendance and grades',
      'Tuition tracking and ID cards',
      'Live analytics for administrators',
    ],
    stack: ['JavaScript', 'PWA'],
    live: 'https://student-management-syste-e37c4.web.app/',
    deployedOn: 'Firebase Hosting',
  },
  {
    id: 'transitgo',
    name: 'TransitGo',
    category: 'Transport',
    icon: Bus,
    description:
      'A smart transport booking system for buses and taxis in Rwanda, built to make booking a seat quick and trackable.',
    features: [
      'Real-time seat availability',
      'Instant QR ticketing',
      'Route management and mobile payment tracking',
    ],
    stack: ['HTML', 'JavaScript'],
    live: 'https://transitgo-6f16f.web.app/',
    deployedOn: 'Firebase Hosting',
  },
  {
    id: 'medicore',
    name: 'MediCore HMS',
    category: 'Healthcare',
    icon: HeartPulse,
    description:
      'A hospital management system for clinics and hospitals that brings patient care and back-office work into one admin dashboard.',
    features: [
      'Patient records',
      'Appointment scheduling',
      'Doctor management, treatments and billing',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Firebase'],
    live: 'https://my-hospital-hms.web.app/',
    deployedOn: 'Firebase Hosting',
  },
  {
    id: 'kigalicraft',
    name: 'KigaliCraft',
    category: 'E-commerce',
    icon: ShoppingBag,
    description:
      'An e-commerce storefront that connects Rwandan artisans with buyers around the world.',
    features: [
      'Handwoven baskets, pottery, textiles, jewelry and Imigongo art',
      'Full shop and cart flow',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://kigalicraft.onrender.com/',
    deployedOn: 'Render',
  },
]

export const moreProjects = [
  {
    id: 'findit',
    name: 'FINDIT: Campus Lost and Found Management System',
    category: 'Campus recovery',
    icon: Search,
    description:
      'A web-based platform for campus communities to report, manage, track and recover lost and found items through one centralized system.',
    stack: ['JavaScript', 'Firebase'],
  },
  {
    id: 'eduverify',
    name: 'EduVerify Liberia',
    category: 'Credential verification',
    status: 'Prototype',
    icon: ShieldCheck,
    description:
      'Lets universities issue digital academic credentials, graduates control who sees them, and employers verify them through QR-based validation without direct database access.',
    stack: ['React', 'JavaScript'],
  },
  {
    id: 'smartservice',
    name: 'Smart Service Management',
    category: 'Service desk',
    icon: LifeBuoy,
    description: 'A full-stack service desk application for organizing service requests and structured service workflows.',
    stack: ['React', 'Express.js', 'SQLite', 'JavaScript'],
  },
  {
    id: 'biztrack',
    name: 'BizTrack Liberia',
    category: 'Business management',
    icon: Store,
    description: 'A business platform for Liberia covering point-of-sale operations, inventory, sales and accounting.',
    stack: ['JavaScript'],
  },
  {
    id: 'medicare',
    name: 'MediCare Liberia',
    category: 'Healthcare',
    status: 'Concept',
    icon: HeartPulse,
    description:
      'A healthcare management concept for hospitals, clinics and pharmacies, covering patients, staff, appointments, medical records and services.',
    stack: ['JavaScript'],
  },
  {
    id: 'eduliberia',
    name: 'EduLiberia',
    category: 'Education',
    icon: GraduationCap,
    description:
      'An education management platform for Liberian schools, colleges and universities: admissions, enrollment, attendance, grades, fees and transcripts.',
    stack: ['JavaScript'],
  },
  {
    id: 'wayfarer',
    name: 'Wayfarer',
    category: 'Transport',
    status: 'Concept',
    icon: Bus,
    description: 'A web application concept for public bus booking and digital passenger reservation.',
    stack: [],
  },
]

export const education = {
  degree: 'BSc in Software Engineering',
  institution: 'University of Lay Adventists of Kigali (UNILAK)',
  place: 'Faculty of Computing and Information Sciences, Nyanza Campus, Rwanda',
  dates: 'September 2023 to 2026',
  status: 'Thesis defense completed 10 Nov 2026',
  note: 'Degree award pending formal confirmation.',
  summary:
    'Studied software engineering with hands-on work in Python, Java, JavaScript, SQL, Git and Flutter, and built the projects shown above.',
}

export const experience = [
  {
    role: 'Head of IT & Multimedia',
    organisation: 'Rootline: Citizens for Green Actions',
    dates: 'December 2026 to present',
    points: [
      "Oversee the organization's IT operations and digital infrastructure",
      'Coordinate multimedia activities and digital content production',
      'Support digital communications, branding and online visibility',
      'Identify and implement technology solutions to support organizational objectives',
      'Provide technical leadership and support for digital initiatives',
    ],
  },
  {
    role: 'Software Development Intern',
    organisation: 'Catholic University of Rwanda, Huye Campus',
    dates: 'Aug 3 to Sep 14, 2026',
    points: [
      'Took part in frontend web development with HTML, CSS, JavaScript and React',
      'Worked on student attendance management systems',
      'Gained practical experience with MySQL and phpMyAdmin',
      'Practiced UI/UX design and prototyping with Figma, and took part in testing and documentation',
      'Took part in developing the KigaliCraft project',
      'Worked on React-based transport and Smart Service projects',
      'Internship assessment: 90%',
    ],
  },
  {
    role: 'Graphics Designer',
    organisation: 'Liberian Students Association of Rwanda (LIBSAR)',
    dates: '2024 to present',
    points: ['Designed posters, flyers and branding materials for official events and programs'],
  },
  {
    role: 'Website Administrator',
    organisation: 'Salvation Revealers Ministries Inc.',
    dates: '2022 to present',
    points: ['Managed and updated the official church website', 'Improved its responsiveness and user experience'],
  },
]

export const achievements = [
  {
    title: 'Best Graphics Student, Class of 2022',
    issuer: 'Africa Institute of Science and Technology',
    note: 'Awarded for exceptional creativity and design work.',
  },
]

export const certifications = [
  {
    title: 'Internet Governance',
    issuer: 'Internet Society (ISOC)',
    issued: 'Feb 2026',
    credentialId: '173754365',
    url: 'https://certificates.isoc.org/5c5fdb02-58ca-4771-a714-f88d81708a23',
  },
  {
    title: 'What the Internet Needs to Thrive',
    issuer: 'Internet Society (ISOC)',
    issued: 'Feb 2026',
    credentialId: '173748172',
    url: 'https://certificates.isoc.org/f7b01330-a371-484d-a872-a796cdf12d9c',
  },
  {
    title: 'What the Internet Needs to Exist',
    issuer: 'Internet Society (ISOC)',
    issued: 'Feb 2026',
    credentialId: '173751438',
    url: 'https://certificates.isoc.org/50b5a2a0-7087-4cac-a884-5bbc8cdd70f5',
  },
]
