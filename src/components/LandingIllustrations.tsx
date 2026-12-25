import { Battery, Signal, Wifi } from 'lucide-react';

/**
 * Clean landing illustrations pairing background-free 3D clay art with a real
 * modern app UI preview inside a realistic phone frame with status bar.
 */
export function LandingMotif({ kind }: { kind: 'ledger' | 'stock' | 'receipt' | 'storefront' }) {
  const src =
    kind === 'storefront'
      ? '/store-clay.webp'
      : kind === 'receipt'
      ? '/feature-receipt.webp'
      : kind === 'ledger'
      ? '/feature-credit.webp'
      : '/feature-inventory.webp';

  return (
    <div className="landing-store-motif" aria-hidden="true">
      <div className="landing-store-halo" />
      <img
        src={src}
        alt=""
        width={280}
        height={280}
        loading="lazy"
        decoding="async"
        className="landing-store-img"
      />
    </div>
  );
}

export function HeroIllustration() {
  return (
    <div className="hero-showcase" aria-hidden="true">
      <div className="hero-showcase-glow" />
      <div className="hero-showcase-vendor">
        <img
          src="/vendor-clay.webp"
          alt=""
          width={380}
          height={440}
          decoding="async"
          className="hero-vendor-img"
        />
      </div>
      <div className="hero-showcase-phone">
        <div className="hero-phone-statusbar">
          <span className="hero-phone-time">9:41</span>
          <span className="hero-phone-camera" />
          <span className="hero-phone-indicators">
            <Signal size={9} strokeWidth={2.5} />
            <Wifi size={9} strokeWidth={2.5} />
            <Battery size={11} strokeWidth={2.2} />
          </span>
        </div>
        <img
          src="/app-pos-light.webp"
          alt=""
          width={360}
          height={738}
          decoding="async"
          className="hero-phone-img"
        />
      </div>
    </div>
  );
}
