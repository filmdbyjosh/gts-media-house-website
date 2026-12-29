"use client";

import { useEffect } from "react";
import { site } from "@/lib/site";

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
            <a
              className="btn btn-red"
              href={site.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book now
            </a>
            <a className="btn btn-ghost" href="tel:+14803313821">
              Call now
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="hero-top">
              <h1>Make your brand impossible to ignore</h1>
              <p className="sub">
                Grow your online presence with better, more consistent content.
              </p>
              <div className="cta">
                <a
                  className="btn btn-red"
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book now
                </a>
                <a className="btn btn-ghost" href="tel:+14803313821">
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
                Rather book now?{" "}
                <a
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book an appointment
                </a>. Or call <a href="tel:+14803313821">480-331-3821</a>.
              </p>
            </form>
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="wrap grid2">
            <div>
              <h2>Questions, answered</h2>
              <div className="cta faq-cta">
                <a
                  className="btn btn-red"
                  href={site.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book now
                </a>
                <a className="btn btn-ghost" href="#contact">
                  Get in touch
                </a>
              </div>
            </div>
            <div id="faq-list">
              <details>
                <summary>How does the money-back guarantee work?</summary>
                <p>
                  If you&apos;re not happy within 30 days, you get every dollar
                  back. No hoops, no fine print.
                </p>
              </details>
              <details>
                <summary>Are there payment plans?</summary>
                <p>
                  Yes. We&apos;ll set up a plan that fits your budget so you can
                  start now.
                </p>
              </details>
              <details>
                <summary>What does my business get?</summary>
                <p>
                  Scroll-stopping video that keeps your brand in front of
                  customers every week, so you look like the obvious choice.
                </p>
              </details>
              <details>
                <summary>Do I need to be good on camera?</summary>
                <p>
                  Nope. We coach you through every take, so you come off
                  confident even if you&apos;ve never filmed before.
                </p>
              </details>
              <details>
                <summary>Do you work with brands outside of Arizona?</summary>
                <p>Yes. We work with brands across the United States.</p>
              </details>
              <details>
                <summary>How much does it cost?</summary>
                <p>
                  We have multiple pricing options to help you get the exact
                  plan that fits you.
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
