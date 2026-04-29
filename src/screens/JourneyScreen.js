import React, { useRef, useEffect } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Animated, StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Spacing, Radius, Shadow, Typography } from '../theme';

const STAGES = [
  {
    num: '1',
    title: 'Discovery Stage',
    subtitle: 'Pre-Investiture & Vigil',
    status: 'done',
    desc: 'Every Jasiri novice must complete pre-investiture training. Includes Scouting history, knots, first aid basics, four crew meetings, and a 3-month probationary period. The Vigil is a 6-hour overnight meditation before Investiture.',
    awards: ['Investiture Certificate', 'World Scout Badge', 'Kenya Emblem', 'Jasiri Section Scarf'],
  },
  {
    num: '2',
    title: 'Journey Stage',
    subtitle: '6 Growth Dimensions',
    status: 'active',
    desc: 'Complete all activities in 6 development dimensions. Earn the Project Star Badge, Instructor Star Badge, Rovermate Star Badge and at least 3 proficiency badges to qualify for the Chief Commissioner\'s Challenge Badge.',
    awards: ["Chief Commissioner's Challenge Badge"],
    dimensions: [
      { name: 'Physical', done: true, icon: '💪' },
      { name: 'Intellectual', done: true, icon: '🧠' },
      { name: 'Emotional', done: false, icon: '❤️' },
      { name: 'Social', done: false, icon: '🤝' },
      { name: 'Spiritual', done: false, icon: '✨' },
      { name: 'Character', done: false, icon: '🌟' },
    ],
  },
  {
    num: '3',
    title: 'Departure Stage',
    subtitle: 'Chief Scout Award',
    status: 'locked',
    desc: 'The highest recognition in Jasiri Scouting. Jasiri Scout activities provide fun, adventure and challenges for young adults, leading to skills for life. Must be completed before age 26.',
    awards: ['Chief Scout Award (CSA)', 'CSA Certificate'],
  },
];

const DIMENSIONS = [
  {
    icon: '💪', name: 'Physical', color: Colors.purple600,
    trails: ['Identifying Needs', 'Efficiency'],
    activities: ['Design disaster mitigation interventions', 'Support persons with disability innovatively', 'Illustrate proper food storage techniques'],
    status: 'done',
  },
  {
    icon: '🧠', name: 'Intellectual', color: Colors.purple600,
    trails: ['Collecting Information', 'Processing Information', 'Problem Solving'],
    activities: ['Research a phenomenon and present findings', 'Educate on safe internet use', 'Prepare a documentary on rainwater harvesting'],
    status: 'done',
  },
  {
    icon: '❤️', name: 'Emotional', color: Colors.purple500,
    trails: ['Self-Discovery & Awareness', 'Self-Expression'],
    activities: ['Research causes of civil unrest', 'Organize a peace walk or caravan', 'Develop counselling guide for other sections'],
    status: 'active',
  },
  {
    icon: '🤝', name: 'Social', color: Colors.purple400,
    trails: ['Co-operation & Leadership', 'Solidarity & Service'],
    activities: ['Facilitate peace and conflict resolution', 'Form a project committee', 'Conduct annual community service activities'],
    status: 'locked',
  },
  {
    icon: '✨', name: 'Spiritual', color: Colors.purple400,
    trails: ['Worship', 'Spiritual Discovery'],
    activities: ['Organize interfaith Scout activity', 'Prepare a memoir on spiritual journey', 'Lead a religious service for the crew'],
    status: 'locked',
  },
  {
    icon: '🌟', name: 'Character', color: Colors.purple400,
    trails: ['Autonomy', 'Commitment'],
    activities: ['Participate in a youth capacity building exercise', 'Outreach program in the community', 'Create a mitigation plan for a community challenge'],
    status: 'locked',
  },
];

const StageCard = ({ stage, index }) => {
  const y = useRef(new Animated.Value(30)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(y, { toValue: 0, tension: 70, friction: 10, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 350, useNativeDriver: true }),
      ]).start();
    }, index * 150);
  }, []);

  const isActive = stage.status === 'active';
  const isDone = stage.status === 'done';
  const isLocked = stage.status === 'locked';

  return (
    <Animated.View style={{ transform: [{ translateY: y }], opacity }}>
      <TouchableOpacity style={[styles.stageCard, isActive && styles.stageCardActive, isLocked && styles.stageCardLocked]} activeOpacity={0.88}>
        {isActive && <View style={styles.stageActiveGlow} />}

        <View style={styles.stageRow}>
          <View style={[styles.stageNumBox, isDone && styles.stageNumDone, isActive && styles.stageNumActive, isLocked && styles.stageNumLocked]}>
            <Text style={[styles.stageNumTxt, isLocked && { color: Colors.gray400 }]}>{isDone ? '✓' : stage.num}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.stageTitle, isLocked && { color: Colors.gray400 }]}>{stage.title}</Text>
            <Text style={[styles.stageSub, isLocked && { color: Colors.gray200 }]}>{stage.subtitle}</Text>
          </View>
          {isActive && (
            <View style={styles.activeTag}>
              <Text style={styles.activeTagTxt}>ACTIVE</Text>
            </View>
          )}
        </View>

        <Text style={[styles.stageDesc, isLocked && { color: Colors.gray400 }]}>{stage.desc}</Text>

        {stage.dimensions && (
          <View style={styles.dimGrid}>
            {stage.dimensions.map((d, i) => (
              <View key={i} style={[styles.dimBox, d.done && styles.dimBoxDone]}>
                <Text style={{ fontSize: 16 }}>{d.icon}</Text>
                <Text style={[styles.dimBoxTxt, d.done && styles.dimBoxTxtDone]}>{d.name}</Text>
                {d.done && <Text style={styles.dimCheck}>✓</Text>}
              </View>
            ))}
          </View>
        )}

        <View style={styles.awardsRow}>
          {stage.awards.map((a, i) => (
            <View key={i} style={[styles.awardPill, isDone && styles.awardPillDone, isLocked && styles.awardPillLocked]}>
              <Text style={[styles.awardPillTxt, isLocked && { color: Colors.gray400 }]}>{a}</Text>
            </View>
          ))}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const DimCard = ({ dim, index }) => {
  const scale = useRef(new Animated.Value(0.9)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    setTimeout(() => {
      Animated.parallel([
        Animated.spring(scale, { toValue: 1, tension: 80, friction: 9, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }),
      ]).start();
    }, 300 + index * 80);
  }, []);

  const isDone = dim.status === 'done';
  const isActive = dim.status === 'active';

  return (
    <Animated.View style={{ transform: [{ scale }], opacity }}>
      <TouchableOpacity style={[styles.dimCard, isDone && styles.dimCardDone, isActive && styles.dimCardActive]} activeOpacity={0.88}>
        <View style={styles.dimCardTop}>
          <Text style={styles.dimCardIcon}>{dim.icon}</Text>
          <Text style={styles.dimCardName}>{dim.name}</Text>
          <View style={[styles.dimStatus, { backgroundColor: isDone ? Colors.gold100 : isActive ? Colors.purple100 : Colors.gray50 }]}>
            <Text style={[styles.dimStatusTxt, { color: isDone ? '#8B5E10' : isActive ? Colors.purple600 : Colors.gray400 }]}>
              {isDone ? 'Done' : isActive ? 'Active' : 'Locked'}
            </Text>
          </View>
        </View>
        <View style={styles.dimTrails}>
          {dim.trails.map((t, i) => (
            <Text key={i} style={styles.dimTrailTxt}>• {t}</Text>
          ))}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default function JourneyScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={[Colors.purple900, Colors.purple700, Colors.purple600]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
          <View style={styles.headerDeco} />
          <Text style={styles.headerTitle}>My Journey</Text>
          <Text style={styles.headerSub}>Jasiri Progressive Scheme</Text>
          <View style={styles.mottoBox}>
            <Text style={styles.mottoQuote}>"Service"</Text>
            <Text style={styles.mottoSub}>Jasiri Scout Motto</Text>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <Text style={styles.sectionTitle}>Progression Stages</Text>
          <View style={styles.stagesWrap}>
            {STAGES.map((s, i) => (
              <React.Fragment key={s.num}>
                <StageCard stage={s} index={i} />
                {i < STAGES.length - 1 && (
                  <View style={styles.connector}>
                    <View style={[styles.connectorLine, i === 0 && styles.connectorLineDone]} />
                  </View>
                )}
              </React.Fragment>
            ))}
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 28 }]}>6 Growth Dimensions</Text>
          <View style={styles.dimWrap}>
            {DIMENSIONS.map((d, i) => <DimCard key={d.name} dim={d} index={i} />)}
          </View>

          {/* Scout Info Card */}
          <View style={styles.infoCard}>
            <LinearGradient colors={[Colors.purple900, Colors.purple800]} style={styles.infoGrad}>
              <Text style={styles.infoTitle}>Jasiri Scout Details</Text>
              {[
                ['Motto', '"Service"'],
                ['Knot', 'Bowline'],
                ['Section Colour', 'Orange'],
                ['Age Bracket', '18 – 26 years'],
                ['Highest Badge', 'Chief Scout Award'],
              ].map(([k, v]) => (
                <View key={k} style={styles.infoRow}>
                  <Text style={styles.infoKey}>{k}</Text>
                  <Text style={styles.infoVal}>{v}</Text>
                </View>
              ))}
            </LinearGradient>
          </View>

          <View style={{ height: 100 }} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.offWhite },
  header: { paddingTop: 56, paddingHorizontal: 24, paddingBottom: 28, position: 'relative', overflow: 'hidden' },
  headerDeco: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.04)', top: -60, right: -50 },
  headerTitle: { fontFamily: Typography.display, fontSize: 30, color: '#fff' },
  headerSub: { fontFamily: Typography.body, fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4, marginBottom: 20 },
  mottoBox: { backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: Radius.lg, padding: 16, borderWidth: 1, borderColor: 'rgba(245,166,35,0.25)', alignSelf: 'flex-start' },
  mottoQuote: { fontFamily: Typography.display, fontSize: 26, color: Colors.gold400, lineHeight: 32 },
  mottoSub: { fontFamily: Typography.body, fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 4, letterSpacing: 1 },

  body: { padding: 20 },
  sectionTitle: { fontFamily: Typography.bodySemiBold, fontSize: 11, color: Colors.gray400, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 16 },
  stagesWrap: { gap: 0 },

  stageCard: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 20, marginBottom: 0, ...Shadow.sm, overflow: 'hidden', position: 'relative' },
  stageCardActive: { borderWidth: 2, borderColor: Colors.purple400, ...Shadow.md },
  stageCardLocked: { opacity: 0.65 },
  stageActiveGlow: { position: 'absolute', top: 0, left: 0, right: 0, height: 3, backgroundColor: Colors.purple500 },

  stageRow: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 12 },
  stageNumBox: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.gray50 },
  stageNumDone: { backgroundColor: Colors.gold100 },
  stageNumActive: { backgroundColor: Colors.purple600 },
  stageNumLocked: { backgroundColor: Colors.gray50 },
  stageNumTxt: { fontFamily: Typography.display, fontSize: 18, color: Colors.purple700 },
  stageTitle: { fontFamily: Typography.bodySemiBold, fontSize: 16, color: Colors.gray800 },
  stageSub: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray400, marginTop: 2 },
  activeTag: { backgroundColor: Colors.purple100, paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  activeTagTxt: { fontFamily: Typography.bodyMedium, fontSize: 10, color: Colors.purple600, letterSpacing: 1 },
  stageDesc: { fontFamily: Typography.body, fontSize: 13, color: Colors.gray600, lineHeight: 20, marginBottom: 14 },

  dimGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  dimBox: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: Radius.full, backgroundColor: Colors.gray50, flexDirection: 'row', alignItems: 'center', gap: 5 },
  dimBoxDone: { backgroundColor: Colors.gold100 },
  dimBoxTxt: { fontFamily: Typography.body, fontSize: 11, color: Colors.gray400 },
  dimBoxTxtDone: { color: '#8B5E10', fontFamily: Typography.bodyMedium },
  dimCheck: { fontSize: 10, color: Colors.gold400, fontWeight: '700' },

  awardsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  awardPill: { paddingHorizontal: 12, paddingVertical: 5, borderRadius: Radius.full, backgroundColor: Colors.purple100 },
  awardPillDone: { backgroundColor: Colors.gold100 },
  awardPillLocked: { backgroundColor: Colors.gray50 },
  awardPillTxt: { fontFamily: Typography.bodyMedium, fontSize: 11, color: Colors.purple700 },

  connector: { height: 24, alignItems: 'flex-start', paddingLeft: 42 },
  connectorLine: { width: 2, flex: 1, backgroundColor: Colors.purple200, borderRadius: 1 },
  connectorLineDone: { backgroundColor: Colors.gold300 },

  dimWrap: { gap: 10 },
  dimCard: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 16, ...Shadow.sm },
  dimCardDone: { borderLeftWidth: 3, borderLeftColor: Colors.gold400 },
  dimCardActive: { borderLeftWidth: 3, borderLeftColor: Colors.purple500 },
  dimCardTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  dimCardIcon: { fontSize: 24 },
  dimCardName: { fontFamily: Typography.bodySemiBold, fontSize: 15, color: Colors.gray800, flex: 1 },
  dimStatus: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: Radius.full },
  dimStatusTxt: { fontFamily: Typography.bodyMedium, fontSize: 11 },
  dimTrails: { gap: 3, paddingLeft: 36 },
  dimTrailTxt: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray400 },

  infoCard: { marginTop: 16, borderRadius: Radius.xl, overflow: 'hidden', ...Shadow.md },
  infoGrad: { padding: 22 },
  infoTitle: { fontFamily: Typography.display, fontSize: 18, color: Colors.gold400, marginBottom: 18 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.08)' },
  infoKey: { fontFamily: Typography.body, fontSize: 13, color: 'rgba(255,255,255,0.5)' },
  infoVal: { fontFamily: Typography.bodySemiBold, fontSize: 13, color: '#fff' },
});
