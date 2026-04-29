import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, StatusBar, Modal, Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Spacing, Radius, Shadow, Typography } from '../theme';

const { width } = Dimensions.get('window');

const BADGES = [
  // Compulsory progression
  { id: 1, emoji: '🌟', name: 'Project Star Badge', type: 'compulsory', status: 'in-progress', desc: 'Formulate, actualize and sustain a community project for at least 6 months.', requirement: 'Choose and commit to a project. Keep records of activities. Report to crew leader at least 3 times.' },
  { id: 2, emoji: '🏅', name: 'Instructor Star Badge', type: 'compulsory', status: 'locked', desc: 'Guide a youth group to develop a sustainable project over 8 months.', requirement: 'Hold a Scouts Craft Star Badge. Guide a youth group. Demonstrate positive behaviour change.' },
  { id: 3, emoji: '⚓', name: 'Rovermate Star Badge', type: 'compulsory', status: 'locked', desc: 'Demonstrate leadership as a Jasiri Scout to the crew for 12 months.', requirement: 'Engage in Rovermate I & II residential training. Identify 3 life skills (First Aid compulsory).' },
  { id: 4, emoji: '👑', name: 'Chief Scout Award', type: 'highest', status: 'locked', desc: 'The highest award in Jasiri Scouting, granted by the Patron/Chief Scout.', requirement: 'Complete Journey Stage. Hold Chief Commissioner\'s Challenge Badge. Must be ≤ 26 years old.' },

  // Earned
  { id: 5, emoji: '❤️', name: 'Afya Badge', type: 'proficiency', status: 'earned', desc: 'Health and wellness badge covering disease prevention and community health.', requirement: 'Describe 5 killer diseases. Write on drug dangers. Explain STIs and prevention measures.' },
  { id: 6, emoji: '🇰🇪', name: 'Mzalendo Badge', type: 'proficiency', status: 'earned', desc: 'Patriotism badge: national history, democracy, and civic service.', requirement: 'Outline Kenya\'s political history. Explain national flag design. Participate in national service.' },
  { id: 7, emoji: '💎', name: 'Scout CraftStar Badge', type: 'compulsory', status: 'earned', desc: 'Demonstrates deep knowledge of Scout fundamentals and pioneering.', requirement: 'Know Scout law & promise. Demonstrate good knowledge of pioneering in Scouting.' },

  // In Progress / Not Started
  { id: 8, emoji: '🩺', name: 'First Aider Badge', type: 'proficiency', status: 'in-progress', desc: 'Comprehensive first aid skills from basic to advanced rescue techniques.', requirement: 'Hold valid First Aid certificate OR demonstrate principles and practice of First Aid and body structure knowledge.' },
  { id: 9, emoji: '🌿', name: 'Conservation Badge', type: 'proficiency', status: 'not-started', desc: 'Environmental awareness and active conservation project leadership.', requirement: 'Lead an expedition finding examples of nature damage and improvement. Explain global warming, ozone depletion, desertification.' },
  { id: 10, emoji: '💧', name: 'Food Security Badge', type: 'proficiency', status: 'not-started', desc: 'Food storage, farming practices, and food security awareness.', requirement: 'Describe traditional preservation methods. Identify 3 insects attacking crops. Maintain a food crop plot.' },
  { id: 11, emoji: '🏊', name: 'Lifesaver Badge', type: 'proficiency', status: 'not-started', desc: 'Advanced swimming and water rescue techniques.', requirement: 'Swim 500m. Demonstrate stride jump. Teach swimming to any Scout section level.' },
  { id: 12, emoji: '📚', name: 'Literacy Champion', type: 'proficiency', status: 'not-started', desc: 'Promote reading and writing skills in your community.', requirement: 'Teach at least 2 people to read and write. Be actively involved in literacy campaigns.' },
  { id: 13, emoji: '🌐', name: 'Online Safety Badge', type: 'suggested', status: 'not-started', desc: 'Digital literacy, cybersecurity awareness, and safe internet use.', requirement: 'Explain 4 online threats. Research cybercrimes. Create an internet safety app or poster.' },
  { id: 14, emoji: '🏔️', name: 'Mountain Rescue Badge', type: 'proficiency', status: 'not-started', desc: 'Mountaineering safety, altitude illness, and rescue procedures.', requirement: 'Describe altitude sickness treatment. List mountain accident causes. Demonstrate rescue procedures.' },
  { id: 15, emoji: '♿', name: 'PLWDs Champion Badge', type: 'proficiency', status: 'not-started', desc: 'Support persons with disabilities through Braille and sign language.', requirement: 'Write a short story in Braille OR spell 5 names in sign language and count to 20.' },
  { id: 16, emoji: '🎭', name: 'Utamaduni Badge', type: 'proficiency', status: 'not-started', desc: 'Celebrate and preserve Kenyan and African cultural heritage.', requirement: 'Design a traditional costume. Cook a traditional dish. Research how technology has changed culture.' },
  { id: 17, emoji: '⚕️', name: 'SRH Badge', type: 'compulsory', status: 'not-started', desc: 'Sexual and Reproductive Health education. COMPULSORY badge.', requirement: 'Research early marriage problems. Present a 20-min talk on dangers of early sexual engagement. Explain 5 teenage pregnancy problems.' },
  { id: 18, emoji: '🏃', name: 'Sportsperson Badge', type: 'proficiency', status: 'not-started', desc: 'Sports skill, physical fitness and mentoring younger scouts.', requirement: 'Choose a sport. Organize a 24-hr journey of at least 50km on foot or bicycle. Devise a weekly fitness routine.' },
];

const FILTERS = ['All', 'Compulsory', 'Proficiency', 'Earned', 'In Progress'];

const statusConfig = {
  earned: { label: 'Earned', bg: Colors.gold100, color: '#8B5E10', dot: Colors.gold400 },
  'in-progress': { label: 'In Progress', bg: Colors.purple100, color: Colors.purple700, dot: Colors.purple500 },
  locked: { label: 'Locked', bg: Colors.gray50, color: Colors.gray400, dot: Colors.gray200 },
  'not-started': { label: 'Not Started', bg: Colors.gray50, color: Colors.gray400, dot: Colors.gray200 },
};
const typeConfig = {
  compulsory: { label: 'Compulsory', color: Colors.purple600 },
  highest: { label: 'Highest Award', color: Colors.gold600 },
  proficiency: { label: 'Proficiency', color: Colors.purple400 },
  suggested: { label: 'Suggested', color: Colors.gray400 },
};

const BadgeCard = ({ badge, onPress, index }) => {
  const scale = useRef(new Animated.Value(0.88)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const cfg = statusConfig[badge.status];

  useEffect(() => {
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, tension: 80, friction: 9, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
    }, index * 60);
  }, []);

  return (
    <Animated.View style={{ transform: [{ scale }], opacity, flex: 1 }}>
      <TouchableOpacity style={[styles.badgeCard, badge.status === 'earned' && styles.badgeCardEarned]} onPress={() => onPress(badge)} activeOpacity={0.88}>
        {badge.status === 'earned' && <View style={styles.badgeTopBar} />}
        {badge.type === 'compulsory' && badge.status !== 'earned' && <View style={[styles.badgeTopBar, { backgroundColor: Colors.purple500 }]} />}
        {badge.type === 'highest' && <View style={[styles.badgeTopBar, { backgroundColor: Colors.gold400 }]} />}

        <Text style={styles.badgeEmoji}>{badge.emoji}</Text>
        <Text style={styles.badgeName} numberOfLines={2}>{badge.name}</Text>

        <View style={[styles.badgeStatusPill, { backgroundColor: cfg.bg }]}>
          <View style={[styles.badgeStatusDot, { backgroundColor: cfg.dot }]} />
          <Text style={[styles.badgeStatusTxt, { color: cfg.color }]}>{cfg.label}</Text>
        </View>

        {(badge.type === 'compulsory' || badge.type === 'highest') && (
          <View style={styles.badgeTypePill}>
            <Text style={[styles.badgeTypeTxt, { color: typeConfig[badge.type].color }]}>
              {typeConfig[badge.type].label}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

export default function BadgesScreen({ navigation }) {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const modalAnim = useRef(new Animated.Value(0)).current;

  const filtered = BADGES.filter(b => {
    if (filter === 'All') return true;
    if (filter === 'Compulsory') return b.type === 'compulsory' || b.type === 'highest';
    if (filter === 'Proficiency') return b.type === 'proficiency' || b.type === 'suggested';
    if (filter === 'Earned') return b.status === 'earned';
    if (filter === 'In Progress') return b.status === 'in-progress';
    return true;
  });

  const openBadge = (badge) => {
    setSelected(badge);
    Animated.spring(modalAnim, { toValue: 1, tension: 70, friction: 10, useNativeDriver: true }).start();
  };
  const closeBadge = () => {
    Animated.timing(modalAnim, { toValue: 0, duration: 250, useNativeDriver: true }).start(() => setSelected(null));
  };

  const earned = BADGES.filter(b => b.status === 'earned').length;
  const inProgress = BADGES.filter(b => b.status === 'in-progress').length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={[Colors.purple900, Colors.purple700, Colors.purple600]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
        <View style={styles.headerDeco} />
        <Text style={styles.headerTitle}>Badge Catalogue</Text>
        <Text style={styles.headerSub}>Jasiri Scout Programme</Text>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}><Text style={styles.statNum}>{earned}</Text><Text style={styles.statLbl}>Earned</Text></View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}><Text style={styles.statNum}>{inProgress}</Text><Text style={styles.statLbl}>In Progress</Text></View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}><Text style={styles.statNum}>{BADGES.length}</Text><Text style={styles.statLbl}>Total</Text></View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow} contentContainerStyle={{ gap: 8, paddingRight: 24 }}>
          {FILTERS.map(f => (
            <TouchableOpacity key={f} style={[styles.filterChip, filter === f && styles.filterChipActive]} onPress={() => setFilter(f)}>
              <Text style={[styles.filterChipTxt, filter === f && styles.filterChipTxtActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.gridWrap}>
        <View style={styles.grid}>
          {filtered.map((b, i) => (
            <BadgeCard key={b.id} badge={b} index={i} onPress={openBadge} />
          ))}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Badge Detail Modal */}
      <Modal visible={!!selected} transparent animationType="none">
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={closeBadge}>
          <Animated.View style={[styles.modalSheet, {
            transform: [{ translateY: modalAnim.interpolate({ inputRange: [0, 1], outputRange: [600, 0] }) }],
            opacity: modalAnim,
          }]}>
            <TouchableOpacity activeOpacity={1}>
              {selected && (() => {
                const cfg = statusConfig[selected.status];
                return (
                  <>
                    <LinearGradient colors={[Colors.purple900, Colors.purple700]} style={styles.modalHeader}>
                      <View style={styles.modalPill} />
                      <Text style={styles.modalEmoji}>{selected.emoji}</Text>
                      <Text style={styles.modalName}>{selected.name}</Text>
                      <View style={[styles.badgeStatusPill, { backgroundColor: 'rgba(255,255,255,0.15)', alignSelf: 'center', marginTop: 8 }]}>
                        <View style={[styles.badgeStatusDot, { backgroundColor: cfg.dot }]} />
                        <Text style={[styles.badgeStatusTxt, { color: '#fff' }]}>{cfg.label}</Text>
                      </View>
                    </LinearGradient>
                    <View style={styles.modalBody}>
                      <Text style={styles.modalSectionTitle}>About</Text>
                      <Text style={styles.modalDesc}>{selected.desc}</Text>
                      <Text style={[styles.modalSectionTitle, { marginTop: 20 }]}>Requirements</Text>
                      <Text style={styles.modalDesc}>{selected.requirement}</Text>
                      <TouchableOpacity style={styles.modalBtn} onPress={closeBadge}>
                        <LinearGradient colors={[Colors.purple700, Colors.purple500]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.modalBtnGrad}>
                          <Text style={styles.modalBtnTxt}>Start Working Towards This Badge</Text>
                        </LinearGradient>
                      </TouchableOpacity>
                    </View>
                  </>
                );
              })()}
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.offWhite },
  header: { paddingTop: 56, paddingBottom: 0, position: 'relative', overflow: 'hidden' },
  headerDeco: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.04)', top: -60, right: -50 },
  headerTitle: { fontFamily: Typography.display, fontSize: 28, color: '#fff', paddingHorizontal: 24, lineHeight: 34 },
  headerSub: { fontFamily: Typography.body, fontSize: 13, color: 'rgba(255,255,255,0.55)', paddingHorizontal: 24, marginTop: 4, marginBottom: 20 },
  statsRow: { flexDirection: 'row', marginHorizontal: 24, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: Radius.lg, padding: 16, marginBottom: 18, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  statBox: { flex: 1, alignItems: 'center' },
  statNum: { fontFamily: Typography.display, fontSize: 24, color: '#fff' },
  statLbl: { fontFamily: Typography.body, fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 2, letterSpacing: 0.5 },
  statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.15)' },
  filterRow: { paddingHorizontal: 24, marginBottom: 0 },
  filterChip: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: Radius.full, backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  filterChipActive: { backgroundColor: Colors.gold400, borderColor: Colors.gold400 },
  filterChipTxt: { fontFamily: Typography.bodyMedium, fontSize: 13, color: 'rgba(255,255,255,0.7)' },
  filterChipTxtActive: { color: Colors.purple900 },
  gridWrap: { padding: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  badgeCard: { width: (width - 44) / 2, backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 18, alignItems: 'center', overflow: 'hidden', ...Shadow.sm },
  badgeCardEarned: { borderWidth: 1.5, borderColor: Colors.gold200 },
  badgeTopBar: { position: 'absolute', top: 0, left: 0, right: 0, height: 3, backgroundColor: Colors.gold400 },
  badgeEmoji: { fontSize: 38, marginBottom: 10, marginTop: 6 },
  badgeName: { fontFamily: Typography.bodySemiBold, fontSize: 13, color: Colors.gray800, textAlign: 'center', lineHeight: 18, marginBottom: 10 },
  badgeStatusPill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  badgeStatusDot: { width: 6, height: 6, borderRadius: 3 },
  badgeStatusTxt: { fontFamily: Typography.bodyMedium, fontSize: 10, letterSpacing: 0.3 },
  badgeTypePill: { marginTop: 6, paddingHorizontal: 8, paddingVertical: 2 },
  badgeTypeTxt: { fontFamily: Typography.body, fontSize: 9, letterSpacing: 0.5 },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(26,15,69,0.7)', justifyContent: 'flex-end' },
  modalSheet: { backgroundColor: Colors.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden' },
  modalHeader: { padding: 28, paddingTop: 20, alignItems: 'center' },
  modalPill: { width: 40, height: 4, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)', marginBottom: 16 },
  modalEmoji: { fontSize: 56, marginBottom: 10 },
  modalName: { fontFamily: Typography.display, fontSize: 22, color: '#fff', textAlign: 'center' },
  modalBody: { padding: 24 },
  modalSectionTitle: { fontFamily: Typography.bodySemiBold, fontSize: 11, color: Colors.gray400, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 },
  modalDesc: { fontFamily: Typography.body, fontSize: 14, color: Colors.gray600, lineHeight: 22 },
  modalBtn: { marginTop: 24, borderRadius: Radius.xl, overflow: 'hidden', ...Shadow.md },
  modalBtnGrad: { paddingVertical: 16, alignItems: 'center' },
  modalBtnTxt: { fontFamily: Typography.bodySemiBold, fontSize: 15, color: '#fff' },
});
