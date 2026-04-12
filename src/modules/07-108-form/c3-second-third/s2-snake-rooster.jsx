import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function SnakeRooster() {
  return (
    <SectionLayout>
      <h2>Snake Creeps Down and Golden Rooster</h2>

      <p>
        These challenging postures appear in both the 24-form and 108-form, but
        the long form performs them with more detail, on both sides, with longer
        transitions.
      </p>

      <MovementSequence
        title="The Low-to-High Challenge"
        color="emerald"
        steps={[
          { pose: 'snakeCreeps', label: 'Snake Creeps', note: 'Deep low sweep along extended leg' },
          { pose: 'crane', label: 'Golden Rooster (L)', note: 'Rise to one-leg stance' },
          { pose: 'snakeCreeps', label: 'Snake Creeps', note: 'Repeat other side' },
          { pose: 'crane', label: 'Golden Rooster (R)', note: 'Find balance, settle' },
        ]}
      />

      <PoseIllustration
        pose="snakeCreeps"
        pose2="crane"
        label="Snake Creeps Down"
        label2="Golden Rooster"
        caption="The dramatic low-to-high transition — where internal power is most evident"
        color="emerald"
      />

      <TipBlock variant="safety">
        Build leg strength gradually. If your legs shake in Snake Creeps Down,
        you are going too low. Work at a comfortable depth and let it deepen
        naturally over months.
      </TipBlock>
    </SectionLayout>
  )
}
