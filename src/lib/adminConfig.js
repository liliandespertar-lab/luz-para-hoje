export const ADMINS = [
  "lilian@podhiumdigital.com",
];

export function isAdminUser(user) {
  if (!user?.email) return false;
  return ADMINS.includes(user.email);
}