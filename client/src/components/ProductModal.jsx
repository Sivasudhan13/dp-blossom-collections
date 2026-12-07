import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Check, Sparkles, Ruler } from 'lucide-react';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [activeImage, setActiveImage] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImage(product.image);
      setAdded(false);
    }
  }, [product]);

  if (!product) return null;

  const gallery = product.gallery?.length ? product.gallery : [product.image];

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[80] bg-[#161210]/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          key="modal-card"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl rounded-3xl bg-[#FAF7F2] border border-[#C99E48]/40 shadow-[0_32px_90px_rgba(0,0,0,0.4)] overflow-hidden grid md:grid-cols-12"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FAF7F2]/90 border border-[#1A1512]/15 flex items-center justify-center text-[#161210] hover:bg-[#161210] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Gallery */}
          <div className="md:col-span-6 bg-[#161210] p-5 flex flex-col justify-between">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/4.2] bg-[#241C18]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={activeImage}
                  alt={product.name}
                  initial={{ opacity: 0.4, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3 mt-4">
                {gallery.map((img) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImage === img
                        ? 'border-[#E6C67A] scale-105'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Info */}
          <div className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#8B1E32] font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#C99E48]" />
                {product.category}
              </span>

              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#161210] mt-2 leading-tight">
                {product.name}
              </h3>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-serif text-3xl font-semibold text-[#161210]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#6B5E55] line-through">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
              </div>

              <p className="mt-5 text-sm text-[#4A3F38] leading-relaxed">
                {product.description}
              </p>

              {product.craftStory && (
                <p className="mt-3 text-xs italic text-[#6B5E55] border-l-2 border-[#C99E48] pl-3">
                  {product.craftStory}
                </p>
              )}

              {product.materials?.length > 0 && (
                <div className="mt-5">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#6B5E55] font-semibold">
                    Artisanal Materials
                  </span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {product.materials.map((mat) => (
                      <span
                        key={mat}
                        className="px-3 py-1 rounded-full bg-[#F2EAE0] border border-[#C99E48]/30 text-[11px] text-[#1A1512]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {product.dimensions && (
                <div className="mt-4 flex items-center gap-2 text-xs text-[#4A3F38]">
                  <Ruler className="w-4 h-4 text-[#C99E48]" />
                  <span>{product.dimensions}</span>
                </div>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-[#1A1512]/10">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={handleAdd}
                className={`w-full py-4 rounded-full text-xs uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  added
                    ? 'bg-[#1B4D3E] text-white'
                    : 'bg-[#161210] text-[#FAF7F2] hover:bg-[#8B1E32]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" /> Added to Your Bridal Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#E6C67A]" /> Add to Bridal Bag
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
