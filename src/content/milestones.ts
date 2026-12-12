export type Milestone = {
  title: string;
  issuer: string;
  award?: string;
  url?: string;
  imageUrl?: string;
  hidden?: boolean;
};

export const hackathonData: Milestone[] = [
  {
    title: 'Global AI Buildathon 2025',
    issuer: 'Girls Leading Tech',
    award: 'Participation',
    imageUrl: '/certificates/hackathons/global-ai-buildathon-2025.jpg',
  },
  {
    title: 'Ctrl + Space Hackathon',
    issuer: 'NST ADYPU X LNMIIT JAIPUR',
    award: 'Qualified for Phase 2',
    url: '#',
  },
  {title: 'Uploading Soon', issuer: '', award: '', url: '#', hidden: true},
  {title: 'Uploading Soon', issuer: '', award: '', url: '#', hidden: true},
];

export const bootcampData: Milestone[] = [
  {
    title: 'Solution Architecture Job Simulation',
    issuer: 'Amazon Web Services',
    url: '#',
    imageUrl: '/certificates/bootcamps/aws-solution-architecture.jpg',
  },
];

export const coursesData: Milestone[] = [
  {title: 'OCI AI Foundations Associate', issuer: 'Oracle', url: '#', imageUrl: '/certificates/courses/oracle-oci-ai-foundations.jpg'},
  {title: 'Advanced React JS Frontend', issuer: 'Udemy', url: '#', imageUrl: '/certificates/courses/advanced-react-frontend.jpg'},
  {title: 'Web Development', issuer: 'Udemy', url: '#', imageUrl: '/certificates/courses/web-development.jpg'},
];

const visible = (list: Milestone[]) => list.filter(m => !m.hidden);

export const milestoneGroups = [
  {key: 'hackathons', label: 'Hackathons', items: visible(hackathonData)},
  {key: 'bootcamps', label: 'Bootcamps & Events', items: visible(bootcampData)},
  {key: 'courses', label: 'Courses', items: visible(coursesData)},
];
