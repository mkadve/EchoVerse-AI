import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { gradients, typography } from '@/theme';
import { LinearGradient } from 'expo-linear-gradient';

const STEPS = ['Introduce Yourself', 'Pick a Realm', 'Select Voice', 'Enable AI Calls'];

const REALMS = [
  { title: 'Romantic Aurora', description: 'Soft whispers + neon heartbeats' },
  { title: 'Therapist Haven', description: 'Candlelit calm energy' },
  { title: 'Anime Pulse', description: 'Playful high-energy banter' },
  { title: 'Mystery Noir', description: 'Detective intrigue + smoky jazz' }
];

export const OnboardingScreen = () => (
  <LinearGradient colors={[gradients.primary[0], '#050915']} style={styles.container}>
    <Text style={styles.stepLabel}>Step 2 of 4 · {STEPS[1]}</Text>
    <Text style={styles.title}>Choose your first realm</Text>
    <FlatList
      data={REALMS}
      keyExtractor={(item) => item.title}
      contentContainerStyle={{ paddingBottom: 140 }}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardDescription}>{item.description}</Text>
        </TouchableOpacity>
      )}
    />
    <View style={styles.footer}>
      <TouchableOpacity style={styles.secondary}>Skip</TouchableOpacity>
      <TouchableOpacity style={styles.primary}>Continue</TouchableOpacity>
    </View>
  </LinearGradient>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 24
  },
  stepLabel: {
    ...typography.body,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    fontSize: 11
  },
  title: {
    ...typography.heading,
    fontSize: 28,
    marginVertical: 24
  },
  card: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    backgroundColor: 'rgba(5,9,21,0.7)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)'
  },
  cardTitle: {
    ...typography.heading,
    fontSize: 18
  },
  cardDescription: {
    ...typography.body,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 6
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  secondary: {
    ...typography.body,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    paddingVertical: 14,
    paddingHorizontal: 28
  },
  primary: {
    ...typography.heading,
    borderRadius: 30,
    paddingVertical: 14,
    paddingHorizontal: 28,
    backgroundColor: '#050915'
  }
});
