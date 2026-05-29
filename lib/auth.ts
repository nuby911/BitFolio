import jwt from 'jsonwebtoken';

export interface JWTPayload {
  userId: string;
  username: string;
  email: string;
}

const JWT_SECRET = process.env.JWT_SECRET || 'bitfolio_super_secret_key_2024';

export function signToken(payload: JWTPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): JWTPayload | null {
  try {
    let cleanToken = token;
    // Handle "Bearer <token>"
    if (token.startsWith('Bearer ')) {
      cleanToken = token.slice(7);
    }
    
    return jwt.verify(cleanToken, JWT_SECRET) as JWTPayload;
  } catch (e) {
    return null;
  }
}
