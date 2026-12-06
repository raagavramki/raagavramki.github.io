const published = [
  { title: "Literature review", note: "HCI, digital health, sports science" },
  { title: "Gym visits", note: "Hyderabad and Gwalior" },
  { title: "24 interviews", note: "Ages 18–28" },
  { title: "Affinity mapping", note: "Canva, iterative clustering" },
  { title: "CHI EA 2026 poster", note: "Barcelona, April 2026" },
]

const followUp = [
  { title: "Focus groups and interviews", note: "34 participants in total" },
  { title: "CHI 2027 submission", note: "Rejected" },
  { title: "Workshop paper", note: "In progress" },
]

function Group({ label, status, steps }: { label: string; status: string; steps: typeof published }) {
  return (
    <section className="arc-group" aria-label={label}>
      <p className="arc-title">{label}</p>
      <p className="arc-status">{status}</p>
      <ol>
        {steps.map((s) => (
          <li key={s.title}>
            <strong>{s.title}</strong>
            <span>{s.note}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

/** The study at a glance: what is in the published paper and what is not. */
export default function StudyArc() {
  return (
    <figure className="study-arc">
      <Group label="Published paper" status="CHI EA 2026, 24 participants" steps={published} />
      <Group label="Unpublished follow-up" status="34 participants, not yet published" steps={followUp} />
      <figcaption>The study from literature review to workshop paper. Findings on this page come from the published paper only.</figcaption>
    </figure>
  )
}
