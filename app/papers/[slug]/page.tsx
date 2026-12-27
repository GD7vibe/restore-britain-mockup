import Link from "next/link";
import { notFound } from "next/navigation";
import { AudioBar } from "@/components/AudioBar";
import { CategoryIcon } from "@/components/CategoryIcon";
import { PaperIcon } from "@/components/PaperIcon";
import { categories, getPaper, papers } from "@/lib/papers";

function listenMinutes(seconds: number) {
  return Math.max(1, Math.round(seconds / 60));
}

export function generateStaticParams() {
  return papers
    .filter((paper) => !paper.placeholder)
    .map((paper) => ({ slug: paper.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const paper = getPaper(slug);
    return {
      title: paper
        ? `${paper.title} — unofficial Restore Britain mock-up`
        : "Policy paper",
    };
  });
}

export default async function PaperPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const paper = getPaper(slug);
  if (!paper || paper.placeholder) notFound();

  const category = categories.find((item) => item.id === paper.category);

  return (
    <>
      <section className="paper-hero">
        <div className="wrap">
          <p className="crumb">
            <Link href="/">Policy Papers</Link> /{" "}
            <Link href={`/#${paper.category}`}>{category?.title}</Link> /{" "}
            {paper.title}
          </p>
          <p className="eyebrow">
            <CategoryIcon id={paper.category} size={16} /> {category?.title}
          </p>
          <h1>
            <PaperIcon slug={paper.slug} size={28} />
            {paper.title}
          </h1>
          <p>{paper.officialTitle}</p>
          <div className="chips">
            <span className="chip">Published {paper.date}</span>
            {paper.pages ? <span className="chip">{paper.pages} pages</span> : null}
            {paper.readingMinutes ? (
              <span className="chip">
                Full paper about {paper.readingMinutes} min
              </span>
            ) : null}
            <span className="chip">Summary about 2 min</span>
          </div>
        </div>
      </section>

      <div className="wrap section">
        <article className="layer">
          <p className="layer-kicker">Layer 1 · The gist</p>
          <h2>What this policy means</h2>
          <p>{paper.gist}</p>
        </article>

        {paper.audioSeconds ? (
          <AudioBar
            src={`/audio/${paper.slug}.mp3`}
            seconds={paper.audioSeconds}
            minutes={listenMinutes(paper.audioSeconds)}
            title={paper.title}
          />
        ) : null}

        <article className="layer">
          <p className="layer-kicker">Layer 2 · One-page summary</p>
          <h2>Key points, pledges and the problem it fixes</h2>
          <h3>The problem it fixes</h3>
          <p>{paper.problem}</p>
          <h3>Key points</h3>
          <ul>
            {paper.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <h3>Main pledges</h3>
          <ul>
            {paper.pledges.map((pledge) => (
              <li key={pledge}>{pledge}</li>
            ))}
          </ul>
          <h3>Summary</h3>
          {paper.summary.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
          <p className="note">
            This summary is written from the published paper. Figures appear only
            where the paper itself gives them.
          </p>
        </article>

        <article className="layer">
          <p className="layer-kicker">Layer 3 · Full policy</p>
          <h2>Read the original paper</h2>
          <p>
            The PDF below is the original Restore Britain document. If the viewer
            does not load on your phone, use the download link or open the
            official page.
          </p>
          <div className="pdf-actions">
            {paper.pdfPath ? (
              <a className="btn btn-red" href={paper.pdfPath} download>
                Download the PDF
              </a>
            ) : null}
            {paper.pdfPath ? (
              <a className="btn btn-navy" href={paper.pdfPath} target="_blank" rel="noreferrer">
                Open the PDF
              </a>
            ) : null}
            {paper.officialUrl ? (
              <a
                className="btn btn-outline"
                href={paper.officialUrl}
                target="_blank"
                rel="noreferrer"
              >
                Official page
              </a>
            ) : null}
          </div>
          {paper.pdfPath ? (
            <>
              <img
                className="pdf-cover"
                src={`/covers/${paper.slug}.png`}
                alt={`First page of ${paper.title}`}
              />
              <iframe
                className="pdf-frame"
                src={paper.pdfPath}
                title={`${paper.title} PDF`}
              />
            </>
          ) : null}
        </article>
      </div>
    </>
  );
}
