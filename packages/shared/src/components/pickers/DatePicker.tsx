
import React, { useMemo, useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';

import { CalendarDays } from 'lucide-react-native';

import { spacing, radii, useSkyZivTheme } from '../../theme';
import type { ThemeColors } from '../../theme';

export interface DatePickerProps {
  value?: string | null;
  onChange: (date: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  maximumDate?: Date;
  minimumDate?: Date;
  disabled?: boolean;
}

const formatDate = (date: Date): string => {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};

// Format local date without UTC/timezone conversion.
const formatISODate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

const toDate = (value?: string | null): Date => {
  if (!value) return new Date();

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) return new Date();

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(year, month - 1, day);

  // Reject invalid dates such as 31 February.
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return new Date();
  }

  return date;
};

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  placeholder = 'DD/MM/YYYY',
  label,
  error,
  maximumDate = new Date(),
  minimumDate,
  disabled = false,
}) => {
  const { colors } = useSkyZivTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [visible, setVisible] = useState(false);

  const webInputRef = useRef<any>(null);

  const selectedDate = toDate(value);

  const maxDateString = formatISODate(maximumDate);
  const minDateString = minimumDate
    ? formatISODate(minimumDate)
    : undefined;

  const handleDateChange = (
    event: DateTimePickerEvent,
    date?: Date,
  ) => {
    if (Platform.OS === 'android') {
      setVisible(false);
    }

    if (event.type === 'dismissed' || !date) {
      return;
    }

    onChange(formatISODate(date));
  };

  const openWebDatePicker = () => {
    if (disabled) return;

    const input = webInputRef.current;

    if (!input) return;

    // Opens the native browser calendar where supported.
    if (typeof input.showPicker === 'function') {
      input.showPicker();
    } else {
      input.focus();
      input.click();
    }
  };

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={styles.label}>{label}</Text>
      ) : null}

      {Platform.OS === 'web' ? (
        <View
          style={[
            styles.inputContainer,
            error && styles.inputError,
            disabled && styles.disabled,
          ]}
        >
          {React.createElement('input', {
            ref: webInputRef,
            type: 'date',
            value: value ?? '',
            min: minDateString,
            max: maxDateString,
            disabled,
            onChange: (event: any) => {
              onChange(event.target.value);
            },
            placeholder,
            style: {
              flex: 1,
              width: '100%',
              height: 46,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: colors.text,
              fontSize: 14,
              fontFamily: 'inherit',
              cursor: disabled ? 'not-allowed' : 'pointer',
            },
          })}

          <Pressable
            onPress={openWebDatePicker}
            disabled={disabled}
            style={styles.calendarButton}
          >
            <CalendarDays
              size={20}
              color={colors.textSecondary}
            />
          </Pressable>
        </View>
      ) : (
        <>
          <Pressable
            onPress={() => setVisible(true)}
            disabled={disabled}
            style={[
              styles.inputContainer,
              error && styles.inputError,
              disabled && styles.disabled,
            ]}
          >
            <Text
              style={[
                styles.inputText,
                !value && styles.placeholder,
              ]}
            >
              {value ? formatDate(selectedDate) : placeholder}
            </Text>

            <CalendarDays
              size={20}
              color={colors.textSecondary}
            />
          </Pressable>

          {visible && (
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display={
                Platform.OS === 'ios' ? 'spinner' : 'default'
              }
              onChange={handleDateChange}
              maximumDate={maximumDate}
              minimumDate={minimumDate}
            />
          )}
        </>
      )}

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}
    </View>
  );
};

const createStyles = (colors: ThemeColors) => StyleSheet.create({
  container: {
    width: '100%',
    gap: spacing.xs,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },

  inputContainer: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.background,
  },

  inputText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
    paddingVertical: 10,
  },

  placeholder: {
    color: colors.textMuted,
  },

  calendarButton: {
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },

  inputError: {
    borderColor: colors.error,
  },

  disabled: {
    opacity: 0.5,
  },

  error: {
    fontSize: 12,
    color: colors.error,
  },
});