import { DefaultItem } from "./default";

export const userRole = {
  Admin: "Admin",
  User: "User",
} as const;

export type UserRole = (typeof userRole)[keyof typeof userRole]; // reference the values of userRole

export interface User extends DefaultItem {
  name: string;
  email: string;
  roles: UserRole[];

  imageUrl?: string;

  // ----- otps
  loginToken?: string;
  loginTokenExpiresAt?: number;
  resetPasswordToken?: string;
  resetPasswordTokenExpiresAt?: number;
  activationToken?: string;
  activationTokenExpiresAt?: number;
  // -----
}

// used in jwt token
export interface BaseUser extends User {
  id: string;
}

export interface InternalUser extends User {
  password?: string; // only required for account creation
}
