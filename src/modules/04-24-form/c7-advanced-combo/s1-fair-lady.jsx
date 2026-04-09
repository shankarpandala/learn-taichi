import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'

export default function FairLady() {
  return (
    <SectionLayout>
      <h2>Movement 18: Fair Lady Works at Shuttles</h2>
      <p className="text-lg">
        <span className="font-chinese text-emerald-700 dark:text-emerald-300">玉女穿梭</span>{' '}
        <em>Yù Nǚ Chuān Suō</em>
      </p>
      <p>
        This movement involves turning to different diagonal directions while
        simultaneously blocking overhead with one arm and striking forward with
        the other. The name refers to a lady at a loom, weaving thread back and
        forth through the shuttle. In the form, the diagonal stepping and turning
        create a weaving pattern that develops spatial awareness and coordination.
      </p>

      <VideoEmbed videoId="mDwAf0mBPNc" title="Fair Lady Works at Shuttles" />

      <h3>Step-by-Step</h3>
      <ol>
        <li>Turn the body to one diagonal corner, forming a ball with the hands</li>
        <li>Step forward into a bow stance facing the diagonal</li>
        <li>Upper hand raises above the forehead, palm angled outward (blocking)</li>
        <li>Lower hand pushes forward at chest height, palm facing out (striking)</li>
        <li>Shift weight back, turn and repeat to the opposite diagonal</li>
      </ol>

      <h3>Key Points</h3>
      <ul>
        <li>The turn originates from the waist, not the shoulders</li>
        <li>Both arms move simultaneously — block and strike are one action</li>
        <li>Keep shoulders relaxed even when one hand is raised high</li>
        <li>Each step commits to a clear 45-degree diagonal angle</li>
        <li>The overhead block sits about one fist-width above the forehead</li>
        <li>The body remains upright through each direction change</li>
      </ul>

      <h3>Common Mistakes</h3>
      <TipBlock variant="warning" title="Blocking Too High">
        The overhead hand should shelter the forehead like an umbrella, not reach
        for the sky. Raising the hand too high exposes the face and creates tension
        in the shoulder. Keep the elbow bent and the forearm angled.
      </TipBlock>
      <TipBlock variant="warning" title="Losing the Diagonal">
        Students often step straight ahead instead of on a clear diagonal. Mark your
        diagonals on the floor with tape during practice to train the correct angles.
      </TipBlock>

      <h3>Practice Tips</h3>
      <TipBlock variant="tip" title="Isolate the Block-Push Combo">
        Stand in a stationary bow stance and practice the simultaneous block and push
        20 times on each side. Once the upper-body coordination feels natural, add the
        footwork and direction changes.
      </TipBlock>
      <TipBlock variant="note" title="Martial Application">
        Think of threading a needle — defending above while attacking to center. The
        overhead arm intercepts a downward strike while the forward palm counterattacks
        to the torso. The diagonal stepping takes you off the line of attack.
      </TipBlock>
    </SectionLayout>
  )
}
