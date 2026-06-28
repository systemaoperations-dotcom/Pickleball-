export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: 'tournament' | 'social' | 'community' | 'training';
}

export interface GalleryVideo {
  id: string;
  title: string;
  embedUrl: string;
  description: string;
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'gallery-1',
    src: '/images/gallery/pickleball-action-1.jpg',
    alt: 'Players competing in a doubles match during Summer Slam tournament',
    width: 1200,
    height: 800,
    category: 'tournament',
  },
  {
    id: 'gallery-2',
    src: '/images/gallery/pickleball-action-2.jpg',
    alt: 'Community gathering after a tournament match',
    width: 1200,
    height: 800,
    category: 'social',
  },
  {
    id: 'gallery-3',
    src: '/images/gallery/pickleball-action-3.jpg',
    alt: 'Beginner clinic session with coach',
    width: 1200,
    height: 800,
    category: 'training',
  },
  {
    id: 'gallery-4',
    src: '/images/gallery/pickleball-action-4.jpg',
    alt: 'Charity fundraiser event with club members',
    width: 1200,
    height: 800,
    category: 'community',
  },
  {
    id: 'gallery-5',
    src: '/images/gallery/pickleball-action-5.jpg',
    alt: 'Night tournament under lights at community courts',
    width: 1200,
    height: 800,
    category: 'tournament',
  },
  {
    id: 'gallery-6',
    src: '/images/gallery/pickleball-action-6.jpg',
    alt: 'Club group photo at annual picnic',
    width: 1200,
    height: 800,
    category: 'social',
  },
  {
    id: 'gallery-7',
    src: '/images/gallery/pickleball-action-7.jpg',
    alt: 'Youth pickleball clinic participants',
    width: 1200,
    height: 800,
    category: 'community',
  },
  {
    id: 'gallery-8',
    src: '/images/gallery/pickleball-action-8.jpg',
    alt: 'Award ceremony after tournament finals',
    width: 1200,
    height: 800,
    category: 'tournament',
  },
  {
    id: 'gallery-9',
    src: '/images/gallery/pickleball-action-9.jpg',
    alt: 'Volunteers setting up for a charity event',
    width: 1200,
    height: 800,
    category: 'community',
  },
  {
    id: 'gallery-10',
    src: '/images/gallery/pickleball-action-10.jpg',
    alt: 'Social mixer event with music and food',
    width: 1200,
    height: 800,
    category: 'social',
  },
  {
    id: 'gallery-11',
    src: '/images/gallery/pickleball-action-11.jpg',
    alt: 'Advanced training session with drills',
    width: 1200,
    height: 800,
    category: 'training',
  },
  {
    id: 'gallery-12',
    src: '/images/gallery/pickleball-action-12.jpg',
    alt: 'Club members celebrating after a successful charity drive',
    width: 1200,
    height: 800,
    category: 'community',
  },
];

export const galleryVideos: GalleryVideo[] = [
  {
    id: 'video-1',
    title: '2024 Summer Slam Highlights',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Relive the best moments from our biggest tournament of the year.',
  },
  {
    id: 'video-2',
    title: 'Beginner\'s Guide to Pickleball',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'Learn the basics with our head coach David Park.',
  },
  {
    id: 'video-3',
    title: 'Charity Impact Report 2024',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    description: 'See how your participation helps our community.',
  },
];
