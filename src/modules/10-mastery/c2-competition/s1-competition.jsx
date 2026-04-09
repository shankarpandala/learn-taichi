import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S1Competition() {
  return (
    <SectionLayout>
      <h2>Competition Forms and Standards</h2>

      <p>
        Tai Chi competition has become a major component of international
        Wushu events, with standardized forms designed to allow fair
        judging across different styles and schools. Whether or not you
        intend to compete, understanding these forms provides valuable
        exposure to techniques drawn from multiple Tai Chi traditions.
      </p>

      <h3>The 42-Form Combined Taijiquan</h3>

      <p>
        The 42-Form (四十二式太极拳, sìshí èr shì tàijí quán) is the
        official competition form for combined-style Taijiquan. Created
        in 1989 by a committee of experts, it draws movements from Yang,
        Chen, Wu, and Sun styles into a single cohesive routine. The form
        is designed to showcase a practitioner's versatility:
      </p>

      <ul>
        <li>Yang-style movements emphasize expansive, flowing postures.</li>
        <li>Chen-style sections introduce explosive fajin and low stances.</li>
        <li>Wu-style elements feature compact, angled techniques.</li>
        <li>Sun-style passages highlight agile stepping and open-close hand methods.</li>
      </ul>

      <h3>The 56-Form Chen Competition Form</h3>

      <p>
        The 56-Form Chen (五十六式陈式太极拳) is the standardized
        competition routine for Chen-style practitioners. It condenses the
        essential techniques of both Laojia and Xinjia (New Frame) into
        a demanding four-minute routine that includes fajin releases,
        jumping kicks, low sweeps, and intricate silk reeling sequences.
      </p>

      <h3>International Wushu Competition Rules</h3>

      <p>
        Competition scoring under International Wushu Federation (IWUF)
        rules evaluates several dimensions:
      </p>

      <ol>
        <li>
          <strong>Quality of movements:</strong> Correct postures, clear
          techniques, and proper body mechanics account for the largest
          portion of the score.
        </li>
        <li>
          <strong>Overall performance:</strong> Rhythm, spirit, style
          expression, and the coordination of breath with movement.
        </li>
        <li>
          <strong>Degree of difficulty:</strong> Optional high-difficulty
          movements such as jumping kicks with rotation can earn bonus
          points but carry deduction risk if poorly executed.
        </li>
      </ol>

      <TipBlock variant="note" title="Competition Is Optional">
        Many excellent Tai Chi practitioners never compete, and that is
        perfectly valid. Competition forms are one path among many. If
        you choose to compete, treat it as a way to sharpen your practice
        under pressure, not as the ultimate measure of your skill.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Competition Forms"
      />
    </SectionLayout>
  )
}
