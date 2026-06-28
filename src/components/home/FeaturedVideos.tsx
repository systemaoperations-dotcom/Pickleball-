import SectionTitle from '../ui/SectionTitle';

export default function FeaturedVideos() {
  return (
    <section className="py-20 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Club Highlights"
          subtitle="Watch the energy, the rallies, and the community moments that make PicklePal special."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Video 1 */}
          <div className="rounded-xl overflow-hidden bg-surface shadow-sm border border-border">
            <div className="aspect-video bg-gray-200 flex items-center justify-center relative group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <svg className="w-6 h-6 text-primary ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="absolute bottom-3 left-3 text-white text-sm font-medium">Summer Slam Highlights</span>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-text text-sm">2024 Summer Slam Highlights</h4>
              <p className="text-text-muted text-xs mt-1">Relive the best moments from our biggest tournament.</p>
            </div>
          </div>

          {/* Video 2 */}
          <div className="rounded-xl overflow-hidden bg-surface shadow-sm border border-border">
            <div className="aspect-video bg-gray-200 flex items-center justify-center relative group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <svg className="w-6 h-6 text-primary ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="absolute bottom-3 left-3 text-white text-sm font-medium">Beginner&apos;s Guide</span>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-text text-sm">Beginner&apos;s Guide to Pickleball</h4>
              <p className="text-text-muted text-xs mt-1">Learn the basics with our head coach David Park.</p>
            </div>
          </div>

          {/* Video 3 */}
          <div className="rounded-xl overflow-hidden bg-surface shadow-sm border border-border">
            <div className="aspect-video bg-gray-200 flex items-center justify-center relative group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                <svg className="w-6 h-6 text-primary ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="absolute bottom-3 left-3 text-white text-sm font-medium">Charity Impact</span>
            </div>
            <div className="p-4">
              <h4 className="font-semibold text-text text-sm">Charity Impact Report 2024</h4>
              <p className="text-text-muted text-xs mt-1">See how your participation helps our community.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
