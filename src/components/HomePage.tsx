"use client";

import { useEffect } from "react";

export default function HomePage() {
  useEffect(() => {
    document.body.classList.add("gts-home");
    const year = document.getElementById("yr");
    if (year) year.textContent = String(new Date().getFullYear());
    return () => document.body.classList.remove("gts-home");
  }, []);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);
    const button = form.querySelector(
      'button[type="submit"]'
    ) as HTMLButtonElement | null;
    if (button) button.disabled = true;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone") || "",
          message: data.get("message") || "",
        }),
      });
      if (!response.ok) throw new Error("send failed");
      form.classList.add("sent");
      form.reset();
    } catch {
      if (button) {
        button.setCustomValidity("Message didn’t send. Call 480-331-3821.");
        button.reportValidity();
        button.setCustomValidity("");
      }
    } finally {
      if (button) button.disabled = false;
    }
  }

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="#top">
            <img src="/gts-mark.png" alt="" />
            GTS Media House
          </a>
          <nav className="links" aria-label="Main">
            <a href="#video">Watch</a>
            <a href="#contact">Contact</a>
            <a href="#faq">FAQ</a>
            <a className="btn btn-red" href="tel:+14803313821">
              Call now
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="hero-top">
              <h1>Done-for-you content systems</h1>
              <p className="sub">
                Grow your online presence with better, more consistent content.
              </p>
              <div className="cta">
                <a className="btn btn-red" href="tel:+14803313821">
                  Call now
                </a>
              </div>
              <ul className="perks">
                <li>100% money-back guarantee</li>
                <li>Buy now, pay later</li>
                <li>Phoenix, AZ</li>
              </ul>
            </div>

            <div className="finder" id="video">
              <span className="rec">
                <i></i>Now playing
              </span>
              <span className="c tl"></span>
              <span className="c tr"></span>
              <span className="c bl"></span>
              <span className="c br"></span>
              <div className="video">
                <iframe
                  src="https://www.youtube-nocookie.com/embed/5bItlYmAlkM?rel=0"
                  title="GTS Media House: Phoenix video content production"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap grid2">
            <div>
              <h2>Let’s get your content running</h2>
              <p className="lead">Tell us about your business.</p>
              <ul className="reach" data-nosnippet>
                <li>
                  <span>Email: </span>
                  <a href="mailto:gtsmediahouse@gmail.com">
                    gtsmediahouse@gmail.com
                  </a>
                </li>
                <li>
                  <span>Phone: </span>
                  <a href="tel:+14803313821">480-331-3821</a>
                </li>
                <li>
                  <span>Based in: </span>
                  <b>Phoenix, Arizona</b>
                </li>
              </ul>
            </div>

            <form id="contact-form" noValidate data-nosnippet onSubmit={onSubmit}>
              <div className="row">
                <label>
                  Your name
                  <input name="name" autoComplete="name" required />
                </label>
                <label>
                  Email
                  <input name="email" type="email" autoComplete="email" required />
                </label>
              </div>
              <label>
                Phone (optional)
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label>
                Tell us about your business
                <textarea
                  name="message"
                  placeholder="What you do and what you’re looking for…"
                />
              </label>
              <button className="btn btn-red" type="submit">
                Send message
              </button>
              <p className="ok" role="status">
                Thanks! Your message is in. We’ll get back to you soon.
              </p>
              <p className="note">
                Rather talk now? Call <a href="tel:+14803313821">480-331-3821</a>
              </p>
            </form>
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="wrap grid2">
            <div>
              <h2>Questions, answered</h2>
              <a className="btn btn-ghost" href="#contact">
                Get in touch
              </a>
            </div>
            <div id="faq-list">
              <details>
                <summary>How does the money-back guarantee work?</summary>
                <p>
                  The money-back guarantee is valid for 30 days from your
                  booking. If you are not satisfied with the result, we refund
                  you in full.
                </p>
              </details>
              <details>
                <summary>Are there payment plan options?</summary>
                <p>Yes. We do offer payment plans to fit your exact needs.</p>
              </details>
              <details>
                <summary>What will my business receive?</summary>
                <p>
                  Your business receives a consistent presence that keeps your
                  brand in front of the right customers. The content is designed
                  so you look like the company people choose.
                </p>
              </details>
              <details>
                <summary>Do I need on-camera experience?</summary>
                <p>
                  No. On-camera experience is not required. We guide the
                  conversation so you present your business with confidence and
                  clarity.
                </p>
              </details>
              <details>
                <summary>Where are you based?</summary>
                <p>
                  We are based in Phoenix, Arizona. We work with businesses that
                  want a stronger presence in the Phoenix market.
                </p>
              </details>
              <details>
                <summary>How does pricing work?</summary>
                <p>
                  You work with us on one monthly rate. It keeps your brand
                  visible on a consistent schedule, so the content is handled
                  for you and your business stays in front of customers.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <a className="brand" href="#top">
            <img src="/gts-mark.png" alt="" />
            GTS Media House
          </a>
          <span>
            <a href="/video-production-phoenix">Video marketing</a>
            {" · "}
            <a href="/social-media-video-phoenix">Done-for-you</a>
            {" · "}
            <a href="/video-production-scottsdale">Phoenix, Scottsdale & Tempe</a>
            {" · "}
            <a href="/short-form-video-phoenix">Content agency</a>
          </span>
          <span>
            Phoenix, Arizona ·{" "}
            <a href="mailto:gtsmediahouse@gmail.com">gtsmediahouse@gmail.com</a>{" "}
            · <a href="tel:+14803313821">480-331-3821</a>
          </span>
          <span>
            © <span id="yr">2026</span> GTS Media House
          </span>
        </div>
      </footer>
    </>
  );
}
