import { useState, type ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput as NativeTextInput,
  View,
  type TextInputProps as NativeTextInputProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { borders, radii, spacing, typography, useSkyZivTheme } from '../../theme';

export interface TextInputProps extends Omit<NativeTextInputProps, 'style'> {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  leftAccessory?: ReactNode;
  rightAccessory?: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  inputStyle?: NativeTextInputProps['style'];
}

export function TextInput({
  label,
  error,
  helperText,
  required = false,
  leftAccessory,
  rightAccessory,
  secureTextEntry,
  editable = true,
  containerStyle,
  inputStyle,
  onFocus,
  onBlur,
  ...inputProps
}: TextInputProps) {
  const { colors } = useSkyZivTheme();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const hasError = Boolean(error);

  return (
    <View style={[styles.container, containerStyle]}>
      {label ? (
        <Text style={[styles.label, { color: colors.text }]}>
          {label}{required ? <Text style={{ color: colors.error }}> *</Text> : null}
        </Text>
      ) : null}

      <View
        style={[
          styles.inputContainer,
          { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
          isFocused && { borderColor: colors.primary, borderWidth: borders.focusedWidth },
          hasError && { borderColor: colors.error },
          !editable && { backgroundColor: colors.surface, opacity: 0.7 },
        ]}
      >
        {leftAccessory}
        <NativeTextInput
          {...inputProps}
          editable={editable}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={
            inputProps.accessibilityLabel ??
            (label ? `${label}${required ? ', required' : ''}` : undefined)
          }
          accessibilityHint={
            [inputProps.accessibilityHint, error, !error ? helperText : undefined]
              .filter(Boolean)
              .join('. ') || undefined
          }
          accessibilityState={{ disabled: !editable }}
          style={[styles.input, { color: colors.text }, inputStyle]}
        />

        {secureTextEntry ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isPasswordVisible ? 'Hide password' : 'Show password'}
            accessibilityState={{ disabled: !editable }}
            hitSlop={4}
            disabled={!editable}
            onPress={() => setIsPasswordVisible((visible) => !visible)}
            style={styles.passwordToggle}
          >
            <Text style={[styles.toggleText, { color: colors.primary }]}>
              {isPasswordVisible ? 'Hide' : 'Show'}
            </Text>
          </Pressable>
        ) : rightAccessory}
      </View>

      {hasError ? (
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={[styles.helperText, { color: colors.error }]}>
          {error}
        </Text>
      ) : helperText ? (
        <Text style={[styles.helperText, { color: colors.textSecondary }]}>{helperText}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', gap: spacing.xs },
  label: { ...typography.bodySmall, fontWeight: '600' },
  inputContainer: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: borders.width,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    minHeight: 48,
    paddingVertical: spacing.sm,
    ...typography.body,
  },
  passwordToggle: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center', paddingLeft: spacing.sm },
  toggleText: { fontWeight: '600' },
  helperText: { ...typography.caption },
});
