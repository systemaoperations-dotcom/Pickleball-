import HeroSection from '../components/home/HeroSection';
import ClubIntro from '../components/home/ClubIntro';
import UpcomingEvents from '../components/home/UpcomingEvents';
import FeaturedVideos from '../components/home/FeaturedVideos';
import NewsUpdates from '../components/home/NewsUpdates';
import MembershipCTA from '../components/home/MembershipCTA';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ClubIntro />
      <UpcomingEvents />
      <FeaturedVideos />
      <NewsUpdates />
      <MembershipCTA />
    </>
  );
}
