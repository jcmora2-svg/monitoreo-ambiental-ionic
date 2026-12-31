export type UserRole = 'admin' | 'operator' | 'viewer';

export interface UserCredentials {
  username: string;
  password: string;
  role: UserRole;
  fullName?: string;
}

export interface SessionData {
  token: string;
  username: string;
  role: UserRole;
  issuedAt: number;
}