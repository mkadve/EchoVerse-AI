import { useCallback, useState } from 'react';
import * as Haptics from 'expo-haptics';
import * as FileSystem from 'expo-file-system';

interface RecorderState {
  isRecording: boolean;
  waveform: number[];
  fileUri?: string;
}

export const useRecorder = () => {
  const [state, setState] = useState<RecorderState>({ isRecording: false, waveform: [] });

  const startRecording = useCallback(async () => {
    setState((prev) => ({ ...prev, isRecording: true, waveform: [] }));
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }, []);

  const stopRecording = useCallback(async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const fakeUri = FileSystem.documentDirectory ? `${FileSystem.documentDirectory}voice-${Date.now()}.m4a` : undefined;
    setState({ isRecording: false, waveform: Array.from({ length: 48 }).map(() => Math.random()), fileUri: fakeUri });
    return fakeUri;
  }, []);

  return {
    ...state,
    startRecording,
    stopRecording
  };
};
