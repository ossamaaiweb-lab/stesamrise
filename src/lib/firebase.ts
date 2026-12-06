export const BOOTSTRAPPED_ADMIN_EMAILS = [
  'ossamaaiweb@gmail.com',
  'badreddineelmassoudi@gmail.com',
  'stesamrise@admin.com',
] as const;

export const BOOTSTRAPPED_ADMIN_EMAIL = 'stesamrise@admin.com';

export function isBootstrappedAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return BOOTSTRAPPED_ADMIN_EMAILS.includes(
    email.trim().toLowerCase() as (typeof BOOTSTRAPPED_ADMIN_EMAILS)[number]
  );
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}
