import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    subtitle: { type: String, default: '' },
    category: {
      type: String,
      required: true,
      enum: [
        'Bridal Jhumka',
        'Kemp Hairpins',
        'Pearl Veni',
        'Kasu Blossom',
        'Curated Sets',
      ],
    },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    description: { type: String, required: true },
    craftStory: { type: String, default: '' },
    materials: [{ type: String }],
    dimensions: { type: String, default: '' },
    occasion: { type: String, default: 'Bridal & Muhurtham' },
    image: { type: String, required: true },
    gallery: [{ type: String }],
    badge: { type: String, default: '' },
    inStock: { type: Boolean, default: true },
    rating: { type: Number, default: 4.9 },
    reviewsCount: { type: Number, default: 24 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Product', productSchema);
