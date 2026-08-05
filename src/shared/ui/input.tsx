import React, { useState } from 'react';
import {
  Platform,
  Pressable,
  TextInput as RNTextInput,
  StyleSheet,
  Text,
  View,
  type TextInputProps as RNTextInputProps,
  type TextStyle,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { useAppFonts } from '@/core/theme/font-loader';

export interface InputProps extends RNTextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
}

export function TextInput({
  label,
  error,
  helperText,
  style,
  ...props
}: InputProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={[styles.label, fontsLoaded && styles.fontJakarta]}>{label}</Text>
      ) : null}
      <View
        style={[
          styles.inputWrapper,
          isFocused && styles.inputFocused,
          Boolean(error) && styles.inputError,
        ]}
      >
        <RNTextInput
          style={[styles.input, fontsLoaded && styles.fontJakarta, style]}
          placeholderTextColor="#68778D"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
      </View>
      {error ? (
        <Text style={[styles.errorText, fontsLoaded && styles.fontJakarta]}>{error}</Text>
      ) : helperText ? (
        <Text style={[styles.helperText, fontsLoaded && styles.fontJakarta]}>{helperText}</Text>
      ) : null}
    </View>
  );
}

export function PasswordInput(props: InputProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      {props.label ? (
        <Text style={[styles.label, fontsLoaded && styles.fontJakarta]}>{props.label}</Text>
      ) : null}
      <View
        style={[
          styles.inputWrapper,
          isFocused && styles.inputFocused,
          Boolean(props.error) && styles.inputError,
        ]}
      >
        <RNTextInput
          style={[
            styles.input,
            styles.passwordInput,
            fontsLoaded && styles.fontJakarta,
            props.style,
          ]}
          placeholderTextColor="#68778D"
          secureTextEntry={!showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        <Pressable
          onPress={() => setShowPassword((prev) => !prev)}
          style={styles.eyeButton}
          hitSlop={8}
        >
          {showPassword ? (
            <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <Path
                d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"
                stroke="#94A3B8"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Circle cx="12" cy="12" r="3" stroke="#94A3B8" strokeWidth="1.8" />
            </Svg>
          ) : (
            <Svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <Path
                d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61M2 2l20 20"
                stroke="#68778D"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          )}
        </Pressable>
      </View>
      {props.error ? (
        <Text style={[styles.errorText, fontsLoaded && styles.fontJakarta]}>{props.error}</Text>
      ) : props.helperText ? (
        <Text style={[styles.helperText, fontsLoaded && styles.fontJakarta]}>
          {props.helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 6,
  },
  inputWrapper: {
    height: 48,
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  inputFocused: {
    borderColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 2,
  },
  inputError: {
    borderColor: '#EF4444',
  },
  input: {
    flex: 1,
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '400',
    height: '100%',
    ...Platform.select({
      web: {
        outlineStyle: 'none',
      } as unknown as TextStyle,
    }),
  },
  passwordInput: {
    paddingRight: 8,
  },
  eyeButton: {
    padding: 4,
  },
  helperText: {
    color: '#68778D',
    fontSize: 12,
    marginTop: 4,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
});
