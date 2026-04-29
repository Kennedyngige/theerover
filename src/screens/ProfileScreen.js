import React, { useRef, useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, StatusBar, Switch,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Radius, Shadow, Typography } from '../theme';

const SettingRow = ({ icon, label, value, onPress, toggle, toggled, onToggle, danger }) => (
  <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={0.75}>
    <View style={[styles.settingIcon, danger && { backgroundColor: Colors.dangerLight }]}>
      <Text style={{ fontSize: 18 }}>{icon}</Text>
    </View>
    <View style={{ flex: 1 }}>
      <Text style={[styles.settingLabel, danger && { color: Colors.danger }]}>{label}</Text>
      {value ? <Text style={styles.settingValue}>{value}</Text> : null}
    </View>
    {toggle
      ? <Switch value={toggled} onValueChange={onToggle} trackColor={{ true: Colors.purple500, false: Colors.gray100 }} thumbColor="#fff" />
      : <Text style={[styles.settingArrow, danger && { color: Colors.danger }]}>›</Text>}
  </TouchableOpacity>
);

export default function ProfileScreen({ navigation }) {
  const [notifs, setNotifs] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const headerY = useRef(new Animated.Value(-20)).current;
  const headerOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(headerY, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const badges = [
    { emoji: '❤️', name: 'Afya' },
    { emoji: '🇰🇪', name: 'Mzalendo' },
    { emoji: '💎', name: 'CraftStar' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <LinearGradient colors={[Colors.purple900, Colors.purple700, Colors.purple600]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
          <View style={styles.headerDeco1} />
          <View style={styles.headerDeco2} />
          <Animated.View style={{ alignItems: 'center', opacity: headerOpacity, transform: [{ translateY: headerY }] }}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>🧑🏾</Text>
              <View style={styles.avatarBadge}><Text style={{ fontSize: 14 }}>⭐</Text></View>
            </View>
            <Text style={styles.profileName}>James Odhiambo</Text>
            <Text style={styles.profileRole}>Rover Scout</Text>
            <View style={styles.unitPill}>
              <Text style={styles.unitPillTxt}>🏫 JKUAT Scout Unit</Text>
            </View>

            <View style={styles.statsRow}>
              {[['3', 'Badges'], ['2', 'Stage'], ['8mo', 'Active'], ['40%', 'Progress']].map(([n, l]) => (
                <View key={l} style={styles.statBox}>
                  <Text style={styles.statNum}>{n}</Text>
                  <Text style={styles.statLbl}>{l}</Text>
                </View>
              ))}
            </View>
          </Animated.View>
        </LinearGradient>

        <View style={styles.body}>

          {/* Earned Badges */}
          <Text style={styles.sectionTitle}>Earned Badges</Text>
          <View style={styles.badgesRow}>
            {badges.map((b, i) => (
              <View key={i} style={styles.earnedBadge}>
                <Text style={{ fontSize: 30 }}>{b.emoji}</Text>
                <Text style={styles.earnedBadgeName}>{b.name}</Text>
              </View>
            ))}
            <TouchableOpacity style={styles.earnedBadgeMore} onPress={() => navigation.navigate('Badges')}>
              <Text style={styles.earnedBadgeMoreTxt}>View All →</Text>
            </TouchableOpacity>
          </View>

          {/* Scout Info */}
          <Text style={styles.sectionTitle}>Scout Information</Text>
          <View style={styles.card}>
            {[
              ['👤', 'Full Name', 'James Odhiambo'],
              ['📧', 'Email', 'james@jkuat.ac.ke'],
              ['📅', 'Invested On', '12 August 2024'],
              ['🗺️', 'Current Stage', 'Journey Stage'],
              ['⚓', 'Patrol', 'Eagle Patrol'],
              ['🏫', 'Unit', 'JKUAT Scout Unit'],
            ].map(([icon, label, val]) => (
              <SettingRow key={label} icon={icon} label={label} value={val} />
            ))}
          </View>

          {/* Settings */}
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.card}>
            <SettingRow icon="🔔" label="Push Notifications" toggle toggled={notifs} onToggle={setNotifs} />
            <SettingRow icon="🌙" label="Dark Mode" toggle toggled={darkMode} onToggle={setDarkMode} />
            <SettingRow icon="🔒" label="Change Password" onPress={() => {}} />
            <SettingRow icon="📱" label="App Version" value="RoverHub v1.0.0" />
          </View>

          {/* About */}
          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.card}>
            <SettingRow icon="📋" label="Scout Law & Promise" onPress={() => {}} />
            <SettingRow icon="📚" label="Jasiri Handbook" onPress={() => navigation.navigate('Handbook')} />
            <SettingRow icon="🌐" label="KSA Website" value="kenyascouts.org" onPress={() => {}} />
            <SettingRow icon="💻" label="Built by Kendrick Tech" value="React Native · Firebase" onPress={() => {}} />
          </View>

          {/* Scout Promise */}
          <View style={styles.promiseCard}>
            <LinearGradient colors={[Colors.purple900, Colors.purple800]} style={styles.promiseGrad}>
              <Text style={styles.promiseTitle}>Scout Promise</Text>
              <Text style={styles.promiseTxt}>
                "On my honour, I promise that I will do my best; To do my duty to God and to my country; To help other people at all times; To obey the Scout law."
              </Text>
            </LinearGradient>
          </View>

          {/* Logout */}
          <View style={styles.card}>
            <SettingRow icon="🚪" label="Sign Out" danger onPress={() => {}} />
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.offWhite },
  header: { paddingTop: 56, paddingHorizontal: 24, paddingBottom: 36, position: 'relative', overflow: 'hidden' },
  headerDeco1: { position: 'absolute', width: 220, height: 220, borderRadius: 110, backgroundColor: 'rgba(255,255,255,0.04)', top: -80, right: -60 },
  headerDeco2: { position: 'absolute', width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255,255,255,0.03)', bottom: -40, left: -30 },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: 'rgba(245,166,35,0.5)', position: 'relative' },
  avatarEmoji: { fontSize: 48 },
  avatarBadge: { position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: Colors.gold400, alignItems: 'center', justifyContent: 'center' },
  profileName: { fontFamily: Typography.display, fontSize: 24, color: '#fff', marginTop: 14 },
  profileRole: { fontFamily: Typography.body, fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4 },
  unitPill: { marginTop: 10, backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 16, paddingVertical: 7, borderRadius: Radius.full, borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  unitPillTxt: { fontFamily: Typography.bodyMedium, fontSize: 12, color: 'rgba(255,255,255,0.85)' },
  statsRow: { flexDirection: 'row', marginTop: 24, gap: 4 },
  statBox: { flex: 1, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: Radius.lg, paddingVertical: 12, marginHorizontal: 3 },
  statNum: { fontFamily: Typography.display, fontSize: 20, color: '#fff' },
  statLbl: { fontFamily: Typography.body, fontSize: 10, color: 'rgba(255,255,255,0.5)', marginTop: 2, letterSpacing: 0.5 },
  body: { padding: 20 },
  sectionTitle: { fontFamily: Typography.bodySemiBold, fontSize: 11, color: Colors.gray400, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12, marginTop: 8 },
  card: { backgroundColor: Colors.white, borderRadius: Radius.xl, marginBottom: 20, overflow: 'hidden', ...Shadow.sm },
  settingRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderBottomWidth: 1, borderBottomColor: Colors.gray50 },
  settingIcon: { width: 38, height: 38, borderRadius: 11, backgroundColor: Colors.purple50, alignItems: 'center', justifyContent: 'center' },
  settingLabel: { fontFamily: Typography.bodyMedium, fontSize: 14, color: Colors.gray800 },
  settingValue: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray400, marginTop: 2 },
  settingArrow: { fontSize: 22, color: Colors.gray200 },
  badgesRow: { flexDirection: 'row', gap: 10, marginBottom: 20, flexWrap: 'wrap' },
  earnedBadge: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 14, alignItems: 'center', gap: 6, ...Shadow.sm, minWidth: 80 },
  earnedBadgeName: { fontFamily: Typography.bodyMedium, fontSize: 11, color: Colors.gray600 },
  earnedBadgeMore: { backgroundColor: Colors.purple100, borderRadius: Radius.xl, padding: 14, alignItems: 'center', justifyContent: 'center', minWidth: 80 },
  earnedBadgeMoreTxt: { fontFamily: Typography.bodyMedium, fontSize: 12, color: Colors.purple600 },
  promiseCard: { borderRadius: Radius.xl, overflow: 'hidden', marginBottom: 20, ...Shadow.md },
  promiseGrad: { padding: 22 },
  promiseTitle: { fontFamily: Typography.display, fontSize: 18, color: Colors.gold400, marginBottom: 12 },
  promiseTxt: { fontFamily: Typography.body, fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 22, fontStyle: 'italic' },
});
