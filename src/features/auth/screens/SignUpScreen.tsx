import React, { useEffect } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Banner } from '@/components/Banner';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { FormTextField } from '@/components/TextField';
import type { AuthScreenProps } from '@/navigation/types';
import { spacing } from '@/theme';

import { AuthFooterLink } from '../components/AuthFooterLink';
import { AuthHeader } from '../components/AuthHeader';
import { AUTH_TEXT } from '../constants';
import { useAuth } from '../hooks/useAuth';
import { signUpSchema, type SignUpForm } from '../validation/schemas';

export function SignUpScreen({ navigation }: AuthScreenProps<'SignUp'>) {
  const { signUp, submitting, error, notice, clearError } = useAuth();
  const { control, handleSubmit, setFocus } = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    mode: 'onTouched',
  });

  // Account created: go back to Sign in, which shows the welcome notice.
  useEffect(() => {
    if (notice?.tone === 'success') {
      navigation.goBack();
    }
  }, [notice, navigation]);

  // An error from this screen shouldn't follow the user back to Sign in.
  useEffect(
    () => () => {
      clearError();
    },
    [clearError],
  );

  const submit = handleSubmit(({ confirmPassword: _confirm, ...details }) => {
    Keyboard.dismiss();
    signUp(details);
  });

  return (
    <Screen
      scrollable
      keyboardAvoiding
      edges={['bottom', 'left', 'right']}
      lightStatusBar
      contentStyle={styles.content}
    >
      <AuthHeader
        title={AUTH_TEXT.signUpTitle}
        lead={AUTH_TEXT.signUpLead}
        words={AUTH_TEXT.signUpWords}
        subtitle={AUTH_TEXT.signUpSubtitle}
        compact
      />

      {error ? (
        <Banner tone="error" message={error} onDismiss={clearError} testID="signup-error" />
      ) : null}

      <View style={styles.fields}>
        <View style={styles.row}>
          <View style={styles.half}>
            <FormTextField
              control={control}
              name="firstName"
              label="First name"
              autoCapitalize="words"
              autoComplete="given-name"
              textContentType="givenName"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => setFocus('lastName')}
              testID="signup-first-name"
            />
          </View>
          <View style={styles.half}>
            <FormTextField
              control={control}
              name="lastName"
              label="Last name"
              autoCapitalize="words"
              autoComplete="family-name"
              textContentType="familyName"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => setFocus('username')}
              testID="signup-last-name"
            />
          </View>
        </View>
        <FormTextField
          control={control}
          name="username"
          label="Username"
          icon="user"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username-new"
          textContentType="username"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => setFocus('email')}
          testID="signup-username"
        />
        <FormTextField
          control={control}
          name="email"
          label="Email"
          icon="mail"
          placeholder="name@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => setFocus('password')}
          testID="signup-email"
        />
        <FormTextField
          control={control}
          name="password"
          label="Password"
          icon="lock"
          secure
          hint={AUTH_TEXT.passwordHint}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="new-password"
          textContentType="newPassword"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => setFocus('confirmPassword')}
          testID="signup-password"
        />
        <FormTextField
          control={control}
          name="confirmPassword"
          label="Confirm password"
          icon="lock"
          secure
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="new-password"
          textContentType="newPassword"
          returnKeyType="done"
          onSubmitEditing={() => submit()}
          testID="signup-confirm-password"
        />
      </View>

      <Button
        title={AUTH_TEXT.signUpButton}
        onPress={() => submit()}
        loading={submitting}
        fullWidth
        testID="signup-submit"
      />

      <AuthFooterLink
        prompt={AUTH_TEXT.haveAccount}
        linkText={AUTH_TEXT.signInLink}
        onPress={() => navigation.goBack()}
        testID="signup-to-signin"
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.xl, width: '100%', maxWidth: 480, alignSelf: 'center' },
  fields: { gap: spacing.lg },
  row: { flexDirection: 'row', gap: spacing.md },
  half: { flex: 1 },
});
