export interface Track {
  id: number;
  department: string;
  title: string;
  fullText: string;
  domain: 'Computing & AI' | 'Core Engineering' | 'Sciences & Management';
  keywords: string[];
}

export interface CommitteeMember {
  id: string;
  name: string;
  roleBadge: 'Chief Patron' | 'Patron' | 'General Chair';
  designation: string;
  photoPath: string;
  bio: string;
}

export interface ImportantDate {
  id: string;
  milestone: string;
  date: string;
  note: string;
  highlight?: boolean;
}

export interface RegistrationFee {
  id: string;
  category: string;
  amount: string;
  inclusions: string[];
}

export interface AnnouncementItem {
  id: string;
  title: string;
  tag: 'NEW' | 'DEADLINE' | 'PUBLICATION' | 'VIDYASTRA';
  date: string;
  summary: string;
  link?: string;
}

export interface PaperQuery {
  id: string;
  name: string;
  email: string;
  affiliation: string;
  category: 'Paper Submission' | 'Registration' | 'Publication' | 'General';
  track: string;
  message: string;
  status: 'Open' | 'Reviewed' | 'Resolved';
  createdAt: string;
}

export const CONFERENCE_META = {
  shortName: 'NEXUS-AI 2027',
  fullTitle:
    'International Conference on Next-Generation Intelligence for Science, Engineering, Management and Sustainable Development',
  date: 'Saturday, 20 March 2027',
  mode: 'Hybrid (Online and Offline)',
  venue:
    "Vidyavardhini's College of Engineering and Technology (VCET), K.T. Marg, Vasai Road (W), Dist. Palghar, Maharashtra 401202",
  organisedUnder: 'VIDYASTRA 2027, the TechFest of VCET.',
  publicationStatement:
    'Selected peer-reviewed papers will be considered for publication in Scopus-indexed proceedings/book series. Publication partner details will be announced on confirmation.',
  institution: {
    englishName: "VIDYAVARDHINI'S COLLEGE OF ENGINEERING & TECHNOLOGY, VASAI ROAD",
    marathiName: 'विद्यावर्धिनीचे अभियांत्रिकी व तंत्रज्ञान महाविद्यालय, वसई रोड',
    affiliation:
      '(Autonomous Institute Affiliated to University of Mumbai, Approved by AICTE & DTE)',
    accreditation: 'NBA & NAAC Accredited',
    crestPath: '/assets/vcet-crest.png',
    nexusMarkPath: '/assets/nexus-mark.svg',
    vidyastraMarkPath: '/assets/vidyastra-mark.svg',
  },
};

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Call for Papers Open — NEXUS-AI 2027 across 9 Interdisciplinary Tracks',
    tag: 'NEW',
    date: 'Updated Dec 2026',
    summary:
      'Researchers, faculty, students, and industry practitioners are invited to submit original manuscripts before 31 January 2027.',
    link: '#tracks',
  },
  {
    id: 'ann-2',
    title: 'Organised under VIDYASTRA 2027, the TechFest of VCET (Hybrid Mode)',
    tag: 'VIDYASTRA',
    date: '20 March 2027',
    summary:
      'Participate in person at VCET Campus, Vasai Road (W) or join virtually via our hybrid conference tracks.',
    link: '#about',
  },
  {
    id: 'ann-3',
    title: 'Scopus-Indexed Proceedings Consideration for Selected Peer-Reviewed Papers',
    tag: 'PUBLICATION',
    date: '2027 Proceedings',
    summary: CONFERENCE_META.publicationStatement,
    link: '#publication',
  },
  {
    id: 'ann-4',
    title: 'Paper Submission Deadline: 31 January 2027 (Tentative)',
    tag: 'DEADLINE',
    date: '31 Jan 2027',
    summary:
      'Notification of Acceptance on 20 February 2027; Registration & Camera-Ready Submission by 28 February 2027.',
    link: '#dates',
  },
];

export const IMPORTANT_DATES: ImportantDate[] = [
  {
    id: 'date-1',
    milestone: 'Paper Submission Deadline',
    date: '31 January 2027',
    note: 'Full-length original manuscript submission (Tentative)',
  },
  {
    id: 'date-2',
    milestone: 'Notification of Acceptance',
    date: '20 February 2027',
    note: 'Peer-review decision communicated to corresponding authors',
  },
  {
    id: 'date-3',
    milestone: 'Registration and Camera-Ready Submission',
    date: '28 February 2027',
    note: 'Final formatted manuscript & delegate fee confirmation',
  },
  {
    id: 'date-4',
    milestone: 'Conference Date',
    date: '20 March 2027',
    note: 'Saturday — Hybrid (Online and Offline) at VCET, Vasai Road (W)',
    highlight: true,
  },
];

export const REGISTRATION_FEES: RegistrationFee[] = [
  {
    id: 'fee-faculty',
    category: 'Faculty / Researchers',
    amount: '₹2,000',
    inclusions: [
      'Conference proceedings access & presentation slot',
      'Participation & presentation certificate',
      'Access to all 9 tracks and keynote sessions',
      'Hybrid mode support (On-campus hospitality or virtual pass)',
    ],
  },
  {
    id: 'fee-students',
    category: 'Students',
    amount: '₹1,500',
    inclusions: [
      'UG / PG / PhD student presenter & delegate pass',
      'Official presentation & participation certificate',
      'Access to VIDYASTRA 2027 technical sessions',
      'Hybrid mode support (Online or Offline at VCET)',
    ],
  },
  {
    id: 'fee-industry',
    category: 'Industry Delegates',
    amount: '₹3,000',
    inclusions: [
      'Industry track & keynote networking access',
      'Official delegate certificate & proceedings access',
      'Academic-industry collaboration forum',
      'Hybrid mode support (On-campus hospitality or virtual pass)',
    ],
  },
];

export const CONFERENCE_TRACKS: Track[] = [
  {
    id: 1,
    department: 'Computer Engineering',
    title: 'Next-Generation Intelligent Computing for Sustainable Development',
    fullText:
      'Computer Engineering: Next-Generation Intelligent Computing for Sustainable Development.',
    domain: 'Computing & AI',
    keywords: ['distributed computing', 'edge ai', 'green computing', 'cloud architecture'],
  },
  {
    id: 2,
    department: 'Information Technology',
    title: 'Secure and Intelligent Information Systems for a Sustainable Digital Future',
    fullText:
      'Information Technology: Secure and Intelligent Information Systems for a Sustainable Digital Future.',
    domain: 'Computing & AI',
    keywords: ['cybersecurity', 'privacy', 'blockchain', 'resilient information systems'],
  },
  {
    id: 3,
    department: 'Artificial Intelligence and Data Science',
    title: 'Next-Generation AI: Responsible and Sustainable Intelligence',
    fullText:
      'Artificial Intelligence and Data Science: Next-Generation AI: Responsible and Sustainable Intelligence.',
    domain: 'Computing & AI',
    keywords: ['responsible ai', 'explainable ai', 'foundation models', 'ai ethics'],
  },
  {
    id: 4,
    department: 'Computer Science and Engineering (Data Science)',
    title: 'Data-Driven Intelligence and Analytics for Sustainable Development',
    fullText:
      'Computer Science and Engineering (Data Science): Data-Driven Intelligence and Analytics for Sustainable Development.',
    domain: 'Computing & AI',
    keywords: ['big data', 'predictive analytics', 'decision intelligence', 'mlops'],
  },
  {
    id: 5,
    department: 'Electronics and Telecommunication Engineering',
    title: 'Intelligent Communication and Embedded Systems for Sustainable Development',
    fullText:
      'Electronics and Telecommunication Engineering: Intelligent Communication and Embedded Systems for Sustainable Development.',
    domain: 'Core Engineering',
    keywords: ['iot', '5g/6g', 'vlsi', 'smart sensors', 'embedded intelligence'],
  },
  {
    id: 6,
    department: 'Mechanical Engineering',
    title: 'Intelligent Manufacturing, Materials and Design for Sustainable Development',
    fullText:
      'Mechanical Engineering: Intelligent Manufacturing, Materials and Design for Sustainable Development.',
    domain: 'Core Engineering',
    keywords: ['industry 4.0', 'robotics', 'smart materials', 'digital twin', 'cad/cam'],
  },
  {
    id: 7,
    department: 'Civil Engineering',
    title: 'Intelligent and Resilient Infrastructure for Sustainable Development',
    fullText:
      'Civil Engineering: Intelligent and Resilient Infrastructure for Sustainable Development.',
    domain: 'Core Engineering',
    keywords: ['smart cities', 'structural health', 'green construction', 'geotechnical ai'],
  },
  {
    id: 8,
    department: 'Applied Sciences and Humanities',
    title:
      'Next-Generation Intelligence in Applied Sciences and Humanities for Sustainable Development',
    fullText:
      'Applied Sciences and Humanities: Next-Generation Intelligence in Applied Sciences and Humanities for Sustainable Development.',
    domain: 'Sciences & Management',
    keywords: ['computational physics', 'applied mathematics', 'sustainability ethics', 'edtech'],
  },
  {
    id: 9,
    department: 'Management',
    title: 'Intelligent Business and Management Practices for Sustainable Development',
    fullText:
      'Management: Intelligent Business and Management Practices for Sustainable Development.',
    domain: 'Sciences & Management',
    keywords: ['esg analytics', 'fintech', 'supply chain intelligence', 'digital transformation'],
  },
];

export const INITIAL_COMMITTEE: CommitteeMember[] = [
  {
    id: 'vikas-vartak',
    name: 'Shri. Vikas Vartak',
    roleBadge: 'Chief Patron',
    designation: 'President, Vidyavardhini.',
    photoPath: '/assets/committee/vikas-vartak.jpg',
    bio: 'Providing visionary institutional leadership and guiding Vidyavardhini Trust’s mission of accessible, high-quality technical education.',
  },
  {
    id: 'shantaram-jadhav',
    name: 'Shri. Shantaram Jadhav',
    roleBadge: 'Patron',
    designation: 'Vice President, Vidyavardhini.',
    photoPath: '/assets/committee/shantaram-jadhav.jpg',
    bio: 'Supporting academic excellence, research infrastructure, and industry-academia initiatives across Vidyavardhini institutions.',
  },
  {
    id: 'pandurang-naik',
    name: 'Shri. Pandurang Naik',
    roleBadge: 'Patron',
    designation: 'Vice President, Vidyavardhini.',
    photoPath: '/assets/committee/pandurang-naik.jpg',
    bio: 'Championing student innovation, community development, and institutional growth at Vidyavardhini.',
  },
  {
    id: 'pd-kodolikar',
    name: 'Shri. P. D. Kodolikar',
    roleBadge: 'Patron',
    designation: 'Vice President, Vidyavardhini.',
    photoPath: '/assets/committee/pd-kodolikar.jpg',
    bio: 'Advancing governance, academic quality assurance, and strategic partnerships for VCET.',
  },
  {
    id: 'bhausaheb-mohol',
    name: 'Shri. Bhausaheb Mohol',
    roleBadge: 'Patron',
    designation: 'Secretary, Vidyavardhini.',
    photoPath: '/assets/committee/bhausaheb-mohol.jpg',
    bio: 'Overseeing institutional administration, campus development, and national-level academic events.',
  },
  {
    id: 'hasmukhbhai-shah',
    name: 'Shri. Hasmukhbhai Shah',
    roleBadge: 'Patron',
    designation: 'Treasurer, Vidyavardhini.',
    photoPath: '/assets/committee/hasmukhbhai-shah.jpg',
    bio: 'Stewarding sustainable institutional resources and research grant initiatives at Vidyavardhini.',
  },
  {
    id: 'rakesh-himte',
    name: 'Dr. Rakesh Himte',
    roleBadge: 'General Chair',
    designation: 'Principal, VCET.',
    photoPath: '/assets/committee/rakesh-himte.jpg',
    bio: 'Leading VCET’s autonomous academic vision, interdisciplinary research culture, and NEXUS-AI 2027 under VIDYASTRA 2027.',
  },
];

export const INITIAL_QUERIES: PaperQuery[] = [
  {
    id: 'qry-101',
    name: 'Dr. Ananya Deshmukh',
    email: 'ananya.deshmukh@example.edu',
    affiliation: 'University of Mumbai',
    category: 'Paper Submission',
    track: 'Artificial Intelligence and Data Science',
    message: 'Is LaTeX template mandatory for initial review submission before 31 January 2027?',
    status: 'Reviewed',
    createdAt: '2026-12-28T10:30:00.000Z',
  },
];
