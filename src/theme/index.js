export const Colors = {
  // Core Purple Palette
  purple900: '#1A0F45',
  purple800: '#2D1B6E',
  purple700: '#3D2A94',
  purple600: '#5B3FC4',
  purple500: '#7B5FD4',
  purple400: '#9B84E4',
  purple300: '#BBA8EF',
  purple200: '#D8CCFA',
  purple100: '#EDE8FB',
  purple50:  '#F7F5FE',

  // Gold Accent
  gold600: '#C07A0A',
  gold500: '#E09012',
  gold400: '#F5A623',
  gold300: '#FAC05A',
  gold200: '#FDD98B',
  gold100: '#FEF0C7',
  gold50:  '#FFFBF0',

  // Neutrals
  white: '#FFFFFF',
  offWhite: '#F8F7FE',
  gray50: '#F5F5F7',
  gray100: '#E8E6EF',
  gray200: '#C9C5D9',
  gray400: '#8B85A0',
  gray600: '#5A5370',
  gray800: '#2E2843',

  // Semantic
  success: '#1D9E75',
  successLight: '#E1F5EE',
  danger: '#E24B4A',
  dangerLight: '#FCEBEB',
  info: '#378ADD',
  infoLight: '#E6F1FB',
};

export const Typography = {
  display: 'PlayfairDisplay-Bold',
  displayBlack: 'PlayfairDisplay-Black',
  body: 'DMSans-Regular',
  bodyMedium: 'DMSans-Medium',
  bodySemiBold: 'DMSans-SemiBold',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  full: 999,
};

export const Shadow = {
  sm: {
    shadowColor: Colors.purple800,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  md: {
    shadowColor: Colors.purple800,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  lg: {
    shadowColor: Colors.purple800,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 28,
    elevation: 10,
  },
  gold: {
    shadowColor: Colors.gold400,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
};
