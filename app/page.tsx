import Link from "next/link";
import { Headphones } from "lucide-react";
import { CategoryIcon } from "@/components/CategoryIcon";
import { PaperIcon } from "@/components/PaperIcon";
import { categories, papersIn } from "@/lib/papers";

export default function PolicyPapersPage() {
  return (
    <section className="section policy-papers" id="policy-papers">
      <div className="wrap">
        <p className="eyebrow">Policy Papers</p>
        <h1>Four areas of concern for British people</h1>
        <p className="lead">
          Restore Britain’s Policy Papers are divided into four distinct areas
          of concern for British people: Wealth, Health, Happiness and Order.
        </p>
        <ul className="area-list">
          {categories.map((category) => (
            <li key={category.id}>
              <a href={`#${category.id}`}>
                <CategoryIcon id={category.id} size={18} />
                <span>
                  <strong>{category.title}.</strong> {category.blurb}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="tiles">
          {categories.map((category) => (
            <article className="tile" id={category.id} key={category.id}>
              <div className="tile-head">
                <div className="icon-badge">
                  <CategoryIcon id={category.id} />
                </div>
                <h2 className="tile-title">{category.title}</h2>
              </div>
              <p>{category.blurb}</p>
              <ul className="paper-list">
                {papersIn(category.id).map((paper) =>
                  paper.placeholder ? (
                    <li key={paper.slug}>
                      <span className="placeholder-card">
                        <span className="paper-title">
                          <PaperIcon slug={paper.slug} />
                          <span className="paper-name">{paper.title}</span>
                        </span>
                        <span className="meta">Placeholder</span>
                      </span>
                    </li>
                  ) : (
                    <li key={paper.slug}>
                      <Link href={`/papers/${paper.slug}/`}>
                        <span className="paper-title">
                          <PaperIcon slug={paper.slug} />
                          <span className="paper-name">{paper.title}</span>
                          <Headphones
                            className="audio-mark"
                            size={16}
                            aria-label="Has audio summary"
                          />
                        </span>
                        <span className="meta">
                          {paper.pages} pages · {paper.readingMinutes} min
                        </span>
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
