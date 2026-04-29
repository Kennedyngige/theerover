import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  StatusBar, TextInput, Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Radius, Shadow, Typography } from '../theme';

const ADMIN_TABS = ['Dashboard', 'Members', 'Events', 'Announcements'];

const StatCard = ({ emoji, label, value, color }) => (
  <View style={[styles.statCard, { borderLeftColor: color, borderLeftWidth: 3 }]}>
    <Text style={{ fontSize: 26, marginBottom: 6 }}>{emoji}</Text>
    <Text style={styles.statCardNum}>{value}</Text>
    <Text style={styles.statCardLbl}>{label}</Text>
  </View>
);

const ActionBtn = ({ icon, label, color, onPress }) => (
  <TouchableOpacity style={styles.actionBtn} onPress={onPress} activeOpacity={0.85}>
    <View style={[styles.actionIcon, { backgroundColor: color + '20' }]}>
      <Text style={{ fontSize: 22 }}>{icon}</Text>
    </View>
    <Text style={styles.actionLabel}>{label}</Text>
  </TouchableOpacity>
);

export default function AdminScreen({ navigation }) {
  const [tab, setTab] = useState('Dashboard');
  const [announce, setAnnounce] = useState('');

  const postAnnouncement = () => {
    if (!announce.trim()) return;
    Alert.alert('Posted!', 'Announcement sent to all unit members.', [{ text: 'OK', onPress: () => setAnnounce('') }]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={[Colors.purple900, Colors.purple700, Colors.purple600]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.header}>
        <View style={styles.hdeco} />
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Admin Panel</Text>
            <Text style={styles.headerSub}>JKUAT Scout Unit</Text>
          </View>
          <View style={styles.adminBadge}><Text style={styles.adminBadgeTxt}>LEADER</Text></View>
        </View>
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabBar}>
        {ADMIN_TABS.map((t) => (
          <TouchableOpacity key={t} style={styles.tabBtn} onPress={() => setTab(t)}>
            <Text style={[styles.tabTxt, tab === t && styles.tabTxtActive]}>{t}</Text>
            {tab === t && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* DASHBOARD */}
        {tab === 'Dashboard' && (
          <View style={styles.body}>
            <Text style={styles.sectionTitle}>Unit Overview</Text>
            <View style={styles.statGrid}>
              <StatCard emoji="👥" label="Members" value="8" color={Colors.purple600} />
              <StatCard emoji="🎖️" label="Badges Earned" value="12" color={Colors.gold500} />
              <StatCard emoji="📋" label="Events" value="4" color={Colors.info} />
              <StatCard emoji="✅" label="Projects Done" value="2" color={Colors.success} />
            </View>

            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              <ActionBtn icon="➕" label="Add Event" color={Colors.purple600} onPress={() => setTab('Events')} />
              <ActionBtn icon="📢" label="Announce" color={Colors.gold500} onPress={() => setTab('Announcements')} />
              <ActionBtn icon="👤" label="Add Member" color={Colors.success} onPress={() => setTab('Members')} />
              <ActionBtn icon="📊" label="Reports" color={Colors.info} onPress={() => {}} />
            </View>

            <Text style={styles.sectionTitle}>Recent Activity</Text>
            {[
              { emoji: '🎖️', action: 'James earned Afya Badge', time: '2h ago' },
              { emoji: '📅', action: 'Community Service Day added', time: '1d ago' },
              { emoji: '👤', action: 'Susan Ndolo joined Eagle Patrol', time: '3d ago' },
              { emoji: '📢', action: 'Meeting reminder posted', time: '5d ago' },
            ].map((a, i) => (
              <View key={i} style={styles.activityRow}>
                <View style={styles.activityIcon}><Text style={{ fontSize: 20 }}>{a.emoji}</Text></View>
                <Text style={styles.activityText} numberOfLines={1}>{a.action}</Text>
                <Text style={styles.activityTime}>{a.time}</Text>
              </View>
            ))}
          </View>
        )}

        {/* MEMBERS ADMIN */}
        {tab === 'Members' && (
          <View style={styles.body}>
            <TouchableOpacity style={styles.addBtn}>
              <LinearGradient colors={[Colors.purple700, Colors.purple500]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.addBtnGrad}>
                <Text style={styles.addBtnTxt}>+ Add New Member</Text>
              </LinearGradient>
            </TouchableOpacity>
            <Text style={styles.sectionTitle}>All Members</Text>
            {['James Odhiambo', 'Amina Hassan', 'Brian Otieno', 'Grace Wanjiku', 'Kevin Mwangi', 'Fatuma Ali', 'Daniel Kipchoge', 'Susan Ndolo'].map((name, i) => (
              <View key={i} style={styles.memberAdminRow}>
                <View style={styles.memberAvatar}><Text style={{ fontSize: 20 }}>👤</Text></View>
                <Text style={styles.memberName} numberOfLines={1}>{name}</Text>
                <View style={styles.memberActions}>
                  <TouchableOpacity style={styles.memberActionBtn}><Text style={styles.memberActionTxt}>Edit</Text></TouchableOpacity>
                  <TouchableOpacity style={[styles.memberActionBtn, { backgroundColor: Colors.dangerLight }]}>
                    <Text style={[styles.memberActionTxt, { color: Colors.danger }]}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* EVENTS ADMIN */}
        {tab === 'Events' && (
          <View style={styles.body}>
            <Text style={styles.sectionTitle}>Create New Event</Text>
            <View style={styles.formCard}>
              {[['📝', 'Event Title'], ['📍', 'Location'], ['📅', 'Date'], ['🕐', 'Time'], ['📋', 'Description']].map(([icon, placeholder], i) => (
                <View key={i} style={styles.inputRow}>
                  <Text style={styles.inputIcon}>{icon}</Text>
                  <TextInput
                    style={styles.input}
                    placeholder={placeholder}
                    placeholderTextColor={Colors.gray200}
                    multiline={placeholder === '📋 Description'}
                  />
                </View>
              ))}
              <TouchableOpacity style={styles.submitBtn}>
                <LinearGradient colors={[Colors.purple700, Colors.purple500]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.submitGrad}>
                  <Text style={styles.submitTxt}>Create Event</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Manage Events</Text>
            {['Community Service Day', 'Monthly Crew Meeting', 'First Aid Training', 'National Jamboree 2025'].map((e, i) => (
              <View key={i} style={styles.eventAdminRow}>
                <Text style={styles.eventAdminTitle} numberOfLines={1}>{e}</Text>
                <View style={styles.memberActions}>
                  <TouchableOpacity style={styles.memberActionBtn}><Text style={styles.memberActionTxt}>Edit</Text></TouchableOpacity>
                  <TouchableOpacity style={[styles.memberActionBtn, { backgroundColor: Colors.dangerLight }]}>
                    <Text style={[styles.memberActionTxt, { color: Colors.danger }]}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* ANNOUNCEMENTS */}
        {tab === 'Announcements' && (
          <View style={styles.body}>
            <Text style={styles.sectionTitle}>Post Announcement</Text>
            <View style={styles.formCard}>
              <View style={styles.inputRow}>
                <Text style={styles.inputIcon}>📢</Text>
                <TextInput style={styles.input} placeholder="Title" placeholderTextColor={Colors.gray200} />
              </View>
              <View style={[styles.inputRow, { alignItems: 'flex-start' }]}>
                <Text style={[styles.inputIcon, { marginTop: 12 }]}>📝</Text>
                <TextInput
                  style={[styles.input, { height: 100, textAlignVertical: 'top', paddingTop: 12 }]}
                  placeholder="Write your announcement..."
                  placeholderTextColor={Colors.gray200}
                  multiline
                  value={announce}
                  onChangeText={setAnnounce}
                />
              </View>
              <View style={styles.audienceRow}>
                {['All Members', 'Patrol Leaders', 'Rover Scouts'].map((a, i) => (
                  <TouchableOpacity key={i} style={[styles.audienceChip, i === 0 && styles.audienceChipActive]}>
                    <Text style={[styles.audienceChipTxt, i === 0 && styles.audienceChipTxtActive]}>{a}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.submitBtn} onPress={postAnnouncement}>
                <LinearGradient colors={[Colors.purple700, Colors.purple500]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.submitGrad}>
                  <Text style={styles.submitTxt}>📢 Post Announcement</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Recent Announcements</Text>
            {[
              { title: 'Crew Meeting This Saturday', time: '2h ago', audience: 'All Members' },
              { title: 'Jamboree Registration Open', time: '1d ago', audience: 'All Members' },
              { title: 'Patrol Leaders Briefing', time: '3d ago', audience: 'Patrol Leaders' },
            ].map((a, i) => (
              <View key={i} style={styles.announceRow}>
                <View style={styles.announceIcon}><Text style={{ fontSize: 20 }}>📢</Text></View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.announceTitle}>{a.title}</Text>
                  <Text style={styles.announceMeta}>{a.audience} · {a.time}</Text>
                </View>
                <TouchableOpacity><Text style={{ color: Colors.danger, fontSize: 18 }}>🗑</Text></TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.offWhite },
  header: { paddingTop: 56, paddingHorizontal: 24, paddingBottom: 24, position: 'relative', overflow: 'hidden' },
  hdeco: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.04)', top: -60, right: -50 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { fontFamily: Typography.display, fontSize: 28, color: '#fff' },
  headerSub: { fontFamily: Typography.body, fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 4 },
  adminBadge: { backgroundColor: Colors.gold400, paddingHorizontal: 14, paddingVertical: 7, borderRadius: Radius.full },
  adminBadgeTxt: { fontFamily: Typography.bodySemiBold, fontSize: 11, color: Colors.purple900, letterSpacing: 1.5 },
  tabBar: { flexDirection: 'row', backgroundColor: Colors.white, borderBottomWidth: 1, borderBottomColor: Colors.gray100 },
  tabBtn: { flex: 1, alignItems: 'center', paddingVertical: 14, position: 'relative' },
  tabTxt: { fontFamily: Typography.bodyMedium, fontSize: 12, color: Colors.gray400 },
  tabTxtActive: { color: Colors.purple600, fontFamily: Typography.bodySemiBold },
  tabUnderline: { position: 'absolute', bottom: 0, left: 8, right: 8, height: 2.5, backgroundColor: Colors.purple600, borderRadius: 2 },
  body: { padding: 20 },
  sectionTitle: { fontFamily: Typography.bodySemiBold, fontSize: 11, color: Colors.gray400, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 14, marginTop: 8 },
  statGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  statCard: { width: '47%', backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 16, ...Shadow.sm },
  statCardNum: { fontFamily: Typography.display, fontSize: 28, color: Colors.gray800 },
  statCardLbl: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray400, marginTop: 2 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  actionBtn: { width: '47%', backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 16, alignItems: 'center', gap: 8, ...Shadow.sm },
  actionIcon: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { fontFamily: Typography.bodyMedium, fontSize: 13, color: Colors.gray700 },
  activityRow: { backgroundColor: Colors.white, borderRadius: Radius.lg, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 8, ...Shadow.sm },
  activityIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: Colors.purple50, alignItems: 'center', justifyContent: 'center' },
  activityText: { flex: 1, fontFamily: Typography.body, fontSize: 13, color: Colors.gray700 },
  activityTime: { fontFamily: Typography.body, fontSize: 11, color: Colors.gray400 },
  addBtn: { borderRadius: Radius.xl, overflow: 'hidden', marginBottom: 20, ...Shadow.md },
  addBtnGrad: { paddingVertical: 16, alignItems: 'center' },
  addBtnTxt: { fontFamily: Typography.bodySemiBold, fontSize: 15, color: '#fff' },
  memberAdminRow: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10, ...Shadow.sm },
  memberAvatar: { width: 40, height: 40, borderRadius: 12, backgroundColor: Colors.purple100, alignItems: 'center', justifyContent: 'center' },
  memberName: { fontFamily: Typography.bodyMedium, fontSize: 14, color: Colors.gray800, flex: 1 },
  memberActions: { flexDirection: 'row', gap: 8 },
  memberActionBtn: { paddingHorizontal: 12, paddingVertical: 6, backgroundColor: Colors.purple100, borderRadius: Radius.full },
  memberActionTxt: { fontFamily: Typography.bodyMedium, fontSize: 12, color: Colors.purple600 },
  formCard: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 18, marginBottom: 20, ...Shadow.sm, gap: 4 },
  inputRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: Colors.gray50, paddingVertical: 4 },
  inputIcon: { fontSize: 18, width: 32 },
  input: { flex: 1, fontFamily: Typography.body, fontSize: 14, color: Colors.gray800, paddingVertical: 12, paddingLeft: 8 },
  audienceRow: { flexDirection: 'row', gap: 8, marginTop: 8, marginBottom: 4 },
  audienceChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: Radius.full, backgroundColor: Colors.gray50 },
  audienceChipActive: { backgroundColor: Colors.purple100 },
  audienceChipTxt: { fontFamily: Typography.body, fontSize: 12, color: Colors.gray400 },
  audienceChipTxtActive: { color: Colors.purple600, fontFamily: Typography.bodyMedium },
  submitBtn: { marginTop: 12, borderRadius: Radius.xl, overflow: 'hidden' },
  submitGrad: { paddingVertical: 16, alignItems: 'center' },
  submitTxt: { fontFamily: Typography.bodySemiBold, fontSize: 15, color: '#fff' },
  eventAdminRow: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10, ...Shadow.sm },
  eventAdminTitle: { flex: 1, fontFamily: Typography.bodyMedium, fontSize: 14, color: Colors.gray800 },
  announceRow: { backgroundColor: Colors.white, borderRadius: Radius.xl, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10, ...Shadow.sm },
  announceIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: Colors.purple100, alignItems: 'center', justifyContent: 'center' },
  announceTitle: { fontFamily: Typography.bodyMedium, fontSize: 14, color: Colors.gray800 },
  announceMeta: { fontFamily: Typography.body, fontSize: 11, color: Colors.gray400, marginTop: 2 },
});
