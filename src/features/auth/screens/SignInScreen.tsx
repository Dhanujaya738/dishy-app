import React from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Banner } from '@/components/Banner';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { FormTextField } from '@/components/TextField';
import { SHARING_TEXT } from '@/features/sharing/constants';
import {
  pendingRecipeCleared,
  selectPendingRecipeId,
} from '@/features/sharing/redux/deepLinkSlice';
import type { AuthScreenProps } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { spacing } from '@/theme';

import { AuthFooterLink } from '../components/AuthFooterLink';
import { AuthHeader } from '../components/AuthHeader';
import { OrDivider } from '../components/OrDivider';
import { AUTH_TEXT, DEMO_ACCOUNT } from '../constants';
import { useAuth } from '../hooks/useAuth';
import { signInSchema, type SignInForm } from '../validation/schemas';

export function SignInScreen({ navigation }: AuthScreenProps<'SignIn'>) {
  const { login, submitting, error, notice, clearMessages } = useAuth();
  const dispatch = useAppDispatch();
  // Someone opened a shared recipe link before signing in.
  const hasPendingRecipe = useAppSelector(selectPendingRecipeId) !== null;
  const { control, handleSubmit, setValue, setFocus } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: { username: '', password: '' },
    // Check a field when the user leaves it, then live while they fix it.
    mode: 'onTouched',
  });

  const submit = handleSubmit(values => {
    Keyboard.dismiss();
    login(values);
  });

  // Signs in straight away. Only the username is shown in the form: typing the
  // demo password into the password field made Android offer to save it.
  const signInWithDemo = () => {
    Keyboard.dismiss();
    setValue('username', DEMO_ACCOUNT.username);
    setValue('password', '');
    login(DEMO_ACCOUNT);
  };

  const goToSignUp = () => {
    clearMessages();
    navigation.navigate('SignUp');
  };

  return (
    <Screen
      scrollable
      keyboardAvoiding
      edges={['bottom', 'left', 'right']}
      lightStatusBar
      contentStyle={styles.content}
    >
      <AuthHeader
        title={AUTH_TEXT.signInTitle}
        eyebrow={AUTH_TEXT.signInEyebrow}
        lead={AUTH_TEXT.signInLead}
        words={AUTH_TEXT.signInWords}
        tail={AUTH_TEXT.signInTail}
        subtitle={AUTH_TEXT.signInSubtitle}
      />

      {hasPendingRecipe ? (
        <Banner
          tone="info"
          message={SHARING_TEXT.pendingHint}
          onDismiss={() => dispatch(pendingRecipeCleared())}
          testID="signin-pending-link"
        />
      ) : null}

      {error ? (
        <Banner tone="error" message={error} onDismiss={clearMessages} testID="signin-error" />
      ) : notice ? (
        <Banner
          tone={notice.tone}
          message={notice.message}
          onDismiss={clearMessages}
          testID="signin-notice"
        />
      ) : null}

      <Animated.View entering={FadeInDown.delay(600).duration(700)} style={styles.fields}>
        <FormTextField
          control={control}
          name="username"
          label="Username"
          icon="user"
          placeholder="e.g. emilys"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          textContentType="username"
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => setFocus('password')}
          testID="signin-username"
        />
        <FormTextField
          control={control}
          name="password"
          label="Password"
          icon="lock"
          secure
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="current-password"
          textContentType="password"
          returnKeyType="done"
          onSubmitEditing={() => submit()}
          testID="signin-password"
        />
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(750).duration(700)} style={styles.actions}>
        <Button
          title={AUTH_TEXT.signInButton}
          onPress={() => submit()}
          loading={submitting}
          fullWidth
          testID="signin-submit"
        />
        <OrDivider />
        <Button
          title={AUTH_TEXT.demoButton}
          variant="secondary"
          icon="zap"
          onPress={signInWithDemo}
          disabled={submitting}
          fullWidth
          accessibilityHint="Signs in with DummyJSON's public demo account"
          testID="signin-demo"
        />
      </Animated.View>

      <View style={styles.footer}>
        <AuthFooterLink
          prompt={AUTH_TEXT.noAccount}
          linkText={AUTH_TEXT.createAccountLink}
          onPress={goToSignUp}
          testID="signin-to-signup"
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  // Forms stay a comfortable width on tablets instead of stretching edge to edge.
  content: { gap: spacing.xl, width: '100%', maxWidth: 480, alignSelf: 'center' },
  fields: { gap: spacing.lg },
  actions: { gap: spacing.lg },
  footer: { flex: 1, justifyContent: 'flex-end' },
});
