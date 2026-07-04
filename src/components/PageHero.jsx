export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="page-banner py-5">
      <div className="container text-center">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title mb-3">{title}</h1>
        <p className="page-description mx-auto mb-0">{description}</p>
      </div>
    </section>
  );
}
