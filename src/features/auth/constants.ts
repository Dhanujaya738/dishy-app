/** Every word the auth screens show, in one place. */

/** DummyJSON's public demo account (documented at dummyjson.com/docs/auth). */
export const DEMO_ACCOUNT = {
  username: 'emilys',
  password: 'emilyspass',
} as const;

export const PASSWORD_MIN_LENGTH = {
  signIn: 6,
  signUp: 8,
} as const;

export const USERNAME_LENGTH = { min: 3, max: 20 } as const;
export const NAME_MAX_LENGTH = 30;

export const VALIDATION_MESSAGES = {
  usernameRequired: 'Enter your username',
  usernameTooShort: `Username needs at least ${USERNAME_LENGTH.min} characters`,
  usernameTooLong: `Username can be at most ${USERNAME_LENGTH.max} characters`,
  usernameCharacters: 'Use only letters, numbers, dots and underscores',
  passwordRequired: 'Enter your password',
  passwordTooShortSignIn: `Password needs at least ${PASSWORD_MIN_LENGTH.signIn} characters`,
  passwordTooShortSignUp: `Password needs at least ${PASSWORD_MIN_LENGTH.signUp} characters`,
  passwordNeedsLetter: 'Add at least one letter',
  passwordNeedsNumber: 'Add at least one number',
  confirmRequired: 'Type your password again',
  passwordsDontMatch: "Passwords don't match",
  firstNameRequired: 'Enter your first name',
  lastNameRequired: 'Enter your last name',
  nameTooLong: `Keep it under ${NAME_MAX_LENGTH} characters`,
  nameCharacters: 'Use letters only',
  emailRequired: 'Enter your email',
  emailInvalid: 'Enter an email like name@example.com',
} as const;

export const AUTH_ERRORS = {
  invalidCredentials: "That username and password don't match. Try again.",
} as const;

export const AUTH_NOTICES = {
  sessionExpired: 'Your session expired. Please sign in again.',
  signedUp: (firstName: string) =>
    `Welcome, ${firstName}! Your account was created. DummyJSON is a demo service that doesn't keep new accounts, so please sign in with the demo account below.`,
} as const;

export const AUTH_TEXT = {
  signInTitle: 'Cook something tasty tonight',
  signInEyebrow: '790+ recipes · 30+ cuisines',
  signInLead: 'Cook something',
  signInWords: ['tasty', 'spicy', 'golden', 'zesty', 'cosy', 'fresh'],
  signInTail: 'tonight',
  signInSubtitle: 'Sign in to discover recipes and keep your favourites.',
  signInButton: 'Sign in',
  demoButton: 'Use demo account',
  noAccount: 'New to Dishy?',
  createAccountLink: 'Create an account',
  signUpTitle: 'Join Dishy',
  signUpLead: 'Join',
  signUpWords: ['Dishy'],
  signUpSubtitle: 'It takes less than a minute.',
  signUpButton: 'Create account',
  haveAccount: 'Already have an account?',
  signInLink: 'Sign in',
  passwordHint: `At least ${PASSWORD_MIN_LENGTH.signUp} characters, with a letter and a number`,
} as const;
