import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S2Teaching() {
  return (
    <SectionLayout>
      <h2>Teaching Tai Chi</h2>

      <p>
        Sharing Tai Chi with others is one of the most rewarding stages
        of your journey. Teaching deepens your own understanding in ways
        that solo practice cannot — explaining a principle forces you to
        truly comprehend it, and observing students reveals subtleties in
        the art that you may have overlooked in your own body.
      </p>

      <h3>Leading Practice Groups</h3>

      <p>
        Many practitioners begin teaching informally by leading small
        practice groups. Effective group leadership requires specific
        skills beyond personal proficiency:
      </p>

      <ul>
        <li>
          <strong>Mirroring:</strong> Learn to demonstrate movements while
          facing the group, reversing left and right so students can follow
          you directly. This takes dedicated practice to master.
        </li>
        <li>
          <strong>Pacing:</strong> Move at the speed of your slowest
          student. A group that practices together in harmony develops
          better than one where beginners are left behind.
        </li>
        <li>
          <strong>Verbal cueing:</strong> Develop clear, concise verbal
          instructions that guide students without overwhelming them.
          Focus on one correction at a time.
        </li>
      </ul>

      <h3>Developing Lesson Plans</h3>

      <p>
        A well-structured Tai Chi class typically follows this pattern:
      </p>

      <ol>
        <li>Warm-up with qigong and joint-loosening exercises (10-15 minutes).</li>
        <li>Review of previously learned material as a group (10-15 minutes).</li>
        <li>Introduction of new material with detailed instruction (15-20 minutes).</li>
        <li>Guided practice of the full sequence learned so far (10-15 minutes).</li>
        <li>Cool-down with standing meditation or gentle stretching (5 minutes).</li>
      </ol>

      <h3>Making Corrections</h3>

      <p>
        The art of correction is perhaps the most important teaching skill.
        Always lead with what the student is doing well before addressing
        what needs improvement. Use hands-on adjustments only with
        permission, and explain the <strong>why</strong> behind each
        correction so the student understands the principle rather than
        just mimicking a shape.
      </p>

      <TipBlock variant="tip" title="Never Stop Being a Student">
        The best Tai Chi teachers are those who continue learning from
        their own teacher throughout their teaching career. Teaching
        without continued study leads to stagnation. Your students
        deserve a teacher who is still growing, still questioning, and
        still discovering new depths in the art.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Teaching Tai Chi"
      />
    </SectionLayout>
  )
}
