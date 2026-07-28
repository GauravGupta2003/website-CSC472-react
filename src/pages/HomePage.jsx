import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { galleryImages } from "../data/gallery";

const introCards = [
  {
    title: "Locally Inspired",
    description: "Our dishes are prepared with fresh produce, quality meats, and bold flavors.",
  },
  {
    title: "Family Friendly",
    description: "Whether it is date night or dinner with family, everyone has a seat at our table.",
  },
  {
    title: "Made Daily",
    description: "Soups, sauces, pasta, and desserts are prepared in-house every single day.",
  },
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % galleryImages.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <>
      <section className="hero-section d-flex align-items-center">
        <div className="container py-5">
          <div className="hero-panel text-white">
            <p className="eyebrow">Fresh ingredients. Comforting flavors.</p>
            <h1 className="display-title mb-3">Golden Spoon Bistro</h1>
            <p className="lead hero-copy mb-4">
              A neighborhood restaurant serving comforting classics, seasonal plates, and
              handcrafted desserts in a relaxed setting.
            </p>
            <Link className="btn btn-brand btn-lg" to="/menu">
              View Our Menu
            </Link>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {introCards.map((card) => (
              <div className="col-md-4" key={card.title}>
                <article className="glass-card h-100 p-4">
                  <h2 className="section-title mb-3">{card.title}</h2>
                  <p className="mb-0 text-secondary">{card.description}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-5">
        <div className="container">
          <div className="text-center mb-4">
            <p className="eyebrow">Gallery</p>
            <h2 className="section-title mb-3">Inside the Bistro</h2>
            <p className="page-description mx-auto">
              Browse a few of our favorite plates and spaces using the slider below.
            </p>
          </div>

          <div className="glass-card p-3 p-md-4">
            <div className="gallery-frame position-relative overflow-hidden rounded-4">
              <img
                className="gallery-image"
                src={galleryImages[currentSlide].src}
                alt={galleryImages[currentSlide].alt}
              />
              <button
                className="gallery-control gallery-control-prev"
                type="button"
                aria-label="Show previous image"
                onClick={() =>
                  setCurrentSlide(
                    (currentSlide - 1 + galleryImages.length) % galleryImages.length,
                  )
                }
              >
                &#10094;
              </button>
              <button
                className="gallery-control gallery-control-next"
                type="button"
                aria-label="Show next image"
                onClick={() => setCurrentSlide((currentSlide + 1) % galleryImages.length)}
              >
                &#10095;
              </button>
            </div>

            <div className="d-flex justify-content-center gap-2 flex-wrap mt-4">
              {galleryImages.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className={`gallery-dot ${index === currentSlide ? "active" : ""}`}
                  aria-label={`Go to image ${index + 1}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
