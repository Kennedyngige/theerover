# 🏕️ RoverHub — Kenya Scouts Association App

> **Built by Kendrick Tech** for the Kenya Scouts Association Jasiri Section  
> *For Youth and Development · since 1910*

---

## 📱 App Overview

**RoverHub** is the official digital platform for Jasiri (Rover) Scouts of the Kenya Scouts Association. It digitizes the entire Jasiri Scout Programme Handbook, tracks badge progression, manages scout units, and provides a unified community platform.

**Motto:** *"Service"*  
**Target Users:** Rover Scouts (18–26 years), Scout Leaders, University Scout Units (e.g. JKUAT Scouts)

---

## ✨ Features

### 🌅 Splash Screen
- Animated scout silhouette logo with golden glow
- Pulsing ring animations & star field
- Auto-transitions to Login after 3.5 seconds

### 🔐 Authentication
- Email/Password Sign Up & Sign In
- Google OAuth integration
- Firebase Authentication backend
- Role-based access (Scout / Leader / Admin)

### 🏠 Home Screen
- Personalized greeting with scout name
- Current stage indicator & overall progress bar
- Quick access cards (Badges, Journey, Unit, Handbook)
- Journey Stage progress with dimension pills
- Announcements feed
- Upcoming events

### 🎖️ Badges Screen
- Full Jasiri badge catalogue (18 badges from handbook)
- Filter by: All / Compulsory / Proficiency / Earned / In Progress
- Stats: Earned / In Progress / Total
- Tap any badge to see full requirements from the handbook
- Status indicators: Earned ✓ / In Progress / Locked / Not Started
- Compulsory badge highlighting (top bar color coding)

**Badges included:**
- Project Star Badge ⭐ (Compulsory)
- Instructor Star Badge 🏅 (Compulsory)
- Rovermate Star Badge ⚓ (Compulsory)
- Chief Scout Award 👑 (Highest)
- Scout CraftStar Badge 💎 (Compulsory)
- SRH Badge ⚕️ (Compulsory)
- Afya Badge ❤️
- Mzalendo Badge 🇰🇪
- First Aider Badge 🩺
- Conservation Badge 🌿
- Food Security Badge 💧
- Lifesaver Badge 🏊
- Literacy Champion 📚
- Online Safety Badge 🌐
- Mountain Rescue Badge 🏔️
- PLWDs Champion Badge ♿
- Utamaduni Badge 🎭
- Sportsperson Badge 🏃

### 🗺️ Journey Screen
- Visual 3-stage progression (Discovery → Journey → Departure)
- 6 Growth Dimensions tracker (Physical, Intellectual, Emotional, Social, Spiritual, Character)
- Stage requirements from the handbook
- Awards displayed per stage
- Jasiri Scout info card (Motto, Knot, Colour, Age)

### 🏫 Unit Screen
- **Members Tab:** All crew members with roles, patrols, and stage indicators
- **Events Tab:** Upcoming events with date, location, type & description
- **Projects Tab:** Community projects with status (Completed/Active/Upcoming) and impact
- **Gallery Tab:** Photo gallery grid with coloured placeholders for real images

### 👤 Profile Screen
- Scout avatar with earned badge indicator
- Stats: Badges / Stage / Active months / Progress
- Earned badges quick view
- Scout information (name, email, invested date, stage, patrol, unit)
- Settings (Push Notifications toggle, Dark Mode toggle, Change Password)
- About section (Scout Law, Handbook link, KSA website)
- Scout Promise display
- Sign out

### 📚 Handbook Screen
- Full Jasiri Programme Handbook digitized into 6 chapters:
  1. Introduction & Overview
  2. Discovery Stage (Pre-Investiture, Vigil, Investiture ceremony)
  3. Journey Stage (All 6 dimensions with activities)
  4. Departure Stage (Chief Scout Award requirements)
  5. Proficiency Badges (All badges with full requirements)
  6. Scout Law & Principles (KSA Purpose, Vision, Mission, Scout Promise, Scout Law, Baden Powell quotes)
- Expandable accordion chapters and sections
- Baden Powell's Last Message

### 🔧 Admin Panel (Leaders Only)
- **Dashboard:** Unit stats, quick actions, recent activity feed
- **Members Management:** View, edit roles, remove members
- **Events Management:** Create new events (title, location, date, time, description), edit/delete existing
- **Announcements:** Post notices to All Members / Patrol Leaders / Rover Scouts, view recent posts, delete

---

## 🗄️ Firebase Database Structure (Firestore)

```
users/
  {uid}/
    name, email, phone, unitId, role,
    stage, investedOn, patrol, createdAt

units/
  {unitId}/
    name, university, county, createdAt

memberships/
  {membershipId}/
    userId, unitId, role, joinedAt

badges/
  {badgeId}/
    name, emoji, type, description,
    requirements[], order

progress/
  {progressId}/
    userId, badgeId, completedSteps[],
    status, startedAt, earnedAt

events/
  {eventId}/
    unitId, title, description, date,
    location, type, images[], createdAt

projects/
  {projectId}/
    unitId, title, description, impact,
    status, createdAt

announcements/
  {announcementId}/
    unitId, title, message, audience,
    createdAt

tech_team/
  {memberId}/
    name, role, bio, imageUrl, contacts
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native 0.73 |
| Language | JavaScript / TypeScript |
| Navigation | React Navigation v6 |
| Backend | Firebase (Auth + Firestore + Storage) |
| Push Notifications | Firebase Cloud Messaging |
| Gradients | react-native-linear-gradient |
| Images | react-native-fast-image |
| Gestures | react-native-gesture-handler |
| Animations | React Native Animated API + Reanimated |
| Icons | react-native-vector-icons |

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- React Native CLI
- Android Studio / Xcode
- Firebase project set up

### Installation

```bash
# Clone the project
git clone https://github.com/kendricktech/roverhub.git
cd RoverHub

# Install dependencies
npm install

# iOS only
cd ios && pod install && cd ..

# Android
npx react-native run-android

# iOS
npx react-native run-ios
```

### Firebase Setup

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
2. Enable Authentication (Email/Password + Google)
3. Create Firestore database
4. Enable Storage
5. Download `google-services.json` (Android) and `GoogleService-Info.plist` (iOS)
6. Place them in `/android/app/` and `/ios/RoverHub/` respectively

### Environment Configuration

Create a `.env` file in the root:
```
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_domain
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_bucket
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

---

## 📁 Project Structure

```
RoverHub/
├── App.js                          # Root app with navigation
├── package.json
├── src/
│   ├── theme/
│   │   └── index.js               # Colors, Typography, Spacing, Shadow
│   ├── screens/
│   │   ├── SplashScreen.js        # Animated splash
│   │   ├── AuthScreens.js         # Login + Register
│   │   ├── HomeScreen.js          # Dashboard
│   │   ├── BadgesScreen.js        # Badge catalogue
│   │   ├── JourneyScreen.js       # Stage progression
│   │   ├── UnitScreen.js          # Unit management
│   │   ├── ProfileScreen.js       # User profile
│   │   ├── HandbookScreen.js      # Jasiri handbook
│   │   └── AdminScreen.js         # Admin panel
│   ├── firebase/
│   │   └── services.js            # All Firestore CRUD operations
│   └── components/                # (Future: shared components)
```

---

## 🎨 Design System

**Primary Palette:** Purple (#2D1B6E → #5B3FC4 → #9B84E4)  
**Accent:** Gold (#F5A623)  
**Background:** Off-white (#F8F7FE)  
**Typography:** Playfair Display (headings) + DM Sans (body)

---

## 🗺️ Development Roadmap

| Phase | Status | Features |
|-------|--------|----------|
| MVP | ✅ Done | Splash, Auth, Home, Badges, Journey |
| Phase 2 | ✅ Done | Unit, Profile, Handbook, Admin |
| Phase 3 | 🔄 Next | Real Firebase integration, image uploads, push notifications |
| Phase 4 | 📋 Planned | Multi-university, offline support, chat, national integration |

---

## 👨‍💻 Built by Kendrick Tech

**Team Vision:** *To build scalable digital platforms that improve student communities and modernize traditional systems.*

| Role | Responsibility |
|------|---------------|
| Project Lead / CEO | System design, project management |
| React Native Developer | Frontend, animations, navigation |
| Firebase Engineer | Backend, database, auth, storage |
| UI/UX Designer | Design system, Figma prototypes |
| QA Engineer | Testing, deployment, maintenance |

---

## 📜 License

© Kenya Scouts Association · Rowallan National Scouts Camp  
Opp. Jamhuri Park "Gate E", Kibera Drive · P.O. Box 41422-00100 · Nairobi, Kenya  
info@kenyascouts.org · www.kenyascouts.org

*For Youth and Development · since 1910*
