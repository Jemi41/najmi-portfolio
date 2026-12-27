// Everything the site says about Najmi lives here.
// Keep it in step with public/Ahmad-Najmi-Resume.pdf.

export const PROFILE = {
  name: ['Ahmad', 'Najmi'],
  email: 'ahmadnajmi02@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ahmadnajmimahari41702',
  github: 'https://github.com/Jemi41',
  resume: `${import.meta.env.BASE_URL}Ahmad-Najmi-Resume.pdf`,
  intro:
    'I’m a final-year Computer Engineering student at Universiti Teknikal Malaysia Melaka (UTeM). I build computer vision, web and IoT systems, and I’ve led two award-winning project teams.',
  seeking:
    'I finish in January 2027 and I’m looking for a graduate role in AI, data analysis or any area of electronic engineering.',
};

export const image = (name) => `${import.meta.env.BASE_URL}images/${name}.webp`;

export const PROJECTS = [
  {
    id: 'checkout',
    title: 'Automated Retail Checkout',
    role: 'Project Leader, 2026',
    awards: [{ title: 'Gold Award', metal: 'gold' }, { title: 'Social Impact Award', metal: 'gold' }],
    awardedAt: 'Vision Showcase 2026 (UTeM)',
    summary:
      'A checkout that recognises items by sight, with no barcode scanning. I led the team that built it.',
    points: [
      'A YOLO object detection model, optimised with ONNX Runtime, recognises retail items.',
      'The model is integrated with a Python Flask backend and a React.js frontend.',
    ],
    stack: ['YOLO', 'ONNX Runtime', 'Python', 'Flask', 'React.js'],
    // Add `repo: 'https://github.com/…'` here once the code is public.
    shots: [
      { src: image('checkout-scan'), alt: 'The real checkout detecting a loaf of bread and adding it to the bill', caption: 'Detecting a loaf of bread' },
      { src: image('checkout-kiosk'), alt: 'The checkout kiosk screen with an empty cart', caption: 'Kiosk screen' },
    ],
  },
  {
    id: 'teja',
    title: 'TEJA: Smart RFID Attendance Portal',
    role: 'Project Leader',
    awards: [{ title: 'Bronze Award', metal: 'bronze' }],
    awardedAt: 'Integrated Design Project',
    summary:
      'Students tap a card and their attendance shows up in the portal. I led the team that built it.',
    points: [
      'ESP32 microcontrollers and RFID sensors read each card in the classroom.',
      'A Python Flask backend and database process and store attendance logs in real time.',
    ],
    stack: ['ESP32', 'RFID', 'Python', 'Flask', 'Database'],
    repo: 'https://github.com/Jemi41/TEJA-RFID-Attendance-System',
    videos: ['rT3YhcjNDU8', 'L5VmM5DewWI'],
    shots: [
      { src: image('teja-timetable'), alt: 'TEJA classroom booking form and weekly timetable', caption: 'Classroom booking and timetable' },
    ],
  },
  {
    id: 'songket',
    title: 'Songket-AI',
    role: 'Final Year Project, in progress',
    summary:
      'A deep learning image classifier that predicts which of eight classes a Terengganu songket motif belongs to. I built the dataset myself and trained five CNN architectures on it.',
    points: [],
    lists: [
      {
        title: 'Eight motif classes',
        items: ['Bunga Cermai', 'Biji Peria', 'Tampuk Manggis', 'Bunga Pecah Empat', 'Bunga Pecah Lapan', 'Pucuk Rebung', 'Bunga Tanjung', 'Bunga Cendawan'],
      },
      {
        title: 'Five architectures trained',
        items: ['MobileNetV2', 'ResNet50V2', 'InceptionV3', 'DenseNet121', 'EfficientNetB0'],
      },
    ],
    steps: [
      { title: 'Collect', detail: 'I gathered every image myself, from the company Terengganu Songket and from Pasar Payang.' },
      { title: 'Verify', detail: 'Lembaga Muzium Negeri Terengganu, the state museum board, verified the dataset.' },
      { title: 'Prepare', detail: 'Preprocessing, augmentation and masking get the images ready for training.' },
      { title: 'Train', detail: 'The same task is trained on five different CNN architectures.' },
      { title: 'Predict', detail: 'Given a new songket image, the model predicts which of the eight classes its motif belongs to.' },
    ],
    stack: ['CNN', 'Deep Learning', 'Computer Vision'],
    repo: 'https://github.com/Jemi41/Songket-AI',
    shots: [{ src: image('songket-ai'), alt: 'Songket-AI website home page', caption: 'Project website' }],
  },
];

// Dates are [year, month]. `end: null` means it is still going.
export const TIMELINE = [
  { id: 'diploma', label: 'Diploma, UniMAP', start: [2020, 9], end: [2022, 9], kind: 'study' },
  { id: 'degree', label: 'Bachelor’s degree, UTeM', start: [2023, 9], end: [2027, 1], kind: 'study' },
  { id: 'grounded', label: 'Web Developer Intern', start: [2023, 1], end: [2023, 4], kind: 'intern' },
  { id: 'jkr', label: 'IT Intern', start: [2025, 7], end: [2025, 9], kind: 'intern' },
  { id: 'foodpanda', label: 'Food delivery', start: [2022, 8], end: null, kind: 'part' },
  { id: 'grab', label: 'E-hailing driver', start: [2025, 3], end: null, kind: 'part' },
];

export const EXPERIENCE = [
  {
    id: 'jkr',
    role: 'Information Technology Intern',
    place: 'Jabatan Kerja Raya (JKR), Melaka',
    period: 'Jul 2025 to Sep 2025',
    points: [
      'Diagnosed and resolved hardware, software and local network issues for department staff.',
      'Wrote technical documentation and troubleshooting guides that help non-technical staff resolve minor IT issues independently.',
      'Audited and catalogued hardware components and software licences for the department’s inventory tracking system.',
    ],
  },
  {
    id: 'grounded',
    role: 'Web Developer Intern',
    place: 'Grounded Learning (M) Sdn Bhd, Selangor',
    period: 'Jan 2023 to Apr 2023',
    points: [
      'Designed, developed and maintained web application features using CakePHP.',
      'Debugged existing codebases and optimised web page loading speed.',
      'Managed code changes and merges with team members using Git version control.',
    ],
  },
  {
    id: 'grab',
    role: 'E-Hailing Driver, part-time',
    place: 'GrabCar, Melaka',
    period: 'Mar 2025 to present',
    points: ['Maintain a 5.0 customer rating while studying full-time.'],
  },
  {
    id: 'foodpanda',
    role: 'Food Delivery Rider, part-time',
    place: 'Foodpanda, Kuala Terengganu',
    period: 'Aug 2022 to present',
    points: ['Coordinate multi-drop deliveries under tight time constraints.'],
  },
];

export const EDUCATION = [
  {
    id: 'degree',
    title: 'Bachelor of Computer Engineering with Honours',
    place: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    period: 'Sep 2023 to Jan 2027 (expected)',
    cgpa: '3.49',
    points: [
      'Dean’s List for four semesters across 2024/2025 and 2025/2026, with a highest GPA of 3.85.',
      'One-semester international exchange at Universitas Sriwijaya, Indonesia.',
      'Coursework: Artificial Intelligence, Computer Vision and Pattern Recognition, Big Data Analytics, Data Structure and Algorithm, Embedded System Design, Operating System, Information Security.',
    ],
  },
  {
    id: 'diploma',
    title: 'Diploma in Computer Engineering',
    place: 'Universiti Malaysia Perlis (UniMAP)',
    period: 'Sep 2020 to Sep 2022',
    cgpa: '3.33',
    points: [],
  },
];

export const CERTIFICATE = {
  title: 'Virtuoso Schematic Editor S1: Creating Design Schematics',
  issuer: 'Cadence, Nov 2026',
};

// `used` lists where each skill was applied, by project, job or certificate id.
export const SKILLS = [
  {
    group: 'Machine learning and data',
    items: [
      { name: 'Machine Learning', used: ['checkout', 'songket'] },
      { name: 'Deep Learning (CNN)', used: ['songket'] },
      { name: 'Computer Vision', used: ['checkout', 'songket'] },
      { name: 'YOLO', used: ['checkout'] },
      { name: 'ONNX Runtime', used: ['checkout'] },
      { name: 'TensorFlow' },
      { name: 'Google Colab' },
      { name: 'Power BI' },
      { name: 'Microsoft Excel' },
    ],
  },
  {
    group: 'Hardware and IoT',
    items: [
      { name: 'ESP32', used: ['teja'] },
      { name: 'RFID', used: ['teja'] },
      { name: 'Arduino' },
      { name: 'Raspberry Pi' },
      { name: 'Cadence Virtuoso' },
    ],
  },
  {
    group: 'Programming',
    items: [
      { name: 'Python', used: ['checkout', 'teja'] },
      { name: 'PHP', used: ['grounded'] },
      { name: 'C' },
      { name: 'C++' },
      { name: 'SQL' },
      { name: 'R' },
      { name: 'MATLAB' },
    ],
  },
  {
    group: 'Web',
    items: [
      { name: 'Flask', used: ['checkout', 'teja'] },
      { name: 'React.js', used: ['checkout'] },
      { name: 'CakePHP', used: ['grounded'] },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'MySQL' },
      { name: 'Git', used: ['grounded'] },
    ],
  },
  {
    group: 'IT support',
    items: [
      { name: 'Hardware, software and network troubleshooting', used: ['jkr'] },
      { name: 'IT asset management', used: ['jkr'] },
      { name: 'Technical documentation', used: ['jkr'] },
    ],
  },
];

export const SKILL_FILTERS = [
  { id: 'checkout', label: 'Retail Checkout' },
  { id: 'teja', label: 'TEJA' },
  { id: 'songket', label: 'Songket-AI' },
  { id: 'jkr', label: 'JKR internship' },
  { id: 'grounded', label: 'Grounded Learning internship' },
];

export const ACTIVITIES = [
  { src: image('usys'), title: 'IEEE Underwater System Technology Conference (USYS) 2026', detail: 'Secretariat at Universiti Sains Malaysia (USM), Penang, 19 to 20 Dec 2026', alt: 'Three people giving a thumbs up behind a UTeM table of underwater robots', ratio: 'aspect-square' },
  { src: image('saf'), title: 'Sukan Antara Fakulti (SAF) 2026', detail: 'Bronze with my faculty’s basketball team, UTeM', alt: 'The faculty basketball team wearing their bronze medals and holding the FTKEK flag', ratio: 'aspect-[4/3]' },
  { src: image('ncbl'), title: 'National Community Basketball League', detail: 'Champion, 2022', alt: 'Players contesting the ball in a National Community Basketball League game', ratio: 'aspect-[2/3]' },
  { src: image('exchange-sriwijaya'), title: 'Universitas Sriwijaya, Indonesia', detail: 'One-semester exchange', alt: 'Najmi in traditional dress in front of the Sriwijaya sign', ratio: 'aspect-[3/2]' },
  { src: image('vaccination'), title: 'COVID-19 vaccination centres', detail: 'Volunteer, Ministry of Health Malaysia, Jun to Oct 2021', alt: 'Seven vaccination centre volunteers and staff in face masks, most in blue vests', ratio: 'aspect-[4/3]' },
  { src: image('hari-sukan'), title: 'Hari Sukan Negara', detail: '3-on-3 basketball champion for Perlis, 2021', alt: 'Two players holding up their gold medals in front of a basketball hoop', ratio: 'aspect-[3/4]' },
  { src: image('ssl'), title: 'Supersports League', detail: 'First Runner-Up, 2023', alt: 'The basketball team holding their medals and trophy', ratio: 'aspect-[4/3]' },
  { src: image('masum'), title: 'MASUM 2022', detail: 'Represented UniMAP in basketball', alt: 'The basketball team posing on court', ratio: 'aspect-square' },
  { src: image('exchange-talk'), title: 'Exchange programme', detail: 'Palembang, Indonesia', alt: 'Najmi smiling while speaking to an audience', ratio: 'aspect-[3/2]' },
];

export const LANGUAGES = 'Malay (native), English (professional working)';
