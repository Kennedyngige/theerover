import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  Animated, StatusBar, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Radius, Shadow, Typography } from '../theme';

const InputField = ({ icon, placeholder, value, onChangeText, secureTextEntry, keyboardType }) => {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[styles.inputWrap, focused && styles.inputWrapFocused]}>
      <Text style={styles.inputIcon}>{icon}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={Colors.gray200}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoCapitalize="none"
      />
    </View>
  );
};

export function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handleLogin = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.97, duration: 80, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 200, friction: 10, useNativeDriver: true }),
    ]).start(() => navigation.replace('MainTabs'));
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={[Colors.purple900, Colors.purple800, Colors.purple700]} style={styles.container}>
        <View style={styles.deco1} /><View style={styles.deco2} />

        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Logo */}
          <View style={styles.logoWrap}>
            <View style={styles.logoRing}>
              <Text style={styles.logoEmoji}>🏕️</Text>
            </View>
            <Text style={styles.appName}>Rover<Text style={styles.appNameAccent}>Hub</Text></Text>
            <Text style={styles.appSub}>KENYA SCOUTS ASSOCIATION</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Welcome Back</Text>
            <Text style={styles.cardSub}>Sign in to your scout account</Text>

            <InputField icon="📧" placeholder="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" />
            <InputField icon="🔒" placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />

            <TouchableOpacity style={styles.forgotBtn}>
              <Text style={styles.forgotTxt}>Forgot password?</Text>
            </TouchableOpacity>

            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <TouchableOpacity onPress={handleLogin} activeOpacity={0.9}>
                <LinearGradient colors={[Colors.purple600, Colors.purple500]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.loginBtn}>
                  <Text style={styles.loginBtnTxt}>Sign In  →</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>

            <View style={styles.dividerRow}>
              <View style={styles.divider} />
              <Text style={styles.dividerTxt}>or</Text>
              <View style={styles.divider} />
            </View>

            <TouchableOpacity style={styles.googleBtn} activeOpacity={0.85}>
              <Text style={styles.googleBtnTxt}>🌐  Continue with Google</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.registerRow}>
            <Text style={styles.registerTxt}>New to RoverHub? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerLink}>Create Account</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footerTxt}>For Youth and Development · since 1910</Text>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

export function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', unit: '', password: '' });

  const handleRegister = () => navigation.replace('MainTabs');

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={[Colors.purple900, Colors.purple800, Colors.purple700]} style={styles.container}>
        <View style={styles.deco1} /><View style={styles.deco2} />
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.logoWrap}>
            <View style={styles.logoRing}>
              <Text style={styles.logoEmoji}>🏕️</Text>
            </View>
            <Text style={styles.appName}>Rover<Text style={styles.appNameAccent}>Hub</Text></Text>
            <Text style={styles.appSub}>JOIN THE MOVEMENT</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Create Account</Text>
            <Text style={styles.cardSub}>Register as a Jasiri Scout</Text>

            <InputField icon="👤" placeholder="Full Name" value={form.name} onChangeText={v => setForm({ ...form, name: v })} />
            <InputField icon="📧" placeholder="Email address" value={form.email} onChangeText={v => setForm({ ...form, email: v })} keyboardType="email-address" />
            <InputField icon="📱" placeholder="Phone number" value={form.phone} onChangeText={v => setForm({ ...form, phone: v })} keyboardType="phone-pad" />
            <InputField icon="🏫" placeholder="Scout Unit (e.g. JKUAT Scouts)" value={form.unit} onChangeText={v => setForm({ ...form, unit: v })} />
            <InputField icon="🔒" placeholder="Create password" value={form.password} onChangeText={v => setForm({ ...form, password: v })} secureTextEntry />

            <Text style={styles.termsNote}>
              By registering you agree to abide by the Scout Law and Promise, and the Kenya Scouts Association guidelines.
            </Text>

            <TouchableOpacity onPress={handleRegister} activeOpacity={0.9}>
              <LinearGradient colors={[Colors.purple600, Colors.purple500]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.loginBtn}>
                <Text style={styles.loginBtnTxt}>Create Account  →</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={styles.registerRow}>
            <Text style={styles.registerTxt}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.registerLink}>Sign In</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footerTxt}>For Youth and Development · since 1910</Text>
        </ScrollView>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  deco1: { position: 'absolute', width: 300, height: 300, borderRadius: 150, backgroundColor: 'rgba(255,255,255,0.04)', top: -100, right: -80 },
  deco2: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.03)', bottom: 80, left: -60 },
  scroll: { flexGrow: 1, alignItems: 'center', paddingHorizontal: 24, paddingTop: 80, paddingBottom: 40 },
  logoWrap: { alignItems: 'center', marginBottom: 36 },
  logoRing: { width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: 'rgba(245,166,35,0.4)', marginBottom: 16 },
  logoEmoji: { fontSize: 44 },
  appName: { fontFamily: Typography.display, fontSize: 40, color: '#fff', letterSpacing: -1 },
  appNameAccent: { color: Colors.gold400 },
  appSub: { fontFamily: Typography.bodyMedium, fontSize: 10, color: 'rgba(255,255,255,0.4)', letterSpacing: 3, marginTop: 4 },
  card: { width: '100%', backgroundColor: Colors.white, borderRadius: 28, padding: 24, ...Shadow.lg, marginBottom: 20 },
  cardTitle: { fontFamily: Typography.display, fontSize: 24, color: Colors.gray800, marginBottom: 4 },
  cardSub: { fontFamily: Typography.body, fontSize: 13, color: Colors.gray400, marginBottom: 24 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1.5, borderColor: Colors.gray100, borderRadius: Radius.lg, paddingHorizontal: 14, marginBottom: 12, backgroundColor: Colors.offWhite },
  inputWrapFocused: { borderColor: Colors.purple400, backgroundColor: Colors.purple50 },
  inputIcon: { fontSize: 18, marginRight: 10 },
  input: { flex: 1, fontFamily: Typography.body, fontSize: 14, color: Colors.gray800, paddingVertical: 14 },
  forgotBtn: { alignSelf: 'flex-end', marginBottom: 20, marginTop: 4 },
  forgotTxt: { fontFamily: Typography.bodyMedium, fontSize: 13, color: Colors.purple500 },
  loginBtn: { paddingVertical: 16, borderRadius: Radius.xl, alignItems: 'center', ...Shadow.md },
  loginBtnTxt: { fontFamily: Typography.bodySemiBold, fontSize: 16, color: '#fff' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginVertical: 18 },
  divider: { flex: 1, height: 1, backgroundColor: Colors.gray100 },
  dividerTxt: { fontFamily: Typography.body, fontSize: 13, color: Colors.gray400 },
  googleBtn: { borderWidth: 1.5, borderColor: Colors.gray100, borderRadius: Radius.xl, paddingVertical: 14, alignItems: 'center' },
  googleBtnTxt: { fontFamily: Typography.bodyMedium, fontSize: 14, color: Colors.gray700 },
  registerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  registerTxt: { fontFamily: Typography.body, fontSize: 14, color: 'rgba(255,255,255,0.6)' },
  registerLink: { fontFamily: Typography.bodySemiBold, fontSize: 14, color: Colors.gold400 },
  footerTxt: { fontFamily: Typography.body, fontSize: 11, color: 'rgba(255,255,255,0.25)', letterSpacing: 0.5 },
  termsNote: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray400, lineHeight: 18, marginVertical: 16, textAlign: 'center' },
});
