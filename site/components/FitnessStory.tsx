import Photo from "./Photo"
import ExtLink from "@/components/ExtLink"
import TimelineProgress from "./TimelineProgress"

const poster = { src: "/images/poster.webp", width: 666, height: 1182 }
const presenting = { src: "/images/presenting.webp", width: 1182, height: 665 }

const coverage = [
  ["The Times of India", "Indian youth set custom goals as fitness apps turn unfit", "https://timesofindia.indiatimes.com/city/hyderabad/indian-youth-set-custom-goals-as-fitness-apps-turn-unfit/articleshow/130502970.cms"],
  ["Telangana Today", "IIIT Hyderabad study reveals why Indians blindly do not follow fitness apps", "https://telanganatoday.com/iiit-hyderabad-study-reveals-why-indians-blindly-do-not-follow-fitness-apps"],
  ["Deccan Chronicle", "Indians Adapt Fitness Apps To Their Own Lives", "https://www.deccanchronicle.com/southern-states/telangana/indians-adapt-fitness-apps-to-their-own-lives-1952582"],
]

export default function FitnessStory() {
  return (
    <section className="mt-12 border-t border-line pt-10" aria-labelledby="story-title">
      <h2 id="story-title" className="mb-6 text-2xl font-serif">How the study unfolded</h2>
      <TimelineProgress>
        <section>
          <h3>Finding the question</h3>
          <p className="text-sm text-muted">Where it started</p>
          <p>We began with a literature review across HCI, digital health and sports science. Fitness-tracking research and products come largely from Global North contexts, and the studies we found on India relied mostly on surveys and other quantitative data. Little was known about how people actually adopt, interpret and repurpose tracking in their own settings.</p>
        </section>
        <section>
          <h3>Visiting gyms and listening</h3>
          <p className="text-sm text-muted">Fieldwork</p>
          <p>We visited gyms in Hyderabad and Gwalior, taking field notes on equipment use, peer dynamics and atmosphere, and recruited through gyms, running groups and word of mouth. The first three authors, including me, ran 24 semi-structured interviews and the participant observation.</p>
        </section>
        <section>
          <h3>Making sense of it</h3>
          <p className="text-sm text-muted">Analysis</p>
          <p>We coded transcripts and notes inductively, then arranged them as digital sticky notes in Canva and grouped them again and again until the themes held. Bricolage became the lens for refining those themes, not a framework we started from.</p>
        </section>
        <section>
          <h3>The CHI poster in Barcelona</h3>
          <p className="text-sm text-muted">April 2026, published paper</p>
          <p>I presented our study of 24 young adults. It described how people combined trackers with notebooks, feedback from trainers and their own sense of how a workout felt.</p>
          <div className="photo-pair">
            <Photo image={poster} caption="With our poster in Barcelona." />
            <Photo image={presenting} caption="Discussing the study at CHI EA 2026." />
          </div>
        </section>
        <section>
          <h3>The question people kept asking</h3>
          <p className="text-sm text-muted">After the poster</p>
          <p>We could describe when tracking stopped. At the poster, people asked what was happening around those breaks. I came away wanting to understand when skipping a log made sense to the person holding the phone.</p>
        </section>
        <section>
          <h3>Focus groups and a longer paper</h3>
          <p className="text-sm text-muted">After the poster, unpublished</p>
          <p>We added two focus groups, of three and five people, and two more interviews, bringing the study to 34 participants. I designed and ran a follow-up focus group. The new accounts showed how people sustain fitness through interruptions: a shared festival meal, for instance, could matter more to someone than keeping an uninterrupted food log.</p>
          <p>I co-wrote an extended manuscript with Prof. Rangaswamy, including how some participants use generative AI to adapt workout and dietary plans, and we submitted it to CHI 2027. It was rejected, so it is not published, and nothing in the findings above comes from it.</p>
        </section>
        <section>
          <h3>Preparing a workshop paper</h3>
          <p className="text-sm text-muted">Ongoing</p>
          <p>I’m working with my advisor, Prof. Nimmi Rangaswamy, to develop the follow-up into a workshop paper.</p>
        </section>
      </TimelineProgress>
      <h3 className="mb-3 mt-4 text-xl font-serif">In the press</h3>
      <ul>
        {coverage.map(([outlet, title, url]) => (
          <li key={url} className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-sm text-muted">{outlet}</span>
            <ExtLink className="tap underline underline-offset-4" href={url}>{title}</ExtLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
