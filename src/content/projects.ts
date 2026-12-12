export type Project = {
  title: string;
  role: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  githubUrl?: string;
  liveUrl?: string;
  tech: string[];
  objectives: string;
  projectType: string;
  /** Placeholder entries stay in the data but are hidden from the UI. */
  hidden?: boolean;
};

export const projectsData: Project[] = [
  {
    title: 'Schedura',
    role: 'Lead Frontend Developer',
    description:
      'A feature-rich, responsive web application for appointment booking and scheduling, designed with a clean and intuitive interface. The platform allows users to easily view available slots, book appointments through a calendar-based system, and manage their schedules effortlessly.',
    imageUrl: '/projects/web/schedura/cover.jpg',
    imageHint: 'scheduling app',
    githubUrl: '#',
    liveUrl: 'https://schedura-new.vercel.app/',
    tech: ['ReactJS', 'Node.js', 'MongoDB', 'TailwindCSS'],
    objectives: 'Increase online sales and improve user experience for a retail client.',
    projectType: 'e-commerce implementation',
  },
  {
    title: 'Railमित्र',
    role: 'Core Developer',
    description:
      'Railमित्र is a conceptual web application I built to simplify access to reliable train information in India. What began as a learning project soon grew into a complete platform, showcasing my ability to design user-friendly, impactful solutions. While it remains a project, Railमित्र reflects my passion for technology, problem-solving, and building tools that addresses real-world challenges.',
    imageUrl: '/projects/web/rail-mitra/cover.jpg',
    imageHint: 'train app',
    githubUrl: 'https://github.com/sanskar-srm/RailMitra',
    liveUrl: '#',
    tech: ['ReactJS', 'TypeScript', 'TailwindCSS', 'Node.js', 'Express.js', 'Firebase', 'IR APIs'],
    objectives: 'Grow the contributor community and increase library adoption by developers.',
    projectType: 'open-source project',
  },
  {
    title: 'BiasGuard',
    role: 'Hybrid Developer',
    description:
      'BiasGuard is a conceptual hackathon project I built to promote equity and inclusivity in workplaces. What started as an experimental idea during a hackathon quickly evolved into a platform that scans job postings, workplace communication, and conversations for bias, providing actionable alternatives. While it remains a project, BiasGuard reflects my drive to leverage technology for creating fair, respectful, and impactful work environments.',
    imageUrl: '/projects/web/biasguard/cover.jpg',
    imageHint: 'data dashboard',
    githubUrl: '#',
    liveUrl: '#',
    tech: [
      'ReactJS',
      'TypeScript',
      'TailwindCSS',
      'Node.js',
      'Express.js',
      'Firebase',
      'Gemini API',
      'Machine Learning',
    ],
    objectives: 'Provide actionable insights to the marketing team to optimize ad spend and strategy.',
    projectType: 'marketing site',
  },
  {
    title: 'Uploading Soon',
    role: 'Solo Developer',
    description: 'uploading soon',
    imageUrl: 'https://picsum.photos/seed/4/600/400',
    imageHint: 'portfolio website',
    githubUrl: '#',
    liveUrl: '#',
    tech: ['HTML', 'CSS', 'JavaScript'],
    objectives: 'Learn web development fundamentals.',
    projectType: 'personal project',
    hidden: true,
  },
];

export const projects = projectsData.filter(p => !p.hidden);

/** A link of '#' means "not available" in the original data. */
export const realLink = (url?: string) => (url && url !== '#' ? url : undefined);

/* ── App Dev ─────────────────────────────────────────────────────── */

export type AppProject = {
  title: string;
  role: string;
  tagline: string;
  description: string;
  icon: string;
  githubUrl?: string;
  platforms: string[];
  tech: string[];
  /** Each screenshot is paired with the feature it demonstrates. */
  screens: {src: string; title: string; caption: string}[];
};

export const appProjects: AppProject[] = [
  {
    title: 'Hopeloop',
    role: 'Mobile Developer',
    tagline: 'An offline-first emergency companion.',
    description:
      'Hopeloop keeps people informed and connected when networks fail — live location with local disaster alerts, Bluetooth peer-to-peer messaging with nearby devices, and an AI guide that works without a signal.',
    icon: '/projects/mobile/hopeloop/icon.png',
    githubUrl: 'https://github.com/sanskar-srm/Hopeloop',
    platforms: ['Android', 'iOS'],
    tech: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'NativeWind', 'Reanimated', 'BLE', 'Expo Location'],
    screens: [
      {
        src: '/projects/mobile/hopeloop/screenshots/live-dashboard.jpeg',
        title: 'Live dashboard',
        caption: 'GPS location with nearby seismic (USGS) and harsh-weather (Open-Meteo) alerts.',
      },
      {
        src: '/projects/mobile/hopeloop/screenshots/p2p-radar.jpeg',
        title: 'P2P radar',
        caption: 'Discovers nearby devices over Bluetooth to message with no internet at all.',
      },
      {
        src: '/projects/mobile/hopeloop/screenshots/asha-offline-ai.jpeg',
        title: 'Asha — offline AI',
        caption: 'Step-by-step emergency guidance for water, fire, bleeding and more — offline.',
      },
    ],
  },
  {
    title: 'VERGE 2026',
    role: 'Mobile Developer',
    tagline: 'An event companion for VERGE 2026.',
    description:
      'VERGE 2026 brings the event countdown, day-by-day schedule, and GPS campus map into one app. Attendees can see when sessions start, find where they’re happening, and access event contacts and team information.',
    icon: '/projects/mobile/verge-2026/icon.png',
    platforms: ['Android'],
    tech: [],
    screens: [
      {
        src: '/projects/mobile/verge-2026/screenshots/event-home.jpg',
        title: 'Event home',
        caption: 'See the countdown and jump straight to events, the schedule, or the campus map.',
      },
      {
        src: '/projects/mobile/verge-2026/screenshots/event-schedule.jpg',
        title: 'Daily schedule',
        caption: 'Browse the agenda by day, with start times and venues for each session.',
      },
      {
        src: '/projects/mobile/verge-2026/screenshots/campus-map.jpg',
        title: 'Campus map',
        caption: 'Find venues and services on the campus map, with GPS and shortcuts to key destinations.',
      },
      {
        src: '/projects/mobile/verge-2026/screenshots/event-menu.jpg',
        title: 'Event menu',
        caption: 'Find event information, sponsors, contacts, and the VERGE team.',
      },
    ],
  },
  {
    title: 'Faculty Flow',
    role: 'Mobile Developer',
    tagline: 'Task planning and reminders for university faculty.',
    description:
      'I built Faculty Flow to help my university’s faculty and Head of Computer Science and Engineering organize their tasks and get reminders for upcoming work and meetings. It’s a small thank-you to my teachers and the CSE department head for their guidance and support.',
    icon: '/projects/mobile/faculty-flow/icon.png',
    platforms: ['Android'],
    tech: [],
    screens: [
      {
        src: '/projects/mobile/faculty-flow/screenshots/1.jpg',
        title: 'Today',
        caption: 'See what’s due today and how many tasks are left.',
      },
      {
        src: '/projects/mobile/faculty-flow/screenshots/2.jpg',
        title: 'Calendar',
        caption: 'Browse upcoming dates and add tasks to your schedule.',
      },
      {
        src: '/projects/mobile/faculty-flow/screenshots/3.jpg',
        title: 'Task list',
        caption: 'See active and completed tasks, check priorities, and export your list to Excel.',
      },
      {
        src: '/projects/mobile/faculty-flow/screenshots/4.jpg',
        title: 'Reminder settings',
        caption: 'Choose a standard notification or an alarm alert for upcoming tasks and meetings.',
      },
    ],
  },
];
