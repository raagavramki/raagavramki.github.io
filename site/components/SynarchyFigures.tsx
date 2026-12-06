/**
 * Two figures redrawn from "Young Africans and the AI Landscape"
 * (Synarchy Consulting, with the Mastercard Foundation, November 2026), CC BY-NC-SA 4.0.
 * Wording and numbers are taken from the report's own Figures 7 (p. 28) and 10 (p. 38).
 */

const rows = [
  {
    life: "Developer (Achieng)",
    measure: "Stronger pay negotiation after demonstrating results, with no pay increase confirmed yet (participant account); paid annotation work at Sama, assessed independently (documented AI initiative)",
    used: "Faster delivery without higher pay (across focus groups); clients expecting a month’s work within two days (participant account, Keza)",
    none: "Language models and datasets report no economic result (documented AI initiative)",
  },
  {
    life: "Trader (Thandi)",
    measure: "Marketplace order volumes show business activity; earnings are not reported (documented AI initiative)",
    used: "AI used for sourcing and pricing while sales remain irregular (participant account, Thandi)",
    none: "Payment and fraud-screening initiatives report users or activity, with no earnings measure (documented AI initiative)",
  },
  {
    life: "Farmer (Harriet)",
    measure: "Partial profit gains from fertilizer recommendations for wheat in Ethiopia (documented AI initiative)",
    used: "General AI tools used for diagnosis and prices, with farmers carrying the risk of acting on the advice (across focus groups)",
    none: "Crop-disease initiatives documented without a reported economic outcome (documented AI initiative)",
  },
  {
    life: "Casual worker (Nadège)",
    measure: "No documented AI initiative identified for casual or domestic work (documented AI initiatives)",
    used: "Not applicable: no AI use reported in her account (participant account)",
    none: "Identity and mobile-money initiatives report reach or use, with no measure of earnings (documented AI initiative)",
  },
]

export function EarningsEvidenceFigure() {
  return (
    <figure className="syn-figure">
      <figcaption className="syn-figure-title">
        Reported gaps exist, but no documented AI initiative shows what young women earn or keep
      </figcaption>
      <div className="syn-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Working life</th>
              <th scope="col">Reported economic measure</th>
              <th scope="col">AI used, no earnings gain shown</th>
              <th scope="col">No economic outcome reported</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.life}>
                <th scope="row">{r.life}</th>
                <td>{r.measure}</td>
                <td>{r.used}</td>
                <td>{r.none}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="syn-figure-note">
        Redrawn from Figure 7 (p. 28) of the report. The examples illustrate different types of evidence and are not directly comparable.
      </p>
    </figure>
  )
}

const groups = [
  { n: 7, tone: "dense", label: "countries host a global cloud provider or five or more data centers", detail: "Algeria, Egypt, Kenya, Morocco, Nigeria, South Africa and Tunisia" },
  { n: 16, tone: "mid", label: "countries have two to four data centers", detail: "" },
  { n: 31, tone: "sparse", label: "countries have one data center or none", detail: "" },
]

export function ComputeFigure() {
  return (
    <figure className="syn-figure">
      <figcaption className="syn-figure-title">Domestic compute is concentrated within a few countries</figcaption>
      <div className="syn-compute">
        {groups.map((g) => (
          <div key={g.n} className="syn-compute-group">
            <div className="syn-squares" aria-hidden="true">
              {Array.from({ length: g.n }, (_, i) => (
                <span key={i} data-tone={g.tone} />
              ))}
            </div>
            <p>
              <strong>{g.n}</strong> {g.label}
            </p>
            {g.detail ? <p className="syn-detail">{g.detail}</p> : null}
          </div>
        ))}
      </div>
      <p className="syn-figure-note">
        Each square is one of the 54 African countries. Redrawn from Figure 10 (p. 38) of the report. Limited domestic capacity does not prevent the use of cloud services hosted elsewhere, and greater domestic capacity does not necessarily make those services affordable.
      </p>
    </figure>
  )
}
