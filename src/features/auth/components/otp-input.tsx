import React, { useRef, useState } from 'react';
import {
  NativeSyntheticEvent,
  Platform,
  TextInput as RNTextInput,
  StyleSheet,
  TextInputKeyPressEventData,
  View,
  type TextStyle,
} from 'react-native';

import { useAppFonts } from '@/core/theme/font-loader';

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (code: string) => void;
  error?: boolean;
}

export function OTPInput({
  length = 6,
  value,
  onChange,
  error = false,
}: OTPInputProps): React.ReactElement {
  const [fontsLoaded] = useAppFonts();
  const [focusedIndex, setFocusedIndex] = useState<number | null>(0);
  const inputRefs = useRef<Array<RNTextInput | null>>([]);

  const digits = Array.from({ length }, (_, i) => value[i] ?? '');

  const handleChangeText = (text: string, index: number) => {
    // If full code pasted into a box
    const cleanText = text.replace(/[^0-9]/g, '');

    if (cleanText.length > 1) {
      const pastedCode = cleanText.slice(0, length);
      onChange(pastedCode);
      const nextFocus = Math.min(pastedCode.length, length - 1);
      inputRefs.current[nextFocus]?.focus();
      return;
    }

    const newDigits = [...digits];
    newDigits[index] = cleanText;
    const newCode = newDigits.join('');
    onChange(newCode);

    // Auto-focus next box if digit entered
    if (cleanText && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      if (!digits[index] && index > 0) {
        // Clear previous box and focus it
        const newDigits = [...digits];
        newDigits[index - 1] = '';
        onChange(newDigits.join(''));
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  return (
    <View style={styles.container}>
      {Array.from({ length }).map((_, index) => {
        const isFocused = focusedIndex === index;
        const digit = digits[index];

        return (
          <View
            key={index}
            style={[
              styles.boxWrapper,
              isFocused && styles.boxFocused,
              error && styles.boxError,
              Boolean(digit) && styles.boxFilled,
            ]}
          >
            <RNTextInput
              ref={(ref) => {
                inputRefs.current[index] = ref;
              }}
              style={[styles.input, fontsLoaded && styles.fontJakartaBold]}
              value={digit}
              onChangeText={(text) => handleChangeText(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              onFocus={() => setFocusedIndex(index)}
              onBlur={() => setFocusedIndex(null)}
              keyboardType="number-pad"
              maxLength={index === 0 ? length : 1}
              selectTextOnFocus
              autoComplete="one-time-code"
            />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 20,
  },
  boxWrapper: {
    width: 46,
    height: 54,
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxFocused: {
    borderColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 3,
  },
  boxFilled: {
    borderColor: '#14B8A6',
    backgroundColor: '#15191E',
  },
  boxError: {
    borderColor: '#EF4444',
  },
  input: {
    color: '#F8FAFC',
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    width: '100%',
    height: '100%',
    ...Platform.select({
      web: {
        outlineStyle: 'none',
      } as unknown as TextStyle,
    }),
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
