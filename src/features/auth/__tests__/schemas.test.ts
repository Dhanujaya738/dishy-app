import { TEST_ACCOUNT } from '../../../../test/fixtures/auth';
import { VALIDATION_MESSAGES as M } from '../constants';
import { signInSchema, signUpSchema, type SignUpForm } from '../validation/schemas';

/** First error message for a field, or undefined when the field is valid. */
function errorFor(schema: typeof signInSchema | typeof signUpSchema, data: object, field: string) {
  const result = schema.safeParse(data);
  if (result.success) {
    return undefined;
  }
  return result.error.issues.find(issue => issue.path[0] === field)?.message;
}

describe('signInSchema', () => {
  test('accepts a real DummyJSON login', () => {
    expect(signInSchema.safeParse(TEST_ACCOUNT).success).toBe(true);
  });

  test('asks for both fields when the form is empty', () => {
    expect(errorFor(signInSchema, { username: '', password: '' }, 'username')).toBe(
      M.usernameRequired,
    );
    expect(errorFor(signInSchema, { username: '', password: '' }, 'password')).toBe(
      M.passwordRequired,
    );
  });

  test('treats a username of only spaces as empty', () => {
    expect(errorFor(signInSchema, { username: '   ', password: 'secret1' }, 'username')).toBe(
      M.usernameRequired,
    );
  });

  test('trims spaces around the username', () => {
    const result = signInSchema.parse({ username: '  emilys ', password: 'emilyspass' });
    expect(result.username).toBe('emilys');
  });

  test('rejects a short password', () => {
    expect(errorFor(signInSchema, { username: 'emilys', password: '123' }, 'password')).toBe(
      M.passwordTooShortSignIn,
    );
  });
});

describe('signUpSchema', () => {
  const valid: SignUpForm = {
    firstName: 'Nimal',
    lastName: 'Perera',
    username: 'nimal_p',
    email: 'nimal@example.com',
    password: 'cooking123',
    confirmPassword: 'cooking123',
  };

  test('accepts a complete, valid form', () => {
    expect(signUpSchema.safeParse(valid).success).toBe(true);
  });

  test.each([
    ['email', { email: 'nimal@' }, M.emailInvalid],
    ['username', { username: 'ni' }, M.usernameTooShort],
    ['username', { username: 'nimal perera' }, M.usernameCharacters],
    ['firstName', { firstName: 'N1mal' }, M.nameCharacters],
    ['password', { password: 'short1', confirmPassword: 'short1' }, M.passwordTooShortSignUp],
    [
      'password',
      { password: 'onlyletters', confirmPassword: 'onlyletters' },
      M.passwordNeedsNumber,
    ],
    ['password', { password: '1234567890', confirmPassword: '1234567890' }, M.passwordNeedsLetter],
    ['confirmPassword', { confirmPassword: 'cooking124' }, M.passwordsDontMatch],
  ])('%s: %o gives "%s"', (field, change, message) => {
    expect(errorFor(signUpSchema, { ...valid, ...change }, field)).toBe(message);
  });

  test('allows real-world names with hyphens and apostrophes', () => {
    expect(
      signUpSchema.safeParse({ ...valid, firstName: 'Mary-Jane', lastName: "O'Neil" }).success,
    ).toBe(true);
  });
});
