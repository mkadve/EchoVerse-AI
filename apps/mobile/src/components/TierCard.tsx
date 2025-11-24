import { LinearGradient } from 'expo-linear-gradient';
import { View, Text, StyleSheet } from 'react-native';
import { gradients, palette, typography } from '@/theme';

interface Props {
  title: string;
  price: string;
  features: string[];
  highlighted?: boolean;
}

export const TierCard = ({ title, price, features, highlighted }: Props) => (
  <LinearGradient
    colors={highlighted ? gradients.accent : gradients.primary}
    style={[styles.card, highlighted && styles.highlighted]}
  >
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.price}>{price}</Text>
    {features.map((feature) => (
      <Text key={feature} style={styles.feature}>
        • {feature}
      </Text>
    ))}
  </LinearGradient>
);

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 20,
    marginVertical: 10
  },
  highlighted: {
    borderWidth: 1,
    borderColor: palette.lumenGold
  },
  title: {
    ...typography.heading,
    fontSize: 18,
    textTransform: 'uppercase'
  },
  price: {
    ...typography.heading,
    fontSize: 28,
    marginVertical: 8
  },
  feature: {
    ...typography.body,
    fontSize: 14,
    marginBottom: 4
  }
});
