export interface Tournament {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  type: 'upcoming' | 'past';
  registrationUrl?: string;
  results?: TournamentResult[];
}

export interface TournamentResult {
  division: string;
  gold: string;
  silver: string;
  bronze: string;
}

export const tournaments: Tournament[] = [
  {
    id: 'summer-slam-2025',
    name: 'Summer Slam Charity Classic',
    date: 'August 16-17, 2025',
    location: 'Riverside Sports Complex',
    description: 'Our biggest charity tournament of the year! All proceeds benefit local youth sports programs. Open to all skill levels.',
    type: 'upcoming',
    registrationUrl: '#',
  },
  {
    id: 'fall-classic-2025',
    name: 'Fall Classic Doubles Tournament',
    date: 'October 4-5, 2025',
    location: 'PicklePal Community Courts',
    description: 'Mixed and mens/womens doubles tournament with beginner, intermediate, and advanced divisions.',
    type: 'upcoming',
    registrationUrl: '#',
  },
  {
    id: 'winter-championship-2025',
    name: 'Winter Indoor Championship',
    date: 'December 13-14, 2025',
    location: 'Metro Indoor Sports Center',
    description: 'Year-end championship tournament. Prize pool and charity auction. Registration opens November 1st.',
    type: 'upcoming',
    registrationUrl: '#',
  },
  {
    id: 'spring-open-2025',
    name: 'Spring Open 2025',
    date: 'April 12-13, 2025',
    location: 'PicklePal Community Courts',
    description: 'A fantastic spring tournament with record participation. Funds raised supported local food banks.',
    type: 'past',
    results: [
      { division: 'Men\'s Doubles (Advanced)', gold: 'Tom Bradley / Steve Kim', silver: 'Ryan O\'Brien / Mike Liu', bronze: 'Chris Davis / Alex Turner' },
      { division: 'Women\'s Doubles (Advanced)', gold: 'Lisa Chang / Maria Santos', silver: 'Jennifer Walsh / Kate Miller', bronze: 'Rachel Green / Tina Park' },
      { division: 'Mixed Doubles', gold: 'Elena Ruiz / David Moss', silver: 'Amy Chen / James Foster', bronze: 'Nina Patel / Mark Thompson' },
      { division: 'Men\'s Doubles (Intermediate)', gold: 'Andy Moore / Pete Harris', silver: 'John Carter / Ben Lee', bronze: 'Derek Smith / Ian Wu' },
      { division: 'Women\'s Doubles (Intermediate)', gold: 'Susan Park / Julie Adams', silver: 'Megan Taylor / Laura Kim', bronze: 'Grace Ho / Pam Baker' },
      { division: 'Beginner Division', gold: 'New Team A', silver: 'Rising Stars', bronze: 'First Timers' },
    ],
  },
  {
    id: 'winter-charity-2024',
    name: 'Winter Charity Cup 2024',
    date: 'December 7-8, 2024',
    location: 'Metro Indoor Sports Center',
    description: 'Our annual charity cup raised over $15,000 for children\'s hospitals. Thank you to all participants!',
    type: 'past',
    results: [
      { division: 'Men\'s Doubles', gold: 'Kevin Zhao / Dan Martin', silver: 'Jake Wilson / Eric Tran', bronze: 'Phil Knight / Ryan Moore' },
      { division: 'Women\'s Doubles', gold: 'Hannah Kim / Sophia Lee', silver: 'Olivia Brown / Emma Davis', bronze: 'Mia Garcia / Zoe Chen' },
      { division: 'Mixed Doubles', gold: 'Catherine Park / Ben Walsh', silver: 'Diana Ross / Tom Li', bronze: 'Alice Wang / Sam Jones' },
    ],
  },
  {
    id: 'fall-classic-2024',
    name: 'Fall Classic 2024',
    date: 'October 5-6, 2024',
    location: 'Riverside Sports Complex',
    description: 'A record-breaking tournament with 128 pairs competing. Over $10,000 raised for local youth programs.',
    type: 'past',
    results: [
      { division: 'Men\'s Doubles', gold: 'Chris Miller / Jason Park', silver: 'Mike Johnson / Dave Kim', bronze: 'Tom Wu / Steve Lee' },
      { division: 'Women\'s Doubles', gold: 'Amy Foster / Kelly Chen', silver: 'Rachel Kim / Sarah Park', bronze: 'Emily Brown / Jessica Liu' },
      { division: 'Mixed Doubles', gold: 'Lisa Wang / Mark Davis', silver: 'Jenny Park / Tom Kim', bronze: 'Anna Smith / John Doe' },
    ],
  },
];

export const playerRankings = [
  { rank: 1, name: 'Sarah Chen', rating: 4.8, matchesPlayed: 24, winRate: '92%' },
  { rank: 2, name: 'Tom Bradley', rating: 4.7, matchesPlayed: 22, winRate: '89%' },
  { rank: 3, name: 'Lisa Chang', rating: 4.6, matchesPlayed: 20, winRate: '87%' },
  { rank: 4, name: 'David Park', rating: 4.5, matchesPlayed: 19, winRate: '85%' },
  { rank: 5, name: 'Marcus Johnson', rating: 4.4, matchesPlayed: 21, winRate: '83%' },
  { rank: 6, name: 'Elena Rodriguez', rating: 4.3, matchesPlayed: 18, winRate: '81%' },
  { rank: 7, name: 'Steve Kim', rating: 4.2, matchesPlayed: 20, winRate: '78%' },
  { rank: 8, name: 'Maria Santos', rating: 4.1, matchesPlayed: 17, winRate: '76%' },
  { rank: 9, name: 'James Wilson', rating: 4.0, matchesPlayed: 16, winRate: '74%' },
  { rank: 10, name: 'Amika Patel', rating: 3.9, matchesPlayed: 15, winRate: '72%' },
];
