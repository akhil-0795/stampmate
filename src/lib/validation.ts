export type Role = 'customer' | 'owner';
export type AuthMode = 'login' | 'register';
export type AuthFields = { name: string; email: string; password: string };
export type AuthErrors = Partial<Record<keyof AuthFields, string>>;

export function validateAuth(mode: AuthMode, fields: AuthFields): AuthErrors {
  const errors: AuthErrors = {};
  if (mode === 'register' && fields.name.trim().length < 2) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = 'Enter a valid email address.';
  if (mode === 'register' && fields.password.length < 8) errors.password = 'Use at least 8 characters.';
  else if (!fields.password) errors.password = 'Enter your password.';
  return errors;
}
