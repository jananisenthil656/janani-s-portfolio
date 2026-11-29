// All content comes from Janani's latest resume and uploaded certificates.
const base = import.meta.env.BASE_URL;
const cert = (file) => `${base}certificates/${file}`;

export const profile = {
  name: 'Janani Senthil',
  shortName: 'Janani',
  title: 'Aeronautical Engineering Student',
  location: 'Salem, India',
  email: 'jananisenthil656@gmail.com',
  phone: '+91 90423 75779',
  linkedin: 'https://linkedin.com/in/janani-senthil-443841300',
  github: 'https://github.com/jananisenthil656',
  resume: `${base}resume/Janani_Senthil_Resume.pdf`,
  resumeFileName: 'Janani_Senthil_Resume.pdf',
  summary:
    'Final-year Aeronautical Engineering student with hands-on skills in CATIA V5, AutoCAD and Fusion 360, seeking an engineering internship in the aircraft and aerospace industry.',
  about: [
    'I have strong fundamentals in aircraft structures, aerodynamics and propulsion, backed by CAD-based design and prototyping project work, a nano-satellite internship and a fluid dynamics simulation internship.',
    'I am eager to apply my technical knowledge to real-world design, analysis and development projects while continuing to build industry expertise.',
  ],
  interests: ['Structures', 'Propulsion', 'Aerodynamics', 'Finite Element Analysis (FEA)', 'Engineering Drawings (CAD & CAM)'],
  languages: [
    { name: 'Tamil', level: 'Native' },
    { name: 'English', level: 'Fluent' },
    { name: 'Malayalam', level: 'Intermediate' },
  ],
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const skillCategories = [
  { id: 'cad', icon: 'cad', title: 'CAD & Design', items: ['CATIA V5 with AI', 'AutoCAD', 'Fusion 360', 'GD&T'] },
  { id: 'core', icon: 'wing', title: 'Aerospace Core Areas', items: ['Aircraft Structures', 'Aerodynamics', 'Propulsion'] },
  { id: 'analysis', icon: 'sim', title: 'Analysis & Simulation', items: ['Finite Element Analysis (FEA)', 'Fluid Dynamics Simulation Workflows'] },
  { id: 'uav', icon: 'drone', title: 'UAV & Control Systems', items: ['Adaptive PID Tuning', 'Load Cell & IMU Telemetry', 'Hardware-in-the-Loop Testing', 'Nano-Satellite Fundamentals'] },
  { id: 'fab', icon: 'print', title: 'Drawings & Fabrication', items: ['Engineering Drawings (CAD & CAM)', 'FDM 3D Printing (PLA)'] },
  { id: 'tools', icon: 'tools', title: 'Tools & Languages', items: ['MS Office', 'Tamil (Native)', 'English (Fluent)', 'Malayalam (Intermediate)'] },
];

export const experiences = [
  {
    id: 'nano-sat',
    role: 'Nano Satellite Internship',
    org: 'Global Drone Hub, Jet Aerospace Drone Manufacturing Hub — Palakkad, Kerala',
    duration: '28 Jul 2025 – 13 Aug 2025 (15 days)',
    points: ['Completed an internship on nano-satellite fundamentals under industry mentors at an ISRO-linked drone manufacturing hub.'],
    link: cert('nano-satellite-internship.jpg'),
  },
  {
    id: 'fluid',
    role: 'Fluid Dynamics Virtual Internship',
    org: 'AICTE EduSkills, supported by Ansys',
    duration: '2025 (10 weeks, virtual)',
    points: ['Completed a 10-week virtual internship covering core fluid dynamics concepts and simulation workflows through the National Internship Portal.'],
    link: cert('fluid-dynamics-internship.pdf'),
    image: cert('fluid-dynamics-internship.jpg'),
  },
];

export const education = [
  { id: 'be', degree: 'B.E. Aeronautical Engineering', institution: 'Paavai Engineering College, Namakkal', period: '2023 – Present', detail: 'CGPA: 8.13' },
  { id: 'hsc', degree: 'HSC', institution: 'Government Higher Secondary School', period: '2022 – 2023', detail: '75%' },
  { id: 'sslc', degree: 'SSLC', institution: 'Government Higher Secondary School', period: '2020 – 2021', detail: '100%' },
];

export const projects = [
  {
    id: 'uav-thrust',
    title: 'Smart Real-Time UAV Thrust Monitoring and Adaptive PID Tuning',
    year: '2026',
    description:
      'Real-time thrust measurement setup with adaptive PID control to compensate for thrust fluctuations, using load cells and IMU telemetry to map motor efficiency. Control gains were validated through hardware-in-the-loop testing and experimental flight simulations.',
    tech: ['Adaptive PID', 'Load Cells', 'IMU Telemetry', 'HIL Testing'],
  },
  {
    id: 'wind-blade',
    title: 'Design and Fabrication of Wind Turbine Blade Using 3D Printing Technology',
    year: '2025',
    description:
      'Designed a lightweight wind turbine blade in Fusion 360, factoring in aerodynamic profile, thickness, twist angle and structural stability, then fabricated it in PLA by FDM printing and validated dimensional accuracy.',
    tech: ['Fusion 360', 'FDM 3D Printing', 'PLA', 'Aerodynamic Design'],
  },
];

export const certifications = [
  { id: 'paper', title: 'CONVERGENCE 2026 — Paper Presentation', issuer: 'Nehru Institute of Technology, Coimbatore (National Level Symposium)', date: '12 Mar 2026', image: cert('convergence-paper-presentation.jpg'), link: cert('convergence-paper-presentation.jpg') },
  { id: 'ipl', title: 'CONVERGENCE 2026 — IPL Auction', issuer: 'Nehru Institute of Technology, Coimbatore (National Level Symposium)', date: '12 Mar 2026', image: cert('convergence-ipl-auction.jpg'), link: cert('convergence-ipl-auction.jpg') },
  { id: 'ramanujan', title: 'Srinivasa Ramanujan Mathematical Competition (State Level)', issuer: 'Indian Society for Technical Education, Tamil Nadu Section', date: '14–15 Feb 2026', image: cert('iste-ramanujan-competition.jpg'), link: cert('iste-ramanujan-competition.jpg') },
  { id: 'autocad', title: 'AutoCAD — Essential (40 hours)', issuer: 'CADD Centre Training Services, Salem', date: '04 Jan 2026 – 26 Apr 2026', image: cert('autocad-cadd-centre.jpg'), link: cert('autocad-cadd-centre.pdf') },
  { id: 'nptel', title: 'Technical English for Engineers (Elite)', issuer: 'NPTEL, IIT Madras — 8-week course', date: 'Aug – Oct 2024', image: cert('nptel-technical-english.jpg'), link: cert('nptel-technical-english.pdf') },
  { id: 'mental-health', title: 'World Mental Health Day Short Film Contest', issuer: 'Rotary Club of Salem Midtown', date: '14 Oct 2023', image: cert('world-mental-health-short-film.jpg'), link: cert('world-mental-health-short-film.jpg') },
];
