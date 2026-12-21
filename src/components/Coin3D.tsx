import type { CSSProperties } from "react";
import coinFace from "@/assets/brand/coin.svg";

/** Number of stacked discs that form the coin's milled edge. */
const EDGE_LAYERS = 18;

type Coin3DProps = {
  className?: string;
};

/**
 * Decorative 3D coin built from plain CSS transforms (see `.coin-*` in style.css):
 * a stack of discs forms the edge, the SVG artwork sits on top, and the whole
 * body sways and floats. No video, no WebGL — it stays crisp at any size.
 */
export function Coin3D({ className = "" }: Coin3DProps) {
  return (
    <div className={`coin-scene ${className}`} aria-hidden="true">
      <div className="coin-glow" />
      <div className="coin-body">
        {Array.from({ length: EDGE_LAYERS }, (_, index) => (
          <div
            key={index}
            className="coin-edge"
            style={{ "--layer": index / (EDGE_LAYERS - 1) } as CSSProperties}
          />
        ))}
        <img className="coin-face" src={coinFace} alt="" draggable={false} />
        <div className="coin-sheen" />
      </div>
      <div className="coin-shadow" />
    </div>
  );
}
