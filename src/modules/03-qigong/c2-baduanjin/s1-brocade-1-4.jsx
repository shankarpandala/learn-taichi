import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S1Brocade1To4() {
  return (
    <SectionLayout>
      <h2>Eight Pieces of Brocade: Pieces 1-4</h2>

      <p>
        The <strong>Baduanjin</strong> (八段锦) is one of China's oldest Qigong sets.
        Each piece targets a specific organ system. The full routine takes 10-15 minutes.
      </p>

      <MovementSequence
        title="Pieces 1 through 4"
        steps={[
          { pose: 'embrace', label: 'Piece 1', note: 'Hold Up Heaven' },
          { pose: 'bow', label: 'Piece 2', note: 'Draw the Bow' },
          { pose: 'wuji', label: 'Piece 3', note: 'Raise One Hand' },
          { pose: 'horse', label: 'Piece 4', note: 'Look Behind' },
        ]}
      />

      <ChineseTermBlock
        title="Pieces 1 through 4"
        terms={[
          {
            chinese: '两手托天理三焦',
            pinyin: 'Liǎng shǒu tuō tiān lǐ sānjiāo',
            english: 'Two Hands Hold Up the Sky',
            extra: 'Regulates the Sanjiao (Triple Burner)',
          },
          {
            chinese: '左右开弓似射雕',
            pinyin: 'Zuǒ yòu kāi gōng sì shè diāo',
            english: 'Drawing the Bow to Shoot the Eagle',
            extra: 'Strengthens the Lungs and chest',
          },
          {
            chinese: '调理脾胃须单举',
            pinyin: 'Tiáolǐ pí wèi xū dān jǔ',
            english: 'Separate Heaven and Earth',
            extra: 'Harmonizes the Spleen and Stomach',
          },
          {
            chinese: '五劳七伤往后瞧',
            pinyin: 'Wǔ láo qī shāng wǎng hòu qiáo',
            english: 'Wise Owl Gazes Backward',
            extra: 'Calms the Heart and relieves tension',
          },
        ]}
      />

      <h3>Piece 1: Two Hands Hold Up the Sky</h3>
      <p>
        Interlace fingers, raise palms overhead toward the sky on inhale.
        Stretch upward through fingertips, press feet into the ground. Regulates the Sanjiao.
      </p>

      <h3>Piece 2: Drawing the Bow</h3>
      <p>
        Wide horse stance. Push one hand out (bow hand), pull the other back (string hand).
        Opens the chest and benefits the Lungs.
      </p>

      <h3>Piece 3: Separate Heaven and Earth</h3>
      <p>
        One palm presses up, the other presses down — stretch in both directions.
        Harmonizes Spleen and Stomach, improves digestion.
      </p>

      <h3>Piece 4: Wise Owl Gazes Backward</h3>
      <p>
        Turn head slowly to look behind you. Hips stay forward. Releases neck and shoulder tension.
      </p>

      <TipBlock variant="warning" title="Do Not Force the Turn">
        In Piece 4, rotate from the spine — never jerk your head. Range improves naturally over time.
      </TipBlock>

      <TipBlock variant="tip" title="Breathing Rhythm">
        Inhale on the expanding/rising phase, exhale on contracting/lowering. If that feels
        difficult, just breathe naturally — synchronization will come.
      </TipBlock>

      <VideoEmbed
        videoId="3G-ZwMFM2Yk"
        title="Baduanjin - Eight Brocades Demonstration"
        start={0}
        end={300}
      />
    </SectionLayout>
  )
}
