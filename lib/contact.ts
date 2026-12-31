// Shared by the form (browser) and the server action, so both check the same rules

export type ContactFields = { name: string; email: string; business: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

export function checkContact(f: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  if (!f.name.trim()) errors.name = 'Please tell us your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) errors.email = 'Please enter an email like maya@yourcafe.com.';
  if (f.message.trim().length < 10) errors.message = 'A sentence or two is enough, at least 10 characters.';
  // The browser stops longer ones already, so only a program sends them
  if (f.name.length > 200) errors.name = 'Please keep it under 200 characters.';
  if (f.email.length > 200) errors.email = 'Please keep it under 200 characters.';
  if (f.business.length > 200) errors.business = 'Please keep it under 200 characters.';
  if (f.message.length > 4000) errors.message = 'Please keep it under 4,000 characters.';
  return errors;
}
