import React from 'react';
import { motion } from 'motion/react';

export type GiftBoxShape = 'tall' | 'cube' | 'wide';
export type GiftBoxPattern = 'snowflakes' | 'candyCanes' | 'pineTrees' | 'ornaments';

export interface GiftBoxStyleConfig {
  id: string;
  shape: GiftBoxShape;
  pattern: GiftBoxPattern;
  bodyFront: [string, string, string];
  bodySide: [string, string];
  lidTop: string;
  lidFront: [string, string];
  lidSide: [string, string];
  ribbonFront: [string, string, string];
  ribbonSide: [string, string];
  bowBack: string;
  bowFront: string;
  bowCrease: string;
  patternColor: string;
  patternSecondary: string;
  glowColor: string;
  confetti: string[];
}

export const WINTERFEST_BOX_STYLES: GiftBoxStyleConfig[] = [
  {
    // Tall Green + Crimson Red Ribbon & Bow (snowflakes)
    id: 'emerald-red-tall',
    shape: 'tall',
    pattern: 'snowflakes',
    bodyFront: ['#2fb834', '#168a2b', '#0d6323'],
    bodySide: ['#116b22', '#084217'],
    lidTop: '#56d94c',
    lidFront: ['#35bf37', '#147a25'],
    lidSide: ['#147523', '#0a4a18'],
    ribbonFront: ['#ef4444', '#dc2626', '#991b1b'],
    ribbonSide: ['#b91c1c', '#7f1d1d'],
    bowBack: '#b91c1c',
    bowFront: '#ef4444',
    bowCrease: '#7f1d1d',
    patternColor: '#bef264',
    patternSecondary: '#dcfce7',
    glowColor: 'rgba(52, 211, 153, 0.32)',
    confetti: ['#ef4444', '#22c55e', '#fde047', '#ffffff', '#86efac']
  },
  {
    // Tall Frost Silver + Gold Ribbon & Bow (Christmas trees)
    id: 'silver-gold-tall',
    shape: 'tall',
    pattern: 'pineTrees',
    bodyFront: ['#cbd5e1', '#94a3b8', '#64748b'],
    bodySide: ['#7c8aa0', '#475569'],
    lidTop: '#f1f5f9',
    lidFront: ['#e2e8f0', '#94a3b8'],
    lidSide: ['#8a98ae', '#475569'],
    ribbonFront: ['#fde047', '#eab308', '#a16207'],
    ribbonSide: ['#ca8a04', '#854d0e'],
    bowBack: '#ca8a04',
    bowFront: '#facc15',
    bowCrease: '#854d0e',
    patternColor: '#ffffff',
    patternSecondary: '#cbd5e1',
    glowColor: 'rgba(250, 204, 21, 0.3)',
    confetti: ['#facc15', '#ffffff', '#e2e8f0', '#38bdf8', '#fde047']
  },
  {
    // Cube Ruby Red + Gold Ribbon & Bow (crossed candy canes)
    id: 'ruby-gold-cube',
    shape: 'cube',
    pattern: 'candyCanes',
    bodyFront: ['#dc2626', '#b91c1c', '#7f1d1d'],
    bodySide: ['#991b1b', '#5c1111'],
    lidTop: '#f87171',
    lidFront: ['#ef4444', '#991b1b'],
    lidSide: ['#a61b1b', '#691212'],
    ribbonFront: ['#fef08a', '#f59e0b', '#b45309'],
    ribbonSide: ['#d97706', '#92400e'],
    bowBack: '#d97706',
    bowFront: '#fbbf24',
    bowCrease: '#92400e',
    patternColor: '#fca5a5',
    patternSecondary: '#fde68a',
    glowColor: 'rgba(239, 68, 68, 0.32)',
    confetti: ['#ef4444', '#fbbf24', '#ffffff', '#fde047', '#fca5a5']
  },
  {
    // Wide Royal Purple + Ice Blue Ribbon & Bow (snowflakes)
    id: 'purple-ice-wide',
    shape: 'wide',
    pattern: 'snowflakes',
    bodyFront: ['#a855f7', '#7e22ce', '#581c87'],
    bodySide: ['#6b21a8', '#3b0764'],
    lidTop: '#c084fc',
    lidFront: ['#a855f7', '#6b21a8'],
    lidSide: ['#7e22ce', '#4c1d95'],
    ribbonFront: ['#bae6fd', '#60a5fa', '#2563eb'],
    ribbonSide: ['#3b82f6', '#1d4ed8'],
    bowBack: '#3b82f6',
    bowFront: '#7dd3fc',
    bowCrease: '#1d4ed8',
    patternColor: '#f5d0fe',
    patternSecondary: '#bae6fd',
    glowColor: 'rgba(168, 85, 247, 0.34)',
    confetti: ['#c084fc', '#7dd3fc', '#ffffff', '#fde047', '#38bdf8']
  },
  {
    // Cube Metallic Amber Gold + Emerald Green Ribbon & Bow (crossed candy canes)
    id: 'amber-green-cube',
    shape: 'cube',
    pattern: 'candyCanes',
    bodyFront: ['#f59e0b', '#d97706', '#92400e'],
    bodySide: ['#b45309', '#78350f'],
    lidTop: '#fcd34d',
    lidFront: ['#f59e0b', '#b45309'],
    lidSide: ['#c2610c', '#78350f'],
    ribbonFront: ['#4ade80', '#16a34a', '#166534'],
    ribbonSide: ['#15803d', '#14532d'],
    bowBack: '#15803d',
    bowFront: '#22c55e',
    bowCrease: '#14532d',
    patternColor: '#fef3c7',
    patternSecondary: '#fde68a',
    glowColor: 'rgba(245, 158, 11, 0.34)',
    confetti: ['#f59e0b', '#22c55e', '#fde047', '#ffffff', '#4ade80']
  },
  {
    // Cube Teal Blue + Forest Green Ribbon & Bow (crossed candy canes)
    id: 'teal-green-cube',
    shape: 'cube',
    pattern: 'candyCanes',
    bodyFront: ['#0284c7', '#0369a1', '#0c4a6e'],
    bodySide: ['#075985', '#082f49'],
    lidTop: '#38bdf8',
    lidFront: ['#0ea5e9', '#075985'],
    lidSide: ['#0369a1', '#082f49'],
    ribbonFront: ['#4ade80', '#16a34a', '#14532d'],
    ribbonSide: ['#15803d', '#14532d'],
    bowBack: '#15803d',
    bowFront: '#22c55e',
    bowCrease: '#14532d',
    patternColor: '#bae6fd',
    patternSecondary: '#7dd3fc',
    glowColor: 'rgba(14, 165, 233, 0.34)',
    confetti: ['#38bdf8', '#22c55e', '#ffffff', '#fde047', '#7dd3fc']
  },
  {
    // Cube Ice Teal + Deep Royal Blue Ribbon & Bow (Christmas trees)
    id: 'frost-navy-cube',
    shape: 'cube',
    pattern: 'pineTrees',
    bodyFront: ['#38bdf8', '#0284c7', '#075985'],
    bodySide: ['#0369a1', '#0c4a6e'],
    lidTop: '#7dd3fc',
    lidFront: ['#38bdf8', '#0369a1'],
    lidSide: ['#0284c7', '#0c4a6e'],
    ribbonFront: ['#3b82f6', '#1d4ed8', '#1e3a8a'],
    ribbonSide: ['#1e40af', '#172554'],
    bowBack: '#1e40af',
    bowFront: '#2563eb',
    bowCrease: '#172554',
    patternColor: '#e0f2fe',
    patternSecondary: '#bae6fd',
    glowColor: 'rgba(56, 189, 248, 0.34)',
    confetti: ['#38bdf8', '#3b82f6', '#ffffff', '#fde047', '#bae6fd']
  },
  {
    // Classic Tall Emerald-to-Teal + Creamy White Ribbon & Bow (ornaments)
    id: 'emerald-white-tall',
    shape: 'tall',
    pattern: 'ornaments',
    bodyFront: ['#3bc92c', '#149442', '#0b7a68'],
    bodySide: ['#157a28', '#074a44'],
    lidTop: '#6ee74b',
    lidFront: ['#49d43b', '#137d2b'],
    lidSide: ['#1b8328', '#0c5222'],
    ribbonFront: ['#ffffff', '#f1f5f9', '#cbd5e1'],
    ribbonSide: ['#e2e8f0', '#94a3b8'],
    bowBack: '#e2e8f0',
    bowFront: '#ffffff',
    bowCrease: '#cbd5e1',
    patternColor: '#d9f99d',
    patternSecondary: '#99f6e4',
    glowColor: 'rgba(52, 211, 153, 0.32)',
    confetti: ['#ffffff', '#fde047', '#34d399', '#22c55e', '#38bdf8', '#f59e0b']
  }
];

const LAST_STYLE_SESSION_KEY = 'fut_last_winterfest_box_style';

export function pickRandomBoxStyle(): GiftBoxStyleConfig {
  let lastId = '';
  try {
    lastId = sessionStorage.getItem(LAST_STYLE_SESSION_KEY) || '';
  } catch {
    // Ignore storage access errors
  }

  const pool =
    lastId && WINTERFEST_BOX_STYLES.length > 1
      ? WINTERFEST_BOX_STYLES.filter((s) => s.id !== lastId)
      : WINTERFEST_BOX_STYLES;

  const picked = pool[Math.floor(Math.random() * pool.length)] || WINTERFEST_BOX_STYLES[0];
  try {
    sessionStorage.setItem(LAST_STYLE_SESSION_KEY, picked.id);
  } catch {
    // Ignore storage access errors
  }
  return picked;
}

interface ShapeGeometry {
  viewBox: string;
  containerClass: string;
  fx1: number;
  fx2: number;
  sx2: number;
  topY: number;
  botY: number;
  lx1: number;
  lx2: number;
  lsx2: number;
  lidTopY: number;
  lidBotY: number;
  ribCx: number;
  ribHalf: number;
  sideRibX1: number;
  sideRibX2: number;
  bowCx: number;
  bowBaseY: number;
}

const GEOMETRIES: Record<GiftBoxShape, ShapeGeometry> = {
  tall: {
    viewBox: '0 0 210 285',
    containerClass: 'w-[166px] h-[238px] sm:w-[180px] sm:h-[256px]',
    fx1: 36,
    fx2: 146,
    sx2: 174,
    topY: 74,
    botY: 262,
    lx1: 27,
    lx2: 155,
    lsx2: 181,
    lidTopY: 36,
    lidBotY: 74,
    ribCx: 91,
    ribHalf: 15,
    sideRibX1: 156,
    sideRibX2: 165,
    bowCx: 96,
    bowBaseY: 32
  },
  cube: {
    viewBox: '0 0 230 240',
    containerClass: 'w-[198px] h-[206px] sm:w-[216px] sm:h-[224px]',
    fx1: 28,
    fx2: 164,
    sx2: 200,
    topY: 78,
    botY: 218,
    lx1: 19,
    lx2: 173,
    lsx2: 207,
    lidTopY: 40,
    lidBotY: 78,
    ribCx: 96,
    ribHalf: 16,
    sideRibX1: 177,
    sideRibX2: 188,
    bowCx: 102,
    bowBaseY: 36
  },
  wide: {
    viewBox: '0 0 264 212',
    containerClass: 'w-[228px] h-[184px] sm:w-[248px] sm:h-[200px]',
    fx1: 22,
    fx2: 196,
    sx2: 234,
    topY: 76,
    botY: 192,
    lx1: 14,
    lx2: 204,
    lsx2: 242,
    lidTopY: 40,
    lidBotY: 76,
    ribCx: 109,
    ribHalf: 16,
    sideRibX1: 210,
    sideRibX2: 222,
    bowCx: 115,
    bowBaseY: 36
  }
};

interface WinterfestGiftSvgProps {
  style: GiftBoxStyleConfig;
  isHovered: boolean;
  isShaking: boolean;
}

export const WinterfestGiftSvg: React.FC<WinterfestGiftSvgProps> = ({
  style,
  isHovered,
  isShaking
}) => {
  const g = GEOMETRIES[style.shape];
  const uid = style.id;

  const frontBodyPath = `M${g.fx1} ${g.topY} L${g.fx2} ${g.topY - 6} L${g.fx2} ${g.botY - 8} Q${g.fx2} ${g.botY} ${g.fx2 - 8} ${g.botY} L${g.fx1 + 8} ${g.botY - 2} Q${g.fx1} ${g.botY - 2} ${g.fx1} ${g.botY - 10} Z`;
  const sideBodyPath = `M${g.fx2} ${g.topY - 6} L${g.sx2 - 3} ${g.topY + 3} L${g.sx2 - 5} ${g.botY - 16} Q${g.sx2 - 5} ${g.botY - 9} ${g.sx2 - 13} ${g.botY - 6} L${g.fx2} ${g.botY - 1} Z`;
  const bodyContourPath = `M${g.fx1 - 2} ${g.topY - 2} L${g.fx2 + 1} ${g.topY - 8} L${g.sx2} ${g.topY + 1} L${g.sx2 - 2} ${g.botY - 15} Q${g.sx2 - 3} ${g.botY - 6} ${g.sx2 - 12} ${g.botY - 3} L${g.fx2} ${g.botY + 2} L${g.fx1 + 7} ${g.botY} Q${g.fx1 - 2} ${g.botY - 1} ${g.fx1 - 2} ${g.botY - 10} Z`;

  const lidFrontPath = `M${g.lx1} ${g.lidTopY + 6} Q${g.lx1} ${g.lidTopY} ${g.lx1 + 6} ${g.lidTopY - 1} L${g.lx2 - 6} ${g.lidTopY - 7} Q${g.lx2} ${g.lidTopY - 7} ${g.lx2} ${g.lidTopY - 1} L${g.lx2} ${g.lidBotY - 6} L${g.lx1} ${g.lidBotY} Z`;
  const lidSidePath = `M${g.lx2} ${g.lidTopY - 4} L${g.lsx2 - 3} ${g.lidTopY + 5} L${g.lsx2 - 4} ${g.lidBotY - 3} L${g.lx2} ${g.lidBotY - 6} Z`;
  const lidContourPath = `M${g.lx1 - 2} ${g.lidTopY + 4} Q${g.lx1 - 2} ${g.lidTopY - 3} ${g.lx1 + 6} ${g.lidTopY - 4} L${g.lx2 - 6} ${g.lidTopY - 10} Q${g.lx2} ${g.lidTopY - 10} ${g.lx2 + 5} ${g.lidTopY - 7} L${g.lsx2 - 2} ${g.lidTopY + 2} Q${g.lsx2 + 1} ${g.lidTopY + 4} ${g.lsx2 + 1} ${g.lidTopY + 9} L${g.lsx2} ${g.lidBotY} L${g.lx2 - 1} ${g.lidBotY - 3} L${g.lx1 - 2} ${g.lidBotY + 3} Z`;

  return (
    <div
      className={`relative ${g.containerClass} select-none`}
      style={{
        filter:
          isHovered || isShaking
            ? 'drop-shadow(0 0 2px #ffffff) drop-shadow(0 0 12px rgba(255,255,255,0.55)) drop-shadow(0 20px 28px rgba(0,0,0,0.6))'
            : 'drop-shadow(0 0 1.5px rgba(255,255,255,0.92)) drop-shadow(0 18px 24px rgba(0,0,0,0.55))'
      }}
    >
      <svg viewBox={g.viewBox} className="w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id={`wf-body-front-${uid}`} x1="0%" y1="0%" x2="25%" y2="100%">
            <stop offset="0%" stopColor={style.bodyFront[0]} />
            <stop offset="50%" stopColor={style.bodyFront[1]} />
            <stop offset="100%" stopColor={style.bodyFront[2]} />
          </linearGradient>

          <linearGradient id={`wf-body-side-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={style.bodySide[0]} />
            <stop offset="100%" stopColor={style.bodySide[1]} />
          </linearGradient>

          <linearGradient id={`wf-lid-front-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={style.lidFront[0]} />
            <stop offset="100%" stopColor={style.lidFront[1]} />
          </linearGradient>

          <linearGradient id={`wf-lid-side-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={style.lidSide[0]} />
            <stop offset="100%" stopColor={style.lidSide[1]} />
          </linearGradient>

          <linearGradient id={`wf-ribbon-front-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={style.ribbonFront[2]} />
            <stop offset="22%" stopColor={style.ribbonFront[0]} />
            <stop offset="78%" stopColor={style.ribbonFront[1]} />
            <stop offset="100%" stopColor={style.ribbonFront[2]} />
          </linearGradient>

          <linearGradient id={`wf-ribbon-side-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={style.ribbonSide[1]} />
            <stop offset="50%" stopColor={style.ribbonSide[0]} />
            <stop offset="100%" stopColor={style.ribbonSide[1]} />
          </linearGradient>

          <linearGradient id={`wf-sheen-${uid}`} x1="0%" y1="0%" x2="100%" y2="15%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
            <stop offset="18%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="75%" stopColor="#ffffff" stopOpacity="0.0" />
            <stop offset="92%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
          </linearGradient>

          <pattern id={`wf-pattern-${uid}`} width="48" height="48" patternUnits="userSpaceOnUse">
            {style.pattern === 'snowflakes' && (
              <g>
                <g stroke={style.patternColor} strokeOpacity="0.38" strokeWidth="1.8" strokeLinecap="round">
                  <line x1="15" y1="6" x2="15" y2="24" />
                  <line x1="7.2" y1="10.5" x2="22.8" y2="19.5" />
                  <line x1="22.8" y1="10.5" x2="7.2" y2="19.5" />
                </g>
                <g stroke={style.patternSecondary} strokeOpacity="0.32" strokeWidth="1.5" strokeLinecap="round">
                  <line x1="37" y1="28" x2="37" y2="42" />
                  <line x1="31" y1="31.5" x2="43" y2="38.5" />
                  <line x1="43" y1="31.5" x2="31" y2="38.5" />
                </g>
                <circle cx="38" cy="12" r="2" fill={style.patternSecondary} fillOpacity="0.35" />
                <circle cx="12" cy="37" r="1.8" fill={style.patternColor} fillOpacity="0.32" />
              </g>
            )}

            {style.pattern === 'candyCanes' && (
              <g>
                <g stroke={style.patternColor} strokeOpacity="0.35" strokeWidth="2.6" strokeLinecap="round" fill="none">
                  <path d="M12 22 L19 10 C21 7 25 9 23 12" />
                  <path d="M22 22 L15 10 C13 7 9 9 11 12" />
                </g>
                <g stroke={style.patternSecondary} strokeOpacity="0.3" strokeWidth="2.3" strokeLinecap="round" fill="none">
                  <path d="M34 44 L40 33 C42 30 45 32 43.5 34.5" />
                  <path d="M43 44 L37 33 C35 30 32 32 33.5 34.5" />
                </g>
                <circle cx="37" cy="14" r="1.6" fill={style.patternSecondary} fillOpacity="0.36" />
                <circle cx="11" cy="38" r="1.5" fill={style.patternColor} fillOpacity="0.34" />
              </g>
            )}

            {style.pattern === 'pineTrees' && (
              <g>
                <path
                  d="M15 6 L23 16 L19 16 L25 25 L5 25 L11 16 L7 16 Z"
                  fill={style.patternColor}
                  fillOpacity="0.28"
                />
                <path
                  d="M37 26 L44 35 L40.5 35 L46 43 L28 43 L33.5 35 L30 35 Z"
                  fill={style.patternSecondary}
                  fillOpacity="0.25"
                />
                <circle cx="37" cy="13" r="1.6" fill={style.patternColor} fillOpacity="0.38" />
                <circle cx="13" cy="39" r="1.5" fill={style.patternColor} fillOpacity="0.3" />
              </g>
            )}

            {style.pattern === 'ornaments' && (
              <g>
                <circle cx="14" cy="15" r="8" fill={style.patternColor} fillOpacity="0.25" />
                <rect x="11.5" y="5" width="5" height="3" rx="1" fill={style.patternSecondary} fillOpacity="0.35" />
                <g stroke={style.patternSecondary} strokeOpacity="0.34" strokeWidth="1.4" strokeLinecap="round">
                  <line x1="36" y1="8" x2="36" y2="20" />
                  <line x1="31" y1="11" x2="41" y2="17" />
                  <line x1="41" y1="11" x2="31" y2="17" />
                </g>
                <circle cx="35" cy="36" r="6.5" fill={style.patternSecondary} fillOpacity="0.22" />
                <circle cx="14" cy="37" r="2" fill="#ffffff" fillOpacity="0.35" />
              </g>
            )}
          </pattern>

          <clipPath id={`wf-front-clip-${uid}`}>
            <path d={frontBodyPath} />
          </clipPath>
          <clipPath id={`wf-lid-clip-${uid}`}>
            <path d={lidFrontPath} />
          </clipPath>
        </defs>

        {/* === LOWER GIFT BOX BODY === */}
        <g>
          {/* Crisp white Fortnite selection contour backing */}
          <path
            d={bodyContourPath}
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinejoin="round"
          />

          {/* 3D Right Side Face */}
          <path d={sideBodyPath} fill={`url(#wf-body-side-${uid})`} />

          {/* Side vertical ribbon */}
          <path
            d={`M${g.sideRibX1} ${g.topY - 2} L${g.sideRibX2} ${g.topY + 1} L${g.sideRibX2 - 2} ${g.botY - 10} L${g.sideRibX1 - 2} ${g.botY - 6} Z`}
            fill={`url(#wf-ribbon-side-${uid})`}
          />

          {/* Front Face Metallic Foil */}
          <path d={frontBodyPath} fill={`url(#wf-body-front-${uid})`} />

          {/* Wrapping Paper Motifs */}
          <rect
            x={g.fx1 - 4}
            y={g.topY - 10}
            width={g.fx2 - g.fx1 + 10}
            height={g.botY - g.topY + 16}
            fill={`url(#wf-pattern-${uid})`}
            clipPath={`url(#wf-front-clip-${uid})`}
          />

          {/* Specular Foil Gloss */}
          <path d={frontBodyPath} fill={`url(#wf-sheen-${uid})`} />

          {/* Under-lid cast shadow */}
          <path
            d={`M${g.fx1} ${g.topY} L${g.fx2} ${g.topY - 6} L${g.fx2} ${g.topY + 10} L${g.fx1} ${g.topY + 14} Z`}
            fill="#000000"
            fillOpacity="0.36"
          />

          {/* Vertical Center Satin Ribbon */}
          <path
            d={`M${g.ribCx - g.ribHalf} ${g.topY - 2} L${g.ribCx + g.ribHalf} ${g.topY - 4} L${g.ribCx + g.ribHalf} ${g.botY - 1} L${g.ribCx - g.ribHalf} ${g.botY - 1} Z`}
            fill={`url(#wf-ribbon-front-${uid})`}
          />
          <rect
            x={g.ribCx - g.ribHalf - 2}
            y={g.topY - 2}
            width="2"
            height={g.botY - g.topY + 1}
            fill="#000000"
            fillOpacity="0.22"
          />
          <rect
            x={g.ribCx + g.ribHalf}
            y={g.topY - 4}
            width="2.4"
            height={g.botY - g.topY + 3}
            fill="#000000"
            fillOpacity="0.26"
          />
          <rect
            x={g.ribCx - g.ribHalf * 0.45}
            y={g.topY - 2}
            width={g.ribHalf * 0.4}
            height={g.botY - g.topY}
            fill="#ffffff"
            fillOpacity="0.52"
          />

          {/* Exact original golden light beam spilling from inside when hovered or shaking */}
          <motion.ellipse
            cx={g.ribCx + 5}
            cy={g.topY - 2}
            rx={(g.fx2 - g.fx1) * 0.5}
            ry="10"
            fill="#fef08a"
            animate={{
              opacity: isShaking ? [0.4, 1, 0.7, 1] : isHovered ? 0.7 : 0,
              scaleX: isShaking ? [1, 1.25, 1.1] : 1
            }}
            transition={{ duration: 0.35 }}
            style={{ filter: 'blur(7px)' }}
          />
        </g>

        {/* === EXACT ORIGINAL ARTICULATED 3D LID + PUFFY BOW + YELLOW TAG ANIMATION === */}
        <motion.g
          style={{ originX: `${g.ribCx}px`, originY: `${g.lidBotY - 14}px` }}
          animate={
            isShaking
              ? {
                  y: [0, -10, -4, -18, -6, -34, -85],
                  rotate: [0, -4, 4, -8, 6, -12, -22],
                  opacity: [1, 1, 1, 1, 1, 1, 0]
                }
              : isHovered
              ? { y: -9, rotate: -3 }
              : { y: 0, rotate: 0 }
          }
          transition={
            isShaking
              ? { duration: 0.66, ease: 'easeInOut' }
              : { type: 'spring', stiffness: 310, damping: 18 }
          }
        >
          {/* Crisp white outer outline around lid */}
          <path
            d={lidContourPath}
            fill="#ffffff"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />

          {/* Sculpted 3D Puffy Bow */}
          <path
            d={`M${g.bowCx - 1} ${g.bowBaseY} C${g.bowCx - 24} ${g.bowBaseY - 28}, ${g.bowCx - 54} ${g.bowBaseY - 18}, ${g.bowCx - 42} ${g.bowBaseY + 3} C${g.bowCx - 37} ${g.bowBaseY + 11}, ${g.bowCx - 17} ${g.bowBaseY + 9}, ${g.bowCx - 2} ${g.bowBaseY + 4} Z`}
            fill={style.bowBack}
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d={`M${g.bowCx + 4} ${g.bowBaseY - 1} C${g.bowCx + 19} ${g.bowBaseY - 31}, ${g.bowCx + 54} ${g.bowBaseY - 24}, ${g.bowCx + 45} ${g.bowBaseY - 1} C${g.bowCx + 41} ${g.bowBaseY + 7}, ${g.bowCx + 21} ${g.bowBaseY + 7}, ${g.bowCx + 6} ${g.bowBaseY + 2} Z`}
            fill={style.bowFront}
            stroke="#ffffff"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Bow Inner Creases */}
          <path
            d={`M${g.bowCx - 32} ${g.bowBaseY - 5} C${g.bowCx - 24} ${g.bowBaseY - 9}, ${g.bowCx - 14} ${g.bowBaseY - 6}, ${g.bowCx - 6} ${g.bowBaseY}`}
            stroke={style.bowCrease}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M${g.bowCx + 34} ${g.bowBaseY - 8} C${g.bowCx + 26} ${g.bowBaseY - 12}, ${g.bowCx + 16} ${g.bowBaseY - 8}, ${g.bowCx + 8} ${g.bowBaseY - 2}`}
            stroke={style.bowCrease}
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          {/* Bow Center Knot */}
          <rect
            x={g.bowCx - 12}
            y={g.bowBaseY - 13}
            width="24"
            height="17"
            rx="7"
            fill={`url(#wf-ribbon-front-${uid})`}
            stroke="#ffffff"
            strokeWidth="2.5"
          />

          {/* Lid Top Perspective Bevel */}
          <path
            d={`M${g.lx1 + 2} ${g.lidTopY + 1} L${g.lx2 - 5} ${g.lidTopY - 5} L${g.lsx2 - 3} ${g.lidTopY + 4} L${g.lx2 - 1} ${g.lidTopY + 8} L${g.lx1 + 2} ${g.lidTopY + 8} Z`}
            fill={style.lidTop}
          />

          {/* Lid Front Face */}
          <path d={lidFrontPath} fill={`url(#wf-lid-front-${uid})`} />

          {/* Wrapping Pattern on Lid */}
          <rect
            x={g.lx1}
            y={g.lidTopY - 8}
            width={g.lx2 - g.lx1}
            height={g.lidBotY - g.lidTopY + 10}
            fill={`url(#wf-pattern-${uid})`}
            clipPath={`url(#wf-lid-clip-${uid})`}
          />

          {/* Lid Top Specular Highlight */}
          <path
            d={`M${g.lx1 + 5} ${g.lidTopY + 3} L${g.lx2 - 5} ${g.lidTopY - 3}`}
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Lid Right 3D Side Face */}
          <path d={lidSidePath} fill={`url(#wf-lid-side-${uid})`} />

          {/* Lid Right Side Ribbon */}
          <path
            d={`M${g.sideRibX1 + 4} ${g.lidTopY - 1} L${g.sideRibX2 + 5} ${g.lidTopY + 3} L${g.sideRibX2 + 4} ${g.lidBotY - 4} L${g.sideRibX1 + 3} ${g.lidBotY - 5} Z`}
            fill={`url(#wf-ribbon-side-${uid})`}
          />

          {/* Lid Front Raised Ribbon */}
          <path
            d={`M${g.ribCx - g.ribHalf - 2} ${g.lidTopY - 3} L${g.ribCx + g.ribHalf + 2} ${g.lidTopY - 5} L${g.ribCx + g.ribHalf + 2} ${g.lidBotY - 3} L${g.ribCx - g.ribHalf - 2} ${g.lidBotY - 1} Z`}
            fill={`url(#wf-ribbon-front-${uid})`}
          />
          <rect
            x={g.ribCx - g.ribHalf - 4}
            y={g.lidTopY - 3}
            width="2"
            height={g.lidBotY - g.lidTopY + 2}
            fill="#000000"
            fillOpacity="0.2"
          />
          <rect
            x={g.ribCx + g.ribHalf + 2}
            y={g.lidTopY - 5}
            width="2.4"
            height={g.lidBotY - g.lidTopY + 2}
            fill="#000000"
            fillOpacity="0.24"
          />
          <rect
            x={g.ribCx - g.ribHalf * 0.45}
            y={g.lidTopY - 3}
            width={g.ribHalf * 0.45}
            height={g.lidBotY - g.lidTopY}
            fill="#ffffff"
            fillOpacity="0.58"
          />

          {/* Iconic Fortnite Yellow Gift Tag */}
          <g transform={`translate(${g.ribCx + g.ribHalf + 10}, ${g.lidTopY + 11}) rotate(14)`}>
            <rect
              x="0"
              y="0"
              width="25"
              height="14"
              rx="3"
              fill="#facc15"
              stroke="#854d0e"
              strokeWidth="1.2"
            />
            <circle cx="4" cy="7" r="1.5" fill="#78350f" />
            <text
              x="14.5"
              y="9.5"
              textAnchor="middle"
              fill="#451a03"
              fontSize="7"
              fontWeight="900"
              fontFamily="sans-serif"
            >
              -30%
            </text>
          </g>
        </motion.g>
      </svg>
    </div>
  );
};
