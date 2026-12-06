// The two review paths documented in the Hitbase-MRI architecture.
const trunk = ["Four MR sequences", "Swin UNETR", "Predicted mask"]

const routes = [
  { name: "DICOM route", input: "Scans plus the reference or predicted mask", steps: ["DICOM series and SEG", "Orthanc", "OHIF"] },
  { name: "Native NIfTI route", input: "Scans plus the reference mask", steps: ["NIfTI volumes", "FastAPI and SQLite", "React slice viewer"] },
]

export default function MriRoutes() {
  return (
    <figure className="route-diagram">
      <figcaption>How the volumes reach each viewer</figcaption>
      <ol className="rd-chain" aria-label="Model pipeline">
        {trunk.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ol>
      <div className="rd-branches">
        {routes.map((r) => (
          <div key={r.name} className="rd-lane">
            <p className="rd-name">{r.name}</p>
            <p>{r.input}</p>
            <ol className="rd-chain" aria-label={r.name}>
              {r.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </figure>
  )
}
