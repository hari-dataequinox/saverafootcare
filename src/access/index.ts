import type { Access, FieldAccess } from "payload";

const ADMIN_ROLES = ["super-admin", "content-admin"] as const;
const CATALOG_ROLES = ["super-admin", "content-admin", "catalog-manager"] as const;
const MARKETING_ROLES = ["super-admin", "content-admin", "marketing-editor"] as const;

function hasRole(user: { role?: string } | null | undefined, roles: readonly string[]) {
  return Boolean(user && roles.includes(user.role ?? ""));
}

export const authenticated: Access = ({ req: { user } }) => Boolean(user);

export const anyone: Access = () => true;

export const adminOnly: Access = ({ req: { user } }) =>
  hasRole(user, ADMIN_ROLES);

export const catalogEditor: Access = ({ req: { user } }) =>
  hasRole(user, CATALOG_ROLES);

export const marketingEditor: Access = ({ req: { user } }) =>
  hasRole(user, MARKETING_ROLES);

export const contentEditor: Access = ({ req: { user } }) =>
  hasRole(user, [...ADMIN_ROLES, "marketing-editor", "catalog-manager"]);

export const adminField: FieldAccess = ({ req: { user } }) =>
  hasRole(user, ADMIN_ROLES);
