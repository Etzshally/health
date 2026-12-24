export interface User {
  id: string;
  name: string;
  email: string;
  isActive: boolean;
  age: number | null;
  createdAt: Date;
}