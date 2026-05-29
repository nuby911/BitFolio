import fs from 'fs';
import path from 'path';

export interface User {
  _id: string;
  username: string;
  email: string;
  password_hash: string;
  created_at: string;
}

export interface Education {
  institution: string;
  major: string;
  period: string;
}

export interface Project {
  _id: string;
  project_name: string;
  description: string;
  image_url: string;
  project_url: string;
  is_deleted: boolean;
}

export interface SocialLink {
  platform: 'instagram' | 'twitter' | 'facebook' | 'github' | 'linkedin' | 'other';
  url: string;
  label?: string;
}

export interface Portfolio {
  _id: string;
  user_id: string;
  full_name: string;
  title: string;
  bio: string;
  avatar_url: string;
  skills: string[];
  educations: Education[];
  projects: Project[];
  selected_theme: '8bit-retro' | 'cyberpunk-city';
  created_at: string;
  contact_email?: string;
  contact_phone?: string;
  socials?: SocialLink[];
}

interface DBFile {
  users: User[];
  portfolios: Portfolio[];
}

const DB_PATH = path.join(process.cwd(), 'bitfolio_db.json');

// Helper to encrypt password (simple hash for mock purpose, but safe and deterministic)
export function hashPassword(password: string): string {
  // Simple deterministic hash matching salt criteria conceptually in TS
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return `hashed_${hash}`;
}

const DEFAULT_DB: DBFile = {
  users: [
    {
      _id: 'user_rubby_ian',
      username: 'rubby_ian',
      email: 'rubby@example.com',
      password_hash: hashPassword('password123'),
      created_at: '2026-05-28T00:00:00Z'
    }
  ],
  portfolios: [
    {
      _id: 'portfolio_rubby_ian',
      user_id: 'user_rubby_ian',
      full_name: 'Rubby Ibnu Anantara',
      title: 'Database & Network Specialist',
      bio: 'Mahasiswa Manajemen Informatika POLINELA (MI-4A). Senior Portfolio engine builder.',
      avatar_url: 'https://picsum.photos/seed/rubby/300/300',
      skills: ['SQL Advanced', 'Cisco Networking', 'Node.js API Development', 'Next.js Frontend'],
      educations: [
        {
          institution: 'Politeknik Negeri Lampung',
          major: 'Manajemen Informatika',
          period: '2024 - Sekarang'
        }
      ],
      projects: [
        {
          _id: 'proj_1',
          project_name: 'RE-AKSARA Project',
          description: 'Digitalisasi Aksara Lampung menggunakan web app interaktif dengan feedback visual instan.',
          image_url: 'https://picsum.photos/seed/reaksara/600/400',
          project_url: 'https://github.com/rubby/re-aksara',
          is_deleted: false
        },
        {
          _id: 'proj_2',
          project_name: 'Arteri Security Scanner',
          description: 'Network auditing tool for local hardware switches designed for students and educators.',
          image_url: 'https://picsum.photos/seed/arteri/600/400',
          project_url: 'https://github.com/rubby/arteri-scanner',
          is_deleted: false
        }
      ],
      selected_theme: 'cyberpunk-city',
      created_at: '2026-05-28T00:00:00Z',
      contact_email: 'rubby@example.com',
      contact_phone: '+6281234567890',
      socials: [
        { platform: 'github', url: 'https://github.com/rubby' },
        { platform: 'linkedin', url: 'https://linkedin.com/in/rubby' },
        { platform: 'instagram', url: 'https://instagram.com/rubby' }
      ]
    }
  ]
};

export function getDB(): DBFile {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf-8');
      return DEFAULT_DB;
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data) as DBFile;
  } catch (err) {
    console.error('Error reading JSON DB, fallback to default:', err);
    return DEFAULT_DB;
  }
}

export function saveDB(db: DBFile) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing JSON DB:', err);
  }
}
