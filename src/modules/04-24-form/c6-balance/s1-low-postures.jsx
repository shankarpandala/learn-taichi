import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'

export default function LowPostures() {
  return (
    <SectionLayout>
      <h2>Movements 16-17: Lower Body and Stand on One Leg</h2>
      <p>
        These paired movements combine the deepest squatting posture (Snake Creeps
        Down) with the most challenging balance (Golden Rooster Stands on One Leg).
        Together they create the most dramatic contrast in the entire 24-Form — from
        the lowest point to the highest, demanding leg strength, flexibility, and
        focused balance in rapid succession.
      </p>

      <VideoEmbed videoId="mDwAf0mBPNc" title="Snake Creeps Down and Golden Rooster" />

      <h3>Snake Creeps Down (Xia Shi)</h3>
      <p>
        <strong><span className="font-chinese text-emerald-700 dark:text-emerald-300">下势</span></strong> —
        Crouch down on one leg as the other extends to the side in a low crouching
        stance. The hand sweeps low along the extended leg, threading forward close
        to the ground. This requires significant leg strength and hip flexibility.
        Go only as low as your body allows — depth improves over time.
      </p>

      <h3>Golden Rooster Stands on One Leg (Du Li)</h3>
      <p>
        <strong><span className="font-chinese text-emerald-700 dark:text-emerald-300">独立</span></strong> —
        Rise from the low crouch, shifting weight forward onto the front leg.
        Simultaneously lift the opposite knee high while the same-side hand rises
        palm-up to shoulder height. The other hand presses down beside the hip.
        Hold the one-legged stance with calm stability.
      </p>

      <TipBlock variant="safety" title="Knee Safety">
        If you have knee problems, do not go as low in Snake Creeps Down. Only crouch
        to a comfortable depth. The bent knee must track over the toes and never collapse
        inward. If you feel any sharp pain, rise up immediately.
      </TipBlock>

      <h3>Key Points</h3>
      <ul>
        <li>Keep the torso upright during the low posture — do not lean forward</li>
        <li>The transition from low to high should be smooth and continuous, not a sudden jerk</li>
        <li>The standing leg maintains a slight bend — never lock the knee</li>
        <li>Eyes look forward, not down at the ground</li>
        <li>In the crouching stance, keep the extended foot flat on the ground</li>
        <li>In Golden Rooster, the raised knee should reach hip height or above</li>
      </ul>

      <h3>Common Mistakes</h3>
      <TipBlock variant="warning" title="Going Too Low Too Soon">
        Forcing yourself into a deep crouch before your legs are ready strains the knees
        and hips. A moderate depth with correct alignment is always superior to a deep
        stance with poor form. Deepen gradually over weeks.
      </TipBlock>
      <TipBlock variant="warning" title="Rushing the Rise">
        Launching upward quickly from the crouch causes wobbling on the one-legged stance.
        Rise slowly and deliberately, gathering your balance as you ascend.
      </TipBlock>

      <h3>Practice Tips</h3>
      <TipBlock variant="tip" title="Build Leg Strength Separately">
        Wall squats and deep knee bends build the strength needed for Snake Creeps Down.
        Practice low posture and standing balance separately before combining them into
        the flowing transition.
      </TipBlock>
      <TipBlock variant="tip" title="Golden Rooster Balance Drill">
        Stand on one leg with the knee raised for 30 seconds per side. Close your eyes
        to increase the challenge. This single exercise will dramatically improve your
        balance throughout the entire form.
      </TipBlock>
    </SectionLayout>
  )
}
