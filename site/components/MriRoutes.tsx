// The two review paths documented in the Hitbase-MRI architecture.
export default function MriRoutes() {
  return (
    <figure className="mri-routes">
      <figcaption>How the volumes reach each viewer</figcaption>
      <p>Four MR sequences <span>→</span> Swin UNETR <span>→</span> predicted mask</p>
      <div className="route-branches">
        <div><strong>DICOM route</strong><p>Scans + reference or predicted mask</p><p>DICOM series &amp; SEG → Orthanc → OHIF</p></div>
        <div><strong>Native NIfTI route</strong><p>Scans + reference mask</p><p>FastAPI / SQLite → React slice viewer</p></div>
      </div>
    </figure>
  )
}
