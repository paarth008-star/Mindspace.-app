import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Companion } from '../components/Companion';
import { useAuth } from '../auth/AuthContext';
import { cardShadow, colors, radii, spacing } from '../theme';

type Mode = 'signIn' | 'signUp';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<Mode>('signIn');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function changeMode(nextMode: Mode) {
    setMode(nextMode);
    setError(null);
  }

  async function handleSubmit() {
    const normalizedEmail = email.trim();
    if (!emailPattern.test(normalizedEmail)) {
      setError('Enter a valid email address.');
      return;
    }
    if (mode === 'signUp' && displayName.trim().length < 2) {
      setError('Enter a display name with at least 2 characters.');
      return;
    }
    if (mode === 'signUp' && password.length < 8) {
      setError('Use a password with at least 8 characters.');
      return;
    }
    if (mode === 'signIn' && !password) {
      setError('Enter your password.');
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      if (mode === 'signUp') {
        await signUp({ email: normalizedEmail, password, displayName });
      } else {
        await signIn({ email: normalizedEmail, password });
      }
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Something went wrong. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brandRow} testID="auth-screen">
            <View style={styles.logoMark}>
              <Ionicons name="sparkles" size={18} color={colors.white} />
            </View>
            <Text style={styles.brand}>MINDSPACE</Text>
          </View>

          <Companion size={120} animate={false} />
          <Text style={styles.title}>
            {mode === 'signIn' ? 'Welcome back' : 'Create your universe'}
          </Text>
          <Text style={styles.subtitle}>
            {mode === 'signIn'
              ? 'Sign in to continue growing with Pip.'
              : 'Create a local account to keep your progress on this device.'}
          </Text>

          <View style={styles.modeSwitch}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: mode === 'signIn' }}
              onPress={() => changeMode('signIn')}
              style={[styles.modeButton, mode === 'signIn' && styles.modeButtonActive]}
              testID="auth-mode-sign-in"
            >
              <Text style={[styles.modeText, mode === 'signIn' && styles.modeTextActive]}>
                Sign in
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: mode === 'signUp' }}
              onPress={() => changeMode('signUp')}
              style={[styles.modeButton, mode === 'signUp' && styles.modeButtonActive]}
              testID="auth-mode-sign-up"
            >
              <Text style={[styles.modeText, mode === 'signUp' && styles.modeTextActive]}>
                Create account
              </Text>
            </Pressable>
          </View>

          {mode === 'signUp' ? (
            <View style={styles.field}>
              <Text style={styles.label}>Display name</Text>
              <TextInput
                autoCapitalize="words"
                editable={!isSubmitting}
                onChangeText={setDisplayName}
                placeholder="How should Pip call you?"
                placeholderTextColor={colors.muted}
                style={styles.input}
                testID="display-name-input"
                value={displayName}
              />
            </View>
          ) : null}

          <View style={styles.field}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              autoCapitalize="none"
              autoComplete="email"
              editable={!isSubmitting}
              keyboardType="email-address"
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor={colors.muted}
              style={styles.input}
              testID="email-input"
              value={email}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              autoCapitalize="none"
              autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'}
              editable={!isSubmitting}
              onChangeText={setPassword}
              placeholder={mode === 'signUp' ? 'At least 8 characters' : 'Your password'}
              placeholderTextColor={colors.muted}
              secureTextEntry
              style={styles.input}
              testID="password-input"
              value={password}
            />
          </View>

          {error ? (
            <Text accessibilityRole="alert" style={styles.error}>
              {error}
            </Text>
          ) : null}

          <Pressable
            accessibilityRole="button"
            disabled={isSubmitting}
            onPress={handleSubmit}
            style={[styles.submit, isSubmitting && styles.disabled]}
            testID="auth-submit"
          >
            {isSubmitting ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text style={styles.submitText}>
                {mode === 'signIn' ? 'Sign in' : 'Create account'}
              </Text>
            )}
          </Pressable>

          <Text style={styles.note}>
            Stage 2 stores your account and progress on this device. Cloud sync is not configured.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  logoMark: {
    width: 34,
    height: 34,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  brand: {
    color: colors.primaryDark,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 2,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  modeSwitch: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceMuted,
    borderRadius: radii.md,
    padding: spacing.xs,
    marginBottom: spacing.xl,
  },
  modeButton: {
    flex: 1,
    alignItems: 'center',
    borderRadius: radii.sm,
    paddingVertical: spacing.md,
  },
  modeButtonActive: {
    backgroundColor: colors.surface,
    ...cardShadow,
  },
  modeText: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
  },
  modeTextActive: {
    color: colors.primary,
  },
  field: {
    marginBottom: spacing.lg,
  },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: radii.md,
    color: colors.text,
    fontSize: 15,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  error: {
    color: '#B54856',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: spacing.md,
  },
  submit: {
    minHeight: 52,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: radii.md,
    marginTop: spacing.sm,
  },
  disabled: {
    opacity: 0.6,
  },
  submitText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
  note: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
