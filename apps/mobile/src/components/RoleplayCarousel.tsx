import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { palette, typography } from '@/theme';

interface Props {
  modes: string[];
  onSelect?: (mode: string) => void;
}

export const RoleplayCarousel = ({ modes, onSelect }: Props) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
    {modes.map((mode) => (
      <Text key={mode} style={styles.pill} onPress={() => onSelect?.(mode)}>
        {mode}
      </Text>
    ))}
  </ScrollView>
);

const styles = StyleSheet.create({
  row: {
    paddingVertical: 16
  },
  pill: {
    ...typography.body,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginRight: 12,
    color: palette.cloud
  }
});
