import React, { useId } from 'react';
import type { MimeticFinish, MimeticSilhouette, PaletteSpec } from '../types/button';

export interface SilhouetteMeta {
  label: string;
  width: number;
  height: number;
  /** CSS top/left percentage for optical center of the text inside the shape */
  textTop: string;
  textLeft?: string;
  /** If true, place text gently in lower caption pill/area because the upper face occupies center */
  faceCenter?: boolean;
}

export const MIMETIC_SILHOUETTE_META: Record<MimeticSilhouette, SilhouetteMeta> = {
  sun: { label: '大太阳形', width: 118, height: 118, textTop: '50%' },
  suncloud: { label: '晴天云朵形', width: 146, height: 100, textTop: '62%' },
  'rainbow-arc': { label: '彩虹拱桥形', width: 148, height: 96, textTop: '66%' },
  leaf: { label: '嫩绿树叶形', width: 142, height: 96, textTop: '52%' },
  flower: { label: '六瓣小花形', width: 118, height: 118, textTop: '50%' },
  clover: { label: '四叶幸运草形', width: 118, height: 118, textTop: '54%' },
  star: { label: '胖五角星形', width: 126, height: 120, textTop: '56%' },
  moon: { label: '弯弯月亮形', width: 122, height: 118, textTop: '54%', textLeft: '42%' },
  saturn: { label: '土星星球形', width: 152, height: 100, textTop: '44%' },
  'kid-curly': { label: '蜡笔卷毛娃形', width: 116, height: 122, textTop: '84%', faceCenter: true },
  'kid-pigtails': { label: '蜡笔双马尾形', width: 132, height: 118, textTop: '84%', faceCenter: true },
  'kid-sprout': { label: '发芽小娃娃形', width: 116, height: 126, textTop: '84%', faceCenter: true },
  shell: { label: '扇贝贝壳形', width: 130, height: 108, textTop: '54%' },
  whale: { label: '喷水小鲸鱼形', width: 152, height: 102, textTop: '62%', textLeft: '44%' },
  boat: { label: '折纸小帆船形', width: 146, height: 104, textTop: '72%' },
  cat: { label: '软萌小猫头形', width: 120, height: 114, textTop: '62%' },
  bunny: { label: '长耳小兔头形', width: 112, height: 126, textTop: '67%' },
  butterfly: { label: '展翅蝴蝶形', width: 146, height: 106, textTop: '50%' },
  mountain: { label: '雪顶小山峰形', width: 148, height: 100, textTop: '68%' },
  acorn: { label: '胖胖小橡果形', width: 112, height: 118, textTop: '63%' },
  mushroom: { label: '森林小蘑菇形', width: 128, height: 116, textTop: '43%' },
  cloud: { label: '棉花糖白云形', width: 148, height: 96, textTop: '58%' },
  teacup: { label: '暖手小茶杯形', width: 138, height: 106, textTop: '62%', textLeft: '44%' },
  house: { label: '温暖小房子形', width: 128, height: 116, textTop: '64%' },
  heart: { label: '软乎乎爱心形', width: 124, height: 114, textTop: '48%' },
  balloon: { label: '飘飘气球形', width: 110, height: 126, textTop: '44%' },
  candy: { label: '糖纸小糖果形', width: 154, height: 86, textTop: '50%' },
  starburst: { label: '漫画星爆形', width: 132, height: 118, textTop: '50%' },
  crown: { label: '迷你小皇冠形', width: 138, height: 102, textTop: '65%' },
  speech: { label: '圆云泡泡形', width: 144, height: 102, textTop: '46%' },
};

interface MimeticSilhouetteSvgProps {
  silhouette: MimeticSilhouette;
  finish: MimeticFinish;
  palette: PaletteSpec;
}

const STROKE_CAPS = {
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

/**
 * Renders 30 unmistakable, hand-crafted biomorphic/mimetic button silhouettes.
 * Each silhouette adapts cleanly to 6 surface finishes (cartoon-bold, crayon-sketch,
 * clay-soft, kawaii-face, watercolor-wash, sticker-cut).
 */
export const MimeticSilhouetteSvg: React.FC<MimeticSilhouetteSvgProps> = React.memo(
  ({ silhouette, finish, palette }) => {
    const uid = useId().replace(/:/g, '');
    const gradId = `g-${uid}`;
    const meta = MIMETIC_SILHOUETTE_META[silhouette];
    const { bg, bg2, ink, accent, border, cheek = '#FF9AA8' } = palette;

    const isSticker = finish === 'sticker-cut';
    const isCrayon = finish === 'crayon-sketch';
    const isClay = finish === 'clay-soft';
    const isWatercolor = finish === 'watercolor-wash';
    const isKawaii = finish === 'kawaii-face';

    const fillRef = isWatercolor || isClay ? `url(#${gradId})` : bg;
    const strokeColor = isSticker ? border : border;
    const strokeW = isCrayon ? 2.6 : isSticker ? 2.2 : isWatercolor ? 1.8 : 2.5;

    const renderPrimaryBody = (pathEl: React.ReactNode, details?: React.ReactNode) => (
      <>
        <defs>
          {isWatercolor ? (
            <radialGradient id={gradId} cx="32%" cy="28%" r="78%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="45%" stopColor={bg} />
              <stop offset="100%" stopColor={bg2} />
            </radialGradient>
          ) : (
            <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
              <stop offset="28%" stopColor={bg} />
              <stop offset="100%" stopColor={bg2} />
            </linearGradient>
          )}
        </defs>

        {/* Die-cut white sticker halo layer */}
        {isSticker && (
          <g className="wb-sticker-halo" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="11" {...STROKE_CAPS}>
            {pathEl}
          </g>
        )}

        {/* Main silhouette fill & stroke */}
        <g
          fill={fillRef}
          stroke={strokeColor}
          strokeWidth={strokeW}
          strokeDasharray={isCrayon ? undefined : undefined}
          {...STROKE_CAPS}
        >
          {pathEl}
        </g>

        {/* Second loose hand-drawn wax-crayon contour */}
        {isCrayon && (
          <g
            fill="none"
            stroke={accent}
            strokeWidth="1.5"
            strokeDasharray="6 4"
            opacity="0.7"
            transform="translate(1.4, -1.2)"
            {...STROKE_CAPS}
          >
            {pathEl}
          </g>
        )}

        {/* Subtle shape-specific details */}
        {details}

        {/* Optional cute kawaii eyes + blush on non-kid shapes */}
        {isKawaii && !meta.faceCenter && (
          <g aria-hidden="true">
            <circle cx={meta.width * 0.38} cy={meta.height * 0.34} r="2.1" fill={ink} />
            <circle cx={meta.width * 0.62} cy={meta.height * 0.34} r="2.1" fill={ink} />
            <ellipse cx={meta.width * 0.32} cy={meta.height * 0.4} rx="3.4" ry="2" fill={cheek} opacity="0.7" />
            <ellipse cx={meta.width * 0.68} cy={meta.height * 0.4} rx="3.4" ry="2" fill={cheek} opacity="0.7" />
            <path
              d={`M ${meta.width * 0.46} ${meta.height * 0.37} Q ${meta.width * 0.5} ${meta.height * 0.42} ${meta.width * 0.54} ${meta.height * 0.37}`}
              fill="none"
              stroke={ink}
              strokeWidth="1.8"
              {...STROKE_CAPS}
            />
          </g>
        )}
      </>
    );

    const renderShape = () => {
      switch (silhouette) {
        /* 1. SUN — symmetric 12-lobe plump circular sun centered at (59, 59) */
        case 'sun': {
          const cleanSun = (
            <path d="M59 8 C64 8 66 18 71 20 C76 22 85 15 89 19 C93 23 86 32 88 37 C90 42 100 44 100 49 C100 54 110 54 110 59 C110 64 100 64 100 69 C100 74 90 76 88 81 C86 86 93 95 89 99 C85 103 76 96 71 98 C66 100 64 110 59 110 C54 110 52 100 47 98 C42 96 33 103 29 99 C25 95 32 86 30 81 C28 76 18 74 18 69 C18 64 8 64 8 59 C8 54 18 54 18 49 C18 44 28 42 30 37 C32 32 25 23 29 19 C33 15 42 22 47 20 C52 18 54 8 59 8 Z" />
          );
          return renderPrimaryBody(
            cleanSun,
            <circle cx="59" cy="59" r="32" fill={bg2} fillOpacity="0.42" stroke={accent} strokeWidth="1.4" strokeDasharray="4 4" />,
          );
        }

        /* 2. SUN + CLOUD */
        case 'suncloud':
          return renderPrimaryBody(
            <path d="M40 84 H112 C127 84 138 74 138 61 C138 49 129 40 117 39 C114 25 101 16 86 16 C72 16 61 24 57 35 C52 33 46 33 40 36 C26 37 14 48 14 61 C14 74 25 84 40 84 Z" />,
            <>
              <circle cx="38" cy="30" r="16" fill={accent} stroke={border} strokeWidth="2.2" />
              <path d="M38 7 V11 M19 20 L22 23 M57 20 L54 23 M15 34 H19" stroke={border} strokeWidth="2.2" {...STROKE_CAPS} />
            </>,
          );

        /* 3. RAINBOW ARCH */
        case 'rainbow-arc':
          return renderPrimaryBody(
            <path d="M18 82 C12 82 8 77 8 71 C8 66 11 62 15 61 C17 31 43 10 74 10 C105 10 131 31 133 61 C137 62 140 66 140 71 C140 77 136 82 130 82 Z" />,
            <>
              <path d="M26 62 A48 48 0 0 1 122 62" fill="none" stroke={accent} strokeWidth="6" opacity="0.6" {...STROKE_CAPS} />
              <path d="M36 62 A38 38 0 0 1 112 62" fill="none" stroke={cheek} strokeWidth="5" opacity="0.55" {...STROKE_CAPS} />
              <circle cx="23" cy="72" r="9" fill="#FFFDF9" stroke={border} strokeWidth="1.8" />
              <circle cx="125" cy="72" r="9" fill="#FFFDF9" stroke={border} strokeWidth="1.8" />
            </>,
          );

        /* 4. BOTANICAL LEAF */
        case 'leaf':
          return renderPrimaryBody(
            <path d="M16 74 C22 30 62 12 126 16 C122 66 86 86 30 80 C23 79 19 77 16 74 Z" />,
            <>
              <path d="M10 82 C36 64 70 46 110 26" fill="none" stroke={border} strokeWidth="2" opacity="0.5" {...STROKE_CAPS} />
              <path d="M48 61 L50 45 M72 49 L86 52" fill="none" stroke={border} strokeWidth="1.5" opacity="0.4" {...STROKE_CAPS} />
            </>,
          );

        /* 5. SIX-PETAL FLOWER */
        case 'flower':
          return renderPrimaryBody(
            <path d="M59 10 C71 10 77 20 75 29 C84 25 97 29 102 39 C107 49 102 60 93 64 C102 68 107 79 102 89 C97 99 84 103 75 99 C77 108 71 114 59 114 C47 114 41 108 43 99 C34 103 21 99 16 89 C11 79 16 68 25 64 C16 60 11 49 16 39 C21 29 34 25 43 29 C41 20 47 10 59 10 Z" />,
            <circle cx="59" cy="61" r="24" fill={bg2} stroke={accent} strokeWidth="1.6" strokeDasharray="3 3" />,
          );

        /* 6. FOUR-LEAF CLOVER — plump overlapping leaves for generous text room */
        case 'clover':
          return renderPrimaryBody(
            <path d="M59 38 C53 20 26 14 16 28 C8 40 16 56 30 60 C16 64 10 82 22 93 C34 103 53 94 59 78 C65 94 84 103 96 93 C108 82 102 64 88 60 C102 56 110 40 102 28 C92 14 65 20 59 38 Z" />,
            <path d="M59 80 C59 95 65 106 74 113" fill="none" stroke={border} strokeWidth="3.2" {...STROKE_CAPS} />,
          );

        /* 7. CHUBBY FIVE-POINT STAR */
        case 'star':
          return renderPrimaryBody(
            <path d="M61 9 C65 9 72 32 76 35 C80 38 106 37 109 42 C112 47 92 62 90 67 C88 72 97 96 92 101 C87 105 66 91 61 91 C56 91 35 105 30 101 C25 96 34 72 32 67 C30 62 10 47 13 42 C16 37 42 38 46 35 C50 32 57 9 61 9 Z" />,
            <path d="M55 24 L59 17 L63 24" fill="none" stroke="#FFFDF9" strokeWidth="2.4" opacity="0.7" {...STROKE_CAPS} />,
          );

        /* 8. COZY CRESCENT MOON */
        case 'moon':
          return renderPrimaryBody(
            <path d="M74 14 C40 12 14 36 14 64 C14 92 40 110 74 106 C92 104 104 94 108 84 C92 86 78 78 74 62 C70 46 78 28 92 20 C86 16 80 14 74 14 Z" />,
            <path
              d="M95 36 L98 44 L106 47 L98 50 L95 58 L92 50 L84 47 L92 44 Z"
              fill={accent}
              stroke={border}
              strokeWidth="1.8"
              {...STROKE_CAPS}
            />,
          );

        /* 9. SATURN PLANET — ring arcs smoothly beneath the label zone */
        case 'saturn':
          return renderPrimaryBody(
            <>
              <ellipse cx="76" cy="56" rx="66" ry="18" transform="rotate(-12 76 56)" fill={bg2} />
              <circle cx="76" cy="50" r="36" />
            </>,
            <>
              <path
                d="M16 70 C40 78 112 64 138 44"
                fill="none"
                stroke={accent}
                strokeWidth="4.2"
                opacity="0.72"
                {...STROKE_CAPS}
              />
              <circle cx="122" cy="20" r="3.5" fill={accent} stroke={border} strokeWidth="1.4" />
            </>,
          );

        /* 10. CRAYON CURLY KID HEAD */
        case 'kid-curly':
          return renderPrimaryBody(
            <path d="M58 14 C72 10 88 18 93 34 C99 42 97 56 92 64 C88 86 76 100 58 100 C40 100 28 86 24 64 C19 56 17 42 23 34 C28 18 44 10 58 14 Z" />,
            <>
              {/* Fluffy curly crayon bangs */}
              <path
                d="M25 40 C26 22 40 15 49 21 C54 14 66 14 71 21 C80 15 92 24 91 40 C82 32 72 34 64 29 C56 35 44 33 25 40 Z"
                fill={accent}
                stroke={border}
                strokeWidth="2.3"
                {...STROKE_CAPS}
              />
              {/* Rosy crayon cheeks */}
              <ellipse cx="38" cy="64" rx="8" ry="5" fill={cheek} opacity="0.72" />
              <ellipse cx="78" cy="64" rx="8" ry="5" fill={cheek} opacity="0.72" />
              <path d="M35 65 L41 62 M75 65 L81 62" stroke={cheek} strokeWidth="1.8" {...STROKE_CAPS} />
              {/* Smiling eyes & mouth */}
              <circle cx="45" cy="54" r="3.2" fill={ink} />
              <circle cx="71" cy="54" r="3.2" fill={ink} />
              <path d="M49 69 C54 76 62 76 67 69" fill="none" stroke={ink} strokeWidth="2.6" {...STROKE_CAPS} />
            </>,
          );

        /* 11. CRAYON PIGTAILS KID HEAD */
        case 'kid-pigtails':
          return renderPrimaryBody(
            <>
              <circle cx="20" cy="46" r="14" fill={accent} />
              <circle cx="112" cy="46" r="14" fill={accent} />
              <path d="M66 16 C88 16 102 32 101 58 C100 84 86 98 66 98 C46 98 32 84 31 58 C30 32 44 16 66 16 Z" />
            </>,
            <>
              <path d="M34 40 C46 25 86 25 98 40" fill="none" stroke={border} strokeWidth="2.4" {...STROKE_CAPS} />
              <ellipse cx="46" cy="64" rx="8" ry="5" fill={cheek} opacity="0.74" />
              <ellipse cx="86" cy="64" rx="8" ry="5" fill={cheek} opacity="0.74" />
              <path d="M48 53 C51 48 57 48 60 53 M72 53 C75 48 81 48 84 53" fill="none" stroke={ink} strokeWidth="2.6" {...STROKE_CAPS} />
              <path d="M58 68 C62 75 70 75 74 68 Z" fill={cheek} stroke={ink} strokeWidth="2.2" {...STROKE_CAPS} />
            </>,
          );

        /* 12. CRAYON SPROUT KID HEAD */
        case 'kid-sprout':
          return renderPrimaryBody(
            <path d="M58 26 C80 26 94 42 93 66 C92 90 78 104 58 104 C38 104 24 90 23 66 C22 42 36 26 58 26 Z" />,
            <>
              <path d="M58 26 V13" stroke="#4D8B55" strokeWidth="2.8" {...STROKE_CAPS} />
              <path d="M58 18 C46 18 40 11 43 6 C51 6 57 11 58 18 Z" fill="#77B96C" stroke={border} strokeWidth="2" {...STROKE_CAPS} />
              <path d="M58 16 C70 16 76 9 73 4 C65 4 59 9 58 16 Z" fill="#77B96C" stroke={border} strokeWidth="2" {...STROKE_CAPS} />
              <ellipse cx="38" cy="70" rx="8" ry="5" fill={cheek} opacity="0.72" />
              <ellipse cx="78" cy="70" rx="8" ry="5" fill={cheek} opacity="0.72" />
              <circle cx="46" cy="60" r="3" fill={ink} />
              <circle cx="70" cy="60" r="3" fill={ink} />
              <path d="M51 74 C55 79 61 79 65 74" fill="none" stroke={ink} strokeWidth="2.5" {...STROKE_CAPS} />
            </>,
          );

        /* 13. SCALLOP SEASHELL */
        case 'shell':
          return renderPrimaryBody(
            <path d="M44 92 L20 68 C10 52 16 28 32 22 C40 14 54 12 65 14 C76 12 90 14 98 22 C114 28 120 52 110 68 L86 92 C76 96 54 96 44 92 Z" />,
            <path d="M65 18 V86 M42 24 L56 86 M88 24 L74 86" fill="none" stroke={border} strokeWidth="1.6" opacity="0.32" {...STROKE_CAPS} />,
          );

        /* 14. SPOUTING WHALE */
        case 'whale':
          return renderPrimaryBody(
            <path d="M16 66 C16 40 38 26 68 26 C92 26 106 40 108 58 C120 56 128 46 134 38 C138 46 134 58 126 64 C134 70 138 78 134 84 C126 80 116 74 106 72 C96 84 78 88 46 88 C26 88 16 80 16 66 Z" />,
            <>
              <path d="M64 25 V11 M64 14 C56 7 48 8 46 14 M64 14 C72 7 80 8 82 14" fill="none" stroke={accent} strokeWidth="2.8" {...STROKE_CAPS} />
              <circle cx="34" cy="54" r="2.6" fill={ink} />
              <path d="M24 68 C32 72 40 72 46 68" fill="none" stroke={ink} strokeWidth="2" {...STROKE_CAPS} />
            </>,
          );

        /* 15. ORIGAMI PAPER BOAT */
        case 'boat':
          return renderPrimaryBody(
            <path d="M12 60 L44 60 L73 12 L102 60 L134 60 L114 92 H32 L12 60 Z" />,
            <>
              <path d="M44 60 H102 M73 14 V60" fill="none" stroke={border} strokeWidth="2" opacity="0.55" {...STROKE_CAPS} />
              <path d="M26 96 C46 91 66 91 86 96 C102 100 114 98 126 94" fill="none" stroke={accent} strokeWidth="2.4" opacity="0.65" {...STROKE_CAPS} />
            </>,
          );

        /* 16. KITTY HEAD */
        case 'cat':
          return renderPrimaryBody(
            <path d="M22 46 L26 14 L50 30 H70 L94 14 L98 46 C108 58 106 100 60 102 C14 100 12 58 22 46 Z" />,
            <>
              <path d="M31 24 L42 32 M89 24 L78 32" stroke={cheek} strokeWidth="4" opacity="0.7" {...STROKE_CAPS} />
              <path d="M8 66 H20 M10 74 H21 M100 66 H112 M99 74 H110" stroke={border} strokeWidth="2" {...STROKE_CAPS} />
            </>,
          );

        /* 17. LONG-EAR BUNNY HEAD */
        case 'bunny':
          return renderPrimaryBody(
            <path d="M34 52 C28 32 30 10 42 10 C52 10 54 30 52 46 H60 C58 30 60 10 70 10 C82 10 84 32 78 52 C92 60 96 76 92 92 C88 108 74 114 56 114 C38 114 24 108 20 92 C16 76 20 60 34 52 Z" />,
            <>
              <path d="M41 20 V40 M71 20 V40" stroke={cheek} strokeWidth="4.5" opacity="0.65" {...STROKE_CAPS} />
            </>,
          );

        /* 18. BUTTERFLY WINGS */
        case 'butterfly':
          return renderPrimaryBody(
            <path d="M73 38 C56 10 14 10 14 40 C14 58 32 62 46 62 C26 68 24 94 48 94 C62 94 70 80 73 70 C76 80 84 94 98 94 C122 94 120 68 100 62 C114 62 132 58 132 40 C132 10 90 10 73 38 Z" />,
            <>
              <path d="M73 28 V82 M73 28 L64 14 M73 28 L82 14" fill="none" stroke={border} strokeWidth="2.4" {...STROKE_CAPS} />
            </>,
          );

        /* 19. SNOW-CAPPED MOUNTAIN */
        case 'mountain':
          return renderPrimaryBody(
            <path d="M12 88 L56 18 C60 12 68 12 72 18 L92 48 L104 32 C108 27 114 28 118 33 L138 88 Z" />,
            <path d="M46 35 L58 43 L68 35 L78 42 L84 36" fill="none" stroke="#FFFDF9" strokeWidth="3.2" {...STROKE_CAPS} />,
          );

        /* 20. FOREST ACORN */
        case 'acorn':
          return renderPrimaryBody(
            <>
              <path d="M22 46 C22 82 38 102 56 108 C74 102 90 82 90 46 Z" />
              <path d="M14 48 C14 26 32 18 56 18 C80 18 98 26 98 48 Z" fill={accent} />
            </>,
            <>
              <path d="M56 18 V8" stroke={border} strokeWidth="3.4" {...STROKE_CAPS} />
              <path d="M30 34 L42 46 M50 28 L64 46 M72 30 L84 46" stroke={border} strokeWidth="1.5" opacity="0.45" {...STROKE_CAPS} />
            </>,
          );

        /* 21. FOREST MUSHROOM */
        case 'mushroom':
          return renderPrimaryBody(
            <>
              <path d="M44 66 H84 L86 98 C86 104 80 108 64 108 C48 108 42 104 42 98 Z" fill="#FFFDF7" />
              <path d="M14 68 C14 30 36 12 64 12 C92 12 114 30 114 68 C94 74 34 74 14 68 Z" />
            </>,
            <>
              <circle cx="34" cy="40" r="6" fill="#FFFDF9" opacity="0.82" />
              <circle cx="94" cy="44" r="5" fill="#FFFDF9" opacity="0.82" />
              <circle cx="64" cy="24" r="4" fill="#FFFDF9" opacity="0.72" />
            </>,
          );

        /* 22. PUFFY SKY CLOUD */
        case 'cloud':
          return renderPrimaryBody(
            <path d="M36 82 H114 C128 82 138 72 138 59 C138 47 129 37 117 36 C113 21 99 12 84 14 C75 7 58 8 50 18 C38 17 28 25 27 36 C16 39 10 49 10 60 C10 73 21 82 36 82 Z" />,
            <path d="M36 28 C44 20 56 18 66 20" fill="none" stroke="#FFFDF9" strokeWidth="3" opacity="0.8" {...STROKE_CAPS} />,
          );

        /* 23. WARM TEACUP */
        case 'teacup':
          return renderPrimaryBody(
            <>
              <path d="M98 46 H112 C122 46 126 54 124 64 C122 74 114 78 100 78" fill="none" strokeWidth="7" />
              <path d="M18 36 H104 V64 C104 84 88 96 61 96 C34 96 18 84 18 64 Z" />
            </>,
            <path d="M44 26 C40 18 48 14 44 8 M62 24 C58 16 66 12 62 6 M80 26 C76 18 84 14 80 8" fill="none" stroke={accent} strokeWidth="2.4" opacity="0.75" {...STROKE_CAPS} />,
          );

        /* 24. COZY HOUSE */
        case 'house':
          return renderPrimaryBody(
            <path d="M64 12 L116 52 H104 V102 H24 V52 H12 L64 12 Z" />,
            <>
              <rect x="86" y="18" width="12" height="22" rx="3" fill={accent} stroke={border} strokeWidth="2" />
              <path d="M16 52 L64 15 L112 52" fill="none" stroke={accent} strokeWidth="5" opacity="0.65" {...STROKE_CAPS} />
            </>,
          );

        /* 25. PLUMP HEART */
        case 'heart':
          return renderPrimaryBody(
            <path d="M62 104 C62 104 14 74 14 42 C14 22 30 12 45 14 C54 15 59 22 62 28 C65 22 70 15 79 14 C94 12 110 22 110 42 C110 74 62 104 62 104 Z" />,
            <path d="M28 36 C28 28 34 23 42 23" fill="none" stroke="#FFFDF9" strokeWidth="3.2" opacity="0.82" {...STROKE_CAPS} />,
          );

        /* 26. FLOATING BALLOON */
        case 'balloon':
          return renderPrimaryBody(
            <path d="M55 10 C82 10 98 28 98 52 C98 76 76 92 55 94 C34 92 12 76 12 52 C12 28 28 10 55 10 Z" />,
            <>
              <path d="M50 95 L55 101 L60 95" fill={accent} stroke={border} strokeWidth="2" {...STROKE_CAPS} />
              <path d="M55 101 C51 108 60 114 54 122" fill="none" stroke={border} strokeWidth="2" {...STROKE_CAPS} />
              <path d="M28 36 C30 26 38 20 46 20" fill="none" stroke="#FFFDF9" strokeWidth="3" opacity="0.82" {...STROKE_CAPS} />
            </>,
          );

        /* 27. WRAPPED CANDY */
        case 'candy':
          return renderPrimaryBody(
            <path d="M12 22 L34 36 C38 20 56 14 77 14 C98 14 116 20 120 36 L142 22 C146 34 146 52 142 64 L120 50 C116 66 98 72 77 72 C56 72 38 66 34 50 L12 64 C8 52 8 34 12 22 Z" />,
            <path d="M36 32 V54 M118 32 V54" fill="none" stroke={accent} strokeWidth="2.6" opacity="0.7" {...STROKE_CAPS} />,
          );

        /* 28. COMIC STARBURST */
        case 'starburst':
          return renderPrimaryBody(
            <path d="M66 8 L78 24 L99 15 L99 35 L120 38 L109 56 L124 72 L104 80 L108 101 L86 96 L78 112 L66 98 L54 112 L46 96 L24 101 L28 80 L8 72 L23 56 L12 38 L33 35 L33 15 L54 24 Z" />,
            undefined,
          );

        /* 29. MINI CROWN */
        case 'crown':
          return renderPrimaryBody(
            <path d="M18 88 L12 30 L44 50 L69 14 L94 50 L126 30 L120 88 Z" />,
            <>
              <circle cx="12" cy="26" r="5" fill={accent} stroke={border} strokeWidth="2" />
              <circle cx="69" cy="12" r="5.5" fill={accent} stroke={border} strokeWidth="2" />
              <circle cx="126" cy="26" r="5" fill={accent} stroke={border} strokeWidth="2" />
            </>,
          );

        /* 30. COMIC SPEECH CLOUD */
        case 'speech':
        default:
          return renderPrimaryBody(
            <path d="M26 78 C14 74 10 62 12 46 C14 24 38 12 72 12 C108 12 134 26 134 48 C134 70 110 82 74 82 C62 82 52 80 44 78 L22 94 Z" />,
            undefined,
          );
      }
    };

    return (
      <svg
        className="wb-mimetic-svg"
        width={meta.width}
        height={meta.height}
        viewBox={`0 0 ${meta.width} ${meta.height}`}
        aria-hidden="true"
        focusable="false"
      >
        {renderShape()}
      </svg>
    );
  },
);

MimeticSilhouetteSvg.displayName = 'MimeticSilhouetteSvg';
