import type { Metadata } from "next"
import Link from "next/link"

import { ComputeFigure, EarningsEvidenceFigure } from "@/components/SynarchyFigures"
import ExtLink from "@/components/ExtLink"

const REPORT_URL = "https://www.synarchygroup.com/hub/publications/young-africans-and-the-ai-landscape"
const REPORT_PDF = "https://cdn.prod.website-files.com/6737884caf0ff902c010bb62/6afaf3acfcf7fb323d1ef15e_Young-Africans-and-the-AI-Landscape.pdf"

export const metadata: Metadata = {
  title: "Young Africans and the AI landscape",
  description: "My contribution to a Synarchy Consulting report, with the Mastercard Foundation, on whether AI use translates into better work and earnings for young Africans.",
  alternates: { canonical: "/work/synarchy/" },
}

export default function SynarchyPage() {
  return (
    <main id="main" className="container max-w-3xl py-16">
      <Link href="/work/" className="tap link-underline focus-ring text-sm text-muted hover:text-ink">Professional work</Link>
      <h1 className="mb-6 mt-8">Young Africans and the AI landscape</h1>
      <p className="lead mb-10">
        A report for the Mastercard Foundation asking what has to be true for AI use to translate into better work and earnings for young Africans, especially young women. I joined Synarchy Consulting as a research intern in May 2025.
      </p>

      <section className="folio-section">
        <h2>My part</h2>
        <p>I assembled and normalized the country indicators and co-wrote two sections: the one on whether AI is changing earnings, and the one on how AI risks deepening existing divides. The report is authored by Ramki Jayaraman and Uma Ramanathan of Synarchy Consulting, and does not list individual contributors, so this page is my own account of my role.</p>
        <p>The assessment covers all 54 African countries, using “more than 100 indicators drawn from over 50 published sources”, grouped under five enabling conditions. Fieldwork was carried out by partners (Aäreton Blue, with analytical input from Caribou), not by me: 40 focus groups with 310 young people and 100 interviews across ten countries.</p>
      </section>

      <section className="folio-section">
        <h2>What the evidence says about earnings</h2>
        <p>Most young professionals interviewed said AI helps them finish work faster, but their pay has mostly stayed the same. Of the 69 documented initiatives, only two report directly on earnings. The figure below shows the gap in four working lives.</p>
        <EarningsEvidenceFigure />
      </section>

      <section className="folio-section">
        <h2>Where access divides</h2>
        <p>The barriers sit in the conditions around AI use, such as connectivity and power, cost, language and whether advice can be checked. Compute is one example: capacity is concentrated in a few countries.</p>
        <ComputeFigure />
      </section>

      <section className="folio-section">
        <h2>Read the report</h2>
        <p>
          <ExtLink className="tap underline underline-offset-4" href={REPORT_URL}>Summary and chapters</ExtLink>
          {", "}
          <ExtLink className="tap underline underline-offset-4" href={REPORT_PDF}>Full report (PDF, 72 pages)</ExtLink>
        </p>
        <p className="text-sm text-muted">
          Synarchy Consulting. <em>Young Africans and the AI Landscape: Understanding Access, Adoption and the Pathways to Work and Income.</em> Synarchy Consulting, November 2026. The figures above are redrawn from Figures 7 and 10 of the report, which is licensed{" "}
          <ExtLink className="underline underline-offset-4" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</ExtLink>. My redrawn versions are shared under the same license, for non-commercial use.
        </p>
      </section>
    </main>
  )
}
