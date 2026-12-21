import Image from "next/image";

/**
 * The full logo with its lights as separate layers, placed by percentage over the artwork:
 * the eyes blink, the chest panel and hands pulse, and the gold O runs like an eclipse.
 */
export default function MuonLogo() {
  return (
    <div className="logo">
      <span className="logo-aura" aria-hidden="true" />
      <Image src="/brand/muon-logo.webp" alt="Müon Mechatronics logo: a smiling blue flame robot with gold eyes" width={908} height={1088} priority className="logo-art" sizes="(max-width: 980px) 46vw, 300px" />
      <span className="logo-lights" aria-hidden="true">
        <i className="eye eye-left" />
        <i className="eye eye-right" />
        <i className="chest" />
        <i className="hand hand-left" />
        <i className="hand hand-right" />
        <i className="eclipse" />
      </span>
    </div>
  );
}
