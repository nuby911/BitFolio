import mongoose, { Schema, Document } from 'mongoose';

export interface IPortfolio extends Document {
  user_id: mongoose.Types.ObjectId;
  full_name: string;
  title: string;
  bio: string;
  avatar_url: string;
  skills: string[];
  educations: { institution: string; major: string; period: string }[];
  projects: {
    project_name: string;
    description: string;
    image_url: string;
    project_url: string;
    is_deleted: boolean;
  }[];
  selected_theme: '8bit-retro' | 'cyberpunk-city';
  created_at: Date;
  contact_email?: string;
  contact_phone?: string;
  socials?: { platform: string; url: string; label?: string }[];
}

const PortfolioSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  full_name: { type: String, required: true },
  title: String,
  bio: String,
  avatar_url: String,
  skills: [String],
  educations: [{ institution: String, major: String, period: String }],
  projects: [{
    project_name: String,
    description: String,
    image_url: String,
    project_url: String,
    is_deleted: { type: Boolean, default: false }
  }],
  selected_theme: { type: String, enum: ['8bit-retro', 'cyberpunk-city'], default: '8bit-retro' },
  created_at: { type: Date, default: Date.now },
  contact_email: String,
  contact_phone: String,
  socials: [{ platform: String, url: String, label: String }]
});

export default mongoose.models.Portfolio || mongoose.model<IPortfolio>('Portfolio', PortfolioSchema);
