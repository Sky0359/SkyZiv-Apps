const weights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
} as const;

export const typography = {
  display: {
    fontSize: 36,
    lineHeight: 44,
    fontWeight: weights.extrabold,
    letterSpacing: -1.1,
  },
  heading: {
    fontSize: 28,
    lineHeight: 36,
    fontWeight: weights.bold,
    letterSpacing: -0.6,
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: weights.bold,
    letterSpacing: -0.35,
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: weights.semibold,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: weights.regular,
  },
  bodyMedium: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: weights.medium,
  },
  bodySmall: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: weights.regular,
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: weights.regular,
  },
  overline: {
    fontSize: 11,
    lineHeight: 16,
    fontWeight: weights.bold,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  button: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: weights.semibold,
  },
  /** Legacy weight references for components that prefer named weights. */
  weights,
} as const;
