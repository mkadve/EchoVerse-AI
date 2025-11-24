export const palette = {
  auroraNoir: '#050915',
  nebulaViolet: '#5C6CFF',
  pulseMagenta: '#FF4FD8',
  sonicTeal: '#20E3B2',
  lumenGold: '#F7C948',
  slate: '#7A88B8',
  cloud: '#F5F6FF'
};

export const gradients = {
  primary: [palette.nebulaViolet, palette.pulseMagenta],
  accent: [palette.pulseMagenta, palette.sonicTeal]
};

export const typography = {
  heading: {
    fontFamily: 'SpaceGrotesk_600SemiBold',
    color: palette.cloud
  },
  body: {
    fontFamily: 'Inter_400Regular',
    color: palette.cloud
  }
};

export const shadows = {
  glow: {
    shadowColor: palette.pulseMagenta,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12
  }
};
