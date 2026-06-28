import ProductGrid from '../components/shop/ProductGrid';

export default function Shop() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary to-primary-dark py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Merchandise Shop</h1>
            <p className="text-white/80 text-lg">
              Rep the club on and off the court. Every purchase supports our charity mission.
            </p>
          </div>
        </div>
      </section>
      <ProductGrid />
    </>
  );
}
