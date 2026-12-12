import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';

/**
 * A cut-out cartoon asset from the reusable library (public/art/lib, see public/art/lib/README.md).
 * name: "characters/owner_thinking", "icons/truck", "scenes/warehouse" ...
 * Give h or w (px); float adds a gentle idle bob.
 */
export const Art: React.FC<{name: string; h?: number; w?: number; float?: number; shadow?: boolean; flip?: boolean; style?: React.CSSProperties}> = ({name, h, w, float = 0, shadow = true, flip, style}) => {
  const f = useCurrentFrame();
  const y = float ? Math.sin(f / 26) * float : 0;
  return (
    <Img
      src={staticFile(`art/lib/${name}.png`)}
      style={{
        height: h,
        width: w,
        objectFit: 'contain',
        display: 'block',
        transform: `translateY(${y}px)${flip ? ' scaleX(-1)' : ''}`,
        filter: shadow ? 'drop-shadow(0 16px 26px rgba(0,0,0,0.38))' : undefined,
        ...style,
      }}
    />
  );
};
