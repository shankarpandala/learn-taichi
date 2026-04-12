import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S3Lifelong() {
  return (
    <SectionLayout>
      <h2>The Lifelong Path</h2>

      <p>
        The form you practice after twenty years contains the same movements
        as the form you learned in year one — and yet it is entirely different.
      </p>

      <PoseIllustration
        pose="wuji"
        label="Return to Wuji"
        caption="The most advanced practice often looks like the most basic — performed with extraordinary depth"
        color="purple"
        annotations={[
          { x: 50, y: 20, tx: 80, ty: 10, label: 'Spirit — practice arises spontaneously' },
          { x: 50, y: 45, tx: 80, ty: 40, label: 'Mind — intent guides movement' },
          { x: 50, y: 75, tx: 80, ty: 75, label: 'Body — the vessel deepens without limit' },
        ]}
      />

      <h3>The Continuum</h3>

      <ul>
        <li><strong>Body:</strong> External shapes — feet, waist, hands. Important forever, but only the surface.</li>
        <li><strong>Mind:</strong> Feel the energy flow, the yin-yang interplay. Intent guides movement.</li>
        <li><strong>Spirit:</strong> Distinction between practitioner and practice dissolves. Movement arises from quiet awareness.</li>
      </ul>

      <blockquote>
        "A journey of a thousand miles begins with a single step."
        — Lao Tzu, Tao Te Ching
      </blockquote>

      <TipBlock variant="note" title="The Uncarved Block">
        The Daoist concept of Pu (朴) reminds us: mastery is returning to
        simplicity. The most advanced practice looks like the most basic,
        performed with extraordinary depth.
      </TipBlock>

      <p>
        Continue your practice. Teach when ready. Learn always. One step,
        one form, one moment at a time.
      </p>
    </SectionLayout>
  )
}
