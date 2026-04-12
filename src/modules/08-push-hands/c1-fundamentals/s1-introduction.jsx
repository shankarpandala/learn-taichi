import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S1Introduction() {
  return (
    <SectionLayout>
      <h2>Push Hands: The Bridge to Martial Application</h2>

      <p>
        Push Hands (推手, Tuī Shǒu) is the essential two-person training method.
        It teaches you to apply Tai Chi principles in direct contact with a partner.
      </p>

      <PoseIllustration
        pose="pushHands"
        label="Push Hands"
        caption="The gateway between solo form practice and real martial application"
        color="blue"
        annotations={[
          { x: 40, y: 40, tx: 10, ty: 25, label: 'Sensitivity (Ting Jin)' },
          { x: 50, y: 60, tx: 15, ty: 70, label: 'Structure and root' },
          { x: 60, y: 50, tx: 85, ty: 45, label: 'Timing and response' },
        ]}
      />

      <h3>What Push Hands Develops</h3>

      <ul>
        <li><strong>Sensitivity (听劲):</strong> Feeling your partner's intention and balance through touch.</li>
        <li><strong>Leverage and structure:</strong> Redirecting force through your skeleton into the ground.</li>
        <li><strong>Timing:</strong> Recognizing when your partner is overextended and responding instantly.</li>
      </ul>

      <p>
        Push Hands embodies: "Use four ounces to deflect a thousand pounds."
        You yield, redirect, and return energy — softness overcomes hardness.
      </p>

      <TipBlock variant="safety" title="Safety First">
        Always practice under qualified supervision. Start slowly, communicate
        clearly, and never use more force than your partner can handle.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Introduction to Push Hands"
        start={0}
        end={180}
      />

      <blockquote>
        "Invest in loss. Only by allowing yourself to be pushed can you
        learn the true meaning of yielding."
      </blockquote>
    </SectionLayout>
  )
}
