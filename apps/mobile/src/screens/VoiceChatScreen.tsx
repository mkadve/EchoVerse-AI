import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { VoiceWave } from '@/components/VoiceWave';
import { RoleplayCarousel } from '@/components/RoleplayCarousel';
import { XpProgress } from '@/components/XpProgress';
import { MoodMeter } from '@/components/MoodMeter';
import { useRecorder } from '@/hooks/useRecorder';
import { useMoodMeter } from '@/hooks/useMoodMeter';
import { gradients, palette, typography } from '@/theme';
import type { ConversationTurn } from '@/types/conversation';

const MODES = [
  'Romantic',
  'Story adventure',
  'Therapist',
  'Roast me',
  'Companion',
  'Anime partner',
  'Fantasy quest',
  'Mystery detective',
  'Language learning',
  'Affirmations'
];

const MOCK_TURNS: ConversationTurn[] = [
  {
    id: '1',
    userText: "I'm stressed before tomorrow's pitch",
    aiText: 'Breathing with you. Let me lend you calm confidence.',
    aiEmotion: 'Soothing',
    audioUrl: 'https://cdn.echoverse.ai/audio/turn1.mp3',
    timestamp: 'now'
  },
  {
    id: '2',
    userText: 'Tell me something adventurous',
    aiText: 'Opening a portal to the obsidian dunes. Ready to step in?',
    aiEmotion: 'Mystic',
    audioUrl: 'https://cdn.echoverse.ai/audio/turn2.mp3',
    timestamp: '2m ago'
  }
];

export const VoiceChatScreen = () => {
  const { startRecording, stopRecording, isRecording } = useRecorder();
  const { currentMood } = useMoodMeter();
  const [mode, setMode] = useState(MODES[0]);

  return (
    <LinearGradient colors={[palette.auroraNoir, '#0f1130']} style={styles.container}>
      <RoleplayCarousel modes={MODES} onSelect={setMode} />
      <View style={styles.avatarOrb}>
        <LinearGradient colors={gradients.primary} style={styles.avatarGlow}>
          <Text style={styles.avatarLabel}>{mode}</Text>
          <Text style={styles.emotion}>Emotion Mirror: {currentMood}</Text>
        </LinearGradient>
      </View>
      <VoiceWave glow amplitude={isRecording ? 1.4 : 0.7} />
      <MoodMeter mood={currentMood} />
      <XpProgress level={12} progress={0.74} />
      <FlatList
        data={MOCK_TURNS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={styles.turnCard}>
            <Text style={styles.timestamp}>{item.timestamp}</Text>
            <Text style={styles.userText}>{item.userText}</Text>
            <Text style={styles.aiLabel}>{item.aiEmotion} reply</Text>
            <Text style={styles.aiText}>{item.aiText}</Text>
            <View style={styles.actionsRow}>
              {['Replay', 'Save', 'Share'].map((action) => (
                <Text key={action} style={styles.action}>
                  {action}
                </Text>
              ))}
            </View>
          </View>
        )}
      />
      <TouchableOpacity
        activeOpacity={0.8}
        style={[styles.recordButton, isRecording && styles.recording]}
        onPressIn={startRecording}
        onPressOut={stopRecording}
      >
        <Text style={styles.recordText}>{isRecording ? 'Release to send' : 'Hold to record'}</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20
  },
  avatarOrb: {
    alignSelf: 'center',
    marginVertical: 16
  },
  avatarGlow: {
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: 'center',
    justifyContent: 'center'
  },
  avatarLabel: {
    ...typography.heading,
    fontSize: 18,
    textAlign: 'center'
  },
  emotion: {
    ...typography.body,
    marginTop: 6,
    color: palette.slate
  },
  turnCard: {
    backgroundColor: 'rgba(8,10,22,0.9)',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)'
  },
  timestamp: {
    ...typography.body,
    fontSize: 11,
    color: palette.slate
  },
  userText: {
    ...typography.heading,
    fontSize: 16,
    marginTop: 10
  },
  aiLabel: {
    ...typography.body,
    textTransform: 'uppercase',
    letterSpacing: 1.6,
    fontSize: 10,
    color: palette.lumenGold,
    marginTop: 12
  },
  aiText: {
    ...typography.body,
    marginTop: 6
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12
  },
  action: {
    ...typography.body,
    fontSize: 12,
    color: palette.sonicTeal
  },
  recordButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    width: 240,
    paddingVertical: 18,
    borderRadius: 40,
    backgroundColor: palette.pulseMagenta,
    alignItems: 'center'
  },
  recording: {
    backgroundColor: palette.sonicTeal
  },
  recordText: {
    ...typography.heading,
    fontSize: 16
  }
});
