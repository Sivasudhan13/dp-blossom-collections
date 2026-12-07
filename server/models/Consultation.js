import mongoose from 'mongoose';

const consultationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    ceremonyType: { type: String, default: 'Muhurtham Bridal Jada' },
    eventDate: { type: String, default: '' },
    message: { type: String, default: '' },
    status: { type: String, default: 'Pending' },
  },
  { timestamps: true }
);

export default mongoose.model('Consultation', consultationSchema);
