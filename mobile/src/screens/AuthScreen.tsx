import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Alert,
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
import { useTheme } from '../context/ThemeContext';

interface AuthScreenProps {
  onSuccess?: () => void;
}

export function AuthScreen({ onSuccess }: AuthScreenProps) {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [isSignIn, setIsSignIn] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);

  const handleSubmit = () => {
    if (onSuccess) {
      onSuccess();
    } else {
      navigation.navigate('HomeDrawer' as never);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* Brand Header */}
          <View style={styles.brandRow}>
            <View style={styles.brandLeft}>
              <View
                style={[styles.logoBox, { backgroundColor: colors.primary }]}
              >
                <MaterialIcons
                  name="explore"
                  size={20}
                  color={colors.onPrimary}
                />
              </View>
              <Text style={[styles.brandName, { color: colors.text }]}>
                Rabeeb
              </Text>
            </View>
            <Text style={[styles.appLabel, { color: colors.subtext }]}>
              Mobile App
            </Text>
          </View>

          {/* Auth Form */}
          <View style={styles.formWrap}>
            <View style={styles.headingBlock}>
              <Text style={[styles.heading, { color: colors.text }]}>
                {isSignIn ? 'Welcome back' : 'Create account'}
              </Text>
              <Text style={[styles.subheading, { color: colors.subtext }]}>
                {isSignIn
                  ? 'Sign in to sync your courses, offline downloads, and notes.'
                  : 'Start learning offline with saved lessons and daily reminders.'}
              </Text>
            </View>

            {!isSignIn && (
              <View style={styles.field}>
                <Text style={[styles.label, { color: colors.text }]}>
                  Full name
                </Text>
                <TextInput
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="Alex Rivera"
                  placeholderTextColor={colors.subtext}
                  style={[
                    styles.input,
                    {
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                      color: colors.text,
                    },
                  ]}
                />
              </View>
            )}

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.text }]}>
                Email address
              </Text>
              <TextInput
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholder="alex.rivera@example.com"
                placeholderTextColor={colors.subtext}
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
              />
            </View>

            <View style={styles.field}>
              <Text style={[styles.label, { color: colors.text }]}>
                Password
              </Text>
              <View
                style={[
                  styles.pwWrap,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  placeholder="At least 8 characters"
                  placeholderTextColor={colors.subtext}
                  style={[styles.pwInput, { color: colors.text }]}
                />
                <Pressable
                  onPress={() => setShowPassword((p) => !p)}
                  style={styles.eyeBtn}
                  accessibilityLabel="Toggle password visibility"
                >
                  <MaterialIcons
                    name={showPassword ? 'visibility-off' : 'visibility'}
                    size={20}
                    color={colors.subtext}
                  />
                </Pressable>
              </View>
            </View>

            {!isSignIn && (
              <Pressable
                onPress={() => setAgreed((a) => !a)}
                style={styles.termsRow}
              >
                <MaterialIcons
                  name={agreed ? 'check-box' : 'check-box-outline-blank'}
                  size={20}
                  color={agreed ? colors.primary : colors.subtext}
                />
                <Text style={[styles.termsText, { color: colors.subtext }]}>
                  I agree to the Terms of Service and Privacy Policy.
                </Text>
              </Pressable>
            )}

            <Pressable
              onPress={handleSubmit}
              style={[styles.submitBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.submitText, { color: colors.onPrimary }]}>
                {isSignIn ? 'Sign In' : 'Create Account'}
              </Text>
            </Pressable>

            <View style={styles.dividerRow}>
              <View
                style={[styles.dividerLine, { backgroundColor: colors.border }]}
              />
              <Text style={[styles.dividerText, { color: colors.subtext }]}>
                OR {isSignIn ? 'SIGN IN' : 'SIGN UP'} WITH
              </Text>
              <View
                style={[styles.dividerLine, { backgroundColor: colors.border }]}
              />
            </View>

            <View style={styles.socialRow}>
              <Pressable
                onPress={onSuccess}
                style={[
                  styles.socialBtn,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <Text style={[styles.socialText, { color: colors.text }]}>
                  Google
                </Text>
              </Pressable>
              <Pressable
                onPress={onSuccess}
                style={[
                  styles.socialBtn,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <Text style={[styles.socialText, { color: colors.text }]}>
                  GitHub
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Footer Sign In Link */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: colors.subtext }]}>
              {isSignIn
                ? 'New to Rabeeb? '
                : 'Already have an account? '}
            </Text>
            <Pressable onPress={() => setIsSignIn((s) => !s)}>
              <Text style={[styles.footerLink, { color: colors.primary }]}>
                {isSignIn ? 'Create an account' : 'Sign in'}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoBox: {
    width: 36,
    height: 36,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: { fontSize: 18, fontWeight: '700' },
  appLabel: { fontSize: 12, fontWeight: '600' },
  formWrap: { gap: 16, marginVertical: 20 },
  headingBlock: { gap: 4 },
  heading: { fontSize: 28, fontWeight: '700' },
  subheading: { fontSize: 14, lineHeight: 20 },
  field: { gap: 4 },
  label: { fontSize: 12, fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  pwWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 6,
  },
  pwInput: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  eyeBtn: { paddingHorizontal: 10 },
  termsRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  termsText: { flex: 1, fontSize: 12 },
  submitBtn: {
    paddingVertical: 13,
    borderRadius: 6,
    alignItems: 'center',
  },
  submitText: { fontSize: 14, fontWeight: '600' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dividerLine: { flex: 1, height: 1 },
  dividerText: { fontSize: 11, fontWeight: '600' },
  socialRow: { flexDirection: 'row', gap: 8 },
  socialBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
  },
  socialText: { fontSize: 12, fontWeight: '600' },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: { fontSize: 14 },
  footerLink: { fontSize: 14, fontWeight: '600' },
});
