import React from 'react';

interface WishIconProps {
  motif: string;
  accent?: string;
  ink?: string;
  cheek?: string;
  size?: number;
  className?: string;
}

const CRAYON_STROKE = {
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/**
 * Hand-drawn minimalist SVG icon & crayon-kid portrait library (100 motifs across 10 worlds).
 * All icons are decorative inside accessible <button> controls (aria-hidden="true").
 */
export const WishIcon: React.FC<WishIconProps> = React.memo(
  ({
    motif,
    accent = '#F59E0B',
    ink = '#3D312A',
    cheek = '#FF9E9E',
    size = 24,
    className = '',
  }) => {
    const common = {
      width: size,
      height: size,
      viewBox: '0 0 36 36',
      fill: 'none',
      'aria-hidden': true as const,
      focusable: false,
      className: `wb-icon ${className}`.trim(),
    };

    // Helper for wax-crayon child face base (slightly organic imperfect circle + rosy crayon cheeks)
    const renderKidFace = (
      hair: React.ReactNode,
      eyes: React.ReactNode,
      mouth: React.ReactNode,
      extra?: React.ReactNode,
      skin = '#FFF3E4',
    ) => (
      <svg {...common}>
        {/* Organic hand-drawn head silhouette */}
        <path
          d="M18.2 7.4C24.8 7.1 29.3 11.7 29.1 18.4C28.9 24.9 24.3 29.6 17.8 29.4C11.2 29.2 6.8 24.7 7.1 18.1C7.4 11.6 11.7 7.7 18.2 7.4Z"
          fill={skin}
          stroke={ink}
          strokeWidth="2.1"
          {...CRAYON_STROKE}
        />
        {/* Subtle second wax-crayon sketch stroke */}
        <path
          d="M17.6 7.8C24.2 7.6 28.7 12.2 28.6 18.7"
          stroke={ink}
          strokeWidth="0.9"
          strokeDasharray="3 2.5"
          opacity="0.45"
          {...CRAYON_STROKE}
        />
        {/* Crayon rosy cheeks with hatch texture */}
        <ellipse cx="11.8" cy="20.6" rx="2.7" ry="1.8" fill={cheek} opacity="0.72" />
        <ellipse cx="24.2" cy="20.6" rx="2.7" ry="1.8" fill={cheek} opacity="0.72" />
        <path
          d="M10.4 20.8L12.6 19.9M23.2 20.9L25.4 19.9"
          stroke={cheek}
          strokeWidth="1.2"
          {...CRAYON_STROKE}
        />
        {hair}
        {eyes}
        {mouth}
        {extra}
      </svg>
    );

    switch (motif) {
      /* ==================== 1. SUNSHINE (10) ==================== */
      case 'sun-smile':
        return (
          <svg {...common}>
            <circle cx="18" cy="18" r="7.5" fill={accent} stroke={ink} strokeWidth="2" />
            <path
              d="M18 5V8M18 28V31M5 18H8M28 18H31M8.8 8.8L11 11M25 25L27.2 27.2M27.2 8.8L25 11M11 25L8.8 27.2"
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <circle cx="15.5" cy="17.2" r="1" fill={ink} />
            <circle cx="20.5" cy="17.2" r="1" fill={ink} />
            <path d="M15.8 20C16.7 21.1 19.3 21.1 20.2 20" stroke={ink} strokeWidth="1.6" {...CRAYON_STROKE} />
          </svg>
        );
      case 'sun-rays':
        return (
          <svg {...common}>
            <circle cx="18" cy="18" r="6.5" fill={accent} />
            <path
              d="M18 4.5V9M18 27V31.5M4.5 18H9M27 18H31.5M8.5 8.5L11.7 11.7M24.3 24.3L27.5 27.5M27.5 8.5L24.3 11.7M11.7 24.3L8.5 27.5"
              stroke={accent}
              strokeWidth="2.4"
              {...CRAYON_STROKE}
            />
            <circle cx="18" cy="18" r="3.4" fill="#FFFDF7" opacity="0.55" />
          </svg>
        );
      case 'sun-cloud':
        return (
          <svg {...common}>
            <circle cx="14" cy="14" r="5.5" fill={accent} stroke={ink} strokeWidth="1.8" />
            <path d="M14 5.5V7M7 14H5.5M8.5 8.5L9.7 9.7M19.5 8.5L18.3 9.7" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
            <path
              d="M12.5 26.5H25.5C28 26.5 29.8 24.7 29.8 22.4C29.8 20.2 28.2 18.5 26 18.4C25.4 15.6 23 13.8 20.1 13.8C17.2 13.8 14.9 15.8 14.5 18.5C12.2 18.7 10.4 20.4 10.4 22.6C10.4 24.8 11.2 26.5 12.5 26.5Z"
              fill="#FFFDF9"
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
          </svg>
        );
      case 'sunrise':
        return (
          <svg {...common}>
            <path d="M6 25H30" stroke={ink} strokeWidth="2.1" {...CRAYON_STROKE} />
            <path d="M10.5 25A7.5 7.5 0 0 1 25.5 25" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M18 9.5V13.5M10.5 13.5L12.8 15.8M25.5 13.5L23.2 15.8" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M11 29H25" stroke={accent} strokeWidth="2" opacity="0.7" {...CRAYON_STROKE} />
          </svg>
        );
      case 'sunflower':
        return (
          <svg {...common}>
            <path d="M18 24V31" stroke="#4D8B55" strokeWidth="2.2" {...CRAYON_STROKE} />
            <path d="M18 28C21 28 23 26.5 23.5 25" stroke="#4D8B55" strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="18" cy="14.5" r="8" fill={accent} stroke={ink} strokeWidth="1.8" strokeDasharray="3.5 2" />
            <circle cx="18" cy="14.5" r="4.5" fill="#7C4D2B" stroke={ink} strokeWidth="1.6" />
            <circle cx="16.8" cy="14" r="0.8" fill="#FFF7E8" />
            <circle cx="19.2" cy="15.2" r="0.8" fill="#FFF7E8" />
          </svg>
        );
      case 'dandelion':
        return (
          <svg {...common}>
            <path d="M18 19V31" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
            <circle cx="18" cy="13.5" r="6.8" fill="#FFFDF7" stroke={ink} strokeWidth="1.6" strokeDasharray="2 2.4" />
            <circle cx="18" cy="13.5" r="2.2" fill={accent} stroke={ink} strokeWidth="1.5" />
            <path d="M27.5 8.5L29.5 7M29 12L31 11.5M26 5.5L27 4" stroke={ink} strokeWidth="1.4" {...CRAYON_STROKE} />
          </svg>
        );
      case 'rainbow':
        return (
          <svg {...common}>
            <path d="M6.5 25A11.5 11.5 0 0 1 29.5 25" stroke="#FF8A7A" strokeWidth="3" {...CRAYON_STROKE} />
            <path d="M10 25A8 8 0 0 1 26 25" stroke={accent} strokeWidth="3" {...CRAYON_STROKE} />
            <path d="M13.5 25A4.5 4.5 0 0 1 22.5 25" stroke="#7CC6FE" strokeWidth="3" {...CRAYON_STROKE} />
            <circle cx="7" cy="25.5" r="2.2" fill="#FFFDF9" stroke={ink} strokeWidth="1.4" />
            <circle cx="29" cy="25.5" r="2.2" fill="#FFFDF9" stroke={ink} strokeWidth="1.4" />
          </svg>
        );
      case 'honey':
        return (
          <svg {...common}>
            <path
              d="M18 6C18 6 26.5 15.2 26.5 21.5C26.5 26.2 22.7 29.8 18 29.8C13.3 29.8 9.5 26.2 9.5 21.5C9.5 15.2 18 6 18 6Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path d="M14.5 21.5C14.5 23.8 16 25.4 18 25.8" stroke="#FFFDF7" strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
      case 'window-light':
        return (
          <svg {...common}>
            <path
              d="M9.5 29V15.5A8.5 8.5 0 0 1 26.5 15.5V29H9.5Z"
              fill={accent}
              fillOpacity="0.35"
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path d="M18 7V29M9.5 19H26.5" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
            <path d="M13 13L15.5 15.5" stroke="#FFFDF9" strokeWidth="1.8" {...CRAYON_STROKE} />
          </svg>
        );
      case 'lantern':
        return (
          <svg {...common}>
            <path d="M18 4.5V8M14 8H22M14 26H22M18 26V31" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <rect x="10" y="8" width="16" height="18" rx="7.5" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M14.5 8.5C13 13 13 21 14.5 25.5M21.5 8.5C23 13 23 21 21.5 25.5" stroke={ink} strokeWidth="1.4" opacity="0.65" />
          </svg>
        );

      /* ==================== 2. BOTANICAL (10) ==================== */
      case 'sprout':
        return (
          <svg {...common}>
            <path d="M18 30V17" stroke={ink} strokeWidth="2.1" {...CRAYON_STROKE} />
            <path
              d="M18 19C12 19 8.5 15 9 10C14 9.5 18 13 18 19Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path
              d="M18 17C24 17 27.5 13 27 8C22 7.5 18 11 18 17Z"
              fill={accent}
              fillOpacity="0.72"
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path d="M12 30H24" stroke={ink} strokeWidth="2" opacity="0.5" {...CRAYON_STROKE} />
          </svg>
        );
      case 'clover':
        return (
          <svg {...common}>
            <circle cx="14.5" cy="13.5" r="4.5" fill={accent} stroke={ink} strokeWidth="1.8" />
            <circle cx="21.5" cy="13.5" r="4.5" fill={accent} stroke={ink} strokeWidth="1.8" />
            <circle cx="14.5" cy="20.5" r="4.5" fill={accent} stroke={ink} strokeWidth="1.8" />
            <circle cx="21.5" cy="20.5" r="4.5" fill={accent} stroke={ink} strokeWidth="1.8" />
            <path d="M18 22C18 26.5 19.8 29.5 22.5 31" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
      case 'daisy':
        return (
          <svg {...common}>
            <circle cx="18" cy="9.5" r="3.6" fill="#FFFDF9" stroke={ink} strokeWidth="1.6" />
            <circle cx="18" cy="26.5" r="3.6" fill="#FFFDF9" stroke={ink} strokeWidth="1.6" />
            <circle cx="9.5" cy="18" r="3.6" fill="#FFFDF9" stroke={ink} strokeWidth="1.6" />
            <circle cx="26.5" cy="18" r="3.6" fill="#FFFDF9" stroke={ink} strokeWidth="1.6" />
            <circle cx="12" cy="12" r="3.2" fill="#FFFDF9" stroke={ink} strokeWidth="1.6" />
            <circle cx="24" cy="12" r="3.2" fill="#FFFDF9" stroke={ink} strokeWidth="1.6" />
            <circle cx="12" cy="24" r="3.2" fill="#FFFDF9" stroke={ink} strokeWidth="1.6" />
            <circle cx="24" cy="24" r="3.2" fill="#FFFDF9" stroke={ink} strokeWidth="1.6" />
            <circle cx="18" cy="18" r="4.8" fill={accent} stroke={ink} strokeWidth="1.8" />
          </svg>
        );
      case 'tulip':
        return (
          <svg {...common}>
            <path d="M18 22V31M18 27C14.5 27 12.5 25 12 22.5M18 28C21.5 28 23.5 26 24 23.5" stroke="#4D8B55" strokeWidth="2" {...CRAYON_STROKE} />
            <path
              d="M11 10.5C11 17.5 13.5 22 18 22C22.5 22 25 17.5 25 10.5L21 13.5L18 9L15 13.5L11 10.5Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
          </svg>
        );
      case 'ginkgo':
        return (
          <svg {...common}>
            <path
              d="M18 24C10 23.5 6.5 16.5 9.5 10C12.5 10.5 15.8 11.5 18 15C20.2 11.5 23.5 10.5 26.5 10C29.5 16.5 26 23.5 18 24Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path d="M18 24V31" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
      case 'leaf-single':
        return (
          <svg {...common}>
            <path
              d="M27.5 8.5C17 8 9.5 14 9.5 25.5C21 25.5 28 18.5 27.5 8.5Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path d="M9.5 25.5L22 13.5M14.5 20.5V16.5M17.5 18H21" stroke={ink} strokeWidth="1.7" {...CRAYON_STROKE} />
          </svg>
        );
      case 'cactus':
        return (
          <svg {...common}>
            <path d="M12 24H24L22.5 30.5H13.5L12 24Z" fill="#E08E6D" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
            <path
              d="M14.5 24V12.5A3.5 3.5 0 0 1 21.5 12.5V24"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path d="M14.5 18H11.5A2 2 0 0 1 9.5 16V14M21.5 16H24.5A2 2 0 0 0 26.5 14V12" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="18" cy="8.5" r="2" fill={cheek} stroke={ink} strokeWidth="1.3" />
          </svg>
        );
      case 'sakura':
        return (
          <svg {...common}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                d="M18 17C15 12.5 15.5 7.5 18 6.5C20.5 7.5 21 12.5 18 17Z"
                fill={accent}
                stroke={ink}
                strokeWidth="1.6"
                transform={`rotate(${deg} 18 18)`}
                {...CRAYON_STROKE}
              />
            ))}
            <circle cx="18" cy="18" r="2.6" fill="#FFE082" stroke={ink} strokeWidth="1.5" />
          </svg>
        );
      case 'berry-branch':
        return (
          <svg {...common}>
            <path d="M9 27C13 21 19 14 27 9" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="15" cy="16" r="3" fill={accent} stroke={ink} strokeWidth="1.7" />
            <circle cx="22" cy="18" r="3" fill={accent} stroke={ink} strokeWidth="1.7" />
            <circle cx="20" cy="10.5" r="2.6" fill={cheek} stroke={ink} strokeWidth="1.6" />
          </svg>
        );
      case 'pine':
        return (
          <svg {...common}>
            <path d="M18 6L10.5 16H14.5L9 24.5H27L21.5 16H25.5L18 6Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M18 24.5V30.5" stroke={ink} strokeWidth="2.3" {...CRAYON_STROKE} />
          </svg>
        );

      /* ==================== 3. CELESTIAL (10) ==================== */
      case 'moon-crescent':
        return (
          <svg {...common}>
            <path
              d="M24.8 22.8A10.2 10.2 0 0 1 13.2 8.2A10.2 10.2 0 1 0 26.8 21.8C26.2 22.2 25.5 22.5 24.8 22.8Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path d="M24.5 9.5L25.5 12L28 13L25.5 14L24.5 16.5L23.5 14L21 13L23.5 12L24.5 9.5Z" fill={ink} />
          </svg>
        );
      case 'star-four':
        return (
          <svg {...common}>
            <path
              d="M18 5.5C18.8 13 23 17.2 30.5 18C23 18.8 18.8 23 18 30.5C17.2 23 13 18.8 5.5 18C13 17.2 17.2 13 18 5.5Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
          </svg>
        );
      case 'shooting-star':
        return (
          <svg {...common}>
            <path d="M7 25L15 17M9 28.5L14 23.5M6 19.5L11 14.5" stroke={accent} strokeWidth="2.1" {...CRAYON_STROKE} />
            <path
              d="M22.5 7.5L24.7 12.2L29.8 12.8L26 16.3L27 21.4L22.5 18.9L18 21.4L19 16.3L15.2 12.8L20.3 12.2L22.5 7.5Z"
              fill={accent}
              stroke={ink}
              strokeWidth="1.9"
              {...CRAYON_STROKE}
            />
          </svg>
        );
      case 'saturn':
        return (
          <svg {...common}>
            <circle cx="18" cy="18" r="6.8" fill={accent} stroke={ink} strokeWidth="2" />
            <ellipse
              cx="18"
              cy="18.5"
              rx="13.5"
              ry="4.2"
              transform="rotate(-22 18 18.5)"
              stroke={ink}
              strokeWidth="2"
            />
            <circle cx="15.8" cy="15.5" r="1.4" fill="#FFFDF9" opacity="0.7" />
          </svg>
        );
      case 'constellation':
        return (
          <svg {...common}>
            <path d="M8 23L15 13L22 17L28 9" stroke={ink} strokeWidth="1.7" strokeDasharray="2.5 2.5" {...CRAYON_STROKE} />
            <circle cx="8" cy="23" r="2.6" fill={accent} stroke={ink} strokeWidth="1.7" />
            <circle cx="15" cy="13" r="3" fill={accent} stroke={ink} strokeWidth="1.7" />
            <circle cx="22" cy="17" r="2.4" fill={accent} stroke={ink} strokeWidth="1.7" />
            <circle cx="28" cy="9" r="3" fill={accent} stroke={ink} strokeWidth="1.7" />
          </svg>
        );
      case 'full-moon':
        return (
          <svg {...common}>
            <circle cx="18" cy="18" r="10" fill={accent} stroke={ink} strokeWidth="2" />
            <circle cx="14" cy="14" r="2.1" fill={ink} opacity="0.18" />
            <circle cx="22" cy="20.5" r="2.8" fill={ink} opacity="0.15" />
            <circle cx="15" cy="18" r="1" fill={ink} />
            <circle cx="21" cy="18" r="1" fill={ink} />
            <path d="M16.2 21C17.2 22 18.8 22 19.8 21" stroke={ink} strokeWidth="1.6" {...CRAYON_STROKE} />
          </svg>
        );
      case 'star-cluster':
        return (
          <svg {...common}>
            <path d="M14 8L15.6 12.4L20 14L15.6 15.6L14 20L12.4 15.6L8 14L12.4 12.4L14 8Z" fill={accent} stroke={ink} strokeWidth="1.7" {...CRAYON_STROKE} />
            <path d="M25 16L26 19L29 20L26 21L25 24L24 21L21 20L24 19L25 16Z" fill={cheek} stroke={ink} strokeWidth="1.5" {...CRAYON_STROKE} />
            <circle cx="16" cy="26.5" r="1.8" fill={ink} />
          </svg>
        );
      case 'eclipse':
        return (
          <svg {...common}>
            <circle cx="16" cy="18" r="8.5" fill={accent} stroke={ink} strokeWidth="2" />
            <circle cx="20.5" cy="18" r="7.5" fill={ink} />
          </svg>
        );
      case 'night-cloud':
        return (
          <svg {...common}>
            <path
              d="M10 25.5H26C28.5 25.5 30 23.8 30 21.6C30 19.5 28.4 17.9 26.3 17.7C25.5 14.8 22.9 13 19.8 13C16.8 13 14.4 15 14 17.8C11.7 18 10 19.7 10 21.8C10 23.9 9 25.5 10 25.5Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <circle cx="11" cy="10" r="1.5" fill={ink} />
            <circle cx="26" cy="9" r="1.8" fill={accent} stroke={ink} strokeWidth="1.2" />
          </svg>
        );
      case 'comet':
        return (
          <svg {...common}>
            <path d="M8 27C11 21 15 16 22 12" stroke={accent} strokeWidth="4.5" opacity="0.45" {...CRAYON_STROKE} />
            <path d="M11 28C14 23 17.5 19 23 15" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
            <circle cx="24" cy="12" r="5" fill={accent} stroke={ink} strokeWidth="2" />
          </svg>
        );

      /* ==================== 4. CRAYON KID FACES (20) ==================== */
      case 'kid-curly':
        return renderKidFace(
          <path
            d="M8.5 14C8.5 9.5 12 7 15 8.2C16.5 5.8 20.5 5.8 22 8.2C25 7 28 9.5 27.5 14"
            fill={accent}
            stroke={ink}
            strokeWidth="2"
            {...CRAYON_STROKE}
          />,
          <>
            <circle cx="14.2" cy="17.5" r="1.4" fill={ink} />
            <circle cx="21.8" cy="17.5" r="1.4" fill={ink} />
          </>,
          <path d="M14.5 22C16 24.4 20 24.4 21.5 22" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
        );
      case 'kid-pigtails':
        return renderKidFace(
          <>
            <circle cx="6.2" cy="14" r="3.4" fill={accent} stroke={ink} strokeWidth="1.9" />
            <circle cx="29.8" cy="14" r="3.4" fill={accent} stroke={ink} strokeWidth="1.9" />
            <path d="M9.5 13C12 9 24 9 26.5 13" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </>,
          <>
            <path d="M12.5 17.8C13.5 16.3 15 16.3 16 17.8" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M20 17.8C21 16.3 22.5 16.3 23.5 17.8" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </>,
          <path d="M15 21.8C16.3 24.5 19.7 24.5 21 21.8Z" fill={cheek} stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />,
        );
      case 'kid-sprout':
        return renderKidFace(
          <>
            <path d="M18 7.5V4.2" stroke="#4D8B55" strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M18 5.2C15 5 13.8 3.2 14.5 2C16.8 2.2 18 3.6 18 5.2Z" fill="#77B96C" stroke={ink} strokeWidth="1.4" />
            <path d="M18 5.2C21 5 22.2 3.2 21.5 2C19.2 2.2 18 3.6 18 5.2Z" fill="#77B96C" stroke={ink} strokeWidth="1.4" />
            <path d="M11 12.2L13 14.2M18 11.2V13.8M25 12.2L23 14.2" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
          </>,
          <>
            <circle cx="14.2" cy="18" r="1.4" fill={ink} />
            <circle cx="21.8" cy="18" r="1.4" fill={ink} />
          </>,
          <path d="M15.2 22.2C16.8 23.6 19.2 23.6 20.8 22.2" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
        );
      case 'kid-wink':
        return renderKidFace(
          <path d="M9.5 13.5C12.5 8.5 23.5 8.5 26.5 13.5C23.5 11.5 14 11.5 9.5 13.5Z" fill={accent} stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />,
          <>
            <circle cx="14" cy="17.8" r="1.5" fill={ink} />
            <path d="M20.2 17.8L23.2 16.8M20.2 17.8L23.2 19" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
          </>,
          <>
            <path d="M15 22.2C16.8 23.8 19.6 23.8 21.2 22" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
            <path d="M18.6 23.2C18.6 25.2 20.6 25.2 20.6 23" fill={cheek} stroke={ink} strokeWidth="1.4" />
          </>,
        );
      case 'kid-sunhat':
        return renderKidFace(
          <>
            <path d="M4.5 13.5C11 11 25 11 31.5 13.5" stroke={ink} strokeWidth="2.1" {...CRAYON_STROKE} />
            <path d="M10.5 12.2C11.5 6.5 24.5 6.5 25.5 12.2Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </>,
          <>
            <circle cx="14.3" cy="18.2" r="1.4" fill={ink} />
            <circle cx="21.7" cy="18.2" r="1.4" fill={ink} />
          </>,
          <path d="M15.4 22.5C17 24.2 19 24.2 20.6 22.5" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
        );
      case 'kid-glasses':
        return renderKidFace(
          <path d="M10 12.5C13 8.5 23 8.5 26 12.5" stroke={ink} strokeWidth="2.2" {...CRAYON_STROKE} />,
          <>
            <circle cx="13.8" cy="18" r="3.4" stroke={ink} strokeWidth="1.8" fill="#FFFDF9" fillOpacity="0.65" />
            <circle cx="22.2" cy="18" r="3.4" stroke={ink} strokeWidth="1.8" fill="#FFFDF9" fillOpacity="0.65" />
            <path d="M17.2 18H18.8" stroke={ink} strokeWidth="1.8" />
            <circle cx="13.8" cy="18" r="1.1" fill={ink} />
            <circle cx="22.2" cy="18" r="1.1" fill={ink} />
          </>,
          <path d="M15.5 23.2C17 24.4 19 24.4 20.5 23.2" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />,
        );
      case 'kid-sleepy':
        return renderKidFace(
          <path d="M11 11.5C14 8.8 22 8.8 25 11.5" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
          <>
            <path d="M12 18.2C13.2 19.4 14.8 19.4 16 18.2" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
            <path d="M20 18.2C21.2 19.4 22.8 19.4 24 18.2" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
          </>,
          <circle cx="18" cy="23" r="1.6" fill={cheek} stroke={ink} strokeWidth="1.6" />,
          <path d="M28.5 7.5H31.5L28.5 11H31.5" stroke={accent} strokeWidth="1.7" {...CRAYON_STROKE} />,
        );
      case 'kid-star-eyes':
        return renderKidFace(
          <path d="M10 13C11.5 8 15 9 18 7.5C21 9 24.5 8 26 13" stroke={ink} strokeWidth="2.1" {...CRAYON_STROKE} />,
          <>
            <path d="M14 15.2L14.8 17.2L16.8 18L14.8 18.8L14 20.8L13.2 18.8L11.2 18L13.2 17.2L14 15.2Z" fill={accent} stroke={ink} strokeWidth="1.1" />
            <path d="M22 15.2L22.8 17.2L24.8 18L22.8 18.8L22 20.8L21.2 18.8L19.2 18L21.2 17.2L22 15.2Z" fill={accent} stroke={ink} strokeWidth="1.1" />
          </>,
          <path d="M15 22.5C16.8 25 19.2 25 21 22.5" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
        );
      case 'kid-freckles':
        return renderKidFace(
          <path d="M9.5 14C10 8.5 26 8.5 26.5 14C23 11 19 13 15 11C12.5 12.5 11 13.5 9.5 14Z" fill={accent} stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />,
          <>
            <circle cx="14.2" cy="17.5" r="1.4" fill={ink} />
            <circle cx="21.8" cy="17.5" r="1.4" fill={ink} />
          </>,
          <path d="M14 22C16 25 20 25 22 22" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
          <>
            <circle cx="11.2" cy="19.8" r="0.7" fill={ink} />
            <circle cx="13.2" cy="20.4" r="0.7" fill={ink} />
            <circle cx="22.8" cy="20.4" r="0.7" fill={ink} />
            <circle cx="24.8" cy="19.8" r="0.7" fill={ink} />
          </>,
        );
      case 'kid-catbeanie':
        return renderKidFace(
          <path
            d="M8.5 15L10.5 6.5L15.5 10.5H20.5L25.5 6.5L27.5 15C23 13 13 13 8.5 15Z"
            fill={accent}
            stroke={ink}
            strokeWidth="2"
            {...CRAYON_STROKE}
          />,
          <>
            <circle cx="14.2" cy="18.6" r="1.4" fill={ink} />
            <circle cx="21.8" cy="18.6" r="1.4" fill={ink} />
          </>,
          <path d="M15.2 22.8C16.2 23.8 17.5 23.2 18 22.2C18.5 23.2 19.8 23.8 20.8 22.8" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />,
        );
      case 'kid-flower-ear':
        return renderKidFace(
          <path d="M9.5 14C12 9 24 9 26.5 14" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
          <>
            <path d="M12.5 17.8C13.6 16.5 15 16.5 16 17.8" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
            <path d="M20 17.8C21 16.5 22.4 16.5 23.5 17.8" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
          </>,
          <path d="M15.4 22.2C17 23.8 19 23.8 20.6 22.2" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />,
          <>
            <circle cx="27.5" cy="11.5" r="3.4" fill={accent} stroke={ink} strokeWidth="1.6" />
            <circle cx="27.5" cy="11.5" r="1.2" fill="#FFFDF7" />
          </>,
        );
      case 'kid-wonder':
        return renderKidFace(
          <path d="M15 7.5C16.5 4.8 19.8 4.8 20.5 7.8" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
          <>
            <circle cx="14.2" cy="17.2" r="1.7" fill={ink} />
            <circle cx="21.8" cy="17.2" r="1.7" fill={ink} />
            <circle cx="14.7" cy="16.6" r="0.55" fill="#FFF" />
            <circle cx="22.3" cy="16.6" r="0.55" fill="#FFF" />
          </>,
          <ellipse cx="18" cy="23.2" rx="2.1" ry="2.5" fill={cheek} stroke={ink} strokeWidth="1.8" />,
        );
      case 'kid-hoodie':
        return renderKidFace(
          <path
            d="M5.5 22.5C5.5 10.5 10.8 4.5 18 4.5C25.2 4.5 30.5 10.5 30.5 22.5"
            stroke={accent}
            strokeWidth="3.6"
            {...CRAYON_STROKE}
          />,
          <>
            <circle cx="14.5" cy="17.8" r="1.4" fill={ink} />
            <circle cx="21.5" cy="17.8" r="1.4" fill={ink} />
          </>,
          <path d="M15.4 22.2C16.8 23.6 19.2 23.6 20.6 22.2" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />,
        );
      case 'kid-gaptooth':
        return renderKidFace(
          <path d="M10 12.8L12.5 8.5L15.5 11.5L18.5 7.8L21.5 11.5L24.5 8.8L26.2 12.8" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
          <>
            <circle cx="14" cy="17.3" r="1.5" fill={ink} />
            <circle cx="22" cy="17.3" r="1.5" fill={ink} />
          </>,
          <>
            <path d="M13.5 21.6H22.5C21.8 25.4 14.2 25.4 13.5 21.6Z" fill="#FFFDF9" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
            <path d="M18 21.8V24.2" stroke={ink} strokeWidth="1.4" />
          </>,
        );
      case 'kid-bubble':
        return renderKidFace(
          <path d="M9.5 13C12 8.5 24 8.5 26.5 13" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
          <>
            <circle cx="14" cy="17.4" r="1.4" fill={ink} />
            <circle cx="21.6" cy="17.4" r="1.4" fill={ink} />
          </>,
          <circle cx="18.2" cy="22.8" r="1.2" fill={ink} />,
          <circle cx="27.5" cy="23.5" r="4.2" fill={accent} fillOpacity="0.4" stroke={ink} strokeWidth="1.6" />,
        );
      case 'kid-cloudhair':
        return renderKidFace(
          <path
            d="M8 14.5C6.5 11.5 8.5 7.5 12 7.8C13.5 5 18 4.2 21 6.5C24.5 5.5 28.5 8.5 27.5 12.5C28.8 14 28.5 16 27 16.5"
            fill={accent}
            stroke={ink}
            strokeWidth="2"
            {...CRAYON_STROKE}
          />,
          <>
            <circle cx="14.5" cy="18.5" r="1.4" fill={ink} />
            <circle cx="21.5" cy="18.5" r="1.4" fill={ink} />
          </>,
          <path d="M15.2 22.8C16.8 24.4 19.2 24.4 20.8 22.8" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
        );
      case 'kid-crown':
        return renderKidFace(
          <path d="M11.5 10.5L13 5.5L16.2 8.2L18 4.5L19.8 8.2L23 5.5L24.5 10.5Z" fill={accent} stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />,
          <>
            <circle cx="14.2" cy="17.8" r="1.4" fill={ink} />
            <circle cx="21.8" cy="17.8" r="1.4" fill={ink} />
          </>,
          <path d="M15 22.2C16.8 24 19.2 24 21 22.2" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
        );
      case 'kid-shy':
        return renderKidFace(
          <path d="M9.5 14C11.5 8.8 24.5 8.8 26.5 14" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
          <>
            <circle cx="14.2" cy="18" r="1.4" fill={ink} />
            <circle cx="21.8" cy="18" r="1.4" fill={ink} />
          </>,
          <path d="M16.5 22.4C17.4 23.1 18.6 23.1 19.5 22.4" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />,
          <path d="M10.5 25.5C12.2 23.5 14 23.8 14.2 26M25.5 25.5C23.8 23.5 22 23.8 21.8 26" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />,
        );
      case 'kid-beret':
        return renderKidFace(
          <>
            <ellipse cx="18.5" cy="9.5" rx="10" ry="4.4" transform="rotate(-10 18.5 9.5)" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M18 4.8L18.8 6.4" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </>,
          <>
            <circle cx="14.2" cy="18.2" r="1.4" fill={ink} />
            <circle cx="21.8" cy="18.2" r="1.4" fill={ink} />
          </>,
          <path d="M15.4 22.6C17 24 19 24 20.6 22.6" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />,
        );
      case 'kid-heartcheek':
        return renderKidFace(
          <path d="M10 13.5C12.5 8.5 23.5 8.5 26 13.5" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
          <>
            <path d="M12.6 17.6C13.6 16.4 15 16.4 16 17.6" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
            <path d="M20 17.6C21 16.4 22.4 16.4 23.4 17.6" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
          </>,
          <path d="M15.2 22.3C16.8 24.2 19.2 24.2 20.8 22.3" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />,
          <path d="M27.5 11.5C27.5 10.2 29.2 9.8 29.8 11C30.4 9.8 32.1 10.2 32.1 11.5C32.1 13.2 29.8 14.8 29.8 14.8C29.8 14.8 27.5 13.2 27.5 11.5Z" fill={cheek} stroke={ink} strokeWidth="1.3" />,
        );

      /* ==================== 5. OCEAN (10) ==================== */
      case 'wave':
        return (
          <svg {...common}>
            <path
              d="M5.5 22C9 15 13 13 17.5 15.5C20 17 20.5 20.5 18 21.5C16.5 22 15.5 20.8 16.2 19.5M5.5 26.5C10 23.5 14 23.5 18 26.5C22 29.5 26 29.5 30.5 26.5"
              stroke={ink}
              strokeWidth="2.1"
              {...CRAYON_STROKE}
            />
            <path d="M6.5 21.5C11 16.5 18 17 24.5 21.5C27 23.2 29 23.2 30.5 22" stroke={accent} strokeWidth="2.6" {...CRAYON_STROKE} />
          </svg>
        );
      case 'shell':
        return (
          <svg {...common}>
            <path
              d="M7.5 22.5C6.5 14.5 11.5 9 18 9C24.5 9 29.5 14.5 28.5 22.5L22.5 27.5H13.5L7.5 22.5Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path d="M18 9.5V27M13 11.5L16 27M23 11.5L20 27" stroke={ink} strokeWidth="1.5" opacity="0.65" {...CRAYON_STROKE} />
          </svg>
        );
      case 'paper-boat':
        return (
          <svg {...common}>
            <path d="M6.5 20.5H29.5L25 27.5H11L6.5 20.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M11 20.5L18 9.5L25 20.5" fill="#FFFDF9" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M18 9.5V20.5" stroke={ink} strokeWidth="1.6" />
          </svg>
        );
      case 'whale':
        return (
          <svg {...common}>
            <path
              d="M7 22.5C7 15.5 12.2 12 18.8 12C23.5 12 26.5 15 26.5 19.5C26.5 23.5 23 26.5 17 26.5H11.5C8.8 26.5 7 24.8 7 22.5Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path d="M26 20.5C28.5 20 30.2 18 31 15.8M26 20.5C28.8 21.5 30.5 23.2 31 24.8" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="13.2" cy="19" r="1.3" fill={ink} />
            <path d="M17.5 11.5V7.5M17.5 8.5C15.8 7 14 7.2 13.5 8.8M17.5 8.5C19.2 7 21 7.2 21.5 8.8" stroke={accent} strokeWidth="1.9" {...CRAYON_STROKE} />
          </svg>
        );
      case 'jellyfish':
        return (
          <svg {...common}>
            <path d="M9.5 19.5A8.5 8.5 0 0 1 26.5 19.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M12.5 20C12 23.5 13.5 26 12.5 29M18 20C18.5 23.5 17 26.5 18 29.5M23.5 20C24 23.5 22.5 26 23.5 29" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
          </svg>
        );
      case 'starfish':
        return (
          <svg {...common}>
            <path
              d="M18 6.5L21 13.8L29 14.5L23 19.6L25 27.5L18 23.2L11 27.5L13 19.6L7 14.5L15 13.8L18 6.5Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <circle cx="18" cy="17.5" r="1.6" fill="#FFFDF9" />
          </svg>
        );
      case 'drift-bottle':
        return (
          <svg {...common}>
            <path d="M15.5 7.5H20.5V11.5L24.5 16.5V27.5A2.5 2.5 0 0 1 22 30H14A2.5 2.5 0 0 1 11.5 27.5V16.5L15.5 11.5V7.5Z" fill={accent} fillOpacity="0.45" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <rect x="15.5" y="5" width="5" height="2.8" rx="1" fill="#D9A066" stroke={ink} strokeWidth="1.5" />
            <path d="M15.5 23L20.5 18.5" stroke="#FFFDF7" strokeWidth="2.5" {...CRAYON_STROKE} />
          </svg>
        );
      case 'bubbles':
        return (
          <svg {...common}>
            <circle cx="14.5" cy="21.5" r="6.5" fill={accent} fillOpacity="0.45" stroke={ink} strokeWidth="1.9" />
            <circle cx="24" cy="13.5" r="4.5" fill={accent} fillOpacity="0.6" stroke={ink} strokeWidth="1.8" />
            <circle cx="25.5" cy="24.5" r="2.6" fill="#FFFDF9" stroke={ink} strokeWidth="1.6" />
            <path d="M12.2 19.2A3 3 0 0 1 14.5 17.5" stroke="#FFFDF9" strokeWidth="1.8" {...CRAYON_STROKE} />
          </svg>
        );
      case 'lighthouse':
        return (
          <svg {...common}>
            <path d="M14 29L15.5 13H20.5L22 29H14Z" fill="#FFFDF9" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M15 18H21M14.5 23.5H21.5" stroke={accent} strokeWidth="2.6" />
            <path d="M15 13L18 8L21 13Z" fill={accent} stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
            <path d="M23.5 11.5L28.5 9.5M23.5 13.5L28.5 15" stroke={accent} strokeWidth="1.9" {...CRAYON_STROKE} />
          </svg>
        );
      case 'coral':
        return (
          <svg {...common}>
            <path d="M18 29.5V14M18 22L11.5 15.5M18 19L24.5 13M13.5 17.5V11M22 15.5V9.5" stroke={accent} strokeWidth="3.2" {...CRAYON_STROKE} />
            <path d="M18 29.5V14M18 22L11.5 15.5M18 19L24.5 13" stroke={ink} strokeWidth="1.4" opacity="0.65" {...CRAYON_STROKE} />
          </svg>
        );

      /* ==================== 6. CREATURES (10) ==================== */
      case 'cat-paw':
        return (
          <svg {...common}>
            <ellipse cx="18" cy="22.5" rx="6.2" ry="5" fill={accent} stroke={ink} strokeWidth="2" />
            <circle cx="10.5" cy="15.5" r="2.6" fill={cheek} stroke={ink} strokeWidth="1.8" />
            <circle cx="15.5" cy="11.5" r="2.6" fill={cheek} stroke={ink} strokeWidth="1.8" />
            <circle cx="21" cy="11.5" r="2.6" fill={cheek} stroke={ink} strokeWidth="1.8" />
            <circle cx="25.5" cy="15.5" r="2.6" fill={cheek} stroke={ink} strokeWidth="1.8" />
          </svg>
        );
      case 'kitten':
        return (
          <svg {...common}>
            <path d="M9.5 14L10.5 7.5L15 11.5H21L25.5 7.5L26.5 14C28.5 16.5 28.5 26 18 26.5C7.5 26 7.5 16.5 9.5 14Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="14.5" cy="18.2" r="1.3" fill={ink} />
            <circle cx="21.5" cy="18.2" r="1.3" fill={ink} />
            <path d="M16.2 21C17 22 18 21.6 18 20.8C18 21.6 19 22 19.8 21" stroke={ink} strokeWidth="1.6" {...CRAYON_STROKE} />
            <path d="M6.5 19.5H10M6.5 22H10M26 19.5H29.5M26 22H29.5" stroke={ink} strokeWidth="1.5" {...CRAYON_STROKE} />
          </svg>
        );
      case 'bird':
        return (
          <svg {...common}>
            <path d="M9 21.5C9 14.5 14 11 20 11C24.5 11 27.5 14.2 27.5 18.5C27.5 23.5 23 26.5 17 26.5H11C8 26.5 6.5 24 9 21.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M27.5 16.5L31 18L27.5 19.5" fill="#F59E0B" stroke={ink} strokeWidth="1.7" {...CRAYON_STROKE} />
            <circle cx="22.5" cy="16.2" r="1.3" fill={ink} />
            <path d="M14 20.5C16.5 19 19 20 19.5 22" stroke={ink} strokeWidth="1.7" {...CRAYON_STROKE} />
          </svg>
        );
      case 'butterfly':
        return (
          <svg {...common}>
            <path d="M18 17C12 9 6 11.5 8 18C9.5 21 14 20 18 18.5Z" fill={accent} stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
            <path d="M18 17C24 9 30 11.5 28 18C26.5 21 22 20 18 18.5Z" fill={accent} stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
            <path d="M18 19C12.5 20.5 10 26.5 14.5 27.5C17 28 18 24 18 19Z" fill={cheek} stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
            <path d="M18 19C23.5 20.5 26 26.5 21.5 27.5C19 28 18 24 18 19Z" fill={cheek} stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
            <path d="M18 12V25M18 12L15.5 8.5M18 12L20.5 8.5" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
          </svg>
        );
      case 'bunny':
        return (
          <svg {...common}>
            <path d="M13 15V7.5A2.5 2.5 0 0 1 17 7.5V14M19 14V7.5A2.5 2.5 0 0 1 23 7.5V15" fill="#FFFDF9" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="18" cy="21.5" r="7.5" fill="#FFFDF9" stroke={ink} strokeWidth="2" />
            <circle cx="15.2" cy="20.8" r="1.2" fill={ink} />
            <circle cx="20.8" cy="20.8" r="1.2" fill={ink} />
            <circle cx="12.8" cy="22.8" r="1.5" fill={cheek} />
            <circle cx="23.2" cy="22.8" r="1.5" fill={cheek} />
            <path d="M17.2 22.8L18 23.6L18.8 22.8" stroke={ink} strokeWidth="1.5" {...CRAYON_STROKE} />
          </svg>
        );
      case 'snail':
        return (
          <svg {...common}>
            <path d="M7.5 25.5H27C28.5 25.5 29.5 24.3 29.5 22.8C29.5 21 28 20 26 20H24" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="16.5" cy="18.5" r="7" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M16.5 18.5C16.5 16.5 19.5 16.5 19.5 18.5C19.5 21.5 14 21.5 14 18C14 14.5 18.5 13.5 20.5 15.5" stroke={ink} strokeWidth="1.6" {...CRAYON_STROKE} />
            <path d="M27.5 20L29.5 15.5M25.5 20L26.5 15.5" stroke={ink} strokeWidth="1.7" {...CRAYON_STROKE} />
          </svg>
        );
      case 'fox':
        return (
          <svg {...common}>
            <path d="M8.5 11.5L14 14H22L27.5 11.5L26 21.5L18 27.5L10 21.5L8.5 11.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M10.5 21.5L18 27.5L25.5 21.5L21 20L18 22.5L15 20L10.5 21.5Z" fill="#FFFDF9" />
            <circle cx="14.5" cy="18.5" r="1.2" fill={ink} />
            <circle cx="21.5" cy="18.5" r="1.2" fill={ink} />
            <circle cx="18" cy="24.5" r="1.4" fill={ink} />
          </svg>
        );
      case 'duckling':
        return (
          <svg {...common}>
            <circle cx="19" cy="13.5" r="5" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M10 21.5C10 18.2 13 17 17.5 17H22.5C25.5 17 27.5 19.5 27 22.5C26.5 25.8 23.5 27.5 18.5 27.5C13 27.5 10 25 10 21.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M24 13.5L28 14.5L24 16" fill="#FF8C42" stroke={ink} strokeWidth="1.6" {...CRAYON_STROKE} />
            <circle cx="20.5" cy="13" r="1.1" fill={ink} />
          </svg>
        );
      case 'sheep':
        return (
          <svg {...common}>
            <path
              d="M11 24.5C8 24.5 6.5 21.5 8 19C6.8 16.5 8.5 13 11.8 13C13 10 17 9 19.8 11C22.8 9.8 26.5 11.8 26.2 15C28.8 16 29.2 19.5 27 21.5C27.5 23.5 25.5 25.5 23 25H11Z"
              fill="#FFFDF9"
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <ellipse cx="24" cy="18.5" rx="4.2" ry="3.4" fill={accent} stroke={ink} strokeWidth="1.8" />
            <circle cx="25" cy="18" r="1" fill={ink} />
            <path d="M13 25V29M21 25V29" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
      case 'firefly':
        return (
          <svg {...common}>
            <circle cx="18" cy="23.5" r="5" fill={accent} opacity="0.55" />
            <ellipse cx="18" cy="19.5" rx="4" ry="6.2" fill={accent} stroke={ink} strokeWidth="1.9" />
            <path d="M14.5 16.5C9.5 13 7.5 16.5 11.5 19.5M21.5 16.5C26.5 13 28.5 16.5 24.5 19.5" fill="#FFFDF9" stroke={ink} strokeWidth="1.7" {...CRAYON_STROKE} />
            <path d="M16 13.5L14 10M20 13.5L22 10" stroke={ink} strokeWidth="1.6" {...CRAYON_STROKE} />
          </svg>
        );

      /* ==================== 7. EARTH (10) ==================== */
      case 'mountain':
        return (
          <svg {...common}>
            <path d="M5.5 27.5L15 11L21.5 21.5L25 16L30.5 27.5H5.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M12.2 16L15 17.8L17.8 15.8" stroke="#FFFDF9" strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
      case 'hills':
        return (
          <svg {...common}>
            <path d="M5.5 27.5C9 18 17 17.5 23 27.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M15.5 27.5C19.5 19.5 26 19.5 30.5 27.5Z" fill={cheek} fillOpacity="0.65" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="24" cy="12" r="3" fill="#FFD166" stroke={ink} strokeWidth="1.6" />
          </svg>
        );
      case 'pebbles':
        return (
          <svg {...common}>
            <ellipse cx="18" cy="25.5" rx="9.5" ry="3.8" fill={accent} stroke={ink} strokeWidth="2" />
            <ellipse cx="17.5" cy="18.8" rx="6.8" ry="3.2" fill="#FFFDF9" stroke={ink} strokeWidth="2" />
            <ellipse cx="18.5" cy="13" rx="4.2" ry="2.5" fill={cheek} stroke={ink} strokeWidth="1.9" />
          </svg>
        );
      case 'tent':
        return (
          <svg {...common}>
            <path d="M6.5 27.5L18 9.5L29.5 27.5H6.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M14.5 27.5L18 19.5L21.5 27.5" fill="#FFFDF9" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
            <path d="M16 7.5L18 9.5L20 7.5" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
          </svg>
        );
      case 'wood-ring':
        return (
          <svg {...common}>
            <circle cx="18" cy="18" r="10.5" fill={accent} stroke={ink} strokeWidth="2" />
            <circle cx="18" cy="18" r="6.8" stroke={ink} strokeWidth="1.5" strokeDasharray="4 2" />
            <circle cx="18" cy="18" r="3.2" stroke={ink} strokeWidth="1.5" />
          </svg>
        );
      case 'wheat':
        return (
          <svg {...common}>
            <path d="M18 30V8" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M18 13C14 12.5 12.5 10 13.5 8.5C15.8 9 17.5 10.8 18 13Z" fill={accent} stroke={ink} strokeWidth="1.6" />
            <path d="M18 13C22 12.5 23.5 10 22.5 8.5C20.2 9 18.5 10.8 18 13Z" fill={accent} stroke={ink} strokeWidth="1.6" />
            <path d="M18 19C14 18.5 12.5 16 13.5 14.5C15.8 15 17.5 16.8 18 19Z" fill={accent} stroke={ink} strokeWidth="1.6" />
            <path d="M18 19C22 18.5 23.5 16 22.5 14.5C20.2 15 18.5 16.8 18 19Z" fill={accent} stroke={ink} strokeWidth="1.6" />
          </svg>
        );
      case 'acorn':
        return (
          <svg {...common}>
            <path d="M10.5 15.5C10.5 22.5 14 27 18 28.5C22 27 25.5 22.5 25.5 15.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M9 15.5C9 11 13 9 18 9C23 9 27 11 27 15.5H9Z" fill="#9C6B4B" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M18 9V6" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
      case 'terrace':
        return (
          <svg {...common}>
            <path d="M6.5 16.5C12 13 24 13 29.5 16.5" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M6.5 21.5C12 18 24 18 29.5 21.5" stroke={accent} strokeWidth="2.8" {...CRAYON_STROKE} />
            <path d="M6.5 26.5C12 23 24 23 29.5 26.5" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
      case 'compass':
        return (
          <svg {...common}>
            <circle cx="18" cy="18" r="10" fill="#FFFDF9" stroke={ink} strokeWidth="2" />
            <path d="M22.5 13.5L19.5 19.5L13.5 22.5L16.5 16.5L22.5 13.5Z" fill={accent} stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
          </svg>
        );
      case 'footpath':
        return (
          <svg {...common}>
            <path d="M13 29C12 23 22 21 21 15.5C20.5 12 16 10 15 7.5" stroke={ink} strokeWidth="2" strokeDasharray="3.5 2.5" {...CRAYON_STROKE} />
            <circle cx="15" cy="7.5" r="2.6" fill={accent} stroke={ink} strokeWidth="1.7" />
          </svg>
        );

      /* ==================== 8. HEALING (10) ==================== */
      case 'teacup':
        return (
          <svg {...common}>
            <path d="M9 16H24V22.5A6.5 6.5 0 0 1 17.5 29H15.5A6.5 6.5 0 0 1 9 22.5V16Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M24 18H26.5A2.5 2.5 0 0 1 26.5 23H24" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M13.5 12C13 10.5 14.5 9.5 14 8M18.5 12C18 10.5 19.5 9.5 19 8" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
          </svg>
        );
      case 'cloud-smile':
        return (
          <svg {...common}>
            <path
              d="M10.5 25.5H26C28.5 25.5 30 23.6 30 21.3C30 19.1 28.2 17.4 26 17.3C25.3 14.1 22.5 12 19.2 12C15.9 12 13.3 14.3 13 17.4C10.5 17.5 8.5 19.4 8.5 21.7C8.5 23.9 9.2 25.5 10.5 25.5Z"
              fill="#FFFDF9"
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <circle cx="16.2" cy="20.2" r="1.1" fill={ink} />
            <circle cx="21.8" cy="20.2" r="1.1" fill={ink} />
            <path d="M17.6 22.3C18.4 23 19.6 23 20.4 22.3" stroke={ink} strokeWidth="1.5" {...CRAYON_STROKE} />
          </svg>
        );
      case 'paper-plane':
        return (
          <svg {...common}>
            <path d="M6.5 17.5L29 8.5L22.5 27.5L16.5 21.5L6.5 17.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M29 8.5L16.5 21.5V26.5L19.5 23.5" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
          </svg>
        );
      case 'bandaid':
        return (
          <svg {...common}>
            <rect
              x="7.5"
              y="13"
              width="21"
              height="10"
              rx="5"
              transform="rotate(-24 18 18)"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
            />
            <path d="M15.8 18.2C15.8 17 17.3 16.5 18 17.6C18.7 16.5 20.2 17 20.2 18.2C20.2 19.8 18 21.2 18 21.2C18 21.2 15.8 19.8 15.8 18.2Z" fill={cheek} stroke={ink} strokeWidth="1.3" />
          </svg>
        );
      case 'origami':
        return (
          <svg {...common}>
            <path d="M7 22L16.5 16L22 8.5L25 18L29.5 19.5L22.5 26H12L7 22Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M16.5 16L22.5 26M16.5 16L25 18" stroke={ink} strokeWidth="1.5" {...CRAYON_STROKE} />
          </svg>
        );
      case 'envelope':
        return (
          <svg {...common}>
            <rect x="6.5" y="10.5" width="23" height="15.5" rx="3" fill="#FFFDF9" stroke={ink} strokeWidth="2" />
            <path d="M7.5 12L18 19.5L28.5 12" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
            <circle cx="18" cy="19.5" r="2.6" fill={cheek} stroke={ink} strokeWidth="1.4" />
          </svg>
        );
      case 'windchime':
        return (
          <svg {...common}>
            <path d="M11.5 17A6.5 6.5 0 0 1 24.5 17Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M18 7V10.5M18 17V24" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
            <rect x="15.5" y="23.5" width="5" height="7" rx="1.2" fill="#FFFDF9" stroke={ink} strokeWidth="1.7" />
          </svg>
        );
      case 'candle':
        return (
          <svg {...common}>
            <rect x="13" y="16" width="10" height="13" rx="2.5" fill="#FFFDF9" stroke={ink} strokeWidth="2" />
            <path d="M18 7C18 7 21.5 10.8 21.5 13A3.5 3.5 0 0 1 14.5 13C14.5 10.8 18 7 18 7Z" fill={accent} stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
          </svg>
        );
      case 'yarn':
        return (
          <svg {...common}>
            <circle cx="18" cy="18" r="9.2" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M11 14C15 12 22 14 25.5 18M10 20C14 18 20 20 24.5 23.5M15 9.5C14 15 16 21 20 26.5" stroke={ink} strokeWidth="1.5" {...CRAYON_STROKE} />
          </svg>
        );
      case 'pillow':
        return (
          <svg {...common}>
            <path d="M9 11.5C14 13 22 13 27 11.5C25.8 16 25.8 20 27 24.5C22 23 14 23 9 24.5C10.2 20 10.2 16 9 11.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="18" cy="18" r="1.4" fill={ink} opacity="0.5" />
          </svg>
        );

      /* ==================== 9. LOVELY THINGS (10) ==================== */
      case 'ribbon':
        return (
          <svg {...common}>
            <path d="M18 16.5C13 10.5 7 11.5 7.5 16.5C8 21 13.5 20.5 18 16.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M18 16.5C23 10.5 29 11.5 28.5 16.5C28 21 22.5 20.5 18 16.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M16.5 18.5L12.5 27.5M19.5 18.5L23.5 27.5" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="18" cy="16.5" r="2.4" fill="#FFFDF9" stroke={ink} strokeWidth="1.8" />
          </svg>
        );
      case 'heart-warm':
        return (
          <svg {...common}>
            <path
              d="M18 28.5C18 28.5 7.5 21.8 7.5 14.5C7.5 10.5 10.5 8 13.8 8C16 8 17.3 9.3 18 10.8C18.7 9.3 20 8 22.2 8C25.5 8 28.5 10.5 28.5 14.5C28.5 21.8 18 28.5 18 28.5Z"
              fill={accent}
              stroke={ink}
              strokeWidth="2"
              {...CRAYON_STROKE}
            />
            <path d="M12 13.2A2.5 2.5 0 0 1 14 11.5" stroke="#FFFDF9" strokeWidth="1.9" {...CRAYON_STROKE} />
          </svg>
        );
      case 'balloon':
        return (
          <svg {...common}>
            <ellipse cx="18" cy="14.5" rx="7.8" ry="9" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M18 23.5C17 26.5 19.5 28.5 17.5 31" stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
            <path d="M14.2 11.5A3.5 3.5 0 0 1 16.5 9.2" stroke="#FFFDF9" strokeWidth="1.9" {...CRAYON_STROKE} />
          </svg>
        );
      case 'bell':
        return (
          <svg {...common}>
            <path d="M18 7.5V9.5M10.5 23.5H25.5L23.5 20V16A5.5 5.5 0 0 0 12.5 16V20L10.5 23.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="18" cy="26.5" r="2.2" fill={ink} />
          </svg>
        );
      case 'lollipop':
        return (
          <svg {...common}>
            <circle cx="18" cy="14.5" r="7.5" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M18 14.5C18 12.5 21 12.5 21 14.5C21 17.5 15 17.5 15 14C15 10.5 20 9.5 22 11.5" stroke="#FFFDF9" strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M18 22V30.5" stroke={ink} strokeWidth="2.1" {...CRAYON_STROKE} />
          </svg>
        );
      case 'gift':
        return (
          <svg {...common}>
            <rect x="8.5" y="14.5" width="19" height="14" rx="2.5" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M18 14.5V28.5M8.5 19.5H27.5" stroke="#FFFDF9" strokeWidth="2.4" />
            <path d="M18 14.5C15 10 11 10.5 12 13.5C12.8 14.5 15.5 14.5 18 14.5ZM18 14.5C21 10 25 10.5 24 13.5C23.2 14.5 20.5 14.5 18 14.5Z" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
          </svg>
        );
      case 'prism':
        return (
          <svg {...common}>
            <path d="M18 6.5L27.5 18L18 29.5L8.5 18L18 6.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M18 6.5L21 18L18 29.5" stroke="#FFFDF9" strokeWidth="1.8" opacity="0.75" {...CRAYON_STROKE} />
          </svg>
        );
      case 'key-charm':
        return (
          <svg {...common}>
            <circle cx="13.5" cy="18" r="5" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M18.5 18H29M25 18V22M28.5 18V21" stroke={ink} strokeWidth="2.1" {...CRAYON_STROKE} />
          </svg>
        );
      case 'music-note':
        return (
          <svg {...common}>
            <path d="M14.5 24V11.5L26 9V21.5" stroke={ink} strokeWidth="2.1" {...CRAYON_STROKE} />
            <circle cx="12" cy="24.5" r="3" fill={accent} stroke={ink} strokeWidth="1.9" />
            <circle cx="23.5" cy="22" r="3" fill={accent} stroke={ink} strokeWidth="1.9" />
          </svg>
        );
      case 'feather':
        return (
          <svg {...common}>
            <path d="M27.5 8.5C19 8.5 12.5 14 10.5 25.5C18 25 25.5 18.5 27.5 8.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M8.5 28L23 13" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
          </svg>
        );

      /* ==================== 10. CARTOON PLAYFUL (10) ==================== */
      case 'spark-bolt':
        return (
          <svg {...common}>
            <path d="M20 6.5L10.5 19.5H17.5L16 29.5L25.5 16.5H18.5L20 6.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
      case 'smiley-stamp':
        return (
          <svg {...common}>
            <circle cx="18" cy="18" r="10.2" fill={accent} stroke={ink} strokeWidth="2.1" />
            <circle cx="14.5" cy="16" r="1.4" fill={ink} />
            <circle cx="21.5" cy="16" r="1.4" fill={ink} />
            <path d="M13.5 20.5C15.2 23.5 20.8 23.5 22.5 20.5" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
      case 'magic-wand':
        return (
          <svg {...common}>
            <path d="M8 28L19.5 16.5" stroke={ink} strokeWidth="2.4" {...CRAYON_STROKE} />
            <path d="M22.5 7L24 11.5L28.5 13L24 14.5L22.5 19L21 14.5L16.5 13L21 11.5L22.5 7Z" fill={accent} stroke={ink} strokeWidth="1.8" {...CRAYON_STROKE} />
          </svg>
        );
      case 'crown-mini':
        return (
          <svg {...common}>
            <path d="M8 25L9.5 12L15 16.5L18 10L21 16.5L26.5 12L28 25H8Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
      case 'speech-heart':
        return (
          <svg {...common}>
            <path d="M7.5 16.5C7.5 11.5 12.2 8 18 8C23.8 8 28.5 11.5 28.5 16.5C28.5 21.5 23.8 25 18 25C16.2 25 14.5 24.6 13 24L8.5 26.5L9.8 21.8C8.3 20.3 7.5 18.5 7.5 16.5Z" fill="#FFFDF9" stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <path d="M15.2 15.8C15.2 14.3 17 13.8 18 15.2C19 13.8 20.8 14.3 20.8 15.8C20.8 17.8 18 19.6 18 19.6C18 19.6 15.2 17.8 15.2 15.8Z" fill={accent} stroke={ink} strokeWidth="1.3" />
          </svg>
        );
      case 'confetti':
        return (
          <svg {...common}>
            <path d="M9 27L14 13L23 22L9 27Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="23.5" cy="11" r="2" fill={cheek} />
            <path d="M19 8L20.5 11M27 15.5L29.5 16.5M26 11L28.5 9" stroke={ink} strokeWidth="1.9" {...CRAYON_STROKE} />
          </svg>
        );
      case 'marshmallow':
        return (
          <svg {...common}>
            <rect x="9.5" y="10" width="17" height="16" rx="5.5" fill="#FFFDF9" stroke={ink} strokeWidth="2" />
            <circle cx="15" cy="17.5" r="1.3" fill={ink} />
            <circle cx="21" cy="17.5" r="1.3" fill={ink} />
            <ellipse cx="12.5" cy="19.8" rx="1.6" ry="1" fill={cheek} />
            <ellipse cx="23.5" cy="19.8" rx="1.6" ry="1" fill={cheek} />
            <path d="M16.5 20C17.3 21 18.7 21 19.5 20" stroke={ink} strokeWidth="1.6" {...CRAYON_STROKE} />
          </svg>
        );
      case 'ticket-star':
        return (
          <svg {...common}>
            <path d="M7 12H29V15.5A2.5 2.5 0 0 0 29 20.5V24H7V20.5A2.5 2.5 0 0 0 7 15.5V12Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
            <circle cx="18" cy="18" r="2.5" fill="#FFFDF9" stroke={ink} strokeWidth="1.6" />
          </svg>
        );
      case 'clover-pop':
        return (
          <svg {...common}>
            <rect x="9" y="9" width="18" height="18" rx="6" fill={accent} stroke={ink} strokeWidth="2" />
            <path d="M18 13V23M13 18H23" stroke="#FFFDF9" strokeWidth="2.4" {...CRAYON_STROKE} />
          </svg>
        );
      case 'flag-happy':
      default:
        return (
          <svg {...common}>
            <path d="M11 29V8.5" stroke={ink} strokeWidth="2.2" {...CRAYON_STROKE} />
            <path d="M11 9.5L27 14L11 19.5Z" fill={accent} stroke={ink} strokeWidth="2" {...CRAYON_STROKE} />
          </svg>
        );
    }
  },
);

WishIcon.displayName = 'WishIcon';
