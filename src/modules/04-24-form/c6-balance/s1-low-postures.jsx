import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function LowPostures() {
  return (
    <SectionLayout>
      <h2>Movements 16-17: Lower Body and Stand on One Leg</h2>

      <PoseIllustration
        pose="snakeCreeps"
        pose2="crane"
        label="Snake Creeps Down"
        label2="Golden Rooster"
      />

      <p>
        The most dramatic contrast in the 24-Form — from the lowest posture to the
        highest. Demands leg strength, flexibility, and focused balance in rapid succession.
      </p>

      <h3>Key Points</h3>
      <ul>
        <li><strong>Snake Creeps Down</strong> — crouch on one leg, other extends to the side. Hand sweeps low along the extended leg. Go only as low as your body allows.</li>
        <li><strong>Golden Rooster</strong> — rise from the crouch, lift opposite knee high, same-side hand rises palm-up. Other hand presses down.</li>
        <li>Torso stays upright in both postures.</li>
        <li>Transition from low to high is smooth and continuous, not a sudden jerk.</li>
        <li>Standing leg maintains a slight bend — never lock.</li>
      </ul>

      <TipBlock variant="safety" title="Knee Safety">
        Do not force depth in Snake Creeps Down. Bent knee must track over toes, never collapse inward. Rise immediately if you feel sharp pain.
      </TipBlock>

      <TipBlock variant="warning" title="Going Too Low Too Soon">
        Moderate depth with correct alignment beats a deep stance with poor form. Deepen gradually over weeks.
      </TipBlock>

      <TipBlock variant="tip" title="Golden Rooster Balance Drill">
        Stand on one leg, knee raised, 30 seconds per side. Close eyes to increase challenge.
      </TipBlock>
    </SectionLayout>
  )
}
