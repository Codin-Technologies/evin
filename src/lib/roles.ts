import type { Role } from "@/db/schema";
export const STAFF: Role[] = ["super_admin", "admin", "programme_manager"];
export const PERMISSIONS = {
  manageApplications: STAFF,
  viewEnquiries: STAFF,
  manageUsers: ["super_admin", "admin"] as Role[],
  assignRoles: ["super_admin"] as Role[],
  editTemplates: ["super_admin", "admin"] as Role[],
} satisfies Record<string, Role[]>;
export type Permission = keyof typeof PERMISSIONS;
export const can = (role: Role, p: Permission) => PERMISSIONS[p].includes(role);
export const isStaff = (role: Role) => STAFF.includes(role);
