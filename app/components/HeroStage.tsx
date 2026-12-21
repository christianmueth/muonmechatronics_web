"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { products } from "../siteContent";
import MuonLogo from "./MuonLogo";

const TYPE_MS = 42;
const HOLD_MS = 3200;
/** Nodes sit on a circle around the logo, starting at the upper right. */
const NODES = products.map((_, index) => {
  const angle = ((-60 + index * 60) * Math.PI) / 180;
  return { x: 50 + 42 * Math.cos(angle), y: 50 + 42 * Math.sin(angle) };
});

/**
 * The logo powering six products. A request types itself into the prompt bar and the product that
 * handles it lights up. Choosing a product, or pressing pause, stops it changing by itself.
 */
export default function HeroStage() {
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(products[0].prompt.length);
  const [playing, setPlaying] = useState(false);
  const product = products[active];
  const done = typed >= product.prompt.length;

  // Starts after load, and only for people who are happy with motion.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);

  useEffect(() => {
    if (!done) {
      const timer = setTimeout(() => setTyped((count) => count + 1), TYPE_MS);
      return () => clearTimeout(timer);
    }
    if (!playing) return;
    const timer = setTimeout(() => {
      setActive((index) => (index + 1) % products.length);
      setTyped(0);
    }, HOLD_MS);
    return () => clearTimeout(timer);
  }, [typed, done, playing]);

  function choose(index: number) {
    setPlaying(false);
    setActive(index);
    setTyped(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? products[index].prompt.length : 0);
  }

  return (
    <div className="stage" style={{ "--light": product.color } as CSSProperties}>
      <div className="orbit">
        <svg className="orbit-lines" viewBox="0 0 100 100" aria-hidden="true">
          <circle className="orbit-ring" cx="50" cy="50" r="42" />
          <circle className="orbit-ring orbit-ring-inner" cx="50" cy="50" r="33" />
          {NODES.map((node, index) => (
            <g key={products[index].title} className={index === active ? "wire wire-on" : "wire"} style={{ "--light": products[index].color } as CSSProperties}>
              <line x1="50" y1="50" x2={node.x.toFixed(2)} y2={node.y.toFixed(2)} />
              <line className="wire-pulse" pathLength="100" x1="50" y1="50" x2={node.x.toFixed(2)} y2={node.y.toFixed(2)} />
            </g>
          ))}
        </svg>

        <MuonLogo />

        {products.map((item, index) => (
          <button
            key={item.title}
            type="button"
            className="node"
            aria-pressed={index === active}
            aria-label={`${item.title}, ${item.tagline}`}
            onClick={() => choose(index)}
            style={{ left: `${NODES[index].x.toFixed(2)}%`, top: `${NODES[index].y.toFixed(2)}%`, "--light": item.color, "--tile": item.tile, "--delay": `${index * -0.9}s` } as CSSProperties}
          >
            <Image src={item.image} alt="" width={112} height={112} />
          </button>
        ))}
      </div>

      <div className="console">
        <button type="button" className="console-toggle" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause the examples" : "Play the examples"}>
          <svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor">
            {playing ? <path d="M6 4h3v12H6zM11 4h3v12h-3z" /> : <path d="M6 3.500 16 10 6 16.500z" />}
          </svg>
        </button>
        <p className="console-text">
          <span className="visually-hidden">{product.prompt}</span>
          <span aria-hidden="true">{product.prompt.slice(0, typed)}<i className="caret" /></span>
        </p>
        <a className={done ? "console-go is-ready" : "console-go"} href={product.href} target="_blank" rel="noreferrer">
          {product.title}
          <svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 14 14 6M7.500 6H14v6.500" /></svg>
        </a>
      </div>
    </div>
  );
}
