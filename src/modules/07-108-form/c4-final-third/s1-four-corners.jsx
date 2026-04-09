import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'

export default function FourCorners() {
  return (
    <SectionLayout>
      <h2>Fair Lady at Four Corners</h2>
      <p className="text-lg"><span className="font-chinese text-emerald-700 dark:text-emerald-300">玉女穿梭</span> <em>Yù Nǚ Chuān Suō</em></p>
      <p>In the 24-form, Fair Lady Works at Shuttles is performed to two corners. In the traditional 108-form, it is performed to all four diagonal corners, making it a much more complex and demanding sequence.</p>
      <VideoEmbed videoId="bcpelNJTDbY" title="Fair Lady at Four Corners" />
      <h3>The Four Directions</h3>
      <ol>
        <li>Southeast corner — right hand up, left hand push</li>
        <li>Northeast corner — left hand up, right hand push</li>
        <li>Northwest corner — right hand up, left hand push</li>
        <li>Southwest corner — left hand up, right hand push</li>
      </ol>
      <p>Each corner requires a smooth turn and weight shift. The challenge is maintaining consistent quality across all four repetitions while changing direction.</p>
      <TipBlock variant="tip">Practice the turns slowly. Mark the four corners of your practice space so you know exactly which direction to face for each repetition.</TipBlock>
    </SectionLayout>
  )
}
