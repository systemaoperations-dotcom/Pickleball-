import { useState } from 'react';
import { products, type Product } from '../../data/products';
import Button from '../ui/Button';
import Card from '../ui/Card';

function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <Card padding="sm" hover className="flex flex-col h-full">
      {/* Product image */}
      <div className="aspect-square rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center mb-4 overflow-hidden">
        <div className="text-center p-4">
          <svg className="w-12 h-12 mx-auto text-text-muted/20 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <span className="text-xs text-text-muted/50">{product.category}</span>
        </div>
      </div>

      {/* Details */}
      <div className="flex-1 flex flex-col px-1">
        <h3 className="font-bold text-text text-base mb-1">{product.name}</h3>
        <p className="text-text-muted text-sm leading-relaxed mb-3 flex-1 line-clamp-2">
          {product.description}
        </p>

        {product.sizes && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {product.sizes.map((size) => (
              <span key={size} className="text-xs px-2 py-0.5 bg-surface-alt border border-border rounded">
                {size}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-xl font-bold text-text">${product.price.toFixed(2)}</span>
          <Button
            size="sm"
            variant={added ? 'accent' : 'primary'}
            onClick={handleAddToCart}
          >
            {added ? (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Added!
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default function ProductGrid() {
  const featured = products.filter((p) => p.featured);
  const allProducts = products;

  return (
    <section className="py-20 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured products */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-text mb-2">Featured Gear</h2>
          <p className="text-text-muted mb-8">Our most popular club merchandise and equipment.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* All products */}
        <div>
          <h2 className="text-3xl font-bold text-text mb-2">All Merchandise</h2>
          <p className="text-text-muted mb-8">Show your PicklePal pride with our full collection.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Cart notice */}
        <div className="mt-12 p-6 bg-primary-light rounded-xl text-center">
          <p className="text-primary font-medium">
            🛒 This is a demo shop front. Payment integration is ready to connect — 
            add your Stripe or PayPal keys to go live.
          </p>
        </div>
      </div>
    </section>
  );
}
