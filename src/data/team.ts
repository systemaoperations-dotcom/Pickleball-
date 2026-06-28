export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    role: 'Founder & Director',
    bio: 'Former collegiate tennis player who fell in love with pickleball. Sarah founded PicklePal to combine her passion for the sport with community service.',
    image: '/images/team/sarah-chen.jpg',
  },
  {
    id: 'marcus-johnson',
    name: 'Marcus Johnson',
    role: 'Tournament Director',
    bio: 'With 15 years of event management experience, Marcus ensures every tournament runs smoothly and is a great experience for players of all levels.',
    image: '/images/team/marcus-johnson.jpg',
  },
  {
    id: 'elena-rodriguez',
    name: 'Elena Rodriguez',
    role: 'Community Outreach Lead',
    bio: 'Elena connects PicklePal with local charities and schools, building partnerships that amplify our community impact.',
    image: '/images/team/elena-rodriguez.jpg',
  },
  {
    id: 'david-park',
    name: 'David Park',
    role: 'Head Coach',
    bio: 'A certified pickleball instructor and former pro paddle player. David runs our clinics and helps players improve their game.',
    image: '/images/team/david-park.jpg',
  },
  {
    id: 'amika-patel',
    name: 'Amika Patel',
    role: 'Volunteer Coordinator',
    bio: 'Amika organizes our amazing team of volunteers, from court setup to charity event coordination.',
    image: '/images/team/amika-patel.jpg',
  },
  {
    id: 'james-wilson',
    name: 'James Wilson',
    role: 'Social Media & Design',
    bio: 'James captures the energy of our club through photography, video, and digital content that shares our story.',
    image: '/images/team/james-wilson.jpg',
  },
];
