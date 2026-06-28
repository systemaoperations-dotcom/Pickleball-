import ContactForm from '../components/contact/ContactForm';
import ClubDetails from '../components/contact/ClubDetails';
import MembershipInfo from '../components/contact/MembershipInfo';

export default function Contact() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact & Join Us</h1>
            <p className="text-white/80 text-lg">
              Get in touch, find us on the map, or become a member today.
            </p>
          </div>
        </div>
      </section>
      <ContactForm />
      <ClubDetails />
      <MembershipInfo />
    </>
  );
}
