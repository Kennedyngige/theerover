import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  Dimensions,
  StatusBar,
} from 'react-native';
import { Colors, Spacing, Radius } from '../theme';

const { width, height } = Dimensions.get('window');

const ScoutSilhouette = ({ size = 120 }) => (
  <View style={{ width: size, height: size * 1.2, alignItems: 'center' }}>
    {/* Hat */}
    <View style={[styles.silHatBrim, { width: size * 0.55, top: 0 }]} />
    <View style={[styles.silHatTop, { width: size * 0.3, height: size * 0.22, top: size * 0.02 }]} />
    {/* Head */}
    <View style={[styles.silHead, { width: size * 0.28, height: size * 0.28, top: size * 0.14 }]} />
    {/* Neckerchief */}
    <View style={[styles.silNeck, { top: size * 0.36, borderLeftWidth: size * 0.12, borderRightWidth: size * 0.12, borderTopWidth: size * 0.14 }]} />
    {/* Body */}
    <View style={[styles.silBody, { width: size * 0.42, height: size * 0.32, top: size * 0.38 }]} />
    {/* Backpack */}
    <View style={[styles.silPack, { width: size * 0.2, height: size * 0.28, top: size * 0.36, left: size * 0.52 }]} />
    {/* Left arm */}
    <View style={[styles.silArmLeft, { width: size * 0.08, height: size * 0.22, top: size * 0.4, left: size * 0.15, transform: [{ rotate: '-20deg' }] }]} />
    {/* Right arm + stick hint */}
    <View style={[styles.silArmRight, { width: size * 0.08, height: size * 0.22, top: size * 0.4, right: size * 0.12, transform: [{ rotate: '25deg' }] }]} />
    {/* Walking stick */}
    <View style={[styles.silStick, { width: size * 0.04, height: size * 0.55, top: size * 0.5, right: size * 0.06 }]} />
    {/* Legs */}
    <View style={[styles.silLegLeft, { width: size * 0.12, height: size * 0.34, top: size * 0.66, left: size * 0.26, transform: [{ rotate: '-4deg' }] }]} />
    <View style={[styles.silLegRight, { width: size * 0.12, height: size * 0.34, top: size * 0.66, right: size * 0.28, transform: [{ rotate: '8deg' }] }]} />
    {/* Boots */}
    <View style={[styles.silBoot, { width: size * 0.2, height: size * 0.09, top: size * 0.96, left: size * 0.16 }]} />
    <View style={[styles.silBoot, { width: size * 0.2, height: size * 0.09, top: size * 0.96, right: size * 0.16 }]} />
  </View>
);

const Star = ({ style, delay }) => {
  const opacity = useRef(new Animated.Value(0.2)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 1200, delay, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
        Animated.timing(opacity, { toValue: 0.2, duration: 1200, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
      ])
    ).start();
  }, []);
  return <Animated.View style={[styles.star, style, { opacity }]} />;
};

export default function SplashScreen({ onFinish }) {
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const titleY = useRef(new Animated.Value(30)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const mottoOpacity = useRef(new Animated.Value(0)).current;
  const loaderWidth = useRef(new Animated.Value(0)).current;
  const ringScale = useRef(new Animated.Value(1)).current;
  const glowOpacity = useRef(new Animated.Value(0.3)).current;
  const containerOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Logo entrance
    Animated.parallel([
      Animated.spring(logoScale, { toValue: 1, tension: 60, friction: 8, useNativeDriver: true }),
      Animated.timing(logoOpacity, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();

    // Title entrance after delay
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(titleOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(titleY, { toValue: 0, duration: 500, easing: Easing.out(Easing.exp), useNativeDriver: true }),
      ]).start();
    }, 400);

    // Motto
    setTimeout(() => {
      Animated.timing(mottoOpacity, { toValue: 1, duration: 500, useNativeDriver: true }).start();
    }, 700);

    // Loader bar
    setTimeout(() => {
      Animated.timing(loaderWidth, { toValue: width * 0.55, duration: 2000, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
    }, 900);

    // Ring pulse loop
    Animated.loop(
      Animated.sequence([
        Animated.timing(ringScale, { toValue: 1.08, duration: 1600, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
        Animated.timing(ringScale, { toValue: 1, duration: 1600, useNativeDriver: true, easing: Easing.inOut(Easing.ease) }),
      ])
    ).start();

    // Glow pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowOpacity, { toValue: 0.9, duration: 1800, useNativeDriver: true }),
        Animated.timing(glowOpacity, { toValue: 0.3, duration: 1800, useNativeDriver: true }),
      ])
    ).start();

    // Auto-dismiss
    setTimeout(() => {
      Animated.timing(containerOpacity, { toValue: 0, duration: 700, useNativeDriver: true }).start(() => {
        onFinish && onFinish();
      });
    }, 3400);
  }, []);

  const stars = [
    { top: 60, left: 30, size: 3, delay: 0 },
    { top: 80, left: 80, size: 2, delay: 400 },
    { top: 40, right: 60, size: 4, delay: 200 },
    { top: 120, right: 30, size: 2, delay: 800 },
    { top: 160, left: 50, size: 3, delay: 600 },
    { top: 200, right: 90, size: 2, delay: 300 },
    { top: 50, left: 160, size: 2, delay: 700 },
    { top: 100, right: 140, size: 3, delay: 100 },
    { top: 240, left: 20, size: 2, delay: 500 },
    { top: 300, right: 20, size: 3, delay: 200 },
    { top: 350, left: 70, size: 2, delay: 900 },
    { top: 30, left: 220, size: 2, delay: 450 },
  ];

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.purple900} />

      {/* Stars */}
      {stars.map((s, i) => (
        <Star key={i} delay={s.delay} style={{ top: s.top, left: s.left, right: s.right, width: s.size, height: s.size, borderRadius: s.size / 2 }} />
      ))}

      {/* Background circles */}
      <View style={styles.bgCircle1} />
      <View style={styles.bgCircle2} />
      <View style={styles.bgMountain} />

      {/* Logo ring */}
      <Animated.View style={[styles.logoWrap, { transform: [{ scale: logoScale }], opacity: logoOpacity }]}>
        <Animated.View style={[styles.ringOuter, { transform: [{ scale: ringScale }] }]}>
          <View style={styles.ringInner}>
            <Animated.View style={{ opacity: glowOpacity }}>
              <View style={styles.glowRing} />
            </Animated.View>
            <ScoutSilhouette size={90} />
          </View>
        </Animated.View>

        {/* Gold star badge */}
        <View style={styles.starBadge}>
          <Text style={styles.starBadgeTxt}>★</Text>
        </View>
      </Animated.View>

      {/* App name */}
      <Animated.View style={[styles.titleWrap, { opacity: titleOpacity, transform: [{ translateY: titleY }] }]}>
        <Text style={styles.appName}>
          Rover<Text style={styles.appNameAccent}>Hub</Text>
        </Text>
        <Text style={styles.appSub}>KENYA SCOUTS ASSOCIATION</Text>
      </Animated.View>

      {/* Motto */}
      <Animated.View style={[styles.mottoWrap, { opacity: mottoOpacity }]}>
        <View style={styles.mottoBorder}>
          <Text style={styles.mottoTxt}>✦  SERVICE  ✦</Text>
        </View>
      </Animated.View>

      {/* Loader */}
      <Animated.View style={[styles.loaderWrap, { opacity: mottoOpacity }]}>
        <View style={styles.loaderTrack}>
          <Animated.View style={[styles.loaderFill, { width: loaderWidth }]} />
        </View>
        <Text style={styles.loaderTxt}>Preparing your journey...</Text>
      </Animated.View>

      {/* KSA tagline */}
      <View style={styles.footer}>
        <Text style={styles.footerTxt}>For Youth and Development  ·  since 1910</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.purple900,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  star: {
    position: 'absolute',
    backgroundColor: '#fff',
  },
  bgCircle1: {
    position: 'absolute',
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: Colors.purple700,
    opacity: 0.12,
    top: -160,
    right: -120,
  },
  bgCircle2: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: Colors.purple600,
    opacity: 0.08,
    bottom: 60,
    left: -100,
  },
  bgMountain: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 220,
    backgroundColor: 'rgba(26,15,69,0.7)',
    borderTopLeftRadius: 80,
    borderTopRightRadius: 80,
  },
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 32,
  },
  ringOuter: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  ringInner: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 1,
    borderColor: 'rgba(245,166,35,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  glowRing: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: Colors.gold400,
  },
  starBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.gold400,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.gold400,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
  },
  starBadgeTxt: {
    fontSize: 18,
    color: Colors.purple900,
  },
  titleWrap: {
    alignItems: 'center',
    marginBottom: 16,
  },
  appName: {
    fontFamily: 'PlayfairDisplay-Black',
    fontSize: 52,
    color: '#fff',
    letterSpacing: -1,
    lineHeight: 60,
  },
  appNameAccent: {
    color: Colors.gold400,
  },
  appSub: {
    fontFamily: 'DMSans-Medium',
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: 3,
    marginTop: 4,
  },
  mottoWrap: {
    marginBottom: 40,
  },
  mottoBorder: {
    borderWidth: 1,
    borderColor: 'rgba(245,166,35,0.4)',
    borderRadius: Radius.full,
    paddingHorizontal: 24,
    paddingVertical: 8,
  },
  mottoTxt: {
    fontFamily: 'DMSans-Medium',
    fontSize: 12,
    color: Colors.gold400,
    letterSpacing: 3,
  },
  loaderWrap: {
    alignItems: 'center',
    width: width * 0.6,
  },
  loaderTrack: {
    height: 3,
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  loaderFill: {
    height: '100%',
    backgroundColor: Colors.gold400,
    borderRadius: 2,
  },
  loaderTxt: {
    fontFamily: 'DMSans-Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.35)',
    marginTop: 10,
    letterSpacing: 0.5,
  },
  footer: {
    position: 'absolute',
    bottom: 48,
  },
  footerTxt: {
    fontFamily: 'DMSans-Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.25)',
    letterSpacing: 0.5,
  },

  // Scout silhouette
  silHatBrim: {
    position: 'absolute',
    height: 7,
    backgroundColor: Colors.purple900,
    borderRadius: 4,
  },
  silHatTop: {
    position: 'absolute',
    backgroundColor: Colors.purple900,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  silHead: {
    position: 'absolute',
    backgroundColor: Colors.purple900,
    borderRadius: 50,
  },
  silNeck: {
    position: 'absolute',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: Colors.purple700,
    borderStyle: 'solid',
  },
  silBody: {
    position: 'absolute',
    backgroundColor: Colors.purple900,
    borderRadius: 6,
  },
  silPack: {
    position: 'absolute',
    backgroundColor: Colors.purple800,
    borderRadius: 6,
  },
  silArmLeft: {
    position: 'absolute',
    backgroundColor: Colors.purple900,
    borderRadius: 4,
  },
  silArmRight: {
    position: 'absolute',
    backgroundColor: Colors.purple900,
    borderRadius: 4,
  },
  silStick: {
    position: 'absolute',
    backgroundColor: Colors.purple900,
    borderRadius: 2,
  },
  silLegLeft: {
    position: 'absolute',
    backgroundColor: Colors.purple900,
    borderRadius: 4,
  },
  silLegRight: {
    position: 'absolute',
    backgroundColor: Colors.purple900,
    borderRadius: 4,
  },
  silBoot: {
    position: 'absolute',
    backgroundColor: Colors.purple900,
    borderRadius: 4,
  },
});
