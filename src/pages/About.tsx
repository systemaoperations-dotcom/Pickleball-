import ClubStory from '../components/about/ClubStory';
import MissionSection from '../components/about/MissionSection';
import TeamSection from '../components/about/TeamSection';
import ValuesSection from '../components/about/ValuesSection';
import CommunityImpact from '../components/about/CommunityImpact';

export default function About() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About PicklePal</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            The story, the mission, and the people behind our community.
          </p>
        </div>
      </section>
      <ClubStory />
      <MissionSection />
      <TeamSection />
      <ValuesSection />
      <CommunityImpact />
    </>
  );
}
