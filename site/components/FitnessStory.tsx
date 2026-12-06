import Photo from "./Photo"

const poster = { src: "/photos/poster.webp", width: 666, height: 1182 }
const presenting = { src: "/photos/presenting.webp", width: 1182, height: 665 }

const coverage = [
  ["Deccan Chronicle", "Indians Adapt Fitness Apps To Their Own Lives", "https://www.deccanchronicle.com/southern-states/telangana/indians-adapt-fitness-apps-to-their-own-lives-1952582"],
  ["Telangana Today", "IIIT Hyderabad study reveals why Indians blindly do not follow fitness apps", "https://telanganatoday.com/iiit-hyderabad-study-reveals-why-indians-blindly-do-not-follow-fitness-apps"],
  ["The Times of India", "Indian youth set custom goals as fitness apps turn unfit", "https://timesofindia.indiatimes.com/city/hyderabad/indian-youth-set-custom-goals-as-fitness-apps-turn-unfit/articleshow/130502970.cms"],
]

export default function FitnessStory() {
  return (
    <section className="folio-section">
      <h2>How the study unfolded</h2>
      <div className="research-timeline">
      <section><p className="label">April 2026 · Published extended abstract</p><h3>The CHI poster in Barcelona</h3>
      <p>I presented our study of 24 young adults. It described how people combined trackers with notebooks, feedback from trainers and their own sense of how a workout felt.</p>
      <div className="grid items-end gap-4 sm:grid-cols-[1fr_2fr]">
        <Photo image={poster} caption="With our poster in Barcelona." />
        <Photo image={presenting} caption="Discussing the study at CHI 2026." />
      </div>
      </section>
      <section><p className="label">At the conference</p><h3>The question people kept asking</h3>
        <p>We could describe when tracking stopped. At the poster, people asked what was happening around those breaks. I came away wanting to understand when skipping a log made sense to the person holding the phone.</p>
      </section>
      <section><p className="label">Follow-up fieldwork</p><h3>Why we ran focus groups</h3>
        <p>I designed discussion probes around social and material constraints and ran the first group with three participants. A second group had five. Alongside two more interviews, this brought the study to 34 participants.</p>
        <p>I developed the finding on social obligations. A shared festival meal, for instance, could matter more to someone than keeping an uninterrupted food log.</p>
      </section>
      <section><p className="label">CHI 2027 · Full-paper submission</p><h3>Writing the expanded study</h3>
        <p>We brought the follow-up into a full manuscript and submitted it to CHI 2027. The paper was rejected. The published CHI EA 2026 extended abstract covers the original poster study.</p>
      </section>
      <section><p className="label">Ongoing</p><h3>Preparing a workshop paper</h3>
        <p>I’m working with my advisor, Prof. Nimmi Rangaswamy, to develop the follow-up into a workshop paper.</p>
      </section>
      </div>
      <h3>In the press</h3>
      <ul className="space-y-3">{coverage.map(([outlet, title, url]) => (
        <li key={url}><span className="mr-2 text-sm text-muted">{outlet}</span><a className="underline" href={url}>{title}</a></li>
      ))}</ul>
    </section>
  )
}
