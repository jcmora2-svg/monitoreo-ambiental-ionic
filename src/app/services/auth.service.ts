import { Injectable } from '@angular/core';
import { MOCK_USERS } from '../models/mock-users.data';
import { SessionData, UserRole } from '../models/user.model';

const SESSION_STORAGE_KEY = 'weather_app_session_token';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  login(usuario: string, clave: string): boolean {
    const cleanUser = (usuario ?? '').trim();
    const cleanPass = (clave ?? '').trim();

    if (!cleanUser || !cleanPass) {
      return false;
    }

    const found = MOCK_USERS.find(
      (u) => u.username === cleanUser && u.password === cleanPass
    );

    if (!found) {
      return false;
    }

    const payload: SessionData = {
      token: this.generateToken(found.username, found.role),
      username: found.username,
      role: found.role,
      issuedAt: Date.now()
    };

    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(payload));
    return true;
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  }

  isAuthenticated(): boolean {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) {
      return false;
    }

    try {
      const data = JSON.parse(raw) as SessionData;
      return Boolean(data && data.token && data.username);
    } catch {
      this.logout();
      return false;
    }
  }

  getSession(): SessionData | null {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as SessionData;
    } catch {
      return null;
    }
  }

  private generateToken(username: string, role: UserRole): string {
    const randomPart = crypto.randomUUID
      ? crypto.randomUUID()
      : `${Math.random().toString(36).slice(2)}-${Date.now()}`;
    return btoa(`${username}:${role}:${randomPart}`);
  }
}