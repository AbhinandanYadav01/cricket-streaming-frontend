import { Navigate, useParams } from "react-router-dom";
import { footerPages } from "../data";

function FooterPage() {
  const { slug = "" } = useParams();
  const page = footerPages[slug];

  if (!page) {
    return <Navigate to="/" replace />;
  }

  return (
    <main id="content" className="layout footer-page">
      <section className="footer-page__hero">
        <p className="section-label">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p>{page.summary}</p>
      </section>

      <section className="footer-page__grid">
        {page.points ? (
          <article className="footer-page__card footer-page__card--wide">
            <h2>{page.title}</h2>
            <ul className="footer-page__list">
              {page.points.map((point) => (
                <li key={`${slug}-${point}`}>{point}</li>
              ))}
            </ul>
          </article>
        ) : (
          page.sections.map((section) => (
            <article key={`${slug}-${section}`} className="footer-page__card">
              <h2>{page.title}</h2>
              <p>{section}</p>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default FooterPage;
