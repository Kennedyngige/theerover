import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, StatusBar, Dimensions, ImageBackground,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Spacing, Radius, Shadow, Typography } from '../theme';

const { width } = Dimensions.get('window');

const QuickCard = ({ icon, title, sub, color, onPress, delay = 0 }) => {
  const scale = useRef(new Animated.Value(0.85)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, tension: 80, friction: 9, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    }, delay);
  }, []);

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.95, duration: 80, useNativeDriver: true }),
      Animated.spring(scale, { toValue: 1, tension: 200, friction: 10, useNativeDriver: true }),
    ]).start();
    onPress && onPress();
  };

  return (
    <Animated.View style={{ transform: [{ scale }], opacity, flex: 1 }}>
      <TouchableOpacity style={styles.quickCard} onPress={handlePress} activeOpacity={0.9}>
        <View style={[styles.quickCardIcon, { backgroundColor: color }]}>
          <Text style={styles.quickCardEmoji}>{icon}</Text>
        </View>
        <Text style={styles.quickCardTitle}>{title}</Text>
        <Text style={styles.quickCardSub}>{sub}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const AnnouncementCard = ({ title, body, time, icon }) => (
  <TouchableOpacity style={styles.announcementCard} activeOpacity={0.85}>
    <View style={styles.announcementIcon}>
      <Text style={{ fontSize: 20 }}>{icon}</Text>
    </View>
    <View style={{ flex: 1 }}>
      <View style={styles.announcementHeader}>
        <Text style={styles.announcementTitle}>{title}</Text>
        <Text style={styles.announcementTime}>{time}</Text>
      </View>
      <Text style={styles.announcementBody} numberOfLines={2}>{body}</Text>
    </View>
  </TouchableOpacity>
);

export default function HomeScreen({ navigation }) {
  const headerY = useRef(new Animated.Value(-20)).current;
  const headerOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(headerY, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.purple900} />
      <ScrollView showsVerticalScrollIndicator={false} bounces>

        {/* HEADER */}
        <LinearGradient
          colors={[Colors.purple900, Colors.purple700, Colors.purple600]}
          start={{ x: 0.1, y: 0 }} end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          {/* Decorative circles */}
          <View style={styles.headerDeco1} />
          <View style={styles.headerDeco2} />

          <Animated.View style={{ opacity: headerOpacity, transform: [{ translateY: headerY }] }}>
            <View style={styles.headerTop}>
              <View>
                <Text style={styles.headerGreeting}>Habari yako,</Text>
                <Text style={styles.headerName}>
                  James <Text style={styles.headerNameAccent}>Odhiambo</Text> 🏕
                </Text>
              </View>
              <TouchableOpacity style={styles.avatarBtn}>
                <Text style={styles.avatarEmoji}>🧑🏾</Text>
              </TouchableOpacity>
            </View>

            {/* Stage pill */}
            <View style={styles.stagePill}>
              <View style={styles.stageDot} />
              <Text style={styles.stagePillTxt}>JOURNEY STAGE • ACTIVE</Text>
            </View>

            {/* Progress */}
            <View style={styles.progressWrap}>
              <View style={styles.progressLabelRow}>
                <Text style={styles.progressLabel}>Overall Progress</Text>
                <Text style={styles.progressPct}>40%</Text>
              </View>
              <View style={styles.progressTrack}>
                <Animated.View style={[styles.progressFill, { width: '40%' }]} />
                <View style={styles.progressDot} />
              </View>
              <Text style={styles.progressSub}>3 badges earned · 8 remaining</Text>
            </View>
          </Animated.View>
        </LinearGradient>

        {/* BODY */}
        <View style={styles.body}>

          {/* Quick Access */}
          <Text style={styles.sectionTitle}>Quick Access</Text>
          <View style={styles.quickGrid}>
            <QuickCard icon="🎖️" title="Badges" sub="3 earned" color={Colors.purple100} delay={100} onPress={() => navigation.navigate('Badges')} />
            <QuickCard icon="🗺️" title="Journey" sub="Stage 2" color={Colors.gold100} delay={180} onPress={() => navigation.navigate('Journey')} />
          </View>
          <View style={styles.quickGrid}>
            <QuickCard icon="🏫" title="My Unit" sub="JKUAT Scouts" color={Colors.purple100} delay={260} onPress={() => navigation.navigate('Unit')} />
            <QuickCard icon="📚" title="Handbook" sub="Jasiri Guide" color={Colors.gold100} delay={340} onPress={() => navigation.navigate('Handbook')} />
          </View>

          {/* Feature Banner */}
          <TouchableOpacity style={styles.featureBanner} activeOpacity={0.9} onPress={() => navigation.navigate('Journey')}>
            <LinearGradient
              colors={[Colors.purple700, Colors.purple600, Colors.purple500]}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              style={styles.featureGradient}
            >
              <View style={styles.featureDeco} />
              <View style={{ flex: 1 }}>
                <View style={styles.featureBadgePill}>
                  <Text style={styles.featureBadgeTxt}>CURRENT FOCUS</Text>
                </View>
                <Text style={styles.featureTitle}>Journey Stage</Text>
                <Text style={styles.featureDesc}>Complete 6 growth dimensions to advance</Text>
                <View style={styles.dimPills}>
                  {['Physical ✓', 'Intellectual ✓', 'Emotional…', 'Social', 'Spiritual', 'Character'].map((d, i) => (
                    <View key={i} style={[styles.dimPill, i < 2 && styles.dimPillDone]}>
                      <Text style={[styles.dimPillTxt, i < 2 && styles.dimPillTxtDone]}>{d}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <Text style={styles.featureArrow}>›</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Gold Next Badge */}
          <TouchableOpacity style={styles.goldBanner} activeOpacity={0.9} onPress={() => navigation.navigate('Badges')}>
            <LinearGradient
              colors={['#C07A0A', '#E09012', '#F5A623']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
              style={styles.featureGradient}
            >
              <View style={[styles.featureDeco, { backgroundColor: 'rgba(255,255,255,0.1)' }]} />
              <View style={{ flex: 1 }}>
                <View style={[styles.featureBadgePill, { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                  <Text style={[styles.featureBadgeTxt, { color: Colors.purple900 }]}>NEXT ACHIEVEMENT</Text>
                </View>
                <Text style={[styles.featureTitle, { color: Colors.purple900 }]}>Project Star Badge ⭐</Text>
                <Text style={[styles.featureDesc, { color: 'rgba(45,27,110,0.7)' }]}>Plan and run a 6-month community project</Text>
              </View>
              <Text style={[styles.featureArrow, { color: Colors.purple900 }]}>›</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Announcements */}
          <Text style={styles.sectionTitle}>Announcements</Text>
          <View style={styles.announcementsWrap}>
            <AnnouncementCard
              icon="📢" title="Crew Meeting" time="2h ago"
              body="Monthly crew meeting this Saturday at 9am. Agenda: badge progress review and community project planning."
            />
            <AnnouncementCard
              icon="🏕️" title="Camp Registration Open" time="1d ago"
              body="Registrations for the National Jamboree are now open. Deadline: end of month."
            />
          </View>

          {/* Upcoming Event */}
          <TouchableOpacity style={styles.eventCard} activeOpacity={0.85}>
            <View style={styles.eventDate}>
              <Text style={styles.eventDay}>15</Text>
              <Text style={styles.eventMonth}>MAY</Text>
            </View>
            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>Community Service Day</Text>
              <Text style={styles.eventSub}>Nairobi · 8:00 AM – 4:00 PM</Text>
              <View style={styles.eventTag}>
                <Text style={styles.eventTagTxt}>SOCIAL DIMENSION</Text>
              </View>
            </View>
          </TouchableOpacity>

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
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  headerGreeting: { fontFamily: Typography.body, fontSize: 13, color: 'rgba(255,255,255,0.6)', letterSpacing: 0.5 },
  headerName: { fontFamily: Typography.display, fontSize: 26, color: '#fff', marginTop: 2 },
  headerNameAccent: { color: Colors.gold400 },
  avatarBtn: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'rgba(245,166,35,0.4)' },
  avatarEmoji: { fontSize: 26 },
  stagePill: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14, backgroundColor: 'rgba(255,255,255,0.1)', alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 6, borderRadius: Radius.full, borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  stageDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: Colors.gold400 },
  stagePillTxt: { fontFamily: Typography.bodyMedium, fontSize: 11, color: 'rgba(255,255,255,0.85)', letterSpacing: 1 },
  progressWrap: { marginTop: 18 },
  progressLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  progressLabel: { fontFamily: Typography.body, fontSize: 12, color: 'rgba(255,255,255,0.6)' },
  progressPct: { fontFamily: Typography.bodySemiBold, fontSize: 12, color: '#fff' },
  progressTrack: { height: 6, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 3, flexDirection: 'row', alignItems: 'center' },
  progressFill: { height: '100%', backgroundColor: Colors.gold400, borderRadius: 3 },
  progressDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: Colors.gold400, position: 'absolute', left: '40%', marginLeft: -6, borderWidth: 2, borderColor: '#fff' },
  progressSub: { fontFamily: Typography.body, fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 6 },

  body: { paddingHorizontal: 20, paddingTop: 24 },
  sectionTitle: { fontFamily: Typography.bodySemiBold, fontSize: 11, color: Colors.gray400, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14, marginTop: 4 },

  quickGrid: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  quickCard: { flex: 1, backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 18, ...Shadow.sm },
  quickCardIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  quickCardEmoji: { fontSize: 24 },
  quickCardTitle: { fontFamily: Typography.bodySemiBold, fontSize: 15, color: Colors.gray800 },
  quickCardSub: { fontFamily: Typography.body, fontSize: 11, color: Colors.gray400, marginTop: 3 },

  featureBanner: { marginBottom: 12, borderRadius: Radius.xl, overflow: 'hidden', ...Shadow.md },
  goldBanner: { marginBottom: 24, borderRadius: Radius.xl, overflow: 'hidden', ...Shadow.gold },
  featureGradient: { padding: 22, flexDirection: 'row', alignItems: 'center', position: 'relative', overflow: 'hidden' },
  featureDeco: { position: 'absolute', width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255,255,255,0.06)', top: -50, right: -30 },
  featureBadgePill: { backgroundColor: 'rgba(255,255,255,0.15)', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full, marginBottom: 8 },
  featureBadgeTxt: { fontFamily: Typography.bodyMedium, fontSize: 9, color: 'rgba(255,255,255,0.85)', letterSpacing: 1.5 },
  featureTitle: { fontFamily: Typography.display, fontSize: 19, color: '#fff', marginBottom: 4 },
  featureDesc: { fontFamily: Typography.body, fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 17 },
  dimPills: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  dimPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: Radius.full, backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  dimPillDone: { backgroundColor: 'rgba(245,166,35,0.25)', borderColor: 'rgba(245,166,35,0.4)' },
  dimPillTxt: { fontFamily: Typography.body, fontSize: 10, color: 'rgba(255,255,255,0.7)' },
  dimPillTxtDone: { color: Colors.gold300 },
  featureArrow: { fontSize: 28, color: 'rgba(255,255,255,0.5)', marginLeft: 8 },

  announcementsWrap: { gap: 10, marginBottom: 24 },
  announcementCard: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 16, flexDirection: 'row', gap: 14, alignItems: 'flex-start', ...Shadow.sm },
  announcementIcon: { width: 44, height: 44, borderRadius: 14, backgroundColor: Colors.purple100, alignItems: 'center', justifyContent: 'center' },
  announcementHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  announcementTitle: { fontFamily: Typography.bodySemiBold, fontSize: 14, color: Colors.gray800, flex: 1 },
  announcementTime: { fontFamily: Typography.body, fontSize: 11, color: Colors.gray400, marginLeft: 8 },
  announcementBody: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray600, lineHeight: 18 },

  eventCard: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 18, flexDirection: 'row', gap: 16, alignItems: 'flex-start', marginBottom: 16, ...Shadow.sm, borderLeftWidth: 3, borderLeftColor: Colors.purple600 },
  eventDate: { width: 52, height: 56, backgroundColor: Colors.purple100, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  eventDay: { fontFamily: Typography.display, fontSize: 22, color: Colors.purple700, lineHeight: 26 },
  eventMonth: { fontFamily: Typography.bodyMedium, fontSize: 10, color: Colors.purple400, letterSpacing: 1 },
  eventInfo: { flex: 1 },
  eventTitle: { fontFamily: Typography.bodySemiBold, fontSize: 15, color: Colors.gray800, marginBottom: 3 },
  eventSub: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray400, marginBottom: 8 },
  eventTag: { backgroundColor: Colors.purple100, alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  eventTagTxt: { fontFamily: Typography.bodyMedium, fontSize: 9, color: Colors.purple600, letterSpacing: 1 },
});
