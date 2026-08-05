import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';
import { Button } from '@/shared/ui/button';
import { PasswordInput, TextInput } from '@/shared/ui/input';

import { AuthHeader } from '../components/auth-header';
import { AuthLayout } from '../components/auth-layout';
import { ErrorMessage } from '../components/error-message';
import { SegmentedControl } from '../components/segmented-control';
import { useAuthStore } from '../store/use-auth-store';
import { mapAuthError } from '../utils/auth-error-mapper';
import { sendOtpLoginSchema, signInSchema } from '../validators/auth.validator';

interface FormValues {
  email: string;
  password?: string;
}

export function SignInScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();
  const [selectedTab, setSelectedTab] = useState<number>(0); // 0 = Password, 1 = OTP

  const signIn = useAuthStore((state) => state.signIn);
  const sendLoginOtp = useAuthStore((state) => state.sendLoginOtp);
  const loading = useAuthStore((state) => state.loading);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      setErrorMsg(null);
      if (selectedTab === 0) {
        const validData = signInSchema.parse(data);
        await signIn(validData);
      } else {
        const validData = sendOtpLoginSchema.parse({ email: data.email });
        await sendLoginOtp(validData.email);
        router.push({
          pathname: '/(auth)/verify-otp',
          params: { email: validData.email, purpose: 'login' },
        });
      }
    } catch (err) {
      if (err && typeof err === 'object' && 'issues' in err) {
        const issues = (err as { issues: Array<{ message: string }> }).issues;
        setErrorMsg(issues[0]?.message ?? 'Please check input fields.');
      } else {
        setErrorMsg(mapAuthError(err));
      }
    }
  };

  return (
    <AuthLayout>
      <AuthHeader title={t('auth.signInTitle')} subtitle={t('auth.signInSubtitle')} />

      <ErrorMessage message={errorMsg} onDismiss={() => setErrorMsg(null)} />

      <SegmentedControl
        options={['Password', 'OTP']}
        selectedIndex={selectedTab}
        onChange={(index) => {
          setSelectedTab(index);
          setErrorMsg(null);
        }}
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
            autoComplete="email"
            onBlur={onBlur}
            onChangeText={onChange}
            value={value ?? ''}
            error={errors.email?.message}
            helperText={selectedTab === 1 ? t('auth.otpTabHelper') : undefined}
          />
        )}
      />

      {selectedTab === 0 ? (
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <PasswordInput
              label={t('auth.passwordLabel')}
              placeholder={t('auth.passwordPlaceholder')}
              autoComplete="password"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value ?? ''}
              error={errors.password?.message}
            />
          )}
        />
      ) : null}

      {selectedTab === 0 ? (
        <View style={styles.forgotContainer}>
          <Pressable onPress={() => router.push('/(auth)/forgot-password')} hitSlop={8}>
            <Text style={[styles.linkHighlight, fontsLoaded && styles.fontJakarta]}>
              {t('auth.forgotPassword')}
            </Text>
          </Pressable>
        </View>
      ) : null}

      <Button
        label={selectedTab === 0 ? t('auth.signInButton') : t('auth.sendOtpButton')}
        variant="primary"
        loading={loading}
        onPress={handleSubmit(onSubmit)}
        style={styles.submitButton}
      />

      <View style={styles.footerRow}>
        <Text style={[styles.footerText, fontsLoaded && styles.fontJakarta]}>
          {t('auth.dontHaveAccount')}{' '}
        </Text>
        <Pressable onPress={() => router.push('/(auth)/sign-up')} hitSlop={8}>
          <Text style={[styles.signUpLink, fontsLoaded && styles.fontJakartaBold]}>
            {t('auth.signUpTitle')}
          </Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  forgotContainer: {
    alignItems: 'flex-end',
    marginBottom: 24,
    marginTop: -4,
  },
  linkHighlight: {
    color: '#14B8A6',
    fontSize: 13,
    fontWeight: '500',
  },
  submitButton: {
    marginTop: 8,
    marginBottom: 24,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    color: '#94A3B8',
    fontSize: 14,
  },
  signUpLink: {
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
