export const profile = {
  name: 'Dheeraj Prajapati',
  role: 'Full Stack Web & App Developer',
  tagline:
    'Explore my projects, skills, and experience. I enjoy solving problems, writing clean code, and building immersive digital experiences with modern web technology.',
  aboutShort:
    'I am passionate about coding, learning, and building exciting projects. As a creative thinker and problem solver, I thrive on tackling challenges and developing innovative solutions.',
  aboutLong: [
    'I am a passionate full stack web and app developer dedicated to continuous learning and growth. I thrive on solving complex problems and creating efficient solutions that enhance user experiences. My expertise spans full-stack web and app development, where I specialize in building responsive, interactive, and user-friendly interfaces.',
    'I am committed to delivering excellence in every project I undertake, ensuring that my work not only meets but exceeds expectations. Feel free to reach out if you would like to connect or collaborate!',
  ],
  phone: '+91 7007498699',
  telHref: 'tel:+917007498699',
  location: 'Noida, India',
  email: 'dheeraj786124@gmail.com',
  educationSummary: 'B.Tech in Computer Science Engineering',
  images: {
    hero: '/images/main.jpg',
    about: '/images/about1.jpg',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/in/dheeraj-prajapati-231ab7296',
    github: 'https://github.com/Dheerajprajapati33',
    leetcode: 'https://leetcode.com/u/d8P6jUaX2b/',
    instagram: 'https://www.instagram.com/dheerajdaksh786?igsh=eGMwNzg1Z3k0d2lr',
    resume: 'https://drive.google.com/file/d/13qAKSyI5HlH31mO6Jky8ZQZQO_NAdwpM/view?usp=drive_link',
  },
};

export const skills = [
  { name: 'HTML5 & Semantic Web', progress: 95, category: 'Frontend' },
  { name: 'CSS3 (Tailwind, Bootstrap)', progress: 92, category: 'Frontend' },
  { name: 'JavaScript (ES6+)', progress: 92, category: 'Frontend' },
  { name: 'React.js', progress: 94, category: 'Frontend' },
  { name: 'React Native', progress: 90, category: 'Mobile' },
  { name: 'Node.js & Express.js', progress: 91, category: 'Backend' },
  { name: 'SQL & MongoDB', progress: 92, category: 'Database' },
  { name: 'Firebase', progress: 90, category: 'Backend' },
];

export const techBadges = [
  'React.js',
  'Three.js',
  'Tailwind CSS',
  'JavaScript',
  'Node.js',
  'Express.js',
  'MongoDB',
  'SQL',
  'React Native',
  'Firebase',
  'Git & GitHub',
  'REST APIs',
];

export const experiences = [
  {
    role: 'React Native App Developer (Frontend & Backend)',
    company: 'Ankle Gaming Private Limited',
    period: 'Aug 2026 – Present',
    location: 'On-site',
    current: true,
    projects: ['Vibrantiq', 'DropAlert', 'Astro', 'ReadyGo', 'JeevanSafar'],
    highlights: [
      'Built and maintained cross-platform mobile applications using React Native for Vibrantiq, DropAlert, and Astro.',
      'Developed and integrated backend services, APIs, and database logic for DropAlert, ReadyGo, and JeevanSafar.',
    ],
  },
  {
    role: 'Full Stack Web Developer Intern',
    company: 'Edunet Foundation — EY GDS — AICTE',
    period: 'Feb 2025 – Mar 2025',
    location: 'Remote',
    current: false,
    liveUrl: '',
    highlights: [
      'Selected for the EY GDS Next Gen Internship and worked on MERN Stack development under industry mentors.',
      'Built and presented a real-world project while attending AI, Web Development and UI/UX masterclasses.',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech (Computer Science Engineering)',
    period: '2022 - 2026',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University, Lucknow',
    description:
      'Completed Bachelor of Technology in CSE with focus on full-stack web & app development, data structures, and problem solving.',
  },
  {
    degree: 'Intermediate Degree (12th)',
    period: '2021 - 2022',
    institution: 'Central Public School, Jaffarpur, Azamgarh, UP',
    description: 'Completed senior secondary education with science and mathematics.',
  },
  {
    degree: 'High School Degree (10th)',
    period: '2019 - 2020',
    institution: 'Don Bosco School, Mahadopuram, Gorakhpur, UP',
    description: 'Completed secondary education with strong foundation in academics.',
  },
];

export const projects = [
  {
    id: 1,
    title: 'Learnology Education',
    description:
      'Educational platform built using HTML, CSS, and JavaScript with Google Drive integration for curated study materials.',
    image: '/images/project1.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'JavaScript',
    liveUrl: 'https://learnologyeducation.netlify.app',
  },
  {
    id: 2,
    title: 'Tic-Tac-Toe Game',
    description:
      'Interactive classic Tic-Tac-Toe game featuring clean win/draw detection and responsive UI.',
    image: '/images/project2.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'JavaScript',
    liveUrl: 'https://dheerajprajapati33.github.io/TIC-TAC-TOE/',
  },
  {
    id: 3,
    title: 'Simon Says Memory Game',
    description:
      'Fast-paced pattern memory game built with vanilla JavaScript, audio-visual cues, and level tracking.',
    image: '/images/project3.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'JavaScript',
    liveUrl: 'https://dheerajprajapati33.github.io/SIMON_SAYS/',
  },
  {
    id: 4,
    title: 'Todo Task Action List',
    description:
      'Modern task management application designed in React for organizing daily tasks and productivity.',
    image: '/images/project4.png',
    tech: ['React', 'CSS'],
    category: 'React',
    liveUrl: 'https://todotaskactionlist.netlify.app',
  },
  {
    id: 5,
    title: 'E-Commerce Storefront',
    description:
      'Modern e-commerce web application interface currently in active development with product browsing and cart flows.',
    image: '/images/project5.png',
    tech: ['React', 'Tailwind'],
    category: 'React',
    liveUrl: '',
  },
  {
    id: 6,
    title: 'Interactive Quiz Game',
    description:
      'Dynamic quiz web app built with HTML, CSS, and JavaScript featuring timed questions and instant scoring.',
    image: '/images/project6.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'JavaScript',
    liveUrl: 'https://dheerajprajapati33.github.io/Quizgame/',
  },
  {
    id: 7,
    title: 'PassOp Password Manager',
    description:
      'Secure password manager built with React, localStorage, npm, and Lordicon animations for saving credentials.',
    image: '/images/project7.png',
    tech: ['React', 'LocalStorage', 'Lordicon'],
    category: 'React',
    liveUrl: 'https://passwordsaving.netlify.app/',
  },
  {
    id: 8,
    title: 'Vibrantiq',
    description:
      'All-in-one React Native & Expo multi-service mobile app covering jobs, property, medical, marriage, and local services with Razorpay payments and location tracking.',
    image: '/images/project8.png',
    tech: ['React Native', 'Expo', 'Redux Toolkit', 'Razorpay'],
    category: 'React Native',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.sandeepkumar90.Vibrantiq',
    liveLabel: 'Play Store',
  },
  {
    id: 9,
    title: 'DropAlerts (Taavee)',
    description:
      'Full-stack React Native mobile app with QR-code device pairing, Firebase push notification alerts, and connected device management, paired with a Node.js backend and React admin panel.',
    image: '/images/project9.png',
    tech: ['React Native', 'Firebase', 'Redux Toolkit', 'Node.js'],
    category: 'React Native',
    liveUrl: 'https://drive.google.com/file/d/1o0mZPr8IMitBLenMkDjuWgnpeqsZuLQ5/view?usp=drive_link',
    liveLabel: 'Download APK',
  },
  {
    id: 10,
    title: 'Astro Staff (Vavi & Astrologer)',
    description:
      'Dual React Native & Expo astrology consultation platform featuring 1:1 Agora voice/video calling, live broadcasting, real-time Socket.IO chat, bookings, and Razorpay wallet payouts.',
    image: '/images/project10.png',
    tech: ['React Native', 'Expo', 'Agora RTC', 'Socket.IO'],
    category: 'React Native',
    liveUrl: 'https://play.google.com/store/apps/details?id=com.vaviapp.vavi',
    liveLabel: 'Vavi (User)',
    secondaryUrl: 'https://play.google.com/store/apps/details?id=com.vaviastroapp.astro',
    secondaryLabel: 'Astrologer',
  },
];

export const certificates = [
  {
    title: 'LI-Mat Soft',
    issuer: 'LI-Mat Soft Solutions',
    url: 'https://drive.google.com/file/d/1Kh0ZGkKL0cRlFa4vkdD05s5iE-e7_Zd6/view?usp=drive_link',
  },
  {
    title: 'Be10X AI Workshop',
    issuer: 'Be10X',
    url: 'https://drive.google.com/file/d/1sTEseAxAk9u5a9XTqrP7cl-pwBAxysQz/view?usp=drive_link',
  },
  {
    title: 'Chatbot Development',
    issuer: 'Certification',
    url: 'https://drive.google.com/file/d/1sTUKnpqSgps8URr6uj2cFBOvsmQcu9Er/view?usp=drive_link',
  },
  {
    title: 'SoftPro India',
    issuer: 'SoftPro',
    url: 'https://drive.google.com/file/d/1GiLvwhM2m7Fg7pVUSLnv8hS9YNxSbslt/view?usp=drive_link',
  },
  {
    title: 'TCS iON Career Edge',
    issuer: 'TCS iON',
    url: 'https://drive.google.com/file/d/186FHe7fWvAtpgIh_UuEwYXiG8ig3LJ3k/view?usp=drive_link',
  },
  {
    title: 'LinkedIn Learning Certificate',
    issuer: 'LinkedIn Learning',
    url: 'https://drive.google.com/file/d/1sV3ex_BK5LnWbQeniaQs7mmehjh95s9t/view?usp=drive_link',
  },
  {
    title: 'NASBA Certification',
    issuer: 'National Association of State Boards of Accountancy',
    url: 'https://drive.google.com/file/d/1sW5LwEX2Rdin2VgK3bJDPkviygi3rN7s/view?usp=drive_link',
  },
  {
    title: 'Power BI',
    issuer: 'Data Analytics',
    url: 'https://drive.google.com/file/d/1sWD445xm6Z9T9Hm7jalrz-D421B7hDl6/view?usp=drive_link',
  },
  {
    title: 'Saanvi Technology Solutions',
    issuer: 'Saanvi Technology',
    url: 'https://drive.google.com/file/d/1Qd65ExlIfLJjoc2yveVVld82niTTWkRY/view?usp=drive_link',
  },
  {
    title: 'Unstop Weekly Coding Challenge (Rank 5716)',
    issuer: 'Unstop',
    url: 'https://drive.google.com/file/d/11_m6e5w_1ycjAmT5Emo_u8UcOEVXecil/view?usp=drive_link',
  },
];
