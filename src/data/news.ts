export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  content?: string;
  image: string;
  category: 'news' | 'event' | 'update';
}

export const newsItems: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Summer Slam Raises Over $20,000 for Youth Sports',
    date: 'June 15, 2025',
    excerpt: 'Our annual Summer Slam tournament was our most successful yet, with record participation and donations.',
    image: '/images/gallery/pickleball-action-1.jpg',
    category: 'news',
  },
  {
    id: 'news-2',
    title: 'New Pickleball Courts Opening at Riverside Park',
    date: 'May 28, 2025',
    excerpt: 'We\'re thrilled to announce four new dedicated pickleball courts opening next month.',
    image: '/images/gallery/pickleball-action-5.jpg',
    category: 'update',
  },
  {
    id: 'news-3',
    title: 'Free Beginner Clinics Every Saturday in July',
    date: 'May 20, 2025',
    excerpt: 'Join us for free beginner pickleball clinics every Saturday morning. All equipment provided!',
    image: '/images/gallery/pickleball-action-3.jpg',
    category: 'event',
  },
  {
    id: 'news-4',
    title: 'Club Member Spotlight: Elena\'s 100th Tournament',
    date: 'May 12, 2025',
    excerpt: 'Congratulations to Elena Rodriguez on playing her 100th tournament with PicklePal!',
    image: '/images/gallery/pickleball-action-4.jpg',
    category: 'news',
  },
  {
    id: 'news-5',
    title: 'Call for Volunteers: Charity Classic Committee',
    date: 'May 5, 2025',
    excerpt: 'We\'re looking for volunteers to help organize our biggest event of the year.',
    image: '/images/gallery/pickleball-action-9.jpg',
    category: 'update',
  },
  {
    id: 'news-6',
    title: 'Holiday Social & Fundraiser — Save the Date!',
    date: 'April 28, 2025',
    excerpt: 'Mark your calendars for our annual Holiday Social and Charity Fundraiser on December 20th.',
    image: '/images/gallery/pickleball-action-6.jpg',
    category: 'event',
  },
];
