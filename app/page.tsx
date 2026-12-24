import Image from "next/image";
import type { CSSProperties } from "react";
import HeroStage from "./components/HeroStage";
import Lights from "./components/Lights";
import { CONTACT_EMAIL, loop, principles, products } from "./siteContent";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Muon Mechatronics",
  url: "https://www.muonmechatronics.com/",
  logo: "https://www.muonmechatronics.com/icon.png",
  email: CONTACT_EMAIL,
  description: "Muon Mechatronics builds AI software for work, study, art, video, music and money.",
};

export default function Home() {
  return (
    <>
      <Lights />
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="topbar">
        <a href="#top" className="brand" aria-label="Muon Mechatronics, back to top">
          <Image src="/brand/muon-mark.webp" alt="" width={358} height={480} className="brand-mark" sizes="40px" />
          <span>Muon <span className="brand-second">Mechatronics</span></span>
        </a>
        <nav aria-label="Primary">
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact" className="nav-contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="hero-copy">
            <h1>We build AI software that <em>does the work.</em></h1>
            <p className="lede">
              Six AI products for work, study, art, video, music and money. Tell one what you need and get back something you can use.
            </p>
            <div className="actions">
              <a href="#products" className="button button-main">See the products</a>
              <a href="#contact" className="button">Contact us</a>
            </div>
          </div>
          <HeroStage />
        </section>

        <section id="products" className="section">
          <h2 className="rise">Six products, one family</h2>
          <div className="cards">
            {products.map((product) => (
              <a
                key={product.title}
                href={product.href}
                target="_blank"
                rel="noreferrer"
                data-glow
                className="card rise"
                style={{ "--light": product.color, "--tile": product.tile } as CSSProperties}
              >
                <span className="card-art">
                  <Image src={product.image} alt="" width={560} height={560} sizes="(max-width: 640px) 90vw, 300px" />
                </span>
                <span className="card-body">
                  <span className="card-tag">{product.tagline}</span>
                  <h3>{product.title}</h3>
                  <span className="card-text">{product.text}</span>
                  <span className="card-open">
                    Open {product.title}
                    <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
                  </span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section id="about" className="section">
          <div className="section-head rise">
            <p className="eyebrow">About Muon Mechatronics</p>
            <h2>Step into the robotic world of mechatronics</h2>
            <p>Mechatronics is where software, electronics and hardware meet. That is our expertise: we understand technology as a whole, and we build AI software with the whole system in mind.</p>
          </div>

          <div className="about-grid">
            <div data-glow className="about-panel rise">
              <h3>Who we are</h3>
              <p>
                Muon Mechatronics is an independent software company founded by Christian Mueth, a Virginia Tech engineer and former JPMorgan Chase software engineer.
              </p>
              <p>
                We build a family of six AI products, each for a different part of life: work, study, art, video, music and money. Each one takes a plain request and hands back something finished, so you spend your time on the parts only you can do.
              </p>
              <p>
                Every product is designed, built and run by us, from the interface to the AI behind it, and we answer our own email.
              </p>
            </div>

            <dl data-glow className="readout rise" aria-label="Muon Mechatronics at a glance">
              <div><dt>Products live</dt><dd className="readout-big">06</dd></div>
              <div><dt>Fields</dt><dd>Work · Study · Art · Video · Music · Money</dd></div>
              <div><dt>Founder</dt><dd>Christian Mueth</dd></div>
              <div><dt>Every product runs</dt><dd>Sense <span aria-hidden="true">→</span> Decide <span aria-hidden="true">→</span> Act</dd></div>
              <div><dt>Contact</dt><dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL.split("@")[0]}@<wbr />{CONTACT_EMAIL.split("@")[1]}</a></dd></div>
            </dl>
          </div>

          <ul className="principles rise" aria-label="How we build">
            {principles.map((item) => (
              <li key={item.title} data-glow>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>

          <h3 className="loop-title rise">How every product works: the three stages of a mechatronic system</h3>
          <ol className="loop rise">
            {loop.map((stage, index) => (
              <li key={stage.id} data-glow className="stage-card" style={{ "--step": index } as CSSProperties}>
                <span className="stage-icon" aria-hidden="true"><StageIcon id={stage.id} /></span>
                <h3>{stage.title}</h3>
                <p>{stage.text}</p>
                <ul aria-label={`Built with, ${stage.title}`}>
                  {stage.built.map((name) => <li key={name}>{name}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" className="contact rise" data-glow>
          <Image src="/brand/muon-mark.webp" alt="" width={358} height={480} className="contact-mark" sizes="180px" />
          <div>
            <h2>Have something for us to build?</h2>
            <p>Write to us about partnerships, applied AI projects or any of the products.</p>
            <a className="button button-main" href={`mailto:${CONTACT_EMAIL}`}><span>{CONTACT_EMAIL.split("@")[0]}@<wbr />{CONTACT_EMAIL.split("@")[1]}</span></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Muon Mechatronics</p>
        <ul>
          {products.map((product) => (
            <li key={product.title}><a href={product.href} target="_blank" rel="noreferrer">{product.title}</a></li>
          ))}
        </ul>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }} />
    </>
  );
}

function StageIcon({ id }: { id: string }) {
  const paths: Record<string, string> = {
    sense: "M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24Zm20 6a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z",
    decide: "M24 18a6 6 0 1 0 0 12 6 6 0 0 0 0-12ZM24 4v8m0 24v8M4 24h8m24 0h8M10 10l6 6m16 16 6 6M38 10l-6 6M16 32l-6 6",
    act: "M27 4 10 27h12l-2 17 18-24H25l2-16Z",
  };
  return <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round"><path d={paths[id]} /></svg>;
}
