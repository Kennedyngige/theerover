import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, StatusBar, FlatList,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Radius, Shadow, Typography } from '../theme';

const MEMBERS = [
  { id: 1, name: 'James Odhiambo', role: 'Rover Scout', patrol: 'Eagle', emoji: '🧑🏾', stage: 'Journey' },
  { id: 2, name: 'Amina Hassan', role: 'Rover Mate', patrol: 'Lion', emoji: '👩🏾', stage: 'Departure' },
  { id: 3, name: 'Brian Otieno', role: 'Rover Scout', patrol: 'Eagle', emoji: '🧑🏿', stage: 'Journey' },
  { id: 4, name: 'Grace Wanjiku', role: 'Patrol Leader', patrol: 'Lion', emoji: '👩🏽', stage: 'Journey' },
  { id: 5, name: 'Kevin Mwangi', role: 'Rover Scout', patrol: 'Buffalo', emoji: '🧑🏽', stage: 'Discovery' },
  { id: 6, name: 'Fatuma Ali', role: 'Rover Scout', patrol: 'Buffalo', emoji: '👩🏿', stage: 'Discovery' },
  { id: 7, name: 'Daniel Kipchoge', role: 'Scout Leader', patrol: 'All', emoji: '👨🏾', stage: 'Leader' },
  { id: 8, name: 'Susan Ndolo', role: 'Rover Scout', patrol: 'Eagle', emoji: '👩🏾', stage: 'Journey' },
];

const EVENTS = [
  { id: 1, title: 'Community Service Day', date: 'May 15', location: 'Nairobi CBD', type: 'Service', emoji: '🤝', desc: 'Join us for a full day of community cleanup and tree planting around Nairobi CBD. Wear uniform.' },
  { id: 2, title: 'Monthly Crew Meeting', date: 'May 4', location: 'JKUAT Grounds', type: 'Meeting', emoji: '📋', desc: 'Monthly badge progress review and project planning session. Attendance compulsory.' },
  { id: 3, title: 'National Jamboree 2025', date: 'Jun 20', location: 'Rowallan Camp', type: 'Jamboree', emoji: '🏕️', desc: 'Annual national gathering. Register before May 31. Bring full camping gear.' },
  { id: 4, title: 'First Aid Training', date: 'May 22', location: 'St. John\'s Nairobi', type: 'Training', emoji: '🩺', desc: 'Earn your First Aid badge. Bring ID for certificate registration.' },
];

const PROJECTS = [
  { id: 1, title: 'Kibera School Renovation', status: 'Completed', impact: '200+ pupils benefited', emoji: '🏫', date: 'Mar 2025' },
  { id: 2, title: 'Tree Planting Drive', status: 'Completed', impact: '500 trees planted', emoji: '🌳', date: 'Jan 2025' },
  { id: 3, title: 'Literacy Campaign', status: 'Active', impact: '30 adults taught', emoji: '📚', date: 'Ongoing' },
  { id: 4, title: 'Blood Donation Drive', status: 'Upcoming', impact: 'Target: 100 units', emoji: '🩸', date: 'Jun 2025' },
];

const TABS = ['Members', 'Events', 'Projects', 'Gallery'];

const typeColors = {
  Service: Colors.success, Meeting: Colors.purple600,
  Jamboree: Colors.gold500, Training: Colors.info,
};

export default function UnitScreen({ navigation }) {
  const [tab, setTab] = useState('Members');
  const tabAnim = useRef(new Animated.Value(0)).current;
  const headerOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(headerOpacity, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);

  const switchTab = (t) => {
    setTab(t);
    Animated.spring(tabAnim, { toValue: TABS.indexOf(t), tension: 80, friction: 12, useNativeDriver: false }).start();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <LinearGradient colors={[Colors.purple900, Colors.purple700, Colors.purple600]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
        <View style={styles.hdeco1} /><View style={styles.hdeco2} />
        <Animated.View style={{ opacity: headerOpacity }}>
          <View style={styles.unitLogoRow}>
            <View style={styles.unitLogo}><Text style={{ fontSize: 32 }}>🏫</Text></View>
            <View>
              <Text style={styles.unitName}>JKUAT Scout Unit</Text>
              <Text style={styles.unitSub}>Jomo Kenyatta University · Nairobi</Text>
              <View style={styles.unitPill}><Text style={styles.unitPillTxt}>JASIRI CREW</Text></View>
            </View>
          </View>
          <View style={styles.unitStats}>
            {[['8', 'Members'], ['3', 'Projects'], ['4', 'Events'], ['2', 'Patrols']].map(([n, l]) => (
              <View key={l} style={styles.unitStat}>
                <Text style={styles.unitStatNum}>{n}</Text>
                <Text style={styles.unitStatLbl}>{l}</Text>
              </View>
            ))}
          </View>
        </Animated.View>
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabBar}>
        {TABS.map((t) => (
          <TouchableOpacity key={t} style={styles.tabBtn} onPress={() => switchTab(t)}>
            <Text style={[styles.tabTxt, tab === t && styles.tabTxtActive]}>{t}</Text>
            {tab === t && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        {/* MEMBERS */}
        {tab === 'Members' && (
          <View style={styles.body}>
            <Text style={styles.sectionTitle}>Unit Members ({MEMBERS.length})</Text>
            {MEMBERS.map((m) => (
              <TouchableOpacity key={m.id} style={styles.memberCard} activeOpacity={0.85}>
                <View style={styles.memberAvatar}><Text style={{ fontSize: 26 }}>{m.emoji}</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.memberName}>{m.name}</Text>
                  <Text style={styles.memberRole}>{m.role} · {m.patrol} Patrol</Text>
                </View>
                <View style={[styles.stageBadge, { backgroundColor: m.stage === 'Leader' ? Colors.gold100 : m.stage === 'Departure' ? Colors.successLight : Colors.purple100 }]}>
                  <Text style={[styles.stageBadgeTxt, { color: m.stage === 'Leader' ? Colors.gold600 : m.stage === 'Departure' ? Colors.success : Colors.purple600 }]}>{m.stage}</Text>
                </View>
              </TouchableOpacity>
            ))}
            <View style={{ height: 100 }} />
          </View>
        )}

        {/* EVENTS */}
        {tab === 'Events' && (
          <View style={styles.body}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            {EVENTS.map((e) => (
              <TouchableOpacity key={e.id} style={styles.eventCard} activeOpacity={0.88}>
                <View style={[styles.eventDateBox, { borderColor: typeColors[e.type] || Colors.purple400 }]}>
                  <Text style={styles.eventDay}>{e.date.split(' ')[1]}</Text>
                  <Text style={styles.eventMonth}>{e.date.split(' ')[0].toUpperCase()}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.eventHeaderRow}>
                    <Text style={styles.eventTitle}>{e.title}</Text>
                    <View style={[styles.eventTypePill, { backgroundColor: (typeColors[e.type] || Colors.purple400) + '20' }]}>
                      <Text style={[styles.eventTypeTxt, { color: typeColors[e.type] || Colors.purple400 }]}>{e.type}</Text>
                    </View>
                  </View>
                  <Text style={styles.eventLocation}>📍 {e.location}</Text>
                  <Text style={styles.eventDesc} numberOfLines={2}>{e.desc}</Text>
                </View>
              </TouchableOpacity>
            ))}
            <View style={{ height: 100 }} />
          </View>
        )}

        {/* PROJECTS */}
        {tab === 'Projects' && (
          <View style={styles.body}>
            <Text style={styles.sectionTitle}>Community Projects</Text>
            {PROJECTS.map((p) => (
              <TouchableOpacity key={p.id} style={styles.projectCard} activeOpacity={0.88}>
                <View style={styles.projectIconWrap}><Text style={{ fontSize: 28 }}>{p.emoji}</Text></View>
                <View style={{ flex: 1 }}>
                  <View style={styles.projectHeaderRow}>
                    <Text style={styles.projectTitle}>{p.title}</Text>
                    <View style={[styles.projectStatusPill, {
                      backgroundColor: p.status === 'Completed' ? Colors.successLight : p.status === 'Active' ? Colors.purple100 : Colors.gold50,
                    }]}>
                      <Text style={[styles.projectStatusTxt, {
                        color: p.status === 'Completed' ? Colors.success : p.status === 'Active' ? Colors.purple600 : Colors.gold600,
                      }]}>{p.status}</Text>
                    </View>
                  </View>
                  <Text style={styles.projectImpact}>💡 {p.impact}</Text>
                  <Text style={styles.projectDate}>📅 {p.date}</Text>
                </View>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.newProjectBtn}>
              <LinearGradient colors={[Colors.purple700, Colors.purple500]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.newProjectGrad}>
                <Text style={styles.newProjectTxt}>+ Propose New Project</Text>
              </LinearGradient>
            </TouchableOpacity>
            <View style={{ height: 100 }} />
          </View>
        )}

        {/* GALLERY */}
        {tab === 'Gallery' && (
          <View style={styles.body}>
            <Text style={styles.sectionTitle}>Photo Gallery</Text>
            <View style={styles.galleryGrid}>
              {['🏕️','🌲','🤝','📋','🏃','🩺','🌳','🎖️','🏫','📸','🔥','⭐'].map((emoji, i) => (
                <TouchableOpacity key={i} style={styles.galleryItem} activeOpacity={0.85}>
                  <LinearGradient
                    colors={i % 3 === 0 ? [Colors.purple800, Colors.purple600] : i % 3 === 1 ? [Colors.purple900, Colors.purple700] : [Colors.gold600, Colors.gold400]}
                    style={styles.galleryItemGrad}
                  >
                    <Text style={{ fontSize: 36 }}>{emoji}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </View>
            <View style={{ height: 100 }} />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.offWhite },
  header: { paddingTop: 56, paddingHorizontal: 24, paddingBottom: 24, position: 'relative', overflow: 'hidden' },
  hdeco1: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.04)', top: -60, right: -50 },
  hdeco2: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.03)', bottom: -30, left: -20 },
  unitLogoRow: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 },
  unitLogo: { width: 64, height: 64, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: 'rgba(245,166,35,0.4)' },
  unitName: { fontFamily: Typography.display, fontSize: 20, color: '#fff' },
  unitSub: { fontFamily: Typography.body, fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 2 },
  unitPill: { marginTop: 6, backgroundColor: 'rgba(245,166,35,0.2)', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: Radius.full, borderWidth: 1, borderColor: 'rgba(245,166,35,0.3)' },
  unitPillTxt: { fontFamily: Typography.bodyMedium, fontSize: 9, color: Colors.gold400, letterSpacing: 1.5 },
  unitStats: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: Radius.lg, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  unitStat: { flex: 1, alignItems: 'center' },
  unitStatNum: { fontFamily: Typography.display, fontSize: 22, color: '#fff' },
  unitStatLbl: { fontFamily: Typography.body, fontSize: 10, color: 'rgba(255,255,255,0.45)', marginTop: 2, letterSpacing: 0.5 },
  tabBar: { flexDirection: 'row', backgroundColor: Colors.white, borderBottomWidth: 1, borderBottomColor: Colors.gray100, paddingHorizontal: 8 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 14, position: 'relative' },
  tabTxt: { fontFamily: Typography.bodyMedium, fontSize: 13, color: Colors.gray400 },
  tabTxtActive: { color: Colors.purple600, fontFamily: Typography.bodySemiBold },
  tabUnderline: { position: 'absolute', bottom: 0, left: 8, right: 8, height: 2.5, backgroundColor: Colors.purple600, borderRadius: 2 },
  body: { padding: 20 },
  sectionTitle: { fontFamily: Typography.bodySemiBold, fontSize: 11, color: Colors.gray400, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14 },
  memberCard: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 10, ...Shadow.sm },
  memberAvatar: { width: 50, height: 50, borderRadius: 16, backgroundColor: Colors.purple100, alignItems: 'center', justifyContent: 'center' },
  memberName: { fontFamily: Typography.bodySemiBold, fontSize: 14, color: Colors.gray800 },
  memberRole: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray400, marginTop: 2 },
  stageBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  stageBadgeTxt: { fontFamily: Typography.bodyMedium, fontSize: 11 },
  eventCard: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 16, flexDirection: 'row', gap: 14, marginBottom: 12, ...Shadow.sm },
  eventDateBox: { width: 52, height: 56, borderRadius: 14, backgroundColor: Colors.purple50, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, flexShrink: 0 },
  eventDay: { fontFamily: Typography.display, fontSize: 20, color: Colors.purple700, lineHeight: 24 },
  eventMonth: { fontFamily: Typography.bodyMedium, fontSize: 9, color: Colors.purple400, letterSpacing: 1 },
  eventHeaderRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 4 },
  eventTitle: { fontFamily: Typography.bodySemiBold, fontSize: 14, color: Colors.gray800, flex: 1 },
  eventTypePill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radius.full, flexShrink: 0 },
  eventTypeTxt: { fontFamily: Typography.bodyMedium, fontSize: 10 },
  eventLocation: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray400, marginBottom: 4 },
  eventDesc: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray600, lineHeight: 17 },
  projectCard: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 16, flexDirection: 'row', gap: 14, marginBottom: 12, ...Shadow.sm },
  projectIconWrap: { width: 54, height: 54, borderRadius: 16, backgroundColor: Colors.purple100, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  projectHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  projectTitle: { fontFamily: Typography.bodySemiBold, fontSize: 14, color: Colors.gray800, flex: 1 },
  projectStatusPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radius.full },
  projectStatusTxt: { fontFamily: Typography.bodyMedium, fontSize: 11 },
  projectImpact: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray600, marginBottom: 3 },
  projectDate: { fontFamily: Typography.body, fontSize: 11, color: Colors.gray400 },
  newProjectBtn: { marginTop: 8, borderRadius: Radius.xl, overflow: 'hidden', ...Shadow.md },
  newProjectGrad: { paddingVertical: 16, alignItems: 'center' },
  newProjectTxt: { fontFamily: Typography.bodySemiBold, fontSize: 15, color: '#fff' },
  galleryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  galleryItem: { width: '31%', aspectRatio: 1, borderRadius: Radius.lg, overflow: 'hidden' },
  galleryItemGrad: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
