import { useState } from "react";
import PageHero from "../components/PageHero";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(event) {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      message: "",
    });
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Visit or Message Us"
        description="Find our location below and send us a note using the contact form."
      />

      <section className="pb-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="glass-card p-4 h-100">
                <h2 className="section-title mb-3">Our Location</h2>
                <div className="map-frame rounded-4 overflow-hidden">
                  <iframe
                    title="Golden Spoon Bistro location map"
                    src="https://www.google.com/maps?q=128+Harbor+Avenue,+New+York,+NY+10001&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <form className="glass-card p-4" onSubmit={handleSubmit}>
                <h2 className="section-title mb-3">Send a Message</h2>
                {submitted && (
                  <div className="alert alert-success" role="alert">
                    Thanks for your message! We will get back to you soon.
                  </div>
                )}

                <label className="form-label" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  className="form-control mb-3"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <label className="form-label" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  className="form-control mb-3"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

                <label className="form-label" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  className="form-control mb-4"
                  name="message"
                  rows="6"
                  placeholder="Write your message here"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />

                <button className="btn btn-brand" type="submit">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
