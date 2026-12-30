import { validateLoginInput } from '../auth';

describe('login validation', () => {
  it('rejects an empty Student ID', () => {
    expect(validateLoginInput('   ', 'campuspass')).toBe(
      'Please enter your Student ID or Campus Email.',
    );
  });

  it('rejects an empty password', () => {
    expect(validateLoginInput('CS-2024-8841', '')).toBe('Please enter your password.');
  });

  it('accepts valid credentials', () => {
    expect(validateLoginInput('CS-2024-8841', 'campuspass')).toBeNull();
  });
});
