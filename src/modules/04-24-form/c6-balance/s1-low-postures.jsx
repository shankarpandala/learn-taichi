import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'

export default function LowPostures() {
  return (
    <SectionLayout>
      <h2>Movements 16-17: Lower Body and Stand on One Leg</h2>
      <p>These paired movements combine the deepest squatting posture (Snake Creeps Down) with the most challenging balance (Golden Rooster Stands on One Leg).</p>
      <VideoEmbed videoId="mDwAf0mBPNc" title="Snake Creeps Down and Golden Rooster" />
      <h3>Snake Creeps Down (Xia Shi)</h3>
      <p><strong><span className="font-chinese text-emerald-700 dark:text-emerald-300">下势</span></strong> — Crouch down on one leg as the other extends to the side. The hand sweeps low along the extended leg. This requires significant leg strength and hip flexibility.</p>
      <h3>Golden Rooster Stands on One Leg (Du Li)</h3>
      <p><strong><span className="font-chinese text-emerald-700 dark:text-emerald-300">独立</span></strong> — Rise from the low crouch, shifting weight forward. Simultaneously lift one knee and hand while the other hand pushes down.</p>
      <TipBlock variant="safety" title="Knee Safety">
        <p>If you have knee problems, do not go as low. Only crouch to a comfortable depth. Never let the knee extend past the toes.</p>
      </TipBlock>
      <h3>Key Points</h3>
      <ul>
        <li>Keep torso upright during the low posture — do not lean forward</li>
        <li>The transition from low to high should be smooth and continuous</li>
        <li>Standing leg maintains a slight bend — never lock the knee</li>
        <li>Eyes look forward, not down</li>
      </ul>
      <TipBlock variant="tip">Practice low posture and standing balance separately before combining them. Wall squats build the needed leg strength.</TipBlock>
    </SectionLayout>
  )
}
