import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S2Brocade5To8() {
  return (
    <SectionLayout>
      <h2>Eight Pieces of Brocade: Pieces 5-8</h2>

      <p>
        The second half of the <strong>Baduanjin</strong> focuses on the lower body,
        kidneys, and consolidation of Qi.
      </p>

      <MovementSequence
        title="Pieces 5 through 8"
        steps={[
          { pose: 'horse', label: 'Piece 5', note: 'Sway Head' },
          { pose: 'snakeCreeps', label: 'Piece 6', note: 'Hold Feet' },
          { pose: 'horse', label: 'Piece 7', note: 'Clench Fists' },
          { pose: 'crane', label: 'Piece 8', note: 'Bounce on Toes' },
        ]}
      />

      <ChineseTermBlock
        title="Pieces 5 through 8"
        terms={[
          {
            chinese: '摇头摆尾去心火',
            pinyin: 'Yáo tóu bǎi wěi qù xīn huǒ',
            english: 'Sway the Head and Shake the Tail',
            extra: 'Dispels excess Heart fire',
          },
          {
            chinese: '两手攀足固肾腰',
            pinyin: 'Liǎng shǒu pān zú gù shèn yāo',
            english: 'Two Hands Hold the Feet',
            extra: 'Strengthens the Kidneys and lower back',
          },
          {
            chinese: '攒拳怒目增气力',
            pinyin: 'Cuán quán nù mù zēng qì lì',
            english: 'Clench the Fists and Glare Fiercely',
            extra: 'Increases Qi and muscular strength',
          },
          {
            chinese: '背后七颠百病消',
            pinyin: 'Bèi hòu qī diān bǎi bìng xiāo',
            english: 'Bouncing on the Toes',
            extra: 'Eliminates the hundred illnesses',
          },
        ]}
      />

      <h3>Piece 5: Sway the Head and Shake the Tail</h3>
      <p>
        Wide horse stance. Lean torso to one side, tilt head opposite. Clears excess Heart fire.
      </p>

      <h3>Piece 6: Two Hands Hold the Feet</h3>
      <p>
        Hands on lower back, lean back gently on inhale, fold forward on exhale reaching
        toward feet. Nourishes the Kidneys.
      </p>

      <TipBlock variant="safety" title="Protect Your Lower Back">
        Bend knees during the forward fold if you have back issues. Never bounce at the bottom.
      </TipBlock>

      <h3>Piece 7: Clench the Fists and Glare Fiercely</h3>
      <p>
        Horse stance. Punch forward slowly with a fierce gaze. The eyes connect to the Liver
        in TCM — the glare stimulates Qi and strength.
      </p>

      <h3>Piece 8: Bouncing on the Toes</h3>
      <p>
        Rise onto toes, drop heels with gentle impact. Repeat 7 times.
        Stimulates the Kidney meridian and settles Qi from the entire set.
      </p>

      <TipBlock variant="tip" title="Closing the Set">
        After the final bounce, stand in Wuji for 1-2 minutes with hands over the lower dantian.
      </TipBlock>
    </SectionLayout>
  )
}
