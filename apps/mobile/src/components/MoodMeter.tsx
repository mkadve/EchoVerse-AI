import { View, Text, StyleSheet } from 'react-native';
import { palette, typography } from '@/theme';

interface Props {
  mood: string;
}

export const MoodMeter = ({ mood }: Props) => (
  <View style={styles.container}>
    <Text style={styles.label}>Mood Meter</Text>
    <Text style={styles.value}>{mood}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    padding: 16,
    marginVertical: 12
  },
  label: {
    ...typography.body,
    color: palette.slate,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    fontSize: 10
  },
  value: {
    ...typography.heading,
    fontSize: 20,
    marginTop: 6
  }
});
