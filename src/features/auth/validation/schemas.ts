import { z } from 'zod';

import {
  NAME_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  USERNAME_LENGTH,
  VALIDATION_MESSAGES as M,
} from '../constants';

/**
 * Validation rules live in zod schemas: one source of truth that the forms
 * use (via zodResolver) and the unit tests check directly.
 */

const USERNAME_PATTERN = /^[a-zA-Z0-9._]+$/;
// Letters (any language), spaces, apostrophes and hyphens: "Mary-Jane", "O'Neil".
const NAME_PATTERN = /^[\p{L}][\p{L}' -]*$/u;

/** Sign-in only checks that something sensible was typed: the server decides if it's correct. */
export const signInSchema = z.object({
  username: z
    .string()
    .trim()
    .min(1, M.usernameRequired)
    .min(USERNAME_LENGTH.min, M.usernameTooShort),
  password: z
    .string()
    .min(1, M.passwordRequired)
    .min(PASSWORD_MIN_LENGTH.signIn, M.passwordTooShortSignIn),
});

const nameField = (requiredMessage: string) =>
  z
    .string()
    .trim()
    .min(1, requiredMessage)
    .max(NAME_MAX_LENGTH, M.nameTooLong)
    .regex(NAME_PATTERN, M.nameCharacters);

/** Sign-up is stricter: new passwords must be reasonably strong. */
export const signUpSchema = z
  .object({
    firstName: nameField(M.firstNameRequired),
    lastName: nameField(M.lastNameRequired),
    username: z
      .string()
      .trim()
      .min(1, M.usernameRequired)
      .min(USERNAME_LENGTH.min, M.usernameTooShort)
      .max(USERNAME_LENGTH.max, M.usernameTooLong)
      .regex(USERNAME_PATTERN, M.usernameCharacters),
    email: z.string().trim().min(1, M.emailRequired).pipe(z.email(M.emailInvalid)),
    password: z
      .string()
      .min(1, M.passwordRequired)
      .min(PASSWORD_MIN_LENGTH.signUp, M.passwordTooShortSignUp)
      .regex(/[a-zA-Z]/, M.passwordNeedsLetter)
      .regex(/[0-9]/, M.passwordNeedsNumber),
    confirmPassword: z.string().min(1, M.confirmRequired),
  })
  .refine(form => form.password === form.confirmPassword, {
    message: M.passwordsDontMatch,
    path: ['confirmPassword'],
  });

export type SignInForm = z.infer<typeof signInSchema>;
export type SignUpForm = z.infer<typeof signUpSchema>;
