import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, StyleSheet } from 'react-native';
import { gradients, palette, typography } from '@/theme';

interface Props {
  level: number;
  progress: number; // 0-1
}

export const XpProgress = ({ level, progress }: Props) => (
  <View style={styles.card}>
    <View>
      <Text style={styles.label}>Level {level}</Text>
      <Text style={styles.sub}>Unlock next voice at 1000 XP</Text>
    </View>
    <View style={styles.barWrapper}>
      <LinearGradient
        colors={gradients.accent}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.barFill, { width: `${Math.min(100, progress * 100)}%` }]}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(12, 19, 48, 0.8)',
    borderRadius: 18,
    padding: 16,
    marginVertical: 12
  },
  label: {
    ...typography.heading,
    fontSize: 16
  },
  sub: {
    ...typography.body,
    fontSize: 12,
    color: palette.slate
  },
  barWrapper: {
    marginTop: 12,
    height: 10,
    borderRadius: 12,
    backgroundColor: '#111629'
  },
  barFill: {
    height: 10,
    borderRadius: 12
  }
});
