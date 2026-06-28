import ImageGallery from '../components/gallery/ImageGallery';
import VideoSection from '../components/gallery/VideoSection';

export default function Gallery() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Gallery</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Relive the best moments from the courts and beyond.
          </p>
        </div>
      </section>
      <ImageGallery />
      <VideoSection />
    </>
  );
}
