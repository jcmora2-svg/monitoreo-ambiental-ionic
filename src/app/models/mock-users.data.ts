import { UserCredentials } from './user.model';

export const MOCK_USERS: UserCredentials[] = [
  {
    username: 'admin_clima',
    password: 'Password123*',
    role: 'admin',
    fullName: 'Administrador del Sistema'
  },
  {
    username: 'operador_cuenca',
    password: 'Clima2026#',
    role: 'operator',
    fullName: 'Operador Red Cuenca'
  }
];