import { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Eye, ShoppingBag, Star, Sparkles } from 'lucide-react';

const CATEGORIES = [
  'All',
  'Bridal Jhumka',
  'Kasu Blossom',
  'Kemp Hairpins',
  'Pearl Veni',
  'Curated Sets',
];

function TiltProductCard({ product, onQuickView, onAddToCart, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), {
    stiffness: 200,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="group"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="sheen-card rounded-3xl bg-[#F2EAE0]/70 border border-[#C99E48]/25 hover:border-[#C99E48]/70 transition-colors duration-300 shadow-[0_12px_40px_rgba(22,18,16,0.06)] hover:shadow-[0_24px_60px_rgba(22,18,16,0.14)] overflow-hidden flex flex-col h-full"
      >
        {/* Image Frame */}
        <div
          onClick={() => onQuickView(product)}
          data-cursor="VIEW"
          className="relative aspect-[4/4.3] overflow-hidden bg-[#161210] cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161210]/65 via-transparent to-transparent opacity-80" />

          {/* Badges */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            {product.badge && (
              <span className="px-3 py-1 rounded-full bg-[#161210]/85 backdrop-blur-md border border-[#C99E48]/50 text-[10px] uppercase tracking-[0.2em] text-[#E6C67A] font-medium">
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="px-2.5 py-1 rounded-full bg-[#8B1E32] text-white text-[10px] font-semibold tracking-wider">
                -{discount}%
              </span>
            )}
          </div>

          {/* Hover Quick Actions */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              className="flex-1 py-2.5 px-4 rounded-full bg-[#FAF7F2]/95 text-[#161210] text-[11px] uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-1.5 hover:bg-[#E6C67A] transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              Quick View
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart(product);
              }}
              className="py-2.5 px-4 rounded-full bg-[#8B1E32] text-white text-[11px] uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-1.5 hover:bg-[#6E1525] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 flex flex-col flex-1 justify-between bg-[#FAF7F2]">
          <div>
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#8B1E32] font-semibold">
              <span>{product.category}</span>
              <span className="inline-flex items-center gap-1 text-[#1A1512]/70">
                <Star className="w-3 h-3 fill-[#C99E48] text-[#C99E48]" />
                {product.rating?.toFixed(1) || '4.9'}
              </span>
            </div>

            <h3
              onClick={() => onQuickView(product)}
              className="font-serif text-2xl font-medium text-[#161210] mt-2 leading-snug cursor-pointer hover:text-[#8B1E32] transition-colors"
            >
              {product.name}
            </h3>

            <p className="text-xs text-[#6B5E55] mt-1.5 line-clamp-2 leading-relaxed">
              {product.subtitle || product.description}
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-[#1A1512]/10 flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-2xl font-semibold text-[#161210]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#6B5E55] line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8B1E32] hover:text-[#161210] transition-colors cursor-pointer"
            >
              + Add to Bag
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function CollectionSection({
  products,
  loading,
  onQuickView,
  onAddToCart,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section id="collection" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#8B1E32] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#C99E48]" />
              Curated Bridal Archive
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#161210] mt-2">
              The <span className="italic">Blossom</span> Collection
            </h2>
          </div>

          {/* Animated Shared-Element Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#FAF7F2]' : 'text-[#4A3F38] hover:text-[#161210]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeCategoryPill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#161210] -z-10"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-3xl h-[460px] bg-[#F2EAE0] animate-pulse border border-[#C99E48]/20"
              />
            ))}
          </div>
        ) : (
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, idx) => (
                <TiltProductCard
                  key={product._id || product.slug}
                  product={product}
                  index={idx}
                  onQuickView={onQuickView}
                  onAddToCart={onAddToCart}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
