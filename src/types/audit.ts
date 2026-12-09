import { DefaultItem } from "./default";

export const auditAction = {
  Create: "Create",
  Update: "Update",
  Delete: "Delete",
  // Approve: "Approve",
  // Reject: "Reject",
  // -----
  Login: "Login",
  Logout: "Logout",
  Register: "Register",
  ResetPassword: "ResetPassword",
  ForgotPassword: "ForgotPassword",
  Activate: "Activate",
} as const;
export type AuditAction = (typeof auditAction)[keyof typeof auditAction];

export const auditStatus = {
  Success: "Success",
  Failure: "Failure",
  Pending: "Pending",
} as const;
export type AuditStatus = (typeof auditStatus)[keyof typeof auditStatus];

export interface Audit extends DefaultItem {
  action: string;
  actionStatus: string;
  resource: string;
  resourceId: string;
  description: string;
  userId: string;
  userName: string;
  userEmail: string;
  timestamp: number;

  // -----
  details?: string;
  changes?: string;
  sessionId?: string;
  ipAddress?: string;
  userAgent?: string;
}
