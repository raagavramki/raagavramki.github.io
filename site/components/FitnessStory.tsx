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
      <h2>From the poster to the next study</h2>
      <div className="grid items-end gap-4 sm:grid-cols-[1fr_2fr]">
        <Photo image={poster} caption="With our poster in Barcelona." />
        <Photo image={presenting} caption="Discussing the study at CHI 2026." />
      </div>
      <p>Our first study involved 24 participants. At the poster, people asked which social and material constraints could interrupt a tracking routine.</p>
      <p>We followed up with two focus groups and two interviews, bringing the total to 34 participants. I helped design the probes and ran the first group. One finding I developed was how a break in logging could make space for a social obligation, such as sharing a festival meal.</p>
      <p>We submitted the expanded study as a full paper to CHI 2027. It was rejected. I’m now working with my advisor on a workshop paper.</p>
      <h3>In the press</h3>
      <ul className="space-y-3">{coverage.map(([outlet, title, url]) => (
        <li key={url}><span className="mr-2 text-sm text-muted">{outlet}</span><a className="underline" href={url}>{title}</a></li>
      ))}</ul>
    </section>
  )
}
