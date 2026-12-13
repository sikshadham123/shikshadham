export interface SiteContactInfo {
  readonly brandName: string;
  readonly hindiBrand: string;
  readonly formerName: string;
  readonly tagline: string;
  readonly domain: string;
  readonly primaryPhone: string;
  readonly helplinePhones: readonly string[];
  readonly whatsappNumber: string;
  readonly email: string;
  readonly address: {
    readonly street: string;
    readonly city: string;
    readonly state: string;
    readonly postalCode: string;
    readonly country: string;
  };
  readonly geo: {
    readonly lat: number;
    readonly lng: number;
  };
  readonly mapsUrl: string;
  readonly ratingValue: string;
  readonly ratingCount: string;
  readonly hours: {
    readonly weekdays: string;
    readonly sunday: string;
  };
  readonly creator: {
    readonly name: string;
    readonly url: string;
  };
}

export interface FacultyMember {
  readonly id: string;
  readonly name: string;
  readonly initials: string;
  readonly role: string;
  readonly qualification?: string;
  readonly subject: string;
  readonly experience: string;
  readonly accent: "teal" | "tangerine" | "purple" | "yellow";
  readonly quote?: string;
  readonly image: string;
}

export interface CourseItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly badge: string;
  readonly feeLabel: string;
  readonly numericPrice: string;
  readonly duration: string;
  readonly boards: string;
  readonly summary: string;
  readonly accent: "teal" | "tangerine" | "purple" | "yellow";
  readonly highlights: readonly string[];
  readonly faqs: readonly { readonly question: string; readonly answer: string }[];
}

export interface LocalityCluster {
  readonly slug: string;
  readonly name: string;
  readonly zone: string;
  readonly commuteFromHq: string;
  readonly neighborhoods: readonly string[];
  readonly landmarks: readonly string[];
  readonly nearbySchools: readonly string[];
  readonly summary: string;
  readonly tutorAvailability: string;
  readonly faqs: readonly { readonly question: string; readonly answer: string }[];
}

export const SITE_INFO: SiteContactInfo = {
  brandName: "Shiksha Dham Gorakhpur",
  hindiBrand: "शिक्षा DHAM",
  formerName: "Disha Classes, Bichhiya",
  tagline: "Learn Smarter, Score Higher in Gorakhpur",
  domain: "https://sikshadham.in",
  primaryPhone: "9621737794",
  helplinePhones: ["8887954929", "9807281272"],
  whatsappNumber: "919621737794",
  email: "sikshadham123@gmail.com",
  address: {
    street: "PAC Camp Near Union ATM, North Lane, Bichhiya",
    city: "Gorakhpur",
    state: "Uttar Pradesh",
    postalCode: "273014",
    country: "IN",
  },
  geo: {
    lat: 26.7641614,
    lng: 83.3979756,
  },
  mapsUrl: "https://maps.app.goo.gl/ByGqDf2g1n43xFEc8",
  ratingValue: "4.9",
  ratingCount: "184",
  hours: {
    weekdays: "Monday – Saturday: 7:00 AM – 7:30 PM",
    sunday: "Sunday: 8:00 AM – 2:00 PM (Tests & Doubt Clinics)",
  },
  creator: {
    name: "Chromux Labs",
    url: "https://chromuxlabs.in",
  },
};

const FACULTY: readonly FacultyMember[] = [
  {
    id: "sp-sir",
    name: "S. P. Sir",
    initials: "SP",
    role: "Founder, Director & Chief Mentor",
    qualification: "M.Sc. (Maths), B.Ed",
    subject: "Mathematics Specialist (Class 9th–12th & Competitive)",
    experience: "13+ Years Experience",
    accent: "teal",
    quote:
      "Admission is only the starting line — disciplined daily practice and personal mentorship turn consistent learners into board toppers.",
    image: "/assets/sp_sir.jpg",
  },
  {
    id: "arvind-sir",
    name: "Arvind Sir",
    initials: "AS",
    role: "Senior Biology Mentor",
    subject: "Biology (Class 9th–12th & NEET / Nursing Foundation)",
    experience: "15 Years Experience",
    accent: "teal",
    image: "/assets/mentors/arvind-sir.png",
  },
  {
    id: "harimohan-sir",
    name: "Harimohan Sir",
    initials: "HS",
    role: "Senior English Mentor",
    subject: "English Grammar, Literature & Spoken Communication",
    experience: "15 Years Experience",
    accent: "purple",
    image: "/assets/mentors/harimohan-sir.png",
  },
  {
    id: "brijnandan-sir",
    name: "Brijnandan Sir",
    initials: "BS",
    role: "Senior Commerce Mentor",
    subject: "Accountancy (Class 11th–12th & CA Foundation)",
    experience: "13 Years Experience",
    accent: "tangerine",
    image: "/assets/mentors/brijnandan-sir.png",
  },
  {
    id: "shashank-sir",
    name: "Shashank Sir",
    initials: "SS",
    role: "Commerce & Economics Mentor",
    subject: "Economics & Business Studies",
    experience: "10 Years Experience",
    accent: "yellow",
    image: "/assets/mentors/shashank-sir.png",
  },
  {
    id: "arjun-sir",
    name: "Arjun Sir",
    initials: "AS",
    role: "Senior Chemistry Mentor",
    subject: "Chemistry (Organic, Inorganic & Physical)",
    experience: "10 Years Experience",
    accent: "tangerine",
    image: "/assets/mentors/arjun-sir.png",
  },
  {
    id: "rishi-sir",
    name: "Rishi Sir",
    initials: "RS",
    role: "Physics Mentor",
    subject: "Physics (Class 9th–12th, NDA & CUET)",
    experience: "7 Years Experience",
    accent: "teal",
    image: "/assets/mentors/rishi-sir.png",
  },
  {
    id: "anjali-maam",
    name: "Anjali Ma'am",
    initials: "AM",
    role: "Junior Wings Coordinator",
    subject: "Playway to Class 5th (All Subjects)",
    experience: "4 Years Experience",
    accent: "purple",
    image: "/assets/mentors/anjali-maam.png",
  },
  {
    id: "gaurav-sir",
    name: "Gaurav Sir",
    initials: "GS",
    role: "Junior Wings Mentor",
    subject: "Class 1st to 5th (All Subjects)",
    experience: "3 Years Experience",
    accent: "teal",
    image: "/assets/mentors/gaurav-sir.png",
  },
  {
    id: "sunil-sir",
    name: "Sunil Sir",
    initials: "SS",
    role: "Junior Wings Maths Specialist",
    subject: "Mathematics & Mental Ability (Junior & Middle Wings)",
    experience: "5+ Years Experience",
    accent: "yellow",
    image: "/assets/mentors/sunil-sir.png",
  },
  {
    id: "samriddhi-maam",
    name: "Samriddhi Ma'am",
    initials: "SM",
    role: "Early Childhood Educator",
    subject: "Playway, Nursery, LKG & UKG Foundational Learning",
    experience: "4+ Years Experience",
    accent: "tangerine",
    image: "/assets/mentors/samriddhi-maam.png",
  },
];

const COURSES: readonly CourseItem[] = [
  {
    id: "class-9-10",
    slug: "/class-9-10-maths-science-coaching-gorakhpur/",
    title: "Class 9th & 10th Maths and Science Coaching in Gorakhpur",
    shortTitle: "Class 9 & 10 Maths & Science",
    badge: "Flagship Board Batch",
    feeLabel: "9th: ₹1,200/mo | 10th: ₹1,500/mo",
    numericPrice: "1200",
    duration: "P12M",
    boards: "CBSE, ICSE & UP Board",
    summary:
      "100% focused Mathematics & Science coaching in Bichhiya, Gorakhpur with weekly 100-mark evaluation and S. P. Sir mentorship.",
    accent: "tangerine",
    highlights: [
      "Exclusively Maths & Science — maximum focus on high-scoring core subjects",
      "Monthly 100-Marks Test Matrix (2 Weekly Tests of 30 + 1 Monthly Test of 40)",
      "Full board-pattern mock papers from September onward",
      "Up to 50% scholarship on earning 3 consecutive test certificates",
    ],
    faqs: [
      {
        question:
          "Why does Shiksha Dham teach only Maths and Science in Class 9 and 10?",
        answer:
          "Board percentages and future Science/Commerce streams depend most heavily on Mathematics and Science. Focusing 100% of classroom hours on these two subjects gives students deep NCERT clarity and 95%+ scoring confidence.",
      },
      {
        question:
          "What is the monthly and quarterly fee for Class 9 and 10 in Gorakhpur?",
        answer:
          "Class 9th Maths & Science fee is ₹1,200/month (₹3,099 quarterly) and Class 10th Board batch is ₹1,500/month (₹3,999 quarterly). Meritorious students can earn a 50% fee waiver.",
      },
    ],
  },
  {
    id: "class-11-12",
    slug: "/class-11-12-science-commerce-coaching-gorakhpur/",
    title: "Class 11th & 12th Science (PCM/PCB) & Commerce Coaching in Gorakhpur",
    shortTitle: "Class 11 & 12 Science & Commerce",
    badge: "Senior Secondary + Foundation",
    feeLabel: "₹800/subject | ₹6,699 quarterly",
    numericPrice: "800",
    duration: "P12M",
    boards: "CBSE, ISC & UP Board",
    summary:
      "Subject-specialist senior batches for Physics, Chemistry, Maths, Biology, Accountancy, Economics & Business Studies in Gorakhpur.",
    accent: "teal",
    highlights: [
      "Dedicated subject experts: S. P. Sir, Arvind Sir, Arjun Sir, Rishi Sir, Brijnandan Sir & Shashank Sir",
      "Integrated Board + JEE / NEET / CUET / CA Foundation problem solving",
      "Printed & handwritten derivations, numerical banks & accounts practice sheets",
      "Regular doubt clinics and parent performance tracking",
    ],
    faqs: [
      {
        question:
          "Can Class 11 and 12 students join individual subjects at Shiksha Dham?",
        answer:
          "Yes, students can enroll per subject at ₹800/month per subject or opt for the complete stream quarterly package at ₹6,699.",
      },
      {
        question:
          "Are both Science (PCM/PCB) and Commerce batches available at Bichhiya campus?",
        answer:
          "Yes, separate specialized batches run for Science (Physics, Chemistry, Maths, Biology, English) and Commerce (Accountancy, Economics, Business Studies, English).",
      },
    ],
  },
  {
    id: "cuet-nda",
    slug: "/cuet-nda-coaching-gorakhpur/",
    title: "CUET, NDA, B.Sc. Nursing & CA Foundation Coaching in Gorakhpur",
    shortTitle: "CUET, NDA, Nursing & CA",
    badge: "Competitive & Entrance",
    feeLabel: "₹18,000 Complete Batch",
    numericPrice: "18000",
    duration: "P6M",
    boards: "NTA CUET / UPSC NDA / Entrance",
    summary:
      "Result-driven entrance preparation in Gorakhpur for CUET UG, UPSC NDA, B.Sc. Nursing, and CA Foundation with timed mock test series.",
    accent: "purple",
    highlights: [
      "CUET General Test, Language & Domain Subjects intensive drills",
      "NDA Mathematics & General Ability Test (GAT) speed strategies",
      "B.Sc. Nursing Physics, Chemistry & Biology entrance mastery",
      "Weekly OMR/CBT simulated tests with rank analysis",
    ],
    faqs: [
      {
        question: "What is covered in the CUET & NDA batch fee of ₹18,000?",
        answer:
          "The complete ₹18,000 batch includes full syllabus classroom lectures, printed study modules, weekly timed mock tests, and personalized doubt solving.",
      },
      {
        question: "Can Class 12 students prepare for CUET alongside boards?",
        answer:
          "Yes, our NCERT-aligned schedule helps Class 12 students score top marks in boards while building MCQ speed for CUET and NDA simultaneously.",
      },
    ],
  },
  {
    id: "navodaya-chs-sainik",
    slug: "/navodaya-chs-sainik-school-coaching-gorakhpur/",
    title: "Navodaya, CHS, Sainik School & NTSE Coaching in Gorakhpur",
    shortTitle: "Navodaya, CHS, Sainik & NTSE",
    badge: "3-Month Selection Batch",
    feeLabel: "₹9,900 (3-Month Batch)",
    numericPrice: "9900",
    duration: "P3M",
    boards: "JNVST / BHU CHS / AISSEE / NTSE",
    summary:
      "Focused 3-month entrance coaching in Gorakhpur for Jawahar Navodaya Vidyalaya, BHU CHS, Sainik School, and NTSE scholarships.",
    accent: "yellow",
    highlights: [
      "Intensive Mental Ability, Arithmetic & Language drills",
      "OMR bubble-sheet speed & accuracy practice tests",
      "Previous 10 years Navodaya, CHS & Sainik papers solved in class",
      "Small batch attention for Class 5th to 9th aspirants",
    ],
    faqs: [
      {
        question:
          "How long is the Navodaya, CHS and Sainik School batch in Gorakhpur?",
        answer:
          "It is a focused 3-month complete selection crash batch priced at ₹9,900 including test series and practice booklets.",
      },
    ],
  },
  {
    id: "junior-wings",
    slug: "/junior-wings-playway-coaching-gorakhpur/",
    title: "Playway to Class 8th Junior Wings Coaching in Gorakhpur",
    shortTitle: "Playway & Junior Wings (1st–8th)",
    badge: "Strong Early Foundation",
    feeLabel: "₹1,000 / month",
    numericPrice: "1000",
    duration: "P12M",
    boards: "CBSE, ICSE & UP Board",
    summary:
      "Nurturing Playway, Nursery–UKG, Junior Wings (1st–5th), and Middle School (6th–8th) batches in Bichhiya, Gorakhpur.",
    accent: "teal",
    highlights: [
      "Playway, Nursery, LKG & UKG joyful activity-based foundation",
      "Junior Wings (Class 1st–5th) reading, handwriting, Maths & English fluency",
      "Class 6th–8th All Subjects homework & school-exam excellence",
      "Safe, caring mentorship by Anjali Ma'am, Gaurav Sir, Sunil Sir & Samriddhi Ma'am",
    ],
    faqs: [
      {
        question: "What is the monthly fee for Playway to Class 8th at Shiksha Dham?",
        answer:
          "Playway, Nursery–UKG, Junior Wings (1st–5th), and Class 6th–8th batches are all ₹1,000/month.",
      },
    ],
  },
  {
    id: "spoken-english",
    slug: "/spoken-english-coaching-gorakhpur/",
    title: "Spoken English & Communication Skills Coaching in Gorakhpur",
    shortTitle: "Spoken English Mastery",
    badge: "3-Month Fluency Course",
    feeLabel: "₹5,999 (3-Month Batch)",
    numericPrice: "5999",
    duration: "P3M",
    boards: "Students, Graduates & Interview Prep",
    summary:
      "Practical 3-month Spoken English, grammar fluency, public speaking, and interview confidence classes in Bichhiya, Gorakhpur.",
    accent: "purple",
    highlights: [
      "Daily stage speaking, group discussions & role-play conversations",
      "Practical grammar, pronunciation & hesitation-removal sessions",
      "Personality development & interview confidence by Harimohan Sir (15 yrs exp)",
      "Supportive bilingual explanation for Hindi & English medium learners",
    ],
    faqs: [
      {
        question:
          "Can Hindi-medium students join the Spoken English course in Gorakhpur?",
        answer:
          "Yes! Our 3-month Spoken English course (₹5,999) starts from foundational sentence-building and moves step-by-step to fluent public speaking and interviews.",
      },
    ],
  },
];

const LOCALITY_CLUSTERS: readonly LocalityCluster[] = [
  {
    slug: "/coaching-in-bichhiya-gorakhpur/",
    name: "Bichhiya, PAC Camp & Charfatak",
    zone: "East Gorakhpur (HQ)",
    commuteFromHq: "0–5 mins from Shiksha Dham Main Campus (PAC Camp Near Union ATM)",
    neighborhoods: ["Bichhiya", "PAC Camp", "Charfatak", "Jungle Dhusan"],
    landmarks: [
      "PAC Camp Main Gate",
      "Union Bank ATM North Lane",
      "Charfatak Railway Crossing",
    ],
    nearbySchools: [
      "Central Academy Bichhiya",
      "Kendriya Vidyalaya",
      "Air Force School",
      "St. Paul's School",
    ],
    summary:
      "Our flagship offline coaching campus (formerly Disha Classes) and fastest 1-on-1 home tuition dispatch hub in Bichhiya, PAC Camp & Charfatak.",
    tutorAvailability: "20+ verified coaches & home tutors available within 24 hours",
    faqs: [
      {
        question:
          "Where is the main Shiksha Dham (formerly Disha Classes) coaching center located in Bichhiya?",
        answer:
          "Shiksha Dham is located at PAC Camp Near Union ATM, North Lane, Bichhiya, Gorakhpur - 273014. Free 3-day demo classes are open daily.",
      },
    ],
  },
  {
    slug: "/home-tuition-mohaddipur-gorakhpur/",
    name: "Mohaddipur, Betiahata & Daudpur",
    zone: "Central-East Gorakhpur",
    commuteFromHq: "8–12 mins from Bichhiya Campus",
    neighborhoods: ["Mohaddipur", "Betiahata", "Daudpur"],
    landmarks: [
      "Mohaddipur Chauraha",
      "Betiahata Hanuman Mandir",
      "Daudpur Main Road",
    ],
    nearbySchools: [
      "Carmel Girls Inter College",
      "St. Joseph's High School",
      "Little Flower School",
    ],
    summary:
      "Experienced CBSE, ICSE & UP Board 1-on-1 home tutors across Mohaddipur, Betiahata & Daudpur for Class 1 to 12 all subjects.",
    tutorAvailability: "18+ verified home tutors active in Mohaddipur & Betiahata",
    faqs: [
      {
        question:
          "How quickly can I get a home tutor in Mohaddipur or Betiahata, Gorakhpur?",
        answer:
          "We arrange a verified subject-specialist home tutor demo at your home in Mohaddipur, Betiahata, or Daudpur within 24 hours of inquiry.",
      },
    ],
  },
  {
    slug: "/home-tuition-gorakhnath-gorakhpur/",
    name: "Gorakhnath, Surajkund & Bargadwa",
    zone: "West Gorakhpur",
    commuteFromHq: "15–20 mins from Bichhiya Campus",
    neighborhoods: ["Gorakhnath", "Surajkund", "Bargadwa", "Rajghat", "Tiwaripur"],
    landmarks: [
      "Gorakhnath Temple Road",
      "Surajkund Colony",
      "Bargadwa Chauraha",
    ],
    nearbySchools: [
      "Maharana Pratap Inter College",
      "Saraswati Vidya Mandir",
      "Delhi Public School (West side access)",
    ],
    summary:
      "Dedicated Maths, Science, English & Commerce home tutors serving Gorakhnath, Surajkund, Bargadwa, Tiwaripur & Rajghat families.",
    tutorAvailability: "15+ verified home tutors available across West Gorakhpur",
    faqs: [
      {
        question:
          "Are female and male home tutors available in Gorakhnath and Surajkund?",
        answer:
          "Yes, parents in Gorakhnath, Surajkund, and Bargadwa can request verified male or female tutors for Classes 1–12 across CBSE, ICSE & UP Board.",
      },
    ],
  },
  {
    slug: "/home-tuition-golghar-civil-lines-gorakhpur/",
    name: "Golghar, Civil Lines & Buxipur",
    zone: "Central Gorakhpur",
    commuteFromHq: "12–15 mins from Bichhiya Campus",
    neighborhoods: ["Golghar", "Civil Lines", "Buxipur", "Alinagar"],
    landmarks: [
      "Golghar Kali Mandir",
      "Park Road Civil Lines",
      "Buxipur Book Market",
    ],
    nearbySchools: [
      "St. Jude's School",
      "MG Inter College",
      "Bishop Academy",
    ],
    summary:
      "Premium 1-on-1 home tuition for ICSE, CBSE & ISC students in Golghar, Civil Lines, Buxipur & Alinagar with regular 100-mark test tracking.",
    tutorAvailability: "16+ ICSE/CBSE specialist tutors active in Central Gorakhpur",
    faqs: [
      {
        question:
          "Do you provide ICSE and ISC specialist home tutors in Civil Lines and Golghar?",
        answer:
          "Yes, we match experienced ICSE/ISC Maths, Physics, Chemistry, Biology, English & Accounts tutors directly to homes in Civil Lines and Golghar.",
      },
    ],
  },
  {
    slug: "/home-tuition-basharatpur-rapti-nagar-gorakhpur/",
    name: "Basharatpur, Rapti Nagar & Asuran",
    zone: "North Gorakhpur",
    commuteFromHq: "10–15 mins from Bichhiya Campus",
    neighborhoods: [
      "Basharatpur",
      "Rapti Nagar (Phase 1–4)",
      "Asuran",
      "Shahpur",
      "Medical College Road",
      "Geeta Vatika",
      "Khajanchi Chowk",
    ],
    landmarks: [
      "Asuran Chauraha",
      "Basharatpur Church Road",
      "BRD Medical College Road",
      "Khajanchi Chowk",
    ],
    nearbySchools: [
      "Central Hindu / Academic Global",
      "St. Xavier's Public School",
      "RPM Academy",
    ],
    summary:
      "High-demand home tuition network across Basharatpur, Rapti Nagar Phases 1–4, Asuran, Shahpur, Geeta Vatika & Medical College Road.",
    tutorAvailability: "22+ verified Maths, Science & Junior Wings tutors in North Gorakhpur",
    faqs: [
      {
        question:
          "Which subjects are covered for Home Tuition in Basharatpur and Rapti Nagar?",
        answer:
          "All subjects for Classes 1–8 plus specialist Maths, Physics, Chemistry, Biology, Accountancy, Economics & English for Classes 9–12.",
      },
    ],
  },
  {
    slug: "/home-tuition-taramandal-rustampur-gorakhpur/",
    name: "Taramandal, Rustampur & Ramgarh Tal",
    zone: "South Gorakhpur",
    commuteFromHq: "15–20 mins from Bichhiya Campus",
    neighborhoods: [
      "Taramandal",
      "Rustampur",
      "Ramgarh Tal",
      "Deoria Bypass",
      "Transport Nagar",
    ],
    landmarks: [
      "Taramandal Planetarium",
      "Nauka Vihar / Ramgarh Tal",
      "Rustampur Dhala",
    ],
    nearbySchools: [
      "GD Goenka Public School",
      "G.N. National Public School",
      "Stephens International",
    ],
    summary:
      "Personalized home tutors in Taramandal, Rustampur, Ramgarh Tal & Deoria Bypass for board toppers, Olympiad prep & Junior Wings.",
    tutorAvailability: "18+ verified CBSE & ICSE home tutors across South Gorakhpur",
    faqs: [
      {
        question:
          "Can students in Taramandal or Rustampur take a free trial class first?",
        answer:
          "Yes, every home tuition booking includes a free trial demo session before you confirm monthly classes.",
      },
    ],
  },
  {
    slug: "/home-tuition-kunraghat-aiims-gorakhpur/",
    name: "Kunraghat, AIIMS & Nanda Nagar",
    zone: "East-South Corridor",
    commuteFromHq: "8–12 mins from Bichhiya Campus",
    neighborhoods: [
      "Kunraghat",
      "AIIMS Gorakhpur",
      "Nanda Nagar",
      "Singharia",
      "Khorabar",
      "Padri Bazar",
    ],
    landmarks: [
      "AIIMS Gorakhpur Campus",
      "Kunraghat Chauraha",
      "Nanda Nagar Gate",
    ],
    nearbySchools: [
      "Air Force School Kunraghat",
      "Army Public School",
      "Kendriya Vidyalaya No. 1 & 2",
    ],
    summary:
      "Trusted offline coaching (8–12 mins away in Bichhiya) & verified home tutors for AIIMS, Kunraghat, Nanda Nagar, Singharia, Khorabar & Padri Bazar.",
    tutorAvailability: "20+ verified tutors serving Kunraghat, AIIMS & Padri Bazar",
    faqs: [
      {
        question:
          "How far is Shiksha Dham coaching center from AIIMS Gorakhpur and Kunraghat?",
        answer:
          "Our PAC Camp Bichhiya coaching center is just 8–12 minutes from AIIMS Gorakhpur, Kunraghat, and Nanda Nagar — and we also send verified 1-on-1 tutors directly to your home.",
      },
    ],
  },
];

export function getFaculty(): readonly FacultyMember[] {
  return FACULTY;
}

export function getCourses(): readonly CourseItem[] {
  return COURSES;
}

export function getCourseBySlug(slug: string): CourseItem | undefined {
  return COURSES.find((c) => c.slug === slug);
}

export function getLocalityClusters(): readonly LocalityCluster[] {
  return LOCALITY_CLUSTERS;
}

export function getLocalityClusterBySlug(
  slug: string
): LocalityCluster | undefined {
  return LOCALITY_CLUSTERS.find((l) => l.slug === slug);
}

export function searchLocalities(query: string): readonly LocalityCluster[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return LOCALITY_CLUSTERS;
  }

  return LOCALITY_CLUSTERS.filter((cluster) => {
    const haystack = [
      cluster.name,
      cluster.zone,
      ...cluster.neighborhoods,
      ...cluster.landmarks,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalized);
  });
}
