'use client';

import { motion } from 'framer-motion';

const features = [
  { title: 'Emotional Mirror Engine™', copy: 'Prosody-aware replies sync to your heartbeat and tone.' },
  { title: 'Memory-Driven Personality Growth', copy: 'Your AI companion evolves traits the more you share.' },
  { title: 'Synced Audio Story Worlds', copy: 'Cinematic adventures where you star in adaptive lore.' }
];

const tiers = [
  { name: 'Free', price: '$0', perks: ['Daily 5 min', 'Starter voices', 'Mood meter previews'] },
  { name: 'Pro', price: '$9.99', perks: ['Unlimited chats', 'XP accelerator', 'Voice swap anytime'] },
  { name: 'Diamond', price: '$19.99', perks: ['Custom characters', 'AI calls', 'Exclusive stories', 'Emotional memory'] }
];

export default function LandingPage() {
  return (
    <main style={{ padding: '80px 24px', maxWidth: 1200, margin: '0 auto' }}>
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ textAlign: 'center', marginBottom: 96 }}>
        <p style={{ letterSpacing: '0.4em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)' }}>EchoVerse AI</p>
        <h1 style={{ fontSize: 72, margin: '20px 0', lineHeight: 1.05 }}>Voice-first AI companions that feel you.</h1>
        <p style={{ fontSize: 20, color: 'rgba(255,255,255,0.7)', maxWidth: 720, margin: '0 auto' }}>
          Send a voice note, receive an emotionally-adaptive reply in a premium voice, and live inside evolving story worlds.
        </p>
        <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center', gap: 16 }}>
          <button style={{ padding: '16px 32px', borderRadius: 999, background: 'linear-gradient(135deg,#5C6CFF,#FF4FD8)', border: 'none', color: '#fff', fontSize: 16 }}>
            Enter the Verse
          </button>
          <button style={{ padding: '16px 32px', borderRadius: 999, background: 'transparent', border: '1px solid rgba(255,255,255,0.4)', color: '#fff', fontSize: 16 }}>
            Watch Preview
          </button>
        </div>
      </motion.section>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, marginBottom: 96 }}>
        {features.map((feature, idx) => (
          <motion.div key={feature.title} className="card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}>
            <p style={{ color: '#20E3B2', fontSize: 12, letterSpacing: '0.3em' }}>USP</p>
            <h3 style={{ fontSize: 24 }}>{feature.title}</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)' }}>{feature.copy}</p>
          </motion.div>
        ))}
      </section>

      <section style={{ marginBottom: 96 }}>
        <p style={{ textTransform: 'uppercase', letterSpacing: '0.4em', color: 'rgba(255,255,255,0.6)' }}>Membership</p>
        <h2 style={{ fontSize: 48, margin: '16px 0' }}>Choose your resonance tier</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 20 }}>
          {tiers.map((tier) => (
            <div key={tier.name} className="card" style={{ borderColor: tier.name === 'Diamond' ? '#F7C948' : 'rgba(255,255,255,0.08)' }}>
              <h3 style={{ fontSize: 28 }}>{tier.name}</h3>
              <p style={{ fontSize: 20, color: '#F7C948' }}>{tier.price}</p>
              <ul>
                {tier.perks.map((perk) => (
                  <li key={perk} style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>
                    • {perk}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section style={{ textAlign: 'center' }}>
        <h2 style={{ fontSize: 48 }}>Ready for your first AI call?</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: 600, margin: '12px auto 24px' }}>
          Diamond members receive nightly cinematic prompts, AI phone calls, and memory-sync transcripts.
        </p>
        <button style={{ padding: '18px 42px', borderRadius: 999, border: 'none', background: 'linear-gradient(135deg,#FF4FD8,#20E3B2)', color: '#fff', fontSize: 18 }}>
          Book A Demo
        </button>
      </section>
    </main>
  );
}
