# Voice Engine Integration Sample

```ts
// apps/backend/src/modules/voice/voiceEngine.ts
const response = await fetch('https://api.elevenlabs.io/v1/text-to-speech', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'xi-api-key': process.env.ELEVENLABS_KEY ?? ''
  },
  body: JSON.stringify({
    text: script,
    voice: input.voiceId,
    style: input.style,
    emotion: input.emotion
  })
});
const audioBuffer = await response.arrayBuffer();
```

The rendered buffer is written to S3, tagged with the conversation + emotion metadata, and cached for replays. Swap the endpoint for Azure TTS by adjusting the payload. `VoiceService.generateReply` handles prompt shaping and emotion directives so the controller stays simple.
