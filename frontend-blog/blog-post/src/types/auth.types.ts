export interface SignupData {
  name: string;
  email: string;
  password: string;
  role?: "ADMIN" | "AUTHOR" | "USER";
}

export interface LoginData {
  email: string;
  password: string;
}
