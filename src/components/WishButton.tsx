import React, { useCallback, useState } from 'react';
import { BUTTON_BY_ID } from '../data/buttonCatalog';
import type { WishButtonSpec } from '../types/button';
import { MIMETIC_SILHOUETTE_META, MimeticSilhouetteSvg } from './MimeticSilhouettes';
import { WishIcon } from './WishIcons';

export interface WishButtonProps {
  /** Pass either a full WishButtonSpec or a preset ID like "sun-01", "kid-08", or "mim-star-01" */
  spec?: WishButtonSpec;
  preset?: string;
  /** Override the default label text */
  children?: React.ReactNode;
  /** Override sublabel */
  sublabel?: string;
  /** Optional click handler receiving the button spec */
  onWishClick?: (spec: WishButtonSpec) => void;
  /** Entrance animation delay in ms (for Wish Stage pop-in) */
  popDelayMs?: number;
  /** Whether to play pop-in animation */
  popIn?: boolean;
  /** Additional className */
  className?: string;
}

export const WishButton: React.FC<WishButtonProps> = React.memo(
  ({
    spec: specProp,
    preset,
    children,
    sublabel,
    onWishClick,
    popDelayMs = 0,
    popIn = false,
    className = '',
  }) => {
    const spec = specProp ?? (preset ? BUTTON_BY_ID[preset] : BUTTON_BY_ID['sun-01']);
    const [burstKey, setBurstKey] = useState(0);

    const handleClick = useCallback(() => {
      setBurstKey((k) => k + 1);
      onWishClick?.(spec);
    }, [onWishClick, spec]);

    if (!spec) return null;

    const labelText = children ?? spec.label;

    const styleVars = {
      '--wb-bg': spec.palette.bg,
      '--wb-bg2': spec.palette.bg2,
      '--wb-ink': spec.palette.ink,
      '--wb-accent': spec.palette.accent,
      '--wb-border': spec.palette.border,
      '--wb-shadow': spec.palette.shadow,
      '--wb-cheek': spec.palette.cheek ?? '#FF9EA8',
      '--wb-tilt': `${spec.tilt ?? 0}deg`,
      '--wb-pop-delay': `${popDelayMs}ms`,
    } as React.CSSProperties;

    /* ==================== MIMETIC SILHOUETTE BUTTON (300) ==================== */
    if (spec.kind === 'mimetic' && spec.silhouette) {
      const meta = MIMETIC_SILHOUETTE_META[spec.silhouette];
      const finish = spec.finish ?? 'cartoon-bold';
      const mimeticClasses = [
        'wb-mimetic-btn',
        `wb-finish--${finish}`,
        `wb-motion--${spec.motion}`,
        `wb-msize--${spec.size ?? 'md'}`,
        popIn ? 'wb-pop-in' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ');

      return (
        <button
          type="button"
          className={mimeticClasses}
          style={{
            ...styleVars,
            '--wb-m-w': `${meta.width}px`,
            '--wb-m-h': `${meta.height}px`,
            '--wb-text-top': meta.textTop,
            '--wb-text-left': meta.textLeft ?? '50%',
          } as React.CSSProperties}
          onClick={handleClick}
          data-button-id={spec.id}
        >
          <MimeticSilhouetteSvg
            silhouette={spec.silhouette}
            finish={finish}
            palette={spec.palette}
          />

          <span
            className={`wb-mimetic-label ${meta.faceCenter ? 'wb-mimetic-label--pill' : ''}`}
          >
            {labelText}
          </span>

          {spec.sparkle && (
            <span className="wb-sparkle wb-sparkle--mimetic" aria-hidden="true">
              ✦
            </span>
          )}

          {burstKey > 0 && (
            <span key={burstKey} className="wb-burst" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
          )}
        </button>
      );
    }

    /* ==================== CLASSIC FORM BUTTON (500) ==================== */
    const subText = sublabel ?? spec.sublabel;
    const isIconOnly = spec.iconPosition === 'only';
    const isTop = spec.iconPosition === 'top';
    const isBadge = spec.iconPosition === 'badge';
    const isRight = spec.iconPosition === 'right';
    const iconSize = isIconOnly ? 32 : isTop ? 30 : spec.size === 'lg' ? 26 : 22;

    const iconNode = (
      <span className={`wb-emblem wb-emblem--${spec.iconPosition}`}>
        <WishIcon
          motif={spec.motif}
          accent={spec.palette.accent}
          ink={spec.palette.ink}
          cheek={spec.palette.cheek}
          size={iconSize}
        />
      </span>
    );

    const classes = [
      'wb-btn',
      `wb-shape--${spec.shape}`,
      `wb-craft--${spec.craft}`,
      `wb-motion--${spec.motion}`,
      `wb-layout--${spec.iconPosition}`,
      `wb-size--${spec.size ?? 'md'}`,
      popIn ? 'wb-pop-in' : '',
      burstKey > 0 ? 'wb-clicked' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        type="button"
        className={classes}
        style={styleVars}
        onClick={handleClick}
        aria-label={isIconOnly ? `${spec.name}：${spec.label}` : undefined}
        data-button-id={spec.id}
      >
        {(spec.shape === 'crayon-box' || spec.craft === 'crayon-wax') && (
          <svg
            className="wb-crayon-frame"
            viewBox="0 0 180 64"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M12 6 C 56 3.5, 128 4.2, 168 6.5 C 175 7, 177.2 14, 176.2 32 C 175.5 50, 173 57.5, 165 58.2 C 122 61, 52 59.5, 14 58 C 6 57.2, 3.8 49, 4.5 31 C 5.2 14, 5.5 6.8, 12 6 Z"
              fill="none"
              stroke="var(--wb-border)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M15 9 C 60 6.8, 130 7.2, 166 9.5"
              fill="none"
              stroke="var(--wb-accent)"
              strokeWidth="1.2"
              strokeDasharray="6 4"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        )}

        {spec.shape === 'tag' && <span className="wb-tag-hole" aria-hidden="true" />}

        {isBadge && iconNode}

        {spec.shape === 'split-pill' ? (
          <span className="wb-split-inner">
            <span className="wb-split-left">{iconNode}</span>
            <span className="wb-split-right">
              <span className="wb-label">{labelText}</span>
              {subText && <span className="wb-sublabel">{subText}</span>}
            </span>
          </span>
        ) : (
          <span className="wb-inner">
            {!isRight && !isBadge && iconNode}
            {!isIconOnly && (
              <span className="wb-text">
                <span className="wb-label">{labelText}</span>
                {subText && <span className="wb-sublabel">{subText}</span>}
              </span>
            )}
            {isRight && iconNode}
          </span>
        )}

        {spec.sparkle && (
          <span className="wb-sparkle" aria-hidden="true">
            ✦
          </span>
        )}

        {burstKey > 0 && (
          <span key={burstKey} className="wb-burst" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        )}
      </button>
    );
  },
);

WishButton.displayName = 'WishButton';

/** Generates clean, copy-ready JSX usage snippet for any of the 800 buttons */
export function buildButtonCodeSnippet(spec: WishButtonSpec): string {
  const metaDesc =
    spec.kind === 'mimetic' && spec.silhouette
      ? `拟形状:${spec.silhouette} · ${spec.finish} · ${spec.motion}`
      : `${spec.shape} · ${spec.craft} · ${spec.motion}`;

  return `import { WishButton } from './components/WishButton';

// #${String(spec.index).padStart(3, '0')} ${spec.name} (${metaDesc})
export function Example() {
  return (
    <WishButton
      preset="${spec.id}"
      onWishClick={(item) => console.log(item.blessing)}
    >
      ${spec.label}
    </WishButton>
  );
}`;
}
