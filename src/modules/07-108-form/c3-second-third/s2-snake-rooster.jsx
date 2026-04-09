import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'

export default function SnakeRooster() {
  return (
    <SectionLayout>
      <h2>Snake Creeps Down and Golden Rooster</h2>
      <p>These challenging postures appear in both the 24-form and the 108-form, but in the long form they are performed with more detail and often on both sides with longer transitions.</p>
      <VideoEmbed videoId="bcpelNJTDbY" title="Snake Creeps Down and Golden Rooster - Long Form" />
      <h3>Snake Creeps Down (Xia Shi)</h3>
      <p><span className="font-chinese text-emerald-700 dark:text-emerald-300">下势</span> — In the long form, the low posture is held longer and the sweep along the extended leg is more pronounced. The transition from low to standing is where the internal power is most evident.</p>
      <h3>Golden Rooster Stands on One Leg (Jin Ji Du Li)</h3>
      <p><span className="font-chinese text-emerald-700 dark:text-emerald-300">金鸡独立</span> — Performed on both sides with deliberate transitions. The long form gives you more time to find your balance and settle into each posture.</p>
      <TipBlock variant="safety">Build leg strength gradually. If your legs shake in Snake Creeps Down, you are going too low. Work at a comfortable depth and let it deepen naturally over months.</TipBlock>
    </SectionLayout>
  )
}
