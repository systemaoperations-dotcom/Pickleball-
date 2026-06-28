import { galleryVideos } from '../../data/gallery';

export default function VideoSection() {
  return (
    <section className="py-20 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Video Highlights</h2>
          <p className="text-text-muted max-w-xl mx-auto">
            Watch tournament highlights, tutorials, and community stories from PicklePal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryVideos.map((video) => (
            <div key={video.id} className="bg-surface rounded-xl border border-border overflow-hidden shadow-sm">
              <div className="aspect-video bg-gray-800 relative group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-text mb-2">{video.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
