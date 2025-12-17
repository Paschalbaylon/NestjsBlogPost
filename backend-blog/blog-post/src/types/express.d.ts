import { Role } from 'src/auth/enums/enums.role';

declare global {
  namespace Express {
    interface User {
      id: number;
      role: Role;
    }
  }
}

export {};
