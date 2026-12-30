// Returns an error message, or null when the input is valid
export const validateLoginInput = (studentIdOrEmail: string, password: string): string | null => {
  if (!studentIdOrEmail.trim()) {
    return 'Please enter your Student ID or Campus Email.';
  }
  if (!password.trim()) {
    return 'Please enter your password.';
  }
  return null;
};
