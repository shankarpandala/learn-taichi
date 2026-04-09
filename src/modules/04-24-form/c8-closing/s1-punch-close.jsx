import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

const MOVEMENTS = [
  { chinese: '转身搬拦捶', pinyin: 'Zhuǎnshēn Bān Lán Chuí', english: 'Turn, Deflect, Parry, and Punch', description: 'Turn the body, block with one arm, parry with the other, then punch forward.' },
  { chinese: '如封似闭', pinyin: 'Rúfēng Sìbì', english: 'Apparent Close', description: 'Withdraw both hands and push forward — as if closing a door.' },
  { chinese: '十字手', pinyin: 'Shízì Shǒu', english: 'Cross Hands', description: 'Bring both hands together crossed at the wrists at chest height.' },
  { chinese: '收势', pinyin: 'Shōu Shì', english: 'Closing Form', description: 'Separate hands, lower to sides, bring feet together. Return to stillness.' },
]

export default function PunchClose() {
  return (
    <SectionLayout>
      <h2>Movements 21-24: Closing Sequence</h2>
      <p>The form closes with a decisive punch sequence followed by a gentle withdrawal back to stillness. This mirrors the arc of the entire form — from wuji (stillness) through movement and back to wuji.</p>
      <VideoEmbed videoId="mDwAf0mBPNc" title="Closing Sequence - Movements 21-24" />
      <MovementList movements={MOVEMENTS} startNumber={21} />
      <h3>Key Points</h3>
      <ul>
        <li>The punch in Movement 21 is the only fist technique in the 24-form</li>
        <li>Apparent Close (22) uses the whole body to withdraw and push — not just the arms</li>
        <li>Cross Hands (23) should feel stable and centered — equal weight on both feet</li>
        <li>The Closing Form (24) is not just stopping — actively settle the qi to the dantian</li>
      </ul>
      <TipBlock variant="tip">After the closing form, stand still for a few breaths. Feel the energy settling. This quiet moment is an essential part of practice, not optional.</TipBlock>
    </SectionLayout>
  )
}
