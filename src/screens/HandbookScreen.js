import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Radius, Shadow, Typography } from '../theme';

const CHAPTERS = [
  {
    id: 1, emoji: '📖', title: 'Introduction & Overview',
    subtitle: 'Jasiri Section Overview',
    color: [Colors.purple800, Colors.purple600],
    sections: [
      { heading: 'What is Jasiri?', body: 'Rovering is the learning environment that Scouting offers to those who have undertaken the last part of the "Journey" leading to adult life: late adolescents and young adults. The purpose of the Rover Scout section is to help the transition from adolescence to adulthood.' },
      { heading: 'Jasiri Scout Section', body: 'Motto: "Service"\nKnot: Bowline\nSection Colour: Orange\nAge Bracket: 18 to 26 years\nHighest Badge: Chief Scout Award' },
      { heading: 'Jasiri Crew Organization', body: 'A "crew" is the basic unit of the section. Each patrol is comprised of a minimum of 4 and a maximum of 10 members. The patrol is led by a Rover Mate, elected annually by the Crew.' },
    ],
  },
  {
    id: 2, emoji: '🔍', title: 'Discovery Stage',
    subtitle: 'Pre-Investiture & Vigil',
    color: [Colors.purple700, Colors.purple500],
    sections: [
      { heading: 'Pre-Investiture', body: 'This is the part that every Jasiri novice is required to complete successfully before being invested as a Jasiri Scout. It covers: Scout law and promise, Scout salute and sign, Knots (Reef knot, Clove hitch, Sheet bend, Bowline, Fisherman\'s Knot, Man harness, Square lashing, Diagonal Lashing), First Aid basics, and the national flag.' },
      { heading: 'Pre-Vigil (Self-Examination)', body: 'The novice takes at least 2 weeks for self-examination. Key questions include:\n\n• Am I making the best use of the life that God has given to me?\n• Am I contributing to things that do good to anybody?\n• Am I absolutely honest and trustworthy?\n• Am I loyal to God, my country, my employers, my friends and myself?' },
      { heading: 'Vigil', body: 'Vigil is the last part in preparation for investiture. The Jasiri novice carries out a vigil in a quiet place for at least 6 hours (camp night until early morning), remaining vigilant and alert, meditating on the self-examination questions.' },
      { heading: 'Investiture Ceremony', body: 'After the vigil, the novice is brought before the crew. A basin of water and napkin is placed on a table. The candidate washes their hands as a symbol of washing away past misdeeds. The Scout promise is made, the left-hand handshake is given, and the Jasiri knot is fastened.' },
    ],
  },
  {
    id: 3, emoji: '🗺️', title: 'Journey Stage',
    subtitle: '6 Growth Dimensions',
    color: [Colors.purple600, Colors.purple400],
    sections: [
      { heading: 'Physical Dimension', body: 'Trails: Identifying Needs & Efficiency.\n\nActivities include: designing interventions to mitigate disasters, supporting persons with disability innovatively, educating on proper food storage techniques, and organizing awareness campaigns against drugs and substance abuse.' },
      { heading: 'Intellectual Dimension', body: 'Trails: Collecting Information, Processing Information & Problem Solving.\n\nActivities include: detailed research on phenomena, educating on safe internet use, preparing documentaries on community issues, and mobilizing resources for needy community members.' },
      { heading: 'Emotional Dimension', body: 'Trails: Self-Discovery & Awareness, Self-Expression.\n\nActivities include: research on causes of civil unrest, organizing peace walks, developing counselling guides, conducting workshops on drug and substance abuse, and planning 72-hour hikes across at least 3 counties.' },
      { heading: 'Social Dimension', body: 'Trails: Co-operation & Leadership, Solidarity & Service.\n\nActivities include: facilitating peace and conflict resolution between communities, forming and implementing community service projects, and coordinating annual service activities with other Scout sections.' },
      { heading: 'Spiritual Dimension', body: 'Trails: Worship, Spiritual Discovery.\n\nActivities include: organizing interfaith Scout activities, preparing a memoir on the spiritual journey, conducting religious services for the crew, and visiting and supporting children in difficult circumstances (CEDC).' },
      { heading: 'Character Dimension', body: 'Trails: Autonomy, Commitment.\n\nActivities include: participating in youth capacity building exercises, preparing outreach programs on health and community challenges, and forming teams to consult experts and create community mitigation plans.' },
    ],
  },
  {
    id: 4, emoji: '🏆', title: 'Departure Stage',
    subtitle: 'Chief Scout Award',
    color: ['#C07A0A', '#F5A623'],
    sections: [
      { heading: 'Chief Scout Award', body: 'The highest award, granted by the Patron or Chief Scout of the Kenya Scouts Association.\n\nRequirements:\n• Accomplish the Journey Stage and hold Chief Commissioner\'s Challenge Badge\n• Hold a global programme badge (MOP, WSEP, SWA, FFL, or Dialogue for Peace)\n• Set a personal example of the Scout\'s way of life\n• Interview with the commissioner\n• Participate in advanced Community Action Challenge (12 hrs/month for 6 months)\n• Must not be above 26 years old' },
      { heading: "Chief Commissioner's Challenge Badge", body: 'Requirements:\n• Prove competence in Projects Star, Instructor Star, and Rovermate Star badges\n• Participate in Community Action Challenge for 12 hours/month for 3 months OR participate in at least 2 National Inter Patrol Competitions\n• Complete a journey of 4 consecutive days (3 nights out) OR two journeys each extending more than 48 hours' },
    ],
  },
  {
    id: 5, emoji: '🎖️', title: 'Proficiency Badges',
    subtitle: 'Optional & Compulsory Badges',
    color: [Colors.purple800, Colors.purple600],
    sections: [
      { heading: 'Jasiri Afya Badge', body: 'Describe 5 diseases that kill children and their prevention. Write on dangers of drug abuse. Explain dangers of mosquitoes, rats, lice and eradication methods. Name 5 communicable diseases and help start prevention projects. Explain dangers of STIs. Describe value of breastfeeding. Name 5 medical herbs.' },
      { heading: 'Jasiri Mzalendo Badge', body: 'Make a brief outline of major political developments in Kenya\'s history. Tell the history and design of the national flag and give an adult interpretation of the national anthem. Outline democratic changes since independence. Mobilize youth in national service activities (Blood Drives, Tree Planting, National celebrations).' },
      { heading: 'First Aider Badge', body: 'Hold a valid First Aid certificate from St. Johns ambulance or Red Cross, OR demonstrate knowledge of: principles and practice of First Aid, body structure and functions, breathing and resuscitation, treatment of wounds and bleeding, treatment of shock, unconsciousness, fractures, burns, and motor accidents.' },
      { heading: 'SRH Badge (Compulsory)', body: 'Research problems associated with early marriages. Present a 20-minute play on dangers of early sexual engagement. Explain 5 problems associated with teenage pregnancy. Design a reproductive health education program for younger Scouts. Highlight myths and misconceptions about sex, HIV/AIDS in the community.' },
      { heading: 'Conservation Badge', body: 'Be familiar with conservation literature. Know major conservation agencies in Kenya. Lead the crew in implementing a conservation project. Lead a group on an expedition finding examples of how man has damaged and improved nature. Explain global implications of global warming, ozone depletion, desertification, dumping and nuclear proliferation.' },
      { heading: 'Online Safety Badge (Suggested)', body: 'Demonstrate knowledge of online threats (at least 4) and their mitigation measures. Prepare a 10-minute presentation on social media advantages and disadvantages. Research on cybercrimes and cyber security. Create an e-commerce/M-commerce poster. Assist the Chipukizi/Mwamba to attain the ICT badge. OR Create an app on internet safety.' },
    ],
  },
  {
    id: 6, emoji: '⚖️', title: 'Scout Law & Principles',
    subtitle: 'KSA Values & Purpose',
    color: [Colors.purple900, Colors.purple700],
    sections: [
      { heading: 'KSA Purpose', body: 'To contribute to the development of young people in achieving their full physical, intellectual, emotional, spiritual, social, and character potentials as individuals, as responsible citizens and as members of their local, national, regional and international communities.' },
      { heading: 'KSA Vision', body: 'Creating a better world.' },
      { heading: 'KSA Mission', body: 'Educating young people to play a constructive role in the society. This is achieved by involving the youth in a non-formal educational process, using a specific method that makes each individual the principal agent in their own development.' },
      { heading: 'Scout Promise', body: 'On my honour,\nI promise that I will do my best;\nTo do my duty to God and to my country;\nTo help other people at all times;\nTo obey the Scout law.' },
      { heading: 'Scout Law', body: '1. A Scout\'s honour is to be trusted.\n2. A Scout is a good citizen who respects God, own Country, parents, employers, Scouters and others.\n3. A Scout\'s duty is to be useful and to help others.\n4. A Scout is a friend to all and a kin to every other Scout.\n5. A Scout is kind and has respect for others.\n6. A Scout is kind to animals, learns about nature and is concerned with its protection.\n7. A Scout obeys lawful orders of those in authority.\n8. A Scout is cheerful and brave under all difficulties.\n9. A Scout makes good use of all things.\n10. A Scout is clean in appearance, thought, word and deed.' },
      { heading: 'From Lord Baden Powell', body: '"By Rovering I don\'t mean aimless wandering, I mean finding your way by pleasant paths with a definite object in view, and being aware of the difficulties and dangers you are likely to meet by the way."\n\n"Service is not something we do in our spare time. Service should be a life attitude that instantly finds outlets for practical expressions."' },
    ],
  },
];

export default function HandbookScreen({ navigation }) {
  const [expandedChapter, setExpandedChapter] = useState(null);
  const [expandedSection, setExpandedSection] = useState(null);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={[Colors.purple900, Colors.purple700, Colors.purple600]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
        <View style={styles.hdeco} />
        <Text style={styles.headerTitle}>Jasiri Handbook</Text>
        <Text style={styles.headerSub}>Kenya Scouts Association · Programme Guide</Text>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeTxt}>✦  SERVICE  ✦</Text>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.body}>
        <Text style={styles.sectionTitle}>Chapters</Text>
        {CHAPTERS.map((chapter) => {
          const isOpen = expandedChapter === chapter.id;
          return (
            <View key={chapter.id} style={styles.chapterWrap}>
              <TouchableOpacity onPress={() => { setExpandedChapter(isOpen ? null : chapter.id); setExpandedSection(null); }} activeOpacity={0.88}>
                <LinearGradient colors={chapter.color} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.chapterHeader}>
                  <View style={styles.chapterEmojiBox}><Text style={{ fontSize: 24 }}>{chapter.emoji}</Text></View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.chapterTitle}>{chapter.title}</Text>
                    <Text style={styles.chapterSub}>{chapter.subtitle}</Text>
                  </View>
                  <Text style={styles.chapterArrow}>{isOpen ? '▾' : '▸'}</Text>
                </LinearGradient>
              </TouchableOpacity>

              {isOpen && (
                <View style={styles.sectionsWrap}>
                  {chapter.sections.map((sec, si) => {
                    const secKey = `${chapter.id}-${si}`;
                    const secOpen = expandedSection === secKey;
                    return (
                      <View key={si} style={styles.sectionCard}>
                        <TouchableOpacity onPress={() => setExpandedSection(secOpen ? null : secKey)} activeOpacity={0.85} style={styles.sectionHeaderRow}>
                          <Text style={styles.sectionHeading}>{sec.heading}</Text>
                          <Text style={styles.sectionArrow}>{secOpen ? '▾' : '▸'}</Text>
                        </TouchableOpacity>
                        {secOpen && <Text style={styles.sectionBody}>{sec.body}</Text>}
                      </View>
                    );
                  })}
                </View>
              )}
            </View>
          );
        })}

        {/* Baden Powell Inspiration */}
        <View style={styles.bpCard}>
          <LinearGradient colors={[Colors.purple900, Colors.purple800]} style={styles.bpGrad}>
            <Text style={styles.bpTitle}>Baden Powell's Last Message</Text>
            <Text style={styles.bpTxt}>"Try and leave this world a little better than you found it, and when your turn comes to die you can die happy in feeling that at any rate you have not wasted your time but have done your best."</Text>
            <Text style={styles.bpSig}>— Lord Baden Powell</Text>
          </LinearGradient>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.offWhite },
  header: { paddingTop: 56, paddingHorizontal: 24, paddingBottom: 28, position: 'relative', overflow: 'hidden' },
  hdeco: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.04)', top: -60, right: -50 },
  headerTitle: { fontFamily: Typography.display, fontSize: 30, color: '#fff' },
  headerSub: { fontFamily: Typography.body, fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4, marginBottom: 16 },
  headerBadge: { borderWidth: 1, borderColor: 'rgba(245,166,35,0.4)', borderRadius: Radius.full, alignSelf: 'flex-start', paddingHorizontal: 18, paddingVertical: 7 },
  headerBadgeTxt: { fontFamily: Typography.bodyMedium, fontSize: 12, color: Colors.gold400, letterSpacing: 3 },
  body: { padding: 16 },
  sectionTitle: { fontFamily: Typography.bodySemiBold, fontSize: 11, color: Colors.gray400, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14, marginTop: 4 },
  chapterWrap: { marginBottom: 10, borderRadius: Radius.xl, overflow: 'hidden', ...Shadow.sm },
  chapterHeader: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  chapterEmojiBox: { width: 46, height: 46, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' },
  chapterTitle: { fontFamily: Typography.bodySemiBold, fontSize: 15, color: '#fff' },
  chapterSub: { fontFamily: Typography.body, fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 2 },
  chapterArrow: { fontSize: 16, color: 'rgba(255,255,255,0.6)' },
  sectionsWrap: { backgroundColor: Colors.white, padding: 12, gap: 2 },
  sectionCard: { borderRadius: Radius.lg, backgroundColor: Colors.offWhite, marginBottom: 4, overflow: 'hidden' },
  sectionHeaderRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14 },
  sectionHeading: { fontFamily: Typography.bodySemiBold, fontSize: 14, color: Colors.purple700, flex: 1 },
  sectionArrow: { fontSize: 14, color: Colors.purple400, marginLeft: 8 },
  sectionBody: { fontFamily: Typography.body, fontSize: 13, color: Colors.gray600, lineHeight: 22, paddingHorizontal: 14, paddingBottom: 14 },
  bpCard: { marginTop: 8, borderRadius: Radius.xl, overflow: 'hidden', ...Shadow.md },
  bpGrad: { padding: 22 },
  bpTitle: { fontFamily: Typography.display, fontSize: 18, color: Colors.gold400, marginBottom: 12 },
  bpTxt: { fontFamily: Typography.body, fontSize: 13, color: 'rgba(255,255,255,0.75)', lineHeight: 22, fontStyle: 'italic', marginBottom: 12 },
  bpSig: { fontFamily: Typography.bodySemiBold, fontSize: 13, color: 'rgba(255,255,255,0.4)' },
});
