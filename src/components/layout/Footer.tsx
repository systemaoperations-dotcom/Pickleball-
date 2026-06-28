import SocialLinks from '../ui/SocialLinks';
import Button from '../ui/Button';

const footerLinks = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Tournaments', href: '/tournaments' },
      { label: 'Gallery', href: '/gallery' },
      { label: 'Shop', href: '/shop' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Get Involved',
    links: [
      { label: 'Membership', href: '/contact' },
      { label: 'Volunteer', href: '/contact' },
      { label: 'Sponsorship', href: '/contact' },
      { label: 'Donate', href: '/contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Rules & Guidelines', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Beginner Guide', href: '#' },
      { label: 'Court Locations', href: '#' },
    ],
  },
];

export default function Footer() {
  const handleNav = (href: string) => {
    window.location.hash = href;
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                P
              </div>
              <span className="font-heading font-bold text-xl text-white">Pickle<span className="text-primary">Pal</span></span>
            </div>
            <p className="text-gray-400 mb-6 max-w-sm leading-relaxed">
              A community-driven charity pickleball club dedicated to bringing people together through sport while making a positive impact in our community.
            </p>
            <SocialLinks />
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h3 className="font-heading font-semibold text-white mb-4">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleNav(link.href)}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter signup */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="max-w-xl">
            <h3 className="font-heading font-semibold text-white mb-2">Stay Connected</h3>
            <p className="text-sm text-gray-400 mb-4">Get the latest tournament dates, news, and club updates.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
              />
              <Button type="submit" size="md">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} PicklePal Pickleball Club. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
