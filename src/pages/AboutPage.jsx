import PageHero from "../components/PageHero";

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Our Story"
        description="How a small family kitchen became a favorite local bistro."
      />

      <section className="pb-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-7">
              <article className="glass-card p-4 p-md-5">
                <h2 className="section-title mb-4">Built on Family Recipes</h2>
                <p>
                  Golden Spoon Bistro began as a weekend supper club hosted by the Rivera
                  family, who loved bringing neighbors together over homemade pasta, grilled
                  seafood, and warm desserts. What started as a few folding tables on a back
                  patio slowly grew into a full restaurant known for generous plates and
                  welcoming service.
                </p>
                <p>
                  Today, our mission remains simple: serve food that feels thoughtful, fresh,
                  and comforting. We are most proud of our herb butter salmon, pesto pasta,
                  and seasonal desserts, all prepared with fresh ingredients chosen for flavor
                  first.
                </p>
                <p className="mb-0">
                  Every guest who walks through our doors is treated like one of our neighbors
                  at one of those dinner parties. We focus on hospitality just as much as the
                  menu.
                </p>
              </article>
            </div>

            <div className="col-lg-5">
              <div className="glass-card p-3">
                <img
                  className="rounded-4 feature-image"
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80"
                  alt="Chef preparing fresh pasta in the kitchen."
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
