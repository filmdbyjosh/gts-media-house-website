"use client";

import { useEffect } from "react";
import type { SeoPage } from "@/lib/seo-pages";
import { seoPages } from "@/lib/seo-pages";
import { site } from "@/lib/site";

export default function SeoLanding({ page }: { page: SeoPage }) {
  useEffect(() => {
    document.body.classList.add("gts-home");
    const year = document.getElementById("yr");
    if (year) year.textContent = String(new Date().getFullYear());
    return () => document.body.classList.remove("gts-home");
  }, []);

  const others = seoPages.filter((item) => item.slug !== page.slug);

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
          <a className="brand" href="/">
            <img src="/gts-mark.png" alt="" />
            GTS Media House
          </a>
          <nav className="links" aria-label="Main">
            <a href="/#video">Watch</a>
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
              <h1>{page.h1}</h1>
              <p className="sub">{page.sub}</p>
              <p className="sub">{page.body}</p>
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
                <li>{page.areaLabel ?? `${page.city}, AZ`}</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap grid2">
            <div>
              <h2>Let’s get your content running</h2>
              <p className="lead">Tell us about your business.</p>
              <ul className="reach">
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

            <form id="contact-form" noValidate onSubmit={onSubmit}>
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
            <div>
              {page.faqs.map((faq) => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <a className="brand" href="/">
            <img src="/gts-mark.png" alt="" />
            GTS Media House
          </a>
          <span>
            <a href="/">Done-for-you content</a>
            {others.map((item) => (
              <span key={item.slug}>
                {" · "}
                <a href={`/${item.slug}`}>{item.h1}</a>
              </span>
            ))}
          </span>
          <span>
            Phoenix, Arizona · <a href="tel:+14803313821">480-331-3821</a> · ©{" "}
            <span id="yr">2026</span>
          </span>
        </div>
      </footer>
    </>
  );
}
