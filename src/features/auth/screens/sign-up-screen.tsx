import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';
import { Button } from '@/shared/ui/button';
import { PasswordInput, TextInput } from '@/shared/ui/input';

import { AuthHeader } from '../components/auth-header';
import { AuthLayout } from '../components/auth-layout';
import { ErrorMessage } from '../components/error-message';
import { useAuthStore } from '../store/use-auth-store';
import { mapAuthError } from '../utils/auth-error-mapper';
import { signUpSchema, type SignUpFormData } from '../validators/auth.validator';

export function SignUpScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();

  const signUp = useAuthStore((state) => state.signUp);
  const loading = useAuthStore((state) => state.loading);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: SignUpFormData) => {
    try {
      setErrorMsg(null);
      await signUp(data);
      router.push({
        pathname: '/(auth)/verify-otp',
        params: { email: data.email, purpose: 'signup' },
      });
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    }
  };

  return (
    <AuthLayout>
      <AuthHeader title={t('auth.signUpTitle')} subtitle={t('auth.signUpSubtitle')} />

      <ErrorMessage message={errorMsg} onDismiss={() => setErrorMsg(null)} />

      <Controller
        control={control}
        name="fullName"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label={t('auth.fullNameLabel')}
            placeholder={t('auth.fullNamePlaceholder')}
            autoCapitalize="words"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.fullName?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            label={t('auth.emailLabel')}
            placeholder={t('auth.emailPlaceholder')}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.email?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <PasswordInput
            label={t('auth.passwordLabel')}
            placeholder={t('auth.passwordPlaceholder')}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.password?.message}
            helperText={t('auth.passwordHelper')}
          />
        )}
      />

      <Controller
        control={control}
        name="confirmPassword"
        render={({ field: { onChange, onBlur, value } }) => (
          <PasswordInput
            label={t('auth.confirmPasswordLabel')}
            placeholder={t('auth.passwordPlaceholder')}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            error={errors.confirmPassword?.message}
          />
        )}
      />

      <Button
        label={t('auth.createAccountButton')}
        variant="primary"
        loading={loading}
        onPress={handleSubmit(onSubmit)}
        style={styles.submitButton}
      />

      <View style={styles.footerRow}>
        <Text style={[styles.footerText, fontsLoaded && styles.fontJakarta]}>
          {t('auth.alreadyHaveAccount')}{' '}
        </Text>
        <Pressable onPress={() => router.push('/(auth)/sign-in')} hitSlop={8}>
          <Text style={[styles.signInLink, fontsLoaded && styles.fontJakartaBold]}>
            {t('auth.signInButton')}
          </Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  submitButton: {
    marginTop: 8,
    marginBottom: 24,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  footerText: {
    color: '#94A3B8',
    fontSize: 14,
  },
  signInLink: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '700',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
