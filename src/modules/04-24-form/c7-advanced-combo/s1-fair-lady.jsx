import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'

export default function FairLady() {
  return (
    <SectionLayout>
      <h2>Movement 18: Fair Lady Works at Shuttles</h2>
      <p className="text-lg"><span className="font-chinese text-emerald-700 dark:text-emerald-300">玉女穿梭</span> <em>Yù Nǚ Chuān Suō</em></p>
      <p>This movement involves turning to different diagonal directions while simultaneously blocking overhead with one arm and striking forward with the other.</p>
      <VideoEmbed videoId="mDwAf0mBPNc" title="Fair Lady Works at Shuttles" />
      <h3>Step-by-Step</h3>
      <ol>
        <li>Turn the body to one diagonal corner</li>
        <li>Step forward into a bow stance facing the diagonal</li>
        <li>Upper hand raises above the forehead (blocking)</li>
        <li>Lower hand pushes forward at chest height (striking)</li>
        <li>Turn and repeat to the opposite diagonal</li>
      </ol>
      <h3>Key Points</h3>
      <ul>
        <li>The turn originates from the waist, not the shoulders</li>
        <li>Both arms move simultaneously — block and strike are one action</li>
        <li>Keep shoulders relaxed even when one hand is raised high</li>
      </ul>
      <TipBlock variant="tip">Think of threading a needle — defending above while attacking to center. The coordination becomes natural with repetition.</TipBlock>
    </SectionLayout>
  )
}
