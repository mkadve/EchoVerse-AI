import { memo, useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { palette } from '@/theme';

interface Props {
  amplitude?: number;
  glow?: boolean;
}

const bars = Array.from({ length: 24 });

export const VoiceWave = memo(({ amplitude = 1, glow = false }: Props) => {
  const animatedValues = useRef(bars.map(() => new Animated.Value(Math.random()))).current;

  useEffect(() => {
    const loops = animatedValues.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(value, {
            toValue: Math.random() * amplitude,
            duration: 400 + index * 20,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true
          }),
          Animated.timing(value, {
            toValue: Math.random() * amplitude,
            duration: 400 + index * 20,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true
          })
        ])
      ).start()
    );
    return () => loops.forEach((loop) => loop.stop());
  }, [amplitude, animatedValues]);

  return (
    <View style={[styles.container, glow && styles.glow]}>
      {bars.map((_, index) => (
        <Animated.View
          key={index}
          style={[
            styles.bar,
            {
              transform: [
                {
                  scaleY: animatedValues[index].interpolate({ inputRange: [0, 1], outputRange: [0.2, 1.6] })
                }
              ]
            }
          ]}
        />
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16
  },
  bar: {
    width: 6,
    borderRadius: 3,
    backgroundColor: palette.pulseMagenta,
    marginHorizontal: 2
  },
  glow: {
    shadowColor: palette.pulseMagenta,
    shadowOpacity: 0.7,
    shadowRadius: 24
  }
});
