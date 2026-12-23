import { useEffect } from "react";
import "./css/style.css";
import {
  initHeaderScrollEffect,
  initSmoothAnchorScroll,
  initScrollReveal,
} from "./js/script";

// Placeholder link — swap with the real application form URL when ready.
const FORM_URL = "https://forms.example.com/tsc-apply-for-access";
const EMAIL = "hello@thesourcingconcierge.com";
const WHATSAPP_URL = "https://wa.me/10000000000";

function PlaceholderBlock({
  label,
  sub,
  className = "",
}: {
  label: string;
  sub?: string;
  className?: string;
}) {
  return (
    <div className={`placeholder-block ${className}`}>
      <div className="ph-icon" aria-hidden="true">
        ◆
      </div>
      <span className="ph-label">{label}</span>
      {sub && <span className="ph-sub">{sub}</span>}
    </div>
  );
}

function App() {
  useEffect(() => {
    const cleanups = [
      initHeaderScrollEffect(),
      initSmoothAnchorScroll(),
      initScrollReveal(),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      {/* ---------- Header ---------- */}
      <header className="tsc-header" data-tsc-header>
        <div className="tsc-wrap">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              TSC
            </div>
            <div className="brand-name">
              <strong>The Sourcing Concierge</strong>
              <span>Global Market Access</span>
            </div>
          </div>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold"
          >
            Apply for Access
          </a>
        </div>
      </header>

      <main>
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="tsc-wrap">
            <div className="hero-copy reveal">
              <span className="eyebrow">The Sourcing Concierge</span>
              <h1>Global sourcing, made simple.</h1>
              <p>
                TSC connects you to trusted products, suppliers and
                opportunities from international markets — so you always know
                where to look, who to trust, and how to get it done.
              </p>
              <div className="hero-actions">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Apply for Access
                </a>
                <a href="#china-access" className="btn btn-outline">
                  See How It Works
                </a>
              </div>
            </div>
            <div className="hero-media reveal">
              <PlaceholderBlock
                label="Hero Photo Placeholder"
                sub="Add a photo of sourced products or a client space"
              />
              <div className="hero-tag">
                <strong>1:1</strong>
                Hands-on sourcing support, not a marketplace.
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Overview ---------- */}
        <section className="overview" id="overview">
          <div className="tsc-wrap">
            <div className="overview-head reveal">
              <span className="eyebrow">What We Do</span>
              <h2>Sourcing, without the guesswork.</h2>
            </div>
            <div className="overview-list">
              <div className="overview-item reveal">
                <span className="overview-num">01</span>
                <div>
                  <h3>Trust</h3>
                  <p>
                    We only connect you with suppliers we've personally
                    vetted, so you're never sourcing blind.
                  </p>
                </div>
              </div>
              <div className="overview-item reveal">
                <span className="overview-num">02</span>
                <div>
                  <h3>An organised process</h3>
                  <p>
                    Every request follows a clear, structured path from first
                    enquiry to final product details.
                  </p>
                </div>
              </div>
              <div className="overview-item reveal">
                <span className="overview-num">03</span>
                <div>
                  <h3>Hands-on support</h3>
                  <p>
                    A real person guides your sourcing from start to finish —
                    not a form left unanswered.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- China Market Access (main focus) ---------- */}
        <section className="china" id="china-access">
          <div className="tsc-wrap">
            <div className="china-intro">
              <div className="reveal">
                <span className="eyebrow">Flagship Service</span>
                <h2>China Market Access</h2>
              </div>
              <div className="reveal">
                <p className="lede">
                  China is home to some of the world's best manufacturers —
                  but finding the right one, and trusting them, is hard to do
                  from a distance. TSC closes that gap.
                </p>
                <p className="lede">
                  We travel to China on your behalf to research suppliers,
                  compare options, negotiate on your terms, and coordinate the
                  purchase — sending back real photos and videos along the
                  way, and visiting suppliers in person before anything is
                  agreed.
                </p>
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold"
                >
                  Apply for Access
                </a>
              </div>
            </div>

            <div className="china-banner reveal">
              <PlaceholderBlock
                label="China Sourcing Trip Placeholder"
                sub="Add wide photo — factory floor, market visit, or product line"
              />
            </div>

            <div className="china-grid">
              <div className="reveal">
                <div className="process-title">
                  <span className="eyebrow">The Process</span>
                  <h3>What happens when you apply</h3>
                </div>
                <div className="process-steps">
                  <div className="step">
                    <span className="step-num">1</span>
                    <div>
                      <h4>Supplier research</h4>
                      <p>
                        We identify suppliers who actually match what you're
                        looking for.
                      </p>
                    </div>
                  </div>
                  <div className="step">
                    <span className="step-num">2</span>
                    <div>
                      <h4>Comparison</h4>
                      <p>
                        Options are laid out side by side so the choice is
                        easy, not overwhelming.
                      </p>
                    </div>
                  </div>
                  <div className="step">
                    <span className="step-num">3</span>
                    <div>
                      <h4>Negotiation</h4>
                      <p>
                        We negotiate terms on your behalf, so you don't have
                        to.
                      </p>
                    </div>
                  </div>
                  <div className="step">
                    <span className="step-num">4</span>
                    <div>
                      <h4>Photos &amp; videos</h4>
                      <p>
                        You see the real product before committing to
                        anything.
                      </p>
                    </div>
                  </div>
                  <div className="step">
                    <span className="step-num">5</span>
                    <div>
                      <h4>Supplier visits</h4>
                      <p>
                        We show up in person to check quality and
                        reliability.
                      </p>
                    </div>
                  </div>
                  <div className="step">
                    <span className="step-num">6</span>
                    <div>
                      <h4>Purchase coordination</h4>
                      <p>
                        We manage the details of the purchase so it stays
                        simple on your end.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="tiers-col reveal">
                <div className="tiers-label">
                  <span className="eyebrow">Two Ways In</span>
                  <h3>Pick your level of support</h3>
                </div>
                <div className="tier">
                  <div className="tier-name">
                    <span className="tier-dot" aria-hidden="true" />
                    <h4>Local Sourcing</h4>
                  </div>
                  <p>
                    Focused support within a single region — a straightforward
                    way to start sourcing with confidence.
                  </p>
                </div>
                <div className="tier">
                  <div className="tier-name">
                    <span className="tier-dot" aria-hidden="true" />
                    <h4>Extended Sourcing</h4>
                  </div>
                  <p>
                    Broader support across multiple regions, built for more
                    complex or larger sourcing needs.
                  </p>
                </div>
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-small"
                >
                  Apply for Access
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Other Services ---------- */}
        <section className="services" id="services">
          <div className="tsc-wrap">
            <div className="services-head reveal">
              <div>
                <span className="eyebrow">Beyond China</span>
                <h2>A few other ways we help</h2>
              </div>
              <p>
                Smaller, focused services for specific sourcing needs.
              </p>
            </div>
            <div className="services-grid">
              <div className="service-card reveal">
                <span className="service-tag">For Homes &amp; Spaces</span>
                <h3>Curated Spaces by TSC</h3>
                <p>
                  Sourcing and planning support for furnishing homes and
                  spaces with pieces that fit.
                </p>
              </div>
              <div className="service-card reveal">
                <span className="service-tag">For Everyday Needs</span>
                <h3>TSC Essentials</h3>
                <p>
                  Ready-made product bundles, chosen and packaged for
                  convenience.
                </p>
              </div>
              <div className="service-card reveal">
                <span className="service-tag">For New Businesses</span>
                <h3>Launchbox</h3>
                <p>
                  A simple starting point for new business owners ready to
                  source their first products.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Final CTA ---------- */}
        <section className="final-cta">
          <div className="tsc-wrap reveal">
            <span className="eyebrow">Early Access</span>
            <h2>Let's find what you're looking for.</h2>
            <p>
              Applications are open while we test this with a small group of
              clients. Tell us what you need to source — we'll take it from
              there.
            </p>
            <div className="btn-row">
              <a
                href={FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                Apply for Access
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="tsc-footer">
        <div className="tsc-wrap">
          <div className="footer-brand">
            <div className="brand-mark" aria-hidden="true">
              TSC
            </div>
            The Sourcing Concierge
          </div>
          <div className="footer-links">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </div>
          <div className="footer-copy">
            © {new Date().getFullYear()} The Sourcing Concierge. All rights
            reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
