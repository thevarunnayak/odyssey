import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';
import { Button } from '@/shared/ui/button';
import { TextInput } from '@/shared/ui/input';

import { AuthHeader } from '../components/auth-header';
import { AuthLayout } from '../components/auth-layout';
import { ErrorMessage } from '../components/error-message';
import { useAuthStore } from '../store/use-auth-store';
import { mapAuthError } from '../utils/auth-error-mapper';
import { sendOtpLoginSchema, type SendOtpLoginFormData } from '../validators/auth.validator';

export function ForgotPasswordScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const router = useRouter();

  const forgotPassword = useAuthStore((state) => state.forgotPassword);
  const loading = useAuthStore((state) => state.loading);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SendOtpLoginFormData>({
    resolver: zodResolver(sendOtpLoginSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit = async (data: SendOtpLoginFormData) => {
    try {
      setErrorMsg(null);
      setSuccessMsg(null);
      await forgotPassword(data.email);
      setSuccessMsg(t('auth.instructionsSentText', { email: data.email }));
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    }
  };

  return (
    <AuthLayout>
      <AuthHeader
        title={t('auth.forgotPasswordTitle')}
        subtitle={t('auth.forgotPasswordSubtitle')}
      />

      <ErrorMessage message={errorMsg} onDismiss={() => setErrorMsg(null)} />

      {successMsg ? (
        <View style={styles.successBanner}>
          <Text style={[styles.successTitle, fontsLoaded && styles.fontJakartaBold]}>
            {t('auth.instructionsSentTitle')}
          </Text>
          <Text style={[styles.successText, fontsLoaded && styles.fontJakarta]}>{successMsg}</Text>
        </View>
      ) : null}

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

      <Button
        label={t('auth.sendResetLink')}
        variant="primary"
        loading={loading}
        onPress={handleSubmit(onSubmit)}
        style={styles.submitButton}
      />

      <View style={styles.footerRow}>
        <Pressable onPress={() => router.push('/(auth)/sign-in')} hitSlop={8}>
          <Text style={[styles.backLink, fontsLoaded && styles.fontJakartaBold]}>
            ← {t('auth.backToSignIn')}
          </Text>
        </Pressable>
      </View>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  successBanner: {
    backgroundColor: '#064E3B',
    borderWidth: 1,
    borderColor: '#10B981',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  successTitle: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  successText: {
    color: '#A7F3D0',
    fontSize: 13,
    lineHeight: 18,
  },
  submitButton: {
    marginTop: 8,
    marginBottom: 24,
  },
  footerRow: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  backLink: {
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
