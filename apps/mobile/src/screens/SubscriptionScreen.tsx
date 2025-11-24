import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TierCard } from '@/components/TierCard';
import { gradients, typography } from '@/theme';

const TIERS = [
  {
    title: 'Pro',
    price: '$9.99 / mo',
    features: ['Unlimited voices', 'XP multiplier', 'Story Adventure mode']
  },
  {
    title: 'Diamond',
    price: '$19.99 / mo',
    features: ['Emotional Memory', 'Custom AI Characters', 'Daily Synced Story Worlds'],
    highlighted: true
  }
];

export const SubscriptionScreen = () => (
  <LinearGradient colors={gradients.primary} style={styles.container}>
    <ScrollView contentContainerStyle={{ padding: 24 }}>
      <Text style={styles.title}>Unlock Diamond Resonance</Text>
      <Text style={styles.subtitle}>Go beyond text—feel emotionally adaptive conversations.</Text>
      {TIERS.map((tier) => (
        <TierCard key={tier.title} {...tier} />
      ))}
    </ScrollView>
    <View style={styles.footer}>
      <TouchableOpacity style={styles.cta}>
        <Text style={styles.ctaText}>Start 7-Day Immersion</Text>
      </TouchableOpacity>
    </View>
  </LinearGradient>
);

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  title: {
    ...typography.heading,
    fontSize: 28,
    marginTop: 30
  },
  subtitle: {
    ...typography.body,
    marginTop: 8,
    marginBottom: 20
  },
  footer: {
    padding: 20
  },
  cta: {
    borderRadius: 40,
    backgroundColor: '#050915',
    paddingVertical: 18,
    alignItems: 'center'
  },
  ctaText: {
    ...typography.heading,
    fontSize: 16
  }
});
