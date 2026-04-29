// firebase/config.js
import firebase from '@react-native-firebase/app';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';

// ─── Collections ────────────────────────────────────────────────────────────
export const db = firestore();
export const Auth = auth();
export const Storage = storage();

export const COLLECTIONS = {
  USERS: 'users',
  UNITS: 'units',
  MEMBERSHIPS: 'memberships',
  BADGES: 'badges',
  PROGRESS: 'progress',
  EVENTS: 'events',
  PROJECTS: 'projects',
  ANNOUNCEMENTS: 'announcements',
  TECH_TEAM: 'tech_team',
};

// ─── Auth Services ───────────────────────────────────────────────────────────
export const authService = {
  async signUp({ name, email, password, phone, unitId }) {
    const { user } = await Auth.createUserWithEmailAndPassword(email, password);
    await user.updateProfile({ displayName: name });
    await db.collection(COLLECTIONS.USERS).doc(user.uid).set({
      uid: user.uid, name, email, phone,
      unitId: unitId || null,
      role: 'rover_scout',
      stage: 'discovery',
      investedOn: null,
      patrol: null,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
    return user;
  },

  async signIn(email, password) {
    return Auth.signInWithEmailAndPassword(email, password);
  },

  async signOut() {
    return Auth.signOut();
  },

  getCurrentUser() {
    return Auth.currentUser;
  },

  onAuthStateChanged(callback) {
    return Auth.onAuthStateChanged(callback);
  },
};

// ─── User Services ───────────────────────────────────────────────────────────
export const userService = {
  async getProfile(uid) {
    const doc = await db.collection(COLLECTIONS.USERS).doc(uid).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
  },

  async updateProfile(uid, data) {
    return db.collection(COLLECTIONS.USERS).doc(uid).update({
      ...data,
      updatedAt: firestore.FieldValue.serverTimestamp(),
    });
  },

  subscribeToProfile(uid, callback) {
    return db.collection(COLLECTIONS.USERS).doc(uid).onSnapshot(doc => {
      callback(doc.exists ? { id: doc.id, ...doc.data() } : null);
    });
  },
};

// ─── Badge / Progress Services ───────────────────────────────────────────────
export const badgeService = {
  async getAllBadges() {
    const snap = await db.collection(COLLECTIONS.BADGES).orderBy('order').get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async getUserProgress(uid) {
    const snap = await db.collection(COLLECTIONS.PROGRESS).where('userId', '==', uid).get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async updateProgress(uid, badgeId, completedSteps) {
    const ref = db.collection(COLLECTIONS.PROGRESS)
      .where('userId', '==', uid)
      .where('badgeId', '==', badgeId);
    const snap = await ref.get();
    if (snap.empty) {
      return db.collection(COLLECTIONS.PROGRESS).add({
        userId: uid, badgeId, completedSteps,
        status: completedSteps.length > 0 ? 'in-progress' : 'not-started',
        startedAt: firestore.FieldValue.serverTimestamp(),
      });
    }
    return snap.docs[0].ref.update({
      completedSteps,
      updatedAt: firestore.FieldValue.serverTimestamp(),
    });
  },

  async markBadgeEarned(uid, badgeId) {
    const snap = await db.collection(COLLECTIONS.PROGRESS)
      .where('userId', '==', uid).where('badgeId', '==', badgeId).get();
    if (!snap.empty) {
      return snap.docs[0].ref.update({
        status: 'earned', earnedAt: firestore.FieldValue.serverTimestamp(),
      });
    }
  },
};

// ─── Unit Services ───────────────────────────────────────────────────────────
export const unitService = {
  async getUnit(unitId) {
    const doc = await db.collection(COLLECTIONS.UNITS).doc(unitId).get();
    return doc.exists ? { id: doc.id, ...doc.data() } : null;
  },

  async getUnitMembers(unitId) {
    const snap = await db.collection(COLLECTIONS.USERS).where('unitId', '==', unitId).get();
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  subscribeToMembers(unitId, callback) {
    return db.collection(COLLECTIONS.USERS).where('unitId', '==', unitId)
      .onSnapshot(snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
  },

  async joinUnit(uid, unitId, role = 'rover_scout') {
    await db.collection(COLLECTIONS.USERS).doc(uid).update({ unitId, role });
    return db.collection(COLLECTIONS.MEMBERSHIPS).add({
      userId: uid, unitId, role,
      joinedAt: firestore.FieldValue.serverTimestamp(),
    });
  },

  async updateMemberRole(uid, role) {
    return db.collection(COLLECTIONS.USERS).doc(uid).update({ role });
  },

  async removeMember(uid) {
    return db.collection(COLLECTIONS.USERS).doc(uid).update({ unitId: null, role: null });
  },
};

// ─── Events Services ─────────────────────────────────────────────────────────
export const eventService = {
  subscribeToEvents(unitId, callback) {
    return db.collection(COLLECTIONS.EVENTS)
      .where('unitId', '==', unitId)
      .orderBy('date', 'asc')
      .onSnapshot(snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
  },

  async createEvent(unitId, { title, description, date, location, type }) {
    return db.collection(COLLECTIONS.EVENTS).add({
      unitId, title, description, date, location, type,
      images: [],
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
  },

  async updateEvent(eventId, data) {
    return db.collection(COLLECTIONS.EVENTS).doc(eventId).update({
      ...data, updatedAt: firestore.FieldValue.serverTimestamp(),
    });
  },

  async deleteEvent(eventId) {
    return db.collection(COLLECTIONS.EVENTS).doc(eventId).delete();
  },
};

// ─── Announcements Services ──────────────────────────────────────────────────
export const announcementService = {
  subscribeToAnnouncements(unitId, callback) {
    return db.collection(COLLECTIONS.ANNOUNCEMENTS)
      .where('unitId', '==', unitId)
      .orderBy('createdAt', 'desc')
      .limit(20)
      .onSnapshot(snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
  },

  async postAnnouncement(unitId, { title, message, audience = 'all' }) {
    return db.collection(COLLECTIONS.ANNOUNCEMENTS).add({
      unitId, title, message, audience,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
  },

  async deleteAnnouncement(id) {
    return db.collection(COLLECTIONS.ANNOUNCEMENTS).doc(id).delete();
  },
};

// ─── Projects Services ───────────────────────────────────────────────────────
export const projectService = {
  subscribeToProjects(unitId, callback) {
    return db.collection(COLLECTIONS.PROJECTS)
      .where('unitId', '==', unitId)
      .orderBy('createdAt', 'desc')
      .onSnapshot(snap => callback(snap.docs.map(d => ({ id: d.id, ...d.data() }))));
  },

  async createProject(unitId, { title, description, impact, status = 'active' }) {
    return db.collection(COLLECTIONS.PROJECTS).add({
      unitId, title, description, impact, status,
      createdAt: firestore.FieldValue.serverTimestamp(),
    });
  },

  async updateProjectStatus(projectId, status) {
    return db.collection(COLLECTIONS.PROJECTS).doc(projectId).update({
      status, updatedAt: firestore.FieldValue.serverTimestamp(),
    });
  },
};
