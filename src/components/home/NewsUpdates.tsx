import { newsItems } from '../../data/news';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';

export default function NewsUpdates() {
  const latest = newsItems.slice(0, 3);
  const handleNav = (href: string) => { window.location.hash = href; };

  const categoryStyles: Record<string, string> = {
    news: 'bg-primary-light text-primary',
    event: 'bg-secondary-light text-secondary-dark',
    update: 'bg-accent-light text-accent-dark',
  };

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Latest News & Updates"
          subtitle="Stay up to date with everything happening at PicklePal."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {latest.map((item) => (
            <article key={item.id} className="bg-surface rounded-xl border border-border overflow-hidden hover:shadow-md transition-shadow">
              <div className="aspect-[16/9] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <svg className="w-10 h-10 text-text-muted/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryStyles[item.category]}`}>
                    {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                  </span>
                  <span className="text-xs text-text-muted">{item.date}</span>
                </div>
                <h3 className="font-bold text-text mb-2 line-clamp-2">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed line-clamp-2">{item.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
