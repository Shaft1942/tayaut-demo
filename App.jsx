import React, { useState, useMemo, useRef, useEffect } from 'react';

// ============================================================================
// 1. BRAND LOGO (HALAOU! M1-A — CHARTE 1.0.0) & SELF-CONTAINED VECTOR ICONS
// ============================================================================
let _halaouLogoUidCounter = 0;

function TayautStagLogo({ size = 36 }) {
  const uidRef = useRef(null);
  if (uidRef.current === null) {
    _halaouLogoUidCounter += 1;
    uidRef.current = `hm1a_${_halaouLogoUidCounter}`;
  }
  const uid = uidRef.current;
  const isSmall = size <= 32;

  return (
    <svg width={size} height={size} viewBox="0 0 512 512" fill="none" className="shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}_bg`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#246A43" />
          <stop offset="100%" stopColor="#16422A" />
        </linearGradient>
        <mask id={`${uid}_los`} maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512">
          <rect x="0" y="0" width="512" height="512" fill="#FFFFFF" />
          <polygon
            points="256,56 278,94 256,84 234,94"
            fill="#000000"
            stroke="#000000"
            strokeWidth="14"
            strokeLinejoin="round"
          />
          <path
            d="M210 274 C154 272 116 242 118 190 C130 220 158 238 198 248 Z"
            fill="#000000"
            stroke="#000000"
            strokeWidth="14"
            strokeLinejoin="round"
          />
          <path
            d="M302 274 C358 272 396 242 394 190 C382 220 354 238 314 248 Z"
            fill="#000000"
            stroke="#000000"
            strokeWidth="14"
            strokeLinejoin="round"
          />
          <path
            d="M256 124 L288 138 L336 118 L346 164 L320 188 L332 230 L300 276 L280 304 Q256 318 232 304 L212 276 L180 230 L192 188 L166 164 L176 118 L224 138 Z"
            fill="#000000"
            stroke="#000000"
            strokeWidth="14"
            strokeLinejoin="round"
          />
        </mask>
        <mask id={`${uid}_tusk`} maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512">
          <rect x="0" y="0" width="512" height="512" fill="#FFFFFF" />
          <path
            d="M256 124 L288 138 L336 118 L346 164 L320 188 L332 230 L300 276 L280 304 Q256 318 232 304 L212 276 L180 230 L192 188 L166 164 L176 118 L224 138 Z"
            fill="#000000"
            stroke="#000000"
            strokeWidth="14"
            strokeLinejoin="round"
          />
        </mask>
        <mask id={`${uid}_hure`} maskUnits="userSpaceOnUse" x="0" y="0" width="512" height="512">
          <rect x="0" y="0" width="512" height="512" fill="#FFFFFF" />
          <polygon points="186,138 208,150 188,168" fill="#000000" />
          <polygon points="326,138 304,150 324,168" fill="#000000" />
          <path
            d="M256 144 L256 178"
            fill="none"
            stroke="#000000"
            strokeWidth={isSmall ? '11' : '8'}
            strokeLinecap="round"
          />
          {!isSmall && (
            <path
              d="M236 196 L232 246 M276 196 L280 246"
              fill="none"
              stroke="#000000"
              strokeWidth="6.5"
              strokeLinecap="round"
              opacity="0.55"
            />
          )}
          <polygon points="202,196 228,208 210,218" fill="#000000" />
          <polygon points="310,196 284,208 302,218" fill="#000000" />
          <path
            d="M224 268 Q256 256 288 268"
            fill="none"
            stroke="#000000"
            strokeWidth={isSmall ? '10' : '8'}
            strokeLinecap="round"
          />
          <ellipse cx="244" cy="288" rx="6" ry="8" fill="#000000" />
          <ellipse cx="268" cy="288" rx="6" ry="8" fill="#000000" />
        </mask>
      </defs>
      <rect x="16" y="16" width="480" height="480" rx="108" ry="108" fill={`url(#${uid}_bg)`} stroke="#2E7D52" strokeWidth="14" />
      <g transform="translate(256, 256) scale(1.22) translate(-256, -208)">
        <g mask={`url(#${uid}_los)`}>
          <rect
            x="160"
            y="118"
            width="192"
            height="192"
            rx="28"
            transform="rotate(45 256 214)"
            fill="#FF5500"
            fillOpacity="0.14"
            stroke="#FF5500"
            strokeWidth={isSmall ? '22' : '18'}
          />
        </g>
        <polygon points="256,56 278,94 256,84 234,94" fill="#FF5500" />
        <g mask={`url(#${uid}_tusk)`}>
          <path d="M210 274 C154 272 116 242 118 190 C130 220 158 238 198 248 Z" fill="#FFFFFF" />
          <path d="M302 274 C358 272 396 242 394 190 C382 220 354 238 314 248 Z" fill="#FFFFFF" />
        </g>
        <path
          mask={`url(#${uid}_hure)`}
          d="M256 124 L288 138 L336 118 L346 164 L320 188 L332 230 L300 276 L280 304 Q256 318 232 304 L212 276 L180 230 L192 188 L166 164 L176 118 L224 138 Z"
          fill="#FFFFFF"
        />
      </g>
    </svg>
  );
}

const IconTarget = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <circle cx="12" cy="12" r="9" />
    <line x1="12" y1="3" x2="12" y2="7" />
    <line x1="12" y1="17" x2="12" y2="21" />
    <line x1="3" y1="12" x2="7" y2="12" />
    <line x1="17" y1="12" x2="21" y2="12" />
  </svg>
);

const IconMap = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
    <line x1="9" y1="3" x2="9" y2="18" />
    <line x1="15" y1="6" x2="15" y2="21" />
  </svg>
);

const IconCrown = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14" />
  </svg>
);

const IconGear = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);

// Standard GIS & Outdoor Field Vector Icons (high contrast, zero OS emoji variance)
const IconFullscreen = ({ active = false }) => (
  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
    {active ? (
      <>
        <polyline points="4 14 10 14 10 20" />
        <polyline points="20 10 14 10 14 4" />
        <line x1="14" y1="10" x2="21" y2="3" />
        <line x1="3" y1="21" x2="10" y2="14" />
      </>
    ) : (
      <>
        <polyline points="15 3 21 3 21 9" />
        <polyline points="9 21 3 21 3 15" />
        <line x1="21" y1="3" x2="14" y2="10" />
        <line x1="3" y1="21" x2="10" y2="14" />
      </>
    )}
  </svg>
);

const IconCompassNeedle = ({ headingUp = false }) => (
  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    {headingUp ? (
      <polygon points="12 3 19 20 12 16.5 5 20" fill="currentColor" stroke="currentColor" />
    ) : (
      <>
        <circle cx="12" cy="12" r="9" />
        <polygon points="15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6" />
        <polygon points="15.5 8.5 13.4 13.4 10.6 10.6" fill="#FF5500" stroke="none" />
      </>
    )}
  </svg>
);

const IconLayersStack = () => (
  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 3 21 7.5 12 12 3 7.5" />
    <polyline points="3 12 12 16.5 21 12" />
    <polyline points="3 16.5 12 21 21 16.5" />
  </svg>
);

const IconForestTree = () => (
  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 3 6.5 11 9.5 11 5.5 17 18.5 17 14.5 11 17.5 11" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const IconCadastreLots = () => (
  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
    <line x1="3.5" y1="11" x2="20.5" y2="9.5" />
    <line x1="11.5" y1="3.5" x2="10.5" y2="10.3" />
    <line x1="14" y1="10" x2="14" y2="20.5" />
    <circle cx="14" cy="10" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

const IconZoomPlus = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconZoomMinus = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const IconGpsReticle = () => (
  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    <line x1="12" y1="2.5" x2="12" y2="5.5" />
    <line x1="12" y1="18.5" x2="12" y2="21.5" />
    <line x1="2.5" y1="12" x2="5.5" y2="12" />
    <line x1="18.5" y1="12" x2="21.5" y2="12" />
  </svg>
);

function UniformMapSvgBackdrop({ mode = 'SAT', showOnf = true, showCadastre = false }) {
  const isSat = mode === 'SAT';
  const baseFill = mode === 'TOPO' ? '#E4E9D5' : '#0D1A12';
  const woodsFill = mode === 'TOPO' ? '#CFE1B9' : '#162C1E';
  return (
    <g>
      <rect x="-300" y="-300" width="1800" height="1800" fill={baseFill} />
      {/* Forest massif block & subtle stream */}
      <polygon points="220,210 950,190 990,770 210,790" fill={woodsFill} />
      <path d="M 140 315 Q 520 355 1040 290" stroke={isSat ? '#1D4ED8' : '#3B82F6'} strokeWidth="4" fill="none" opacity="0.45" />
      {/* Departemental & forest tracks (routes & layons) */}
      <path d="M 100 520 Q 585 495 1100 508" stroke={isSat ? '#6E6655' : '#9AA58B'} strokeWidth="13" fill="none" opacity="0.7" />
      <path d="M 100 520 Q 585 495 1100 508" stroke={isSat ? '#968B72' : '#F7F5EB'} strokeWidth="8" fill="none" opacity="0.9" />
      <path d="M 110 855 Q 580 835 1080 865" stroke={isSat ? '#78716C' : '#D97706'} strokeWidth="6" fill="none" opacity="0.65" />
      <line x1="575" y1="160" x2="575" y2="855" stroke={isSat ? '#4F5B4E' : '#B7BEA6'} strokeWidth="4" strokeDasharray="8 6" opacity="0.55" />

      {/* Public ONF forest parcels overlay */}
      {showOnf && (
        <g stroke={isSat ? '#4ADE80' : '#3F6248'} strokeWidth="1.5" strokeDasharray="7 5" opacity="0.62">
          <line x1="250" y1="410" x2="940" y2="400" />
          <line x1="470" y1="220" x2="455" y2="790" />
          <line x1="720" y1="220" x2="735" y2="790" />
          <text x="595" y="340" textAnchor="middle" fill={isSat ? '#6EE7B7' : '#2D5237'} fontSize="13" fontWeight="900" opacity="0.8">
            ONF P.142
          </text>
          <text x="595" y="610" textAnchor="middle" fill={isSat ? '#6EE7B7' : '#2D5237'} fontSize="13" fontWeight="900" opacity="0.8">
            ONF P.143
          </text>
        </g>
      )}

      {/* Cadastre parcels overlay */}
      {showCadastre && (
        <g stroke={isSat ? '#FBBF24' : '#B45309'} strokeWidth="1.15" strokeDasharray="3 3" opacity="0.62">
          <rect x="315" y="160" width="190" height="125" fill="none" />
          <rect x="505" y="160" width="225" height="125" fill="none" />
          <rect x="330" y="730" width="215" height="150" fill="none" />
          <rect x="545" y="730" width="230" height="150" fill="none" />
          <text x="330" y="178" fill={isSat ? '#FDE68A' : '#92400E'} fontSize="10.5" fontWeight="900">
            Sect. B 104
          </text>
          <text x="560" y="870" fill={isSat ? '#FDE68A' : '#92400E'} fontSize="10.5" fontWeight="900">
            Sect. B 105
          </text>
        </g>
      )}
    </g>
  );
}

// ============================================================================
// 2. DOMAIN CONSTANTS & GEOMETRY HELPERS
// ============================================================================
const HUNT_PHASES = [
  { id: 'MISE_EN_PLACE', shortLabel: '1. Mise en place', label: '1. Mise en place aux postes', color: '#F59E0B' },
  { id: 'TRAQUE_ACTIVE', shortLabel: '2. Battue en cours', label: '2. Battue en cours (Tir ouvert)', color: '#10B981' },
  { id: 'FIN_RELEVE', shortLabel: '3. Fin de battue', label: '3. Fin de battue / Relève', color: '#FF5500' },
];

// 7 distinct non-repetitive line colors (reserving #FF5500 Blaze Orange for My Post)
const HUNT_LINE_PALETTE = [
  { key: 'blue', name: 'Ligne Bleue', color: '#3B82F6', icon: '🔵' },
  { key: 'red', name: 'Ligne Rouge', color: '#EF4444', icon: '🔴' },
  { key: 'yellow', name: 'Ligne Jaune', color: '#EAB308', icon: '🟡' },
  { key: 'green', name: 'Ligne Verte', color: '#22C55E', icon: '🟢' },
  { key: 'white', name: 'Ligne Blanche', color: '#F8FAFC', icon: '⚪' },
  { key: 'purple', name: 'Ligne Violette', color: '#A855F7', icon: '🟣' },
  { key: 'pink', name: 'Ligne Rose', color: '#EC4899', icon: '🩷' },
];

const COMMON_GAME_PRESETS = [
  { id: 'SANGLIER', label: 'Sanglier', icon: '🐗', defaultUnlimited: true, defaultQuota: 10 },
  { id: 'CHEVREUIL', label: 'Chevreuil', icon: '🦌', defaultUnlimited: false, defaultQuota: 2 },
  { id: 'CERF', label: 'Cerf', icon: '🦌', defaultUnlimited: false, defaultQuota: 1 },
  { id: 'BICHE', label: 'Biche', icon: '🦌', defaultUnlimited: false, defaultQuota: 1 },
  { id: 'FAON', label: 'Faon', icon: '🦌', defaultUnlimited: false, defaultQuota: 2 },
  { id: 'DAIM', label: 'Daim', icon: '🦌', defaultUnlimited: false, defaultQuota: 1 },
  { id: 'MOUFLON', label: 'Mouflon', icon: '🐏', defaultUnlimited: false, defaultQuota: 1 },
  { id: 'RENARD', label: 'Renard', icon: '🦊', defaultUnlimited: true, defaultQuota: 10 },
];

const OUTCOME_LIST = [
  { id: 'MORT_A_VUE', label: 'Mort sur place', color: '#10B981' },
  { id: 'BLESSE', label: 'Blessé', color: '#EF4444' },
  { id: 'RATE_INCERTAIN', label: 'Manqué', color: '#F59E0B' },
];

const DISTANCE_LIST = [
  { id: 'SHORT_0_50M', label: '- 50 m', short: '-50m', defaultMeters: 30, svgLength: 68 },
  { id: 'MID_50_100M', label: '50 - 100 m', short: '50-100m', defaultMeters: 75, svgLength: 112 },
  { id: 'LONG_100M_PLUS', label: '100 m +', short: '100m+', defaultMeters: 125, svgLength: 155 },
];

function metersToBucketId(meters) {
  if (meters < 50) return 'SHORT_0_50M';
  if (meters <= 100) return 'MID_50_100M';
  return 'LONG_100M_PLUS';
}

function metersToSvgLength(meters, fallbackBucketId = 'SHORT_0_50M') {
  if (typeof meters === 'number' && !isNaN(meters)) {
    const clamped = Math.max(5, Math.min(150, meters));
    return Math.round(28 + (clamped / 150) * 145);
  }
  const found = DISTANCE_LIST.find((d) => d.id === fallbackBucketId) || DISTANCE_LIST[0];
  return found.svgLength;
}

function formatShotDistance(shot) {
  if (typeof shot.distanceMeters === 'number') {
    return shot.distanceMeters >= 150 ? '150m+' : `${shot.distanceMeters}m`;
  }
  const found = DISTANCE_LIST.find((d) => d.id === shot.distanceBucket) || DISTANCE_LIST[0];
  return found.short;
}

const BLOOD_ORG_LABEL = 'UNUCR'; // Paramètre régional (V2 : ABCCS, Schweißhund...)

const COMMON_CALIBERS = [
  'Cal. 12 (Balle)',
  '.30-06',
  '.300 Win Mag',
  '7×64',
  '9,3×62',
  '.308 Win',
  '8×57 JRS',
  '7 mm RM',
  'Arc',
];

const HORN_SIGNALS_MEMO = [
  { id: 'debut', calls: '1 coup long', meaning: 'Début de la battue — Tir ouvert (selon votre ligne)' },
  { id: 'vue', calls: '2 coups brefs', meaning: 'Animal levé / vu dans la traque — Vigilance au poste' },
  { id: 'fin', calls: '3 coups longs', meaning: 'Fin de battue — Décharger immédiatement les armes' },
  { id: 'secours', calls: 'Coups répétés rapides', meaning: 'Urgence / Secours — Stopper tout tir immédiatement' },
];

const GROUND_CLUES_LIST = [
  { id: 'SANG_BULLES', label: '🩸 Sang clair / bulles' },
  { id: 'SANG_FONCE', label: '🩸 Sang foncé' },
  { id: 'OS_PANSE', label: '🦴 Os / éclats' },
  { id: 'PANSE_INTESTIN', label: '🌿 Panse / intestin' },
  { id: 'POILS_COUPES', label: '🦌 Poils coupés' },
  { id: 'BOITEUX', label: '🐾 Boiteux / patte cassée' },
  { id: 'RIEN_SOL', label: '❌ Rien au sol' },
];

const POI_CATEGORIES = [
  { id: 'VEHICULE', label: 'Parking / 4x4', icon: '🛻', suggestions: ['Parking D42', 'Mon 4x4', 'Remorque gibier'] },
  { id: 'RDV', label: 'RDV / Cabane', icon: '📯', suggestions: ['Rond du matin', 'Cabane de chasse', 'Remorque'] },
  { id: 'MIRADOR', label: 'Mirador', icon: '🪜', suggestions: ['Mirador Chêne', 'Mirador Sud'] },
  { id: 'DANGER', label: 'Danger / Route', icon: '⚠️', suggestions: ['Route D42', 'Promeneurs / GR', 'Maison / Bâtiment'] },
  { id: 'INDICE', label: 'Coulée / Indice', icon: '🐾', suggestions: ['Coulée sanglier', 'Sang / Pied frais', 'Roncier / Remise'] },
  { id: 'REPERE_DIST', label: 'Repère distance', icon: '🪵', suggestions: ['Arbre repère 50 m', 'Souche limite 30°', 'Layon 100 m'] },
  { id: 'EAU', label: 'Point d’eau', icon: '💧', suggestions: ['Point d’eau / Ruisseau', 'Souille'] },
];

function getShotVisualMeta(shot) {
  if (shot.currentStatus === 'RECUPERE') return { label: 'RÉCUPÉRÉ', order: 4, color: '#10B981' };
  if (shot.currentStatus === 'RAS_DOUBLON') return { label: 'MANQUÉ / RAS', order: 5, color: '#6B7280' };
  if (shot.currentStatus === 'RECHERCHE_SANG' || shot.initialOutcome === 'BLESSE')
    return { label: 'BLESSÉ • ANSCHUSS GELÉ', order: 1, color: '#EF4444' };
  if (shot.initialOutcome === 'MORT_A_VUE') return { label: 'MORT SUR PLACE', order: 3, color: '#10B981' };
  return { label: 'À VÉRIFIER', order: 2, color: '#F59E0B' };
}

const INITIAL_HUNT_QUOTAS = [
  { id: 'SANGLIER', label: 'Sanglier', icon: '🐗', unlimited: true, quota: 99 },
  { id: 'CHEVREUIL', label: 'Chevreuil', icon: '🦌', unlimited: false, quota: 2 },
  { id: 'CERF', label: 'Cerf', icon: '🦌', unlimited: false, quota: 1 },
];

const INITIAL_HUNT_LINES = [
  { id: 'line-blue', name: 'Ligne Bleue', color: '#3B82F6', icon: '🔵', leaderName: 'Luc', leaderPost: '11', leaderApproved: true, shootingOpen: true },
  { id: 'line-red', name: 'Ligne Rouge', color: '#EF4444', icon: '🔴', leaderName: 'Didier', leaderPost: '4', leaderApproved: false, shootingOpen: false },
];

// Posts sit along the exterior perimeter of the enclosure; shots fire OUTWARD away from beaters.
const INITIAL_POSTS = [
  { id: 'p1', lineId: 'line-blue', number: '1', occupants: [{ name: 'Henri (Chef)', locked: true, isMe: false }], x: 292, y: 655, occupied: true, gpsLocked: true, isMe: false, note: 'Mirador Ouest' },
  { id: 'p4', lineId: 'line-red', number: '4', occupants: [{ name: 'Didier', locked: true, isMe: false }, { name: 'Léo (Invité)', locked: true, isMe: false }], x: 430, y: 266, occupied: true, gpsLocked: true, isMe: false, note: 'Ligne Nord • Binôme' },
  { id: 'p7', lineId: 'line-red', number: '7', occupants: [{ name: 'Camille', locked: true, isMe: false }], x: 675, y: 266, occupied: true, gpsLocked: true, isMe: false, note: 'Ligne Nord' },
  { id: 'p9', lineId: 'line-red', number: '9', occupants: [{ name: 'Marc', locked: true, isMe: false }], x: 910, y: 505, occupied: true, gpsLocked: false, manualRadioLocked: false, deadZoneSince: '08h16', isMe: false, note: 'Bordure Est • Fond de vallon' },
  { id: 'p11', lineId: 'line-blue', number: '11', occupants: [{ name: 'Luc', locked: true, isMe: false }], x: 435, y: 748, occupied: true, gpsLocked: true, isMe: false, note: 'Voisin gauche' },
  { id: 'p12', lineId: 'line-blue', number: '12', occupants: [{ name: 'Jean (Vous)', locked: true, isMe: true }], x: 575, y: 750, occupied: true, gpsLocked: true, isMe: true, note: 'Layon Sud' },
  { id: 'p13', lineId: 'line-blue', number: '13', occupants: [{ name: 'Michel', locked: true, isMe: false }], x: 715, y: 746, occupied: true, gpsLocked: true, isMe: false, note: 'Voisin droite' },
];

const INITIAL_BEATERS = [
  {
    id: 'rab-1',
    name: 'Thomas',
    dogs: '3 Fox-Terriers',
    x: 410,
    y: 465,
    heading: 65,
    lastSeenSec: 14,
    trail5m: [
      { x: 342, y: 496 },
      { x: 365, y: 485 },
      { x: 388, y: 475 },
      { x: 410, y: 465 },
    ],
  },
  {
    id: 'rab-2',
    name: 'Lucas',
    dogs: '2 Teckels',
    x: 575,
    y: 445,
    heading: 75,
    lastSeenSec: 115,
    trail5m: [
      { x: 508, y: 463 },
      { x: 530, y: 457 },
      { x: 553, y: 451 },
      { x: 575, y: 445 },
    ],
  },
  {
    id: 'rab-3',
    name: 'Rémi',
    dogs: 'Rouge de Hanovre',
    x: 545,
    y: 660,
    heading: 155,
    lastSeenSec: 18,
    trail5m: [
      { x: 518, y: 608 },
      { x: 528, y: 626 },
      { x: 536, y: 643 },
      { x: 545, y: 660 },
    ],
  },
];

const INITIAL_POIS = [
  { id: 'poi-1', categoryId: 'RDV', label: 'Cabane & Rond du Matin', notes: 'Émargement papier 8h00.', owner: 'Henri (Chef)', isOfficialChefPin: true, visibility: 'SHARED', validationStatus: 'APPROVED', x: 240, y: 840 },
  { id: 'poi-2', categoryId: 'VEHICULE', label: 'Parking Principal D42', notes: 'Stationnement remorques.', owner: 'Henri (Chef)', isOfficialChefPin: true, visibility: 'SHARED', validationStatus: 'APPROVED', x: 520, y: 875 },
  { id: 'poi-3', categoryId: 'DANGER', label: 'Route D42', notes: 'Limite Sud de sécurité — ne pas tirer vers la chaussée.', owner: 'Henri (Chef)', isOfficialChefPin: true, visibility: 'SHARED', validationStatus: 'APPROVED', x: 735, y: 870 },
];

const INITIAL_SHOTS = [
  {
    id: 'shot-1',
    traqueNumber: 1,
    postId: 'p4',
    postNumber: '4',
    isFromLockedPost: true,
    originCoords: { x: 430, y: 266 },
    originLat: 47.1889,
    originLng: 0.2384,
    hunterName: 'Didier',
    hunterPhone: '06 14 28 91 04',
    shotOrder: 1,
    species: 'SANGLIER',
    bulletsCount: 2,
    initialOutcome: 'BLESSE',
    distanceBucket: 'MID_50_100M',
    distanceMeters: 70,
    shotAzimuth: 340,
    flightAzimuth: 312,
    manualOffset: 0,
    manualFlightOffset: 0,
    currentStatus: 'RECHERCHE_SANG',
    shotDate: '22/11/2026',
    timestamp: '09:42',
    coolingElapsed: '2h 18m',
    groundClues: ['SANG_FONCE', 'OS_PANSE'],
    exactAnschuss: { x: 404, y: 196, lat: 47.18942, lng: 0.23788, accuracyM: 1.9 },
    caliber: '.30-06 (Balles demi-blindées)',
    estimatedWeightClass: 'Mâle ~75 kg',
    impactReaction: 'A accusé le coup, fuite basse',
    pistePolluee: 'Non — Chiens courants retenus',
    weatherNote: 'Sol humide, pluie fine stoppée à 10h15',
    parkingCoords: { lat: 47.1818, lng: 0.2409, label: 'Parking D42 (carrossable)' },
    unucrResult: null,
    braceletTag: '',
    syncedViaQr: false,
    notes: '2 balles tirées vers l’extérieur Nord, a accusé le coup.',
    archived: false,
  },
  {
    id: 'shot-2',
    traqueNumber: 1,
    postId: 'p7',
    postNumber: '7',
    isFromLockedPost: true,
    originCoords: { x: 675, y: 266 },
    originLat: 47.1887,
    originLng: 0.2439,
    hunterName: 'Camille',
    hunterPhone: '06 72 41 09 33',
    shotOrder: 1,
    species: 'CHEVREUIL',
    bulletsCount: 1,
    initialOutcome: 'MORT_A_VUE',
    distanceBucket: 'SHORT_0_50M',
    distanceMeters: 25,
    shotAzimuth: 18,
    flightAzimuth: null,
    manualOffset: 0,
    manualFlightOffset: 0,
    currentStatus: 'RECUPERE',
    shotDate: '22/11/2026',
    timestamp: '10:08',
    coolingElapsed: '1h 52m',
    groundClues: ['SANG_BULLES'],
    exactAnschuss: null,
    braceletTag: 'CHI-042',
    syncedViaQr: false,
    notes: 'Tombé net à 25m hors enceinte Nord-Est.',
    archived: false,
  },
  {
    id: 'shot-3',
    traqueNumber: 1,
    postId: 'p12',
    postNumber: '12',
    isFromLockedPost: true,
    originCoords: { x: 575, y: 750 },
    originLat: 47.1842,
    originLng: 0.2415,
    hunterName: 'Jean (Vous)',
    hunterPhone: '06 58 19 44 20',
    shotOrder: 1,
    species: 'SANGLIER',
    bulletsCount: 3,
    initialOutcome: 'RATE_INCERTAIN',
    distanceBucket: 'MID_50_100M',
    distanceMeters: 60,
    shotAzimuth: 168,
    flightAzimuth: 142,
    manualOffset: 0,
    manualFlightOffset: 0,
    currentStatus: 'A_VERIFIER',
    shotDate: '22/11/2026',
    timestamp: '10:19',
    coolingElapsed: '1h 41m',
    groundClues: [],
    exactAnschuss: null,
    braceletTag: '',
    syncedViaQr: true,
    notes: 'Compagnie sortie vers le Sud (hors enceinte).',
    archived: false,
  },
];

function polarToCartesian(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180.0;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function getCardinal(angle) {
  const norm = ((angle % 360) + 360) % 360;
  return ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(norm / 45) % 8];
}

function signedAngleDiffDeg(fromDeg, toDeg) {
  return ((((toDeg - fromDeg) % 360) + 540) % 360) - 180;
}

function computeParallaxFlightAzimuth(impactAzDeg, sightFlightAzDeg, distMeters) {
  const th1 = ((Math.round(impactAzDeg) % 360) + 360) % 360;
  const th2 = ((Math.round(sightFlightAzDeg) % 360) + 360) % 360;
  if (Math.abs(signedAngleDiffDeg(th1, th2)) < 5) {
    return th2;
  }
  const d = Math.max(5, Number(distMeters) || 30);
  const dVanish = Math.max(d + 25, d * 1.25);
  const r1 = (th1 * Math.PI) / 180.0;
  const r2 = (th2 * Math.PI) / 180.0;
  const fx = dVanish * Math.sin(r2) - d * Math.sin(r1);
  const fy = dVanish * Math.cos(r2) - d * Math.cos(r1);
  if (Math.hypot(fx, fy) < 1e-3) {
    return th2;
  }
  return ((Math.round((Math.atan2(fx, fy) * 180.0) / Math.PI) % 360) + 360) % 360;
}

function describeSvgWedge(cx, cy, r, startDeg, endDeg) {
  const sweep = (((endDeg - startDeg) % 360) + 360) % 360;
  if (sweep <= 0.5) return '';
  const pStart = polarToCartesian(cx, cy, r, startDeg);
  const pEnd = polarToCartesian(cx, cy, r, endDeg);
  const largeArc = sweep > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${pStart.x.toFixed(1)} ${pStart.y.toFixed(1)} A ${r} ${r} 0 ${largeArc} 1 ${pEnd.x.toFixed(1)} ${pEnd.y.toFixed(1)} Z`;
}

function computeOutwardAzimuthDeg(post, enceintePts) {
  if (!enceintePts || enceintePts.length === 0) return 180;
  const cx = enceintePts.reduce((acc, p) => acc + p.x, 0) / enceintePts.length;
  const cy = enceintePts.reduce((acc, p) => acc + p.y, 0) / enceintePts.length;

  if (enceintePts.length >= 3) {
    const edgeInfos = [];
    for (let i = 0; i < enceintePts.length; i++) {
      const a = enceintePts[i];
      const b = enceintePts[(i + 1) % enceintePts.length];
      const abx = b.x - a.x;
      const aby = b.y - a.y;
      const len2 = abx * abx + aby * aby;
      if (len2 < 1e-6) continue;
      const len = Math.sqrt(len2);
      const t = Math.max(0, Math.min(1, ((post.x - a.x) * abx + (post.y - a.y) * aby) / len2));
      const projX = a.x + t * abx;
      const projY = a.y + t * aby;
      const dist = Math.hypot(post.x - projX, post.y - projY);
      let nx = -aby / len;
      let ny = abx / len;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      if (nx * (mx - cx) + ny * (my - cy) < 0) {
        nx = -nx;
        ny = -ny;
      }
      edgeInfos.push({ dist, nx, ny });
    }
    if (edgeInfos.length > 0) {
      const minDist = Math.min(...edgeInfos.map((e) => e.dist));
      if (minDist <= 85) {
        let sumNx = 0;
        let sumNy = 0;
        edgeInfos.forEach((e) => {
          if (e.dist <= minDist + 16) {
            sumNx += e.nx;
            sumNy += e.ny;
          }
        });
        if (Math.hypot(sumNx, sumNy) > 1e-4) {
          return Math.round(((Math.atan2(sumNx, -sumNy) * 180) / Math.PI + 360) % 360);
        }
      }
    }
  }

  const dx = post.x - cx;
  const dy = post.y - cy;
  return Math.round(((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360);
}

function computePostSafety30Sectors(post, allPosts, enceintePts) {
  const outwardAz = computeOutwardAzimuthDeg(post, enceintePts);
  let bestCcw = null;
  let bestCw = null;

  (allPosts || []).forEach((other) => {
    if (!other || other.id === post.id) return;
    const dist = Math.hypot(other.x - post.x, other.y - post.y);
    const maxDist = post.lineId && other.lineId === post.lineId ? 320 : 250;
    if (dist < 10 || dist > maxDist) return;
    const az = Math.round(((Math.atan2(other.x - post.x, -(other.y - post.y)) * 180) / Math.PI + 360) % 360);
    const diff = signedAngleDiffDeg(outwardAz, az);
    if (diff <= -45 && diff >= -115) {
      if (!bestCcw || dist < bestCcw.dist) bestCcw = { dist, az };
    } else if (diff >= 45 && diff <= 115) {
      if (!bestCw || dist < bestCw.dist) bestCw = { dist, az };
    }
  });

  const ccwLineAz = bestCcw ? bestCcw.az : (outwardAz - 90 + 360) % 360;
  const cwLineAz = bestCw ? bestCw.az : (outwardAz + 90) % 360;
  const safeStartAz = (ccwLineAz + 30) % 360;
  const safeEndAz = (cwLineAz - 30 + 360) % 360;
  const ccwMidAz = (ccwLineAz + 15) % 360;
  const cwMidAz = (cwLineAz - 15 + 360) % 360;

  return {
    outwardAz,
    ccwLineAz,
    safeStartAz,
    ccwMidAz,
    safeEndAz,
    cwLineAz,
    cwMidAz,
  };
}

function computePostDangerSectors(post, allPois, maxMeters = 300) {
  if (!post || !allPois || allPois.length === 0) return [];
  const halfAngle = 18;
  return allPois
    .filter((poi) => poi && poi.categoryId === 'DANGER')
    .map((poi) => {
      const dx = poi.x - post.x;
      const dy = poi.y - post.y;
      const distMeters = Math.max(10, Math.round(Math.hypot(dx, dy) * 0.55));
      const bearing = Math.round(((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360);
      return {
        id: poi.id,
        label: poi.label,
        notes: poi.notes || '',
        distMeters,
        bearing,
        cardinal: getCardinal(bearing),
        halfAngle,
        startAz: (bearing - halfAngle + 360) % 360,
        endAz: (bearing + halfAngle) % 360,
      };
    })
    .filter((d) => d.distMeters <= maxMeters)
    .sort((a, b) => a.distMeters - b.distMeters);
}

function computePolygonMetrics(pts) {
  if (!pts || pts.length === 0) return { hectares: 0, perimeterKm: 0, bbox: null };
  if (pts.length === 1) return { hectares: 0, perimeterKm: 0, bbox: null };
  if (pts.length === 2) {
    const segPx = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    return { hectares: 0, perimeterKm: Number(((segPx * 2.4) / 1000).toFixed(1)), bbox: null };
  }
  let areaPx = 0;
  let perimPx = 0;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < pts.length; i++) {
    const j = (i + 1) % pts.length;
    areaPx += pts[i].x * pts[j].y - pts[j].x * pts[i].y;
    perimPx += Math.hypot(pts[j].x - pts[i].x, pts[j].y - pts[i].y);
    if (pts[i].x < minX) minX = pts[i].x;
    if (pts[i].x > maxX) maxX = pts[i].x;
    if (pts[i].y < minY) minY = pts[i].y;
    if (pts[i].y > maxY) maxY = pts[i].y;
  }
  const hectares = Math.max(1, Math.round(((Math.abs(areaPx) / 2) * 5.76) / 10000));
  const perimeterKm = Number(((perimPx * 2.4) / 1000).toFixed(1));
  return {
    hectares,
    perimeterKm,
    // +300m calibrated safety buffer around enceinte
    bbox: { x: minX - 42, y: minY - 42, w: maxX - minX + 84, h: maxY - minY + 84 },
  };
}

const DEFAULT_ENCEINTE_POINTS = [
  { x: 295, y: 265 },
  { x: 905, y: 265 },
  { x: 915, y: 745 },
  { x: 285, y: 755 },
];

const IGN_PLACE_SUGGESTIONS = [
  {
    id: 'ign-bruyeres',
    label: 'Les Bruyères, Vallée de la Choisille',
    context: '37390 • Mettray (Indre-et-Loire)',
    kind: 'Lieu-dit IGN',
    lat: 47.4482,
    lng: 0.6489,
    pt: { x: 540, y: 430 },
    targetZoom: 1.4,
    targetZLabel: 'Vue Lieu-dit',
  },
  {
    id: 'ign-chinon',
    label: 'Forêt Domaniale de Chinon (Carrefour Étoile)',
    context: '37420 • Huismes / Chinon (ONF)',
    kind: 'Forêt ONF',
    lat: 47.2286,
    lng: 0.3042,
    pt: { x: 420, y: 560 },
    targetZoom: 0.72,
    targetZLabel: 'Vue Massif',
  },
  {
    id: 'ign-chambord',
    label: 'Domaine de Chambord — Parcelle 142',
    context: '41250 • Chambord (Loir-et-Cher)',
    kind: 'Parcelle',
    lat: 47.6161,
    lng: 1.5172,
    pt: { x: 760, y: 360 },
    targetZoom: 2.0,
    targetZLabel: 'Vue Parcelle',
  },
  {
    id: 'ign-loches',
    label: 'Forêt de Loches — Carrefour des Étangs',
    context: '37600 • Ferrière-sur-Beaulieu',
    kind: 'Lieu-dit IGN',
    lat: 47.1418,
    lng: 1.0419,
    pt: { x: 675, y: 635 },
    targetZoom: 1.4,
    targetZLabel: 'Vue Lieu-dit',
  },
];

const SAVED_ENCEINTES = [
  {
    id: 'enc-bruyeres',
    name: 'Les Bruyères (Enceinte Nord)',
    territory: 'ACCA des Bruyères',
    locationLabel: 'Les Bruyères, Vallée de la Choisille (47.4482°N, 0.6489°E)',
    coords: { lat: 47.4482, lng: 0.6489 },
    centerPt: { x: 540, y: 430 },
    points: DEFAULT_ENCEINTE_POINTS,
    lines: INITIAL_HUNT_LINES,
    posts: INITIAL_POSTS,
    pois: INITIAL_POIS,
    pdfName: 'Reglement_Securite_Battue_2026.pdf',
  },
  {
    id: 'enc-combe',
    name: 'La Combe Sud (Chênaie)',
    territory: 'ACCA des Bruyères',
    locationLabel: 'Forêt de Loches — Carrefour des Étangs (47.1418°N, 1.0419°E)',
    coords: { lat: 47.1418, lng: 1.0419 },
    centerPt: { x: 675, y: 635 },
    points: [
      { x: 320, y: 310 },
      { x: 860, y: 295 },
      { x: 890, y: 710 },
      { x: 340, y: 725 },
    ],
    lines: [INITIAL_HUNT_LINES[0]],
    posts: INITIAL_POSTS.slice(0, 4),
    pois: INITIAL_POIS.slice(0, 2),
    pdfName: 'Reglement_Securite_Battue_2026.pdf',
  },
];

function computeEstimatedIgnMb(hectares, postsCount, layers = {}) {
  const areaFactor = Math.max(35, hectares || 140) / 140;
  const activeCount = [layers.ignTopo !== false, layers.ignOrtho !== false, layers.parcellesOnf !== false, Boolean(layers.cadastre)].filter(Boolean).length;
  const layerScale = Math.max(0.35, activeCount / 4);
  const completeMb = Number((3.8 + 8.6 * areaFactor * layerScale + postsCount * 0.25).toFixed(1));
  const vitalMb = Number(Math.max(1.8, Math.min(4.8, 1.6 + 0.9 * areaFactor)).toFixed(1));
  return { vitalMb, completeMb };
}

function isAzimuthInsideRed30(azimuthDeg, sectors, shootingRule = 'OUTSIDE_ONLY', dangerSectors = []) {
  if (Array.isArray(dangerSectors) && dangerSectors.length > 0) {
    const hitDanger = dangerSectors.find(
      (d) => Math.abs(signedAngleDiffDeg(azimuthDeg, d.bearing)) <= (d.halfAngle || 18)
    );
    if (hitDanger) {
      return {
        inRed: true,
        kind: 'DANGER',
        reason: `⛔ AXE DANGER SIGNALÉ : ${hitDanger.label} (${hitDanger.distMeters} m) !`,
      };
    }
  }
  if (!sectors) return { inRed: false, kind: null, reason: '' };
  const diffCcw = Math.abs(signedAngleDiffDeg(azimuthDeg, sectors.ccwLineAz));
  const diffCw = Math.abs(signedAngleDiffDeg(azimuthDeg, sectors.cwLineAz));
  if (diffCcw <= 30 || diffCw <= 30) {
    return { inRed: true, kind: 'NEIGHBOR_30', reason: '⛔ Angle dans les 30° de sécurité voisin !' };
  }
  if (shootingRule === 'OUTSIDE_ONLY') {
    const diffOut = Math.abs(signedAngleDiffDeg(azimuthDeg, sectors.outwardAz));
    if (diffOut > 95) {
      return { inRed: true, kind: 'TRAQUE', reason: '⛔ Tir orienté vers l’intérieur de la traque (interdit par la consigne) !' };
    }
  }
  return { inRed: false, kind: null, reason: '' };
}

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [theme, setTheme] = useState('dark'); // 'dark' = Tactical OLED | 'light' = Topo Soleil
  const [simToolbarOpen, setSimToolbarOpen] = useState(false);
  const [isOfflineZoneBlanche, setIsOfflineZoneBlanche] = useState(false);
  const [uxShotMode, setUxShotMode] = useState('HUD_1_SCREEN'); // 'HUD_1_SCREEN' | 'GUIDED_2_STEP'
  const [appScreen, setAppScreen] = useState('HOME'); // 'HOME' | 'JOIN' | 'CREATE' | 'IN_SESSION'
  const [activeTab, setActiveTab] = useState('POSTE'); // 'POSTE' | 'CARTE' | 'CHEF' | 'PARAMETRES'

  // Hunt Rules (Chef PDF + Free Note Only — No hardcoded generic safety pills)
  const [huntRules, setHuntRules] = useState({
    pdfName: 'Reglement_Securite_Battue_2026.pdf',
    pdfPages: 2,
    pdfContent:
      'RÈGLEMENT INTERNE DE LA SOCIÉTÉ DE CHASSE :\n• Émargement du registre papier obligatoire au rond du matin avant toute mise en place.\n• Espèces et bracelets attribués selon le plan de chasse affiché.\n• Fin de traque annoncée par 3 coups longs de trompe : décharger immédiatement les armes.\n• Tout Anschuss d’animal blessé est strictement gelé pour le conducteur UNUCR.',
    chefFreeNote: 'Rendez-vous cabane à 12h15 pour le tableau de la matinée.',
  });
  const [huntQuotas, setHuntQuotas] = useState(INITIAL_HUNT_QUOTAS);
  const [rulesAckAccepted, setRulesAckAccepted] = useState(true);
  const [rulesAckTimestamp, setRulesAckTimestamp] = useState('08:14');
  const [rulesModalOpen, setRulesModalOpen] = useState(false);

  // Offline Map Package (+300m buffer • Smart Tiering & Proximity Sharing)
  const [mapsDownloaded, setMapsDownloaded] = useState(true);
  const [ignDownloadProgress, setIgnDownloadProgress] = useState(100);
  const [ignDownloadMode, setIgnDownloadMode] = useState('CACHE_READY'); // 'CACHE_READY' | '4G_DOWNLOADING' | 'P2P_TRANSFERRING' | 'MISSING'
  const [p2pRelayActive, setP2pRelayActive] = useState(true);
  const [autoProximityMesh, setAutoProximityMesh] = useState(true);
  const [meshRelayLog, setMeshRelayLog] = useState([
    { id: 'hop-1', time: '09:43', text: 'Tir P#4 (Didier) relayé auto via P#7 (Camille • Passerelle 4G)' },
  ]);
  const [p2pConnectedPeerId, setP2pConnectedPeerId] = useState(null);
  const [syncModalTab, setSyncModalTab] = useState('P2P'); // 'P2P' | 'QR'
  const [qrDisplayRoleMode, setQrDisplayRoleMode] = useState('HUNTER_SUMMARY'); // 'HUNTER_SUMMARY' | 'CHEF_MASTER'
  const [lineReadinessExpanded, setLineReadinessExpanded] = useState(false);

  // V2-Ready Territory, Weapon Caliber & Saved Enclosures Library
  const [territoryName, setTerritoryName] = useState('ACCA des Bruyères');
  const [hunterCaliber, setHunterCaliber] = useState('.30-06');
  const [joinStep, setJoinStep] = useState(1); // 1: Code, Carte & Règlement | 2: Rôle, Ligne & Poste
  const [joinCodeConfirmed, setJoinCodeConfirmed] = useState(true);
  const [joinRequestedRole, setJoinRequestedRole] = useState('POSTE'); // 'POSTE' | 'RABATTEUR' | 'CHEF_LIGNE' | 'CO_CHEF'
  const [joinFieldPlacement, setJoinFieldPlacement] = useState('POSTE'); // 'POSTE' | 'RABATTEUR'
  const [joinWantsLineLeader, setJoinWantsLineLeader] = useState(false);
  const [joinWantsCoChef, setJoinWantsCoChef] = useState(false);
  const [isApprovedCoChef, setIsApprovedCoChef] = useState(false);
  const [pendingCoChefRequests, setPendingCoChefRequests] = useState([]);
  const [settingsSubTab, setSettingsSubTab] = useState('TERRAIN'); // 'TERRAIN' | 'CARTES'
  const [savedEnceintes, setSavedEnceintes] = useState(SAVED_ENCEINTES);
  const [simEmptyHome, setSimEmptyHome] = useState(false);
  const [wizardReturnScreen, setWizardReturnScreen] = useState('HOME');

  // 5-Step Hunt Creation Wizard State
  const [createStep, setCreateStep] = useState(1);
  const [wizardSearchQuery, setWizardSearchQuery] = useState('');
  const [wizardSearchOpen, setWizardSearchOpen] = useState(false);
  const wizardSearchInputRef = useRef(null);
  const [wizMapFullscreenStep, setWizMapFullscreenStep] = useState(null); // null | 2 | 4
  const [wizardCenterPt, setWizardCenterPt] = useState({ x: 600, y: 520 });
  const [wizardCoords, setWizardCoords] = useState({ lat: 47.3914, lng: 0.6821 });
  const [wizardLocationLabel, setWizardLocationLabel] = useState('Position GPS actuelle (47.3914°N, 0.6821°E)');
  const [wizardTerritoryDraft, setWizardTerritoryDraft] = useState('ACCA des Bruyères');
  const [wizardHuntName, setWizardHuntName] = useState('Chasse Communale');
  const [wizardFirstDriveName, setWizardFirstDriveName] = useState('Battue #1 — Les Bruyères');
  const [wizardPdfFileName, setWizardPdfFileName] = useState('Reglement_Securite_Battue_2026.pdf');
  const [wizardChefFreeRule, setWizardChefFreeRule] = useState('Rendez-vous cabane à 12h15 pour le tableau de la matinée.');
  const [wizardEnceintePoints, setWizardEnceintePoints] = useState([]);
  const [wizardEnceinteHistory, setWizardEnceinteHistory] = useState([]);
  const [selectedWizardVertexIdx, setSelectedWizardVertexIdx] = useState(null);
  const [wizardIgnLayers, setWizardIgnLayers] = useState({ ignTopo: true, ignOrtho: true, parcellesOnf: true, cadastre: true, p2pArchive: true });
  const [wizardStep2MapBg, setWizardStep2MapBg] = useState('TOPO'); // 'TOPO' (Plan IGN) default on creation | 'SAT'
  const [wizShowOnf, setWizShowOnf] = useState(false);
  const [wizShowCadastre, setWizShowCadastre] = useState(false);
  const [wizardHideTallyDraft, setWizardHideTallyDraft] = useState(false);
  const [wizardReserveWoundedDraft, setWizardReserveWoundedDraft] = useState(true);
  const [wizardShootingRuleDraft, setWizardShootingRuleDraft] = useState('OUTSIDE_ONLY'); // 'OUTSIDE_ONLY' | 'BOTH'
  const [wizardQuotas, setWizardQuotas] = useState(INITIAL_HUNT_QUOTAS);
  const [wizardCustomSpeciesInput, setWizardCustomSpeciesInput] = useState('');
  const [wizardCustomSpeciesQuota, setWizardCustomSpeciesQuota] = useState(1);
  const [wizardCustomSpeciesUnlimited, setWizardCustomSpeciesUnlimited] = useState(false);
  const [wizardStep4ViewMode, setWizardStep4ViewMode] = useState('MAP'); // 'MAP' | 'LIST'
  const [wizardMapTool, setWizardMapTool] = useState('ADD_POST'); // 'MOVE' | 'ADD_POST' | 'ADD_PIN'
  const [wizardDraftLines, setWizardDraftLines] = useState(INITIAL_HUNT_LINES);
  const [activeWizardLineBrush, setActiveWizardLineBrush] = useState('line-blue'); // null | lineId
  const [wizardDraftPosts, setWizardDraftPosts] = useState(INITIAL_POSTS);
  const [wizardDraftPois, setWizardDraftPois] = useState(INITIAL_POIS);
  const [wizardPinCat, setWizardPinCat] = useState('RDV');
  const [wizardPinLabel, setWizardPinLabel] = useState('');
  const wizSvgRef = useRef(null);
  const [wizMapZoom, setWizMapZoom] = useState(1.0);
  const [wizMapPan, setWizMapPan] = useState({ x: 0, y: 0 });
  const wizPanRef = useRef({ active: false, startX: 0, startY: 0, panX: 0, panY: 0, moved: false });
  const draggingWizCenterRef = useRef(false);
  const draggingWizVertexIdxRef = useRef(null);
  const wizVertexDidDragRef = useRef(false);
  const draggingStep4ItemRef = useRef(null);
  const step4DidDragRef = useRef(false);
  const [chefSosAlert, setChefSosAlert] = useState(null);
  const [qrScannerOpen, setQrScannerOpen] = useState(false);
  const [qrScannedHunters, setQrScannedHunters] = useState([]);

  // Live Hunt Session State (Starts chronologically at 1. Mise en place so arrivals can be tested end-to-end)
  const [traquePhase, setTraquePhase] = useState('MISE_EN_PLACE');
  const [currentTraqueNum, setCurrentTraqueNum] = useState(1);
  const [viewedTraqueFilter, setViewedTraqueFilter] = useState(1); // 1 | 2 | 'ALL'
  const [traquesHistory, setTraquesHistory] = useState([
    { number: 1, name: 'Battue #1 • Les Bruyères', savedPostNumber: '12' },
  ]);
  const [simRole, setSimRole] = useState('CHEF'); // 'CHEF' | 'CHEF_LIGNE' | 'POSTE' | 'RABATTEUR'
  const isFullChef = simRole === 'CHEF' || isApprovedCoChef;
  const [hideTallyFromHunters, setHideTallyFromHunters] = useState(false);
  const [reserveBraceletOnWounded, setReserveBraceletOnWounded] = useState(true);
  const [shootingDirectionRule, setShootingDirectionRule] = useState('OUTSIDE_ONLY'); // 'OUTSIDE_ONLY' | 'BOTH'
  const [silentPostMode, setSilentPostMode] = useState(true);
  const [pocketLockEnabled, setPocketLockEnabled] = useState(false);
  const [toolsDrawerOpen, setToolsDrawerOpen] = useState(false);
  const [posteSubTab, setPosteSubTab] = useState('POSITION'); // 'POSITION' | 'GIBIER'
  const [posteModifyOpen, setPosteModifyOpen] = useState(false);
  const [posteSelectorOpen, setPosteSelectorOpen] = useState(false);
  const [posteLineFilter, setPosteLineFilter] = useState('ALL');
  const [posteTechOpen, setPosteTechOpen] = useState(false);
  const [beaterGpsActive, setBeaterGpsActive] = useState(true);
  const [chefPilotageExpanded, setChefPilotageExpanded] = useState(true);
  const [editingChefPostId, setEditingChefPostId] = useState(null);
  const [editingChefPostNameDraft, setEditingChefPostNameDraft] = useState('');
  const [shotTargetPostOverride, setShotTargetPostOverride] = useState(null);
  const [proxyPhotoAccordionOpen, setProxyPhotoAccordionOpen] = useState(false);
  const [lastSavedProxyPost, setLastSavedProxyPost] = useState(null);
  const [coneFineAdjustOpen, setConeFineAdjustOpen] = useState(false);
  const [shotCustomSpeciesOpen, setShotCustomSpeciesOpen] = useState(false);
  const [shotCustomSpeciesInput, setShotCustomSpeciesInput] = useState('');
  const [wizardStep3UndoStack, setWizardStep3UndoStack] = useState([]);
  const [pendingCloudOutboxCount, setPendingCloudOutboxCount] = useState(0);
  const [simRealSensors, setSimRealSensors] = useState(false);
  const [simRealCamera, setSimRealCamera] = useState(false);
  const [wifiHotspotOpen, setWifiHotspotOpen] = useState(false);
  const [hornMemoOpen, setHornMemoOpen] = useState(false);
  const [sosModalOpen, setSosModalOpen] = useState(false);
  const [layersSheetOpen, setLayersSheetOpen] = useState(false);
  const [chefSubTab, setChefSubTab] = useState('PARTAGE'); // 'PARTAGE' | 'LIGNES' | 'TABLEAU'
  const [confirmDialog, setConfirmDialog] = useState(null);
  const [huntLines, setHuntLines] = useState(() =>
    INITIAL_HUNT_LINES.map((l) => ({ ...l, shootingOpen: false }))
  );
  const [expandedChefLineIds, setExpandedChefLineIds] = useState({});
  const [chefShotsExpanded, setChefShotsExpanded] = useState(true);
  const [chefShotsFilter, setChefShotsFilter] = useState('CURRENT'); // 'CURRENT' | 'ALL'
  const [mapShotDensityMode, setMapShotDensityMode] = useState('AUTO'); // 'AUTO' | 'SECURITY_ONLY' | 'ALL'
  const [mapSafetyAnglesMode, setMapSafetyAnglesMode] = useState('MY_POST'); // 'MY_POST' | 'ALL_POSTS' | 'OFF'
  const [chefHarvestModal, setChefHarvestModal] = useState(null);
  const [chefQuotaEditMode, setChefQuotaEditMode] = useState(false);
  const [myLineLeaderRequested, setMyLineLeaderRequested] = useState(false);
  const [joinLineFilter, setJoinLineFilter] = useState('line-blue'); // 'ALL' | 'NONE' | lineId
  const [headerPhaseSheetOpen, setHeaderPhaseSheetOpen] = useState(false);
  const [sessionInfo, setSessionInfo] = useState({
    name: 'Chasse Communale',
    pin: '482916',
    hunterName: 'Jean',
    role: 'Chef',
    postNumber: '12',
  });

  // Post GPS Synchronization & Stake Lock State (Starts UNSYNCED so arrival workflow works from launch)
  const [postGpsSyncState, setPostGpsSyncState] = useState('UNSYNCED'); // 'UNSYNCED' | 'CALIBRATING' | 'LOCKED'
  const [postGpsAccuracy, setPostGpsAccuracy] = useState(2.4);
  const [postGpsOffsetMeters, setPostGpsOffsetMeters] = useState(14);
  const [postExactCoords, setPostExactCoords] = useState({ lat: 47.1842, lng: 0.2415 });
  const [postStakeRecalibratedCount, setPostStakeRecalibratedCount] = useState(0);
  const [chefGpsWarningBanner, setChefGpsWarningBanner] = useState(false);

  const [posts, setPosts] = useState(() =>
    INITIAL_POSTS.map((p) => (p.number === '12' ? { ...p, gpsLocked: false, manualRadioLocked: false } : p))
  );
  const [beaters] = useState(INITIAL_BEATERS);
  const [pois, setPois] = useState(INITIAL_POIS);
  const [shots, setShots] = useState([]);
  const [enceintePoints, setEnceintePoints] = useState(DEFAULT_ENCEINTE_POINTS);
  const [showArchivedTrash, setShowArchivedTrash] = useState(false);

  // Modals & Notifications
  const [pushBanner, setPushBanner] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimeoutRef = useRef(null);
  const [bloodDogSheetShotId, setBloodDogSheetShotId] = useState(null);
  const [qrSyncModalOpen, setQrSyncModalOpen] = useState(false);
  const [bilanModalOpen, setBilanModalOpen] = useState(false);
  const [newTraqueModalOpen, setNewTraqueModalOpen] = useState(false);
  const [newTraqueNameDraft, setNewTraqueNameDraft] = useState('Battue #2 — La Combe Sud');

  // Tactical Map State
  const [carteSubView, setCarteSubView] = useState('MAP'); // 'MAP' | 'SHOTS_LIST' | 'POSTS_PINS_LIST'
  const [mapFilter, setMapFilter] = useState('ALL');
  const [mapStyle, setMapStyle] = useState('TOPO'); // 'TOPO' | 'SAT'
  const [showOnfOverlay, setShowOnfOverlay] = useState(true);
  const [showCadastreOverlay, setShowCadastreOverlay] = useState(false);
  const [mapCompassMode, setMapCompassMode] = useState('NORTH_UP'); // 'NORTH_UP' | 'HEADING_UP'
  const [mapZoom, setMapZoom] = useState(1.0);
  const [mapPan, setMapPan] = useState({ x: 0, y: 0 });
  const [tacticalMapFullscreen, setTacticalMapFullscreen] = useState(false);
  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const [selectedShotId, setSelectedShotId] = useState(null);
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [selectedPoiId, setSelectedPoiId] = useState(null);
  const tacticalSvgRef = useRef(null);
  const [isPlacingMapPin, setIsPlacingMapPin] = useState(false);
  const [addPinModalOpen, setAddPinModalOpen] = useState(false);
  const [newPinCoordsMode, setNewPinCoordsMode] = useState('MAP_POINT'); // 'MAP_POINT' | 'MY_GPS'
  const [newPinMapCoords, setNewPinMapCoords] = useState({ x: 610, y: 810 });
  const [newPinScope, setNewPinScope] = useState('PERSONAL'); // 'PERSONAL' | 'SHARED'
  const [newPinCategory, setNewPinCategory] = useState('INDICE');
  const [newPinLabel, setNewPinLabel] = useState('');
  const [newPinNotes, setNewPinNotes] = useState('');
  const [angleCheckCameraOpen, setAngleCheckCameraOpen] = useState(false);
  const [angleCheckAzimuth, setAngleCheckAzimuth] = useState(180);
  const angleCheckDragRef = useRef(null);

  // Shot Declaration Modal State (+ TIR)
  const [shotWizardOpen, setShotWizardOpen] = useState(false);
  const [hornAckTraqueNum, setHornAckTraqueNum] = useState(null);
  const [editingShotId, setEditingShotId] = useState(null);
  const [wizardStage, setWizardStage] = useState('CAMERA_IMPACT'); // 'QUALIFY' | 'CAMERA_IMPACT' | 'CAMERA_FLIGHT' | 'CONE_ADJUST' | 'SAVED_FLASH'
  const [showConeNotes, setShowConeNotes] = useState(true);
  const [showConeCaliber, setShowConeCaliber] = useState(false);
  const [draftCaliber, setDraftCaliber] = useState('.30-06');
  const [impactPhotoTaken, setImpactPhotoTaken] = useState(false);
  const [flightPhotoTaken, setFlightPhotoTaken] = useState(false);
  const [draftIsFromLockedPost, setDraftIsFromLockedPost] = useState(true);
  const [draftSpecies, setDraftSpecies] = useState('SANGLIER');
  const [draftBulletsCount, setDraftBulletsCount] = useState(1);
  const [draftOutcome, setDraftOutcome] = useState('BLESSE');
  const [draftDistance, setDraftDistance] = useState('SHORT_0_50M');
  const [draftDistanceMeters, setDraftDistanceMeters] = useState(30);
  const [draftNotes, setDraftNotes] = useState('');
  const [coneMapExpanded, setConeMapExpanded] = useState(false);
  const [liveAzimuth, setLiveAzimuth] = useState(172);
  const [magnetometerState, setMagnetometerState] = useState('NOMINAL'); // 'NOMINAL' | 'ANOMALY' | 'UNAVAILABLE'
  const magneticInterference = magnetometerState === 'ANOMALY';
  const setMagneticInterference = (val) => setMagnetometerState(val ? 'ANOMALY' : 'NOMINAL');
  const cycleMagnetometerState = () =>
    setMagnetometerState((prev) => (prev === 'NOMINAL' ? 'ANOMALY' : prev === 'ANOMALY' ? 'UNAVAILABLE' : 'NOMINAL'));
  const [capturedImpactAzimuth, setCapturedImpactAzimuth] = useState(172);
  const [capturedFlightAzimuth, setCapturedFlightAzimuth] = useState(145);
  const [coneAdjustZoom, setConeAdjustZoom] = useState(1.15);
  const [coneAdjustPan, setConeAdjustPan] = useState({ x: 0, y: 0 });
  const [coneMapLayer, setConeMapLayer] = useState('SAT'); // 'SAT' (BD ORTHO default for visual landmark alignment) | 'TOPO'
  const draggingVectorRef = useRef(null);
  const coneIsPanningRef = useRef(false);
  const conePanStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const coneSvgRef = useRef(null);
  const cameraDragStartRef = useRef(null);

  // Theme tokens
  const isDark = theme === 'dark';
  const ui = {
    appBg: isDark ? 'bg-[#0B120E] text-[#F4F7F4]' : 'bg-[#F3F4EE] text-[#111C15]',
    card: isDark ? 'bg-[#121E18] border-[#264232] text-[#F4F7F4]' : 'bg-white border-[#CFD8D0] text-[#111C15]',
    cardAlt: isDark ? 'bg-[#182920] border-[#2E523D] text-[#F4F7F4]' : 'bg-[#E7ECE6] border-[#C5D1C7] text-[#111C15]',
    subHeaderBg: isDark ? 'bg-[#101B15] border-[#264232]' : 'bg-[#E5EBE4] border-[#C5D1C7]',
    muted: isDark ? 'text-[#9DB6A4]' : 'text-[#4A5D50]',
    badgeGreen: isDark
      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
      : 'bg-emerald-100 text-emerald-950 border border-emerald-500',
    badgeBlue: isDark
      ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
      : 'bg-sky-100 text-sky-950 border border-sky-500',
    badgeAmber: isDark
      ? 'bg-amber-500/20 text-amber-300 border border-amber-400/60'
      : 'bg-amber-100 text-amber-950 border border-amber-600',
    badgeRed: isDark
      ? 'bg-red-500/20 text-red-300 border border-red-500/60'
      : 'bg-red-100 text-red-950 border border-red-500',
    chipNeutral: isDark
      ? 'bg-black/30 text-neutral-200 border border-white/15'
      : 'bg-stone-200 text-stone-900 border border-stone-400',
    textGreen: isDark ? 'text-emerald-400' : 'text-emerald-800',
    textAmber: isDark ? 'text-amber-400' : 'text-amber-800',
    textSky: isDark ? 'text-sky-400' : 'text-sky-800',
    textRed: isDark ? 'text-red-400' : 'text-red-700',
    textAccent: isDark ? 'text-[#FF8A4C]' : 'text-[#9A3412]',
    primaryBtn: isDark
      ? 'bg-[#FF5500] hover:bg-[#FF6214] text-[#0B120E] font-black rounded-full border-2 border-white/95 ring-2 ring-[#FF5500] shadow-lg shadow-[#FF5500]/30 active:scale-95 transition-all'
      : 'bg-[#FF5500] hover:bg-[#FF6214] text-[#0B120E] font-black rounded-full border-2 border-[#0B120E] ring-2 ring-[#FF5500]/60 shadow-lg shadow-[#FF5500]/25 active:scale-95 transition-all',
    secondaryGreenBtn:
      'bg-[#1F5E3B] hover:bg-[#277248] text-white font-black rounded-full border-2 border-white/85 ring-2 ring-[#1F5E3B] shadow-md active:scale-95 transition-all',
  };

  const currentPhaseMeta = HUNT_PHASES.find((p) => p.id === traquePhase) || HUNT_PHASES[2];

  // ==========================================================================
  // LIVE HARVEST & BRACELETS TALLY + LAST BRACELET / OFFLINE ALERT
  // ==========================================================================
  const harvestTally = useMemo(() => {
    const validShots = shots.filter((s) => !s.archived && s.currentStatus !== 'RAS_DOUBLON');
    const totalBulletsFired = shots.filter((s) => !s.archived).reduce((acc, s) => acc + (s.bulletsCount || 1), 0);

    const rows = huntQuotas.map((q) => {
      const matching = validShots.filter((s) => s.species === q.id || s.species.toUpperCase() === q.label.toUpperCase());
      const harvestedShots = matching.filter((s) => s.currentStatus === 'RECUPERE' || s.initialOutcome === 'MORT_A_VUE');
      const pendingShots = matching.filter((s) => s.currentStatus !== 'RECUPERE' && s.initialOutcome !== 'MORT_A_VUE');
      const harvested = harvestedShots.length;
      const woundedInSearch = matching.filter(
        (s) => s.currentStatus !== 'RECUPERE' && s.initialOutcome !== 'MORT_A_VUE' && (s.currentStatus === 'RECHERCHE_SANG' || s.initialOutcome === 'BLESSE')
      ).length;
      const reservedWounded = reserveBraceletOnWounded ? woundedInSearch : 0;
      const isForbidden = !q.unlimited && q.quota === 0;
      const remaining = q.unlimited ? Infinity : Math.max(0, q.quota - harvested - reservedWounded);
      return {
        ...q,
        harvested,
        harvestedShots,
        pendingShots,
        woundedInSearch,
        reservedWounded,
        isForbidden,
        remaining,
        isLastBracelet: !q.unlimited && !isForbidden && remaining === 1,
        isClosed: !q.unlimited && remaining === 0,
      };
    });

    const totalHarvested = rows.reduce((acc, r) => acc + r.harvested, 0);
    const hasLastBraceletSpecies = rows.some((r) => r.isLastBracelet);
    return { rows, totalHarvested, totalBulletsFired, hasLastBraceletSpecies };
  }, [shots, huntQuotas, reserveBraceletOnWounded]);

  const getSpeciesMeta = (speciesKey) => {
    const foundQuota = huntQuotas.find((q) => q.id === speciesKey || q.label.toUpperCase() === String(speciesKey).toUpperCase());
    if (foundQuota) return { label: foundQuota.label, icon: foundQuota.icon };
    const foundPreset = COMMON_GAME_PRESETS.find((p) => p.id === speciesKey);
    if (foundPreset) return { label: foundPreset.label, icon: foundPreset.icon };
    return { label: speciesKey, icon: '🎯' };
  };

  const myPostObj = useMemo(
    () => posts.find((p) => p.number === sessionInfo.postNumber) || posts.find((p) => p.isMe) || posts[0],
    [posts, sessionInfo.postNumber]
  );

  const isMyPostGpsLocked = postGpsSyncState === 'LOCKED';

  const isPostReady = (p) =>
    p.number === sessionInfo.postNumber ? isMyPostGpsLocked : Boolean(p.gpsLocked || p.manualRadioLocked);

  const syncedGpsPostsCount = useMemo(
    () => posts.filter((p) => (p.number === sessionInfo.postNumber ? isMyPostGpsLocked : Boolean(p.gpsLocked || p.manualRadioLocked))).length,
    [posts, sessionInfo.postNumber, isMyPostGpsLocked]
  );

  // Synchronize & Lock Hunter GPS to Physical Stake (0.8s High-Precision GNSS Sampling)
  const triggerPostGpsSync = (isFineRecalibration = false) => {
    setPostGpsSyncState('CALIBRATING');
    setTimeout(() => {
      const nextAccuracy = isFineRecalibration ? 1.8 : 2.4;
      const latShift = isFineRecalibration ? 0.00002 : 0;
      const lngShift = isFineRecalibration ? 0.00003 : 0;
      setPostGpsAccuracy(nextAccuracy);
      setPostGpsOffsetMeters(0);
      setPostExactCoords((prev) => ({
        lat: Number((47.1842 + latShift + (isFineRecalibration ? prev.lat - 47.1842 : 0)).toFixed(5)),
        lng: Number((0.2415 + lngShift + (isFineRecalibration ? prev.lng - 0.2415 : 0)).toFixed(5)),
      }));
      if (isFineRecalibration) {
        setPostStakeRecalibratedCount((c) => c + 1);
      }
      setPosts((prev) =>
        prev.map((p) => {
          if (p.number !== sessionInfo.postNumber) return p;
          return {
            ...p,
            gpsLocked: true,
            x: isFineRecalibration ? p.x + 6 : p.x,
            y: isFineRecalibration ? p.y - 4 : p.y,
          };
        })
      );
      setPostGpsSyncState('LOCKED');
      setChefGpsWarningBanner(false);
      showToast(
        isFineRecalibration
          ? `🔄 Poste #${sessionInfo.postNumber} recalé (+2 m • précision ±${nextAccuracy} m) & voisins recalculés !`
          : `🟢 Position fixée au Poste #${sessionInfo.postNumber} (±${nextAccuracy} m • transmise au Chef) !`
      );
    }, 800);
  };

  // Unlock / Leave Post (or Arrive at Unsynced Stake)
  const unlockPostGps = (silent = false) => {
    setPostGpsSyncState('UNSYNCED');
    setPostGpsAccuracy(3.4);
    setPostGpsOffsetMeters(11);
    setPosts((prev) =>
      prev.map((p) => (p.number === sessionInfo.postNumber ? { ...p, gpsLocked: false } : p))
    );
    if (!silent) {
      showToast(`🟠 Poste #${sessionInfo.postNumber} déverrouillé (En approche • Écart poste : 11 m).`);
    }
  };

  // True geometric Left / Right line neighbors + nearby DANGER POIs for safety in Tab Poste
  const immediateNeighbors = useMemo(() => {
    const outwardAz = computeOutwardAzimuthDeg(myPostObj, enceintePoints);
    const others = posts
      .filter((p) => p.id !== myPostObj.id)
      .map((p) => {
        const dx = p.x - myPostObj.x;
        const dy = p.y - myPostObj.y;
        const distMeters = Math.max(15, Math.round(Math.hypot(dx, dy) * 0.55));
        const bearing = Math.round(((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360);
        const signedFromOutward = signedAngleDiffDeg(outwardAz, bearing);
        const boundaryAz =
          signedFromOutward < 0 ? (bearing + 30) % 360 : (bearing - 30 + 360) % 360;
        return {
          ...p,
          distMeters,
          bearing,
          cardinal: getCardinal(bearing),
          signedFromOutward,
          boundaryAz,
        };
      })
      .sort((a, b) => a.distMeters - b.distMeters);

    const sameLineOrClose = others.filter(
      (p) => (myPostObj.lineId && p.lineId === myPostObj.lineId) || p.distMeters <= 250
    );
    const pool = sameLineOrClose.length > 0 ? sameLineOrClose : others;
    const leftCandidate =
      pool.filter((p) => p.signedFromOutward < 0).sort((a, b) => a.distMeters - b.distMeters)[0] || null;
    const rightCandidate =
      pool
        .filter((p) => p.signedFromOutward >= 0 && (!leftCandidate || p.id !== leftCandidate.id))
        .sort((a, b) => a.distMeters - b.distMeters)[0] || null;

    const result = [];
    if (leftCandidate) result.push({ ...leftCandidate, side: 'LEFT' });
    if (rightCandidate) result.push({ ...rightCandidate, side: 'RIGHT' });
    if (result.length === 0 && others.length > 0) {
      result.push({ ...others[0], side: 'LEFT' });
      if (others[1]) result.push({ ...others[1], side: 'RIGHT' });
    }
    return result;
  }, [posts, myPostObj, enceintePoints, postStakeRecalibratedCount]);

  const myLeaderLineForPins = useMemo(
    () =>
      huntLines.find(
        (l) => l.leaderPost === sessionInfo.postNumber || l.id === myPostObj?.lineId
      ) || huntLines[0],
    [huntLines, sessionInfo.postNumber, myPostObj]
  );

  const visiblePois = useMemo(
    () =>
      pois.filter((poi) => {
        if (poi.visibility === 'PERSONAL') return poi.createdByMe !== false;
        if (poi.validationStatus === 'PENDING') {
          if (poi.createdByMe || isFullChef) return true;
          if (simRole === 'CHEF_LIGNE' && (!poi.lineId || poi.lineId === myLeaderLineForPins?.id)) return true;
          return false;
        }
        return true;
      }),
    [pois, isFullChef, simRole, myLeaderLineForPins]
  );

  const pendingSharedPois = useMemo(
    () =>
      pois.filter(
        (poi) =>
          poi.visibility === 'SHARED' &&
          poi.validationStatus === 'PENDING' &&
          (isFullChef || (simRole === 'CHEF_LIGNE' && (!poi.lineId || poi.lineId === myLeaderLineForPins?.id)))
      ),
    [pois, isFullChef, simRole, myLeaderLineForPins]
  );

  const openAddPinModal = (presetCoords = null) => {
    setNewPinScope(isFullChef || simRole === 'CHEF_LIGNE' ? 'SHARED' : 'PERSONAL');
    setNewPinCategory('INDICE');
    setNewPinLabel('');
    setNewPinNotes('');
    setNewPinCoordsMode(presetCoords ? 'MAP_POINT' : 'MY_GPS');
    setNewPinMapCoords(
      presetCoords || {
        x: Math.min(980, Math.max(220, (myPostObj?.x || 575) + 28)),
        y: Math.min(890, Math.max(180, (myPostObj?.y || 750) + 46)),
      }
    );
    setAddPinModalOpen(true);
  };

  const submitNewMapPin = () => {
    const cat = POI_CATEGORIES.find((c) => c.id === newPinCategory) || POI_CATEGORIES[0];
    const coords =
      newPinCoordsMode === 'MY_GPS'
        ? simRole === 'RABATTEUR' && beaters[0]
          ? { x: beaters[0].x, y: beaters[0].y }
          : { x: (myPostObj?.x || 575) + 18, y: (myPostObj?.y || 750) + 18 }
        : newPinMapCoords;
    const isPersonal = newPinScope === 'PERSONAL';
    const canPublishImmediately = isFullChef || simRole === 'CHEF_LIGNE';
    const cleanLabel = newPinLabel.trim() || cat.suggestions?.[0] || cat.label;
    const newId = `poi-${Date.now()}`;
    const newPin = {
      id: newId,
      categoryId: cat.id,
      label: cleanLabel,
      notes: newPinNotes.trim(),
      owner: `${sessionInfo.hunterName || 'Moi'}${isPersonal ? ' (Perso)' : ''}`,
      createdByMe: true,
      lineId: myPostObj?.lineId || null,
      visibility: isPersonal ? 'PERSONAL' : 'SHARED',
      validationStatus: isPersonal || canPublishImmediately ? 'APPROVED' : 'PENDING',
      isOfficialChefPin: !isPersonal && canPublishImmediately,
      x: coords.x,
      y: coords.y,
    };
    setPois((prev) => [...prev, newPin]);
    setAddPinModalOpen(false);
    setIsPlacingMapPin(false);
    setSelectedShotId(null);
    setSelectedPostId(null);
    setSelectedPoiId(newId);
    if (isPersonal) {
      showToast(`🔒 Repère personnel « ${cleanLabel} » enregistré sur ce téléphone uniquement.`);
    } else if (canPublishImmediately) {
      showToast(`✓ Repère partagé « ${cleanLabel} » publié sur la carte de la battue !`);
    } else {
      showToast(`⏳ Repère « ${cleanLabel} » proposé au Chef de ligne / Chef de chasse.`);
    }
  };

  const approveSharedPoi = (poiId) => {
    setPois((prev) =>
      prev.map((poi) =>
        poi.id === poiId
          ? { ...poi, visibility: 'SHARED', validationStatus: 'APPROVED', isOfficialChefPin: true }
          : poi
      )
    );
    showToast('✓ Repère validé et partagé à toute la battue !');
  };

  const rejectOrDeletePoi = (poiId, isPending = false) => {
    setPois((prev) => prev.filter((poi) => poi.id !== poiId));
    if (selectedPoiId === poiId) setSelectedPoiId(null);
    showToast(isPending ? '✕ Repère proposé écarté.' : '🗑️ Repère supprimé.');
  };

  const nearbyDangerPois = useMemo(() => {
    const origin = simRole === 'RABATTEUR' && beaters[0] ? { x: beaters[0].x, y: beaters[0].y } : myPostObj;
    return visiblePois
      .filter((poi) => poi.categoryId === 'DANGER')
      .map((poi) => {
        const dx = poi.x - origin.x;
        const dy = poi.y - origin.y;
        const distMeters = Math.max(10, Math.round(Math.hypot(dx, dy) * 0.55));
        const bearing = Math.round(((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360);
        return { ...poi, distMeters, bearing, cardinal: getCardinal(bearing), inConeRange: distMeters <= 300 };
      })
      .sort((a, b) => a.distMeters - b.distMeters);
  }, [visiblePois, myPostObj, simRole, beaters]);

  const dynamicScaleBar = useMemo(() => {
    if (mapZoom >= 2.0) return { label: '25 m', widthPx: 46 };
    if (mapZoom >= 1.25) return { label: '50 m', widthPx: 54 };
    if (mapZoom >= 0.75) return { label: '100 m', widthPx: 62 };
    return { label: '250 m', widthPx: 72 };
  }, [mapZoom]);

  const wizScaleBar = useMemo(() => {
    if (wizMapZoom >= 2.2) return { label: '25 m', widthPx: 46 };
    if (wizMapZoom >= 1.35) return { label: '50 m', widthPx: 54 };
    if (wizMapZoom >= 0.85) return { label: '100 m', widthPx: 62 };
    return { label: '250 m', widthPx: 72 };
  }, [wizMapZoom]);

  const wizZoomLevelInt = useMemo(() => {
    if (wizMapZoom >= 2.85) return 18;
    if (wizMapZoom >= 2.25) return 17;
    if (wizMapZoom >= 1.75) return 16;
    if (wizMapZoom >= 1.2) return 15;
    if (wizMapZoom >= 0.85) return 14;
    return 13;
  }, [wizMapZoom]);

  const tacticalZoomInt = useMemo(() => {
    if (mapZoom >= 2.85) return 19;
    if (mapZoom >= 1.75) return 18;
    if (mapZoom >= 1.3) return 16;
    if (mapZoom >= 0.92) return 15;
    if (mapZoom >= 0.7) return 12;
    return 10;
  }, [mapZoom]);

  const wizardAutocompleteItems = useMemo(() => {
    const q = wizardSearchQuery.trim().toLowerCase();
    if (!q) return IGN_PLACE_SUGGESTIONS;
    return IGN_PLACE_SUGGESTIONS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.context.toLowerCase().includes(q) ||
        item.kind.toLowerCase().includes(q)
    );
  }, [wizardSearchQuery]);

  const availableMapStyles = ['TOPO', 'SAT'];

  const cycleMapStyle = () => {
    const next = mapStyle === 'TOPO' ? 'SAT' : 'TOPO';
    setMapStyle(next);
    showToast(`Fond de carte : ${next === 'TOPO' ? '🌲 Carte IGN' : '🛰️ Photo satellite'}`);
  };

  const getMapStyleBadge = () => (mapStyle === 'TOPO' ? 'CARTE' : 'PHOTO');

  const showToast = (msg) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(msg);
    toastTimeoutRef.current = setTimeout(() => setToastMessage(null), 4200);
  };

  const loadSavedEnceinteIntoWizard = (enc, returnTo = 'HOME') => {
    if (!enc) return;
    setWizardReturnScreen(returnTo);
    setWizardTerritoryDraft(enc.territory || territoryName);
    setWizardHuntName(`Chasse — ${enc.name}`);
    setWizardFirstDriveName(`Battue #1 — ${enc.name}`);
    setWizardLocationLabel(enc.locationLabel || wizardLocationLabel);
    setWizardCoords(enc.coords || wizardCoords);
    setWizardCenterPt(enc.centerPt || { x: 600, y: 520 });
    setWizardEnceintePoints(enc.points || []);
    setWizardEnceinteHistory([]);
    setSelectedWizardVertexIdx(null);
    setWizardDraftLines(enc.lines || INITIAL_HUNT_LINES);
    setWizardDraftPosts((enc.posts || []).map((p) => ({ ...p, gpsLocked: false, manualRadioLocked: false })));
    setWizardDraftPois(enc.pois || []);
    setWizardPdfFileName(enc.pdfName || wizardPdfFileName);
    setCreateStep(1);
    setAppScreen('CREATE');
    showToast(`♻️ Enceinte « ${enc.name} » chargée (polygone, postes & repères prêts) !`);
  };

  const triggerPush = (title, body, options = {}) => {
    setPushBanner({ title, body, ...options });
  };

  // Trigger Dual-GPS Emergency Alert to Chef (Locked Stake GPS + Live Instant-T GPS)
  const triggerSosAlertToChef = () => {
    const nowStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const liveCoords = {
      lat: Number((postExactCoords.lat + 0.00032).toFixed(5)),
      lng: Number((postExactCoords.lng + 0.00041).toFixed(5)),
    };
    const alertObj = {
      id: `sos-${Date.now()}`,
      hunterName: sessionInfo.hunterName,
      postNumber: sessionInfo.postNumber,
      timestamp: nowStr,
      isStakeLocked: isMyPostGpsLocked,
      lockedCoords: { ...postExactCoords },
      lockedAccuracy: postGpsAccuracy,
      liveCoords,
      liveAccuracy: 3.1,
      offsetMeters: 47,
      offsetDirection: 'NE',
      acknowledged: false,
    };
    setChefSosAlert(alertObj);
    triggerPush(
      `🚨 ALERTE SECOURS — Poste #${sessionInfo.postNumber} (${sessionInfo.hunterName})`,
      `Les 2 positions GPS ont été transmises au Chef : Poste ${postExactCoords.lat}°N, ${postExactCoords.lng}°E • Position actuelle : ${liveCoords.lat}°N, ${liveCoords.lng}°E (écart 47 m NE).`,
      {
        urgent: true,
        actionLabel: 'Ouvrir Espace Chef →',
        onAction: () => {
          setPushBanner(null);
          setActiveTab('CHEF');
        },
      }
    );
  };

  // Helper to update Step 2 polygon with Undo history
  const pushWizardEnceintePoints = (nextPoints) => {
    setWizardEnceinteHistory((h) => [...h.slice(-19), wizardEnceintePoints]);
    setWizardEnceintePoints(nextPoints);
  };

  const getSvgCoordsFromEvent = (e, svgEl) => {
    const rect = svgEl.getBoundingClientRect();
    const pt = e.touches ? e.touches[0] : e;
    const x = Math.round(Math.max(165, Math.min(1035, 150 + ((pt.clientX - rect.left) / rect.width) * 900)));
    const y = Math.round(Math.max(155, Math.min(945, 140 + ((pt.clientY - rect.top) / rect.height) * 820)));
    return { x, y };
  };

  const svgPtToLatLng = (x, y) => ({
    lat: Number((47.3914 + (520 - y) * 0.000018).toFixed(4)),
    lng: Number((0.6821 + (x - 600) * 0.000025).toFixed(4)),
  });

  const clampWizZoom = (z) => Math.min(3.5, Math.max(0.6, Number(z.toFixed(2))));

  const handleWizMapWheel = (e) => {
    e.preventDefault();
    setWizMapZoom((z) => clampWizZoom(z + (e.deltaY < 0 ? 0.2 : -0.2)));
  };

  const startWizMapPan = (e) => {
    const pt = e.touches ? e.touches[0] : e;
    wizPanRef.current = {
      active: true,
      startX: pt.clientX,
      startY: pt.clientY,
      panX: wizMapPan.x,
      panY: wizMapPan.y,
      moved: false,
    };
  };

  const moveWizMapPan = (e) => {
    if (!wizPanRef.current.active) return false;
    const pt = e.touches ? e.touches[0] : e;
    if (!pt) return false;
    const dx = pt.clientX - wizPanRef.current.startX;
    const dy = pt.clientY - wizPanRef.current.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) wizPanRef.current.moved = true;
    if (wizPanRef.current.moved) {
      setWizMapPan({ x: wizPanRef.current.panX + dx, y: wizPanRef.current.panY + dy });
    }
    return wizPanRef.current.moved;
  };

  const endWizMapPan = () => {
    wizPanRef.current.active = false;
  };

  const resetWizMapView = () => {
    setWizMapZoom(1.0);
    setWizMapPan({ x: 0, y: 0 });
  };

  // ==========================================================================
  // OFFLINE IGN MAP DOWNLOAD & P2P COLLEAGUE / CHEF PAIRING HANDLERS
  // ==========================================================================
  const startIgnDownload = (mode, peerLabel = 'Henri (Chef • Poste #1)') => {
    setIgnDownloadMode(mode);
    setP2pConnectedPeerId(peerLabel);
    setIgnDownloadProgress(18);
    setTimeout(() => setIgnDownloadProgress(56), 280);
    setTimeout(() => setIgnDownloadProgress(88), 580);
    setTimeout(() => {
      setIgnDownloadProgress(100);
      setMapsDownloaded(true);
      setIgnDownloadMode('CACHE_READY');
      showToast(
        mode === 'P2P_TRANSFERRING'
          ? `📡 Reçu depuis ${peerLabel} : Cartes IGN (14,2 Mo) + Règlement + Tirs récupérés sans réseau !`
          : '📥 Cartes IGN du secteur (+300 m • 14,2 Mo) enregistrées sur le téléphone !'
      );
    }, 900);
  };

  const purgeIgnCache = () => {
    setMapsDownloaded(false);
    setIgnDownloadProgress(0);
    setIgnDownloadMode('MISSING');
    showToast('⚠️ Cartes effacées du téléphone : alerte « Cartes hors-ligne absentes » activée.');
  };

  const openP2pModal = (tab = 'P2P') => {
    setSyncModalTab(tab);
    setQrSyncModalOpen(true);
  };

  // ==========================================================================
  // SHOT DECLARATION, EDIT & RIGHT-TO-ERROR CANCELLATION
  // ==========================================================================
  const selectDistanceBucket = (bucketId) => {
    const meta = DISTANCE_LIST.find((d) => d.id === bucketId) || DISTANCE_LIST[0];
    setDraftDistance(meta.id);
    setDraftDistanceMeters(meta.defaultMeters);
  };

  const handlePreciseDistanceSlider = (metersVal) => {
    const clean = Math.max(5, Math.min(150, Number(metersVal) || 30));
    setDraftDistanceMeters(clean);
    setDraftDistance(metersToBucketId(clean));
  };

  const UNUCR_CLUE_CHIPS = [
    '🩸 Sang clair',
    '🩸 Sang foncé',
    '🐾 Poils coupés',
    '🦴 Esquilles d’os',
    '🦵 Animal boiteux',
    '🌿 Au ferme',
  ];

  const isQuickNoteChipSelected = (chipText) => {
    const clean = chipText.replace(/^[^\wÀ-ÿ]+/, '').trim().toLowerCase();
    return draftNotes
      .split('•')
      .map((s) => s.trim().toLowerCase())
      .some((part) => part === clean || part === chipText.toLowerCase());
  };

  const toggleQuickNoteTag = (chipText) => {
    const clean = chipText.replace(/^[^\wÀ-ÿ]+/, '').trim();
    setDraftNotes((prev) => {
      const parts = prev
        .split('•')
        .map((s) => s.trim())
        .filter(Boolean);
      const idx = parts.findIndex((p) => p.toLowerCase() === clean.toLowerCase() || p.toLowerCase() === chipText.toLowerCase());
      if (idx >= 0) {
        parts.splice(idx, 1);
      } else {
        parts.push(clean);
      }
      return parts.join(' • ');
    });
  };

  const openShotWizard = (speciesOverride = null, bypassUnopenedGuard = false, targetPost = null) => {
    if (!targetPost && !speciesOverride && !bypassUnopenedGuard && isShootingUnopened && hornAckTraqueNum !== currentTraqueNum) {
      const lineTitle =
        isUnopenedByLine && !isUnopenedByPhase && assignedGuardLine
          ? `⚠️ Tir non ouvert sur ${assignedGuardLine.name}`
          : '⚠️ Battue encore en mise en place';
      const detailReason =
        isUnopenedByLine && !isUnopenedByPhase && assignedGuardLine
          ? `La ${assignedGuardLine.name} est encore marquée fermée au tir`
          : 'L’application affiche encore « 1. Mise en place »';
      setConfirmDialog({
        title: lineTitle,
        message: `${detailReason} (possible décalage en zone blanche). Le tir n’est autorisé qu’après le coup long de corne. Si vous avez bien entendu l’ouverture, confirmez : ce message ne sera plus redemandé pour la Battue #${currentTraqueNum}.`,
        confirmLabel: '📯 Corne entendue — Continuer',
        dangerous: false,
        onConfirm: () => {
          setHornAckTraqueNum(currentTraqueNum);
          openShotWizard(speciesOverride, true, targetPost);
        },
      });
      return;
    }
    const isThirdParty = Boolean(targetPost && String(targetPost.number) !== String(sessionInfo.postNumber));
    const defaultSp = speciesOverride || (huntQuotas[0] ? huntQuotas[0].id : 'SANGLIER');
    setEditingShotId(null);
    setShotTargetPostOverride(targetPost);
    setLastSavedProxyPost(null);
    setProxyPhotoAccordionOpen(false);
    setDraftIsFromLockedPost(simRole !== 'RABATTEUR' || Boolean(targetPost));
    setDraftSpecies(defaultSp);
    setDraftBulletsCount(1);
    setDraftOutcome('BLESSE');
    setDraftDistance('SHORT_0_50M');
    setDraftDistanceMeters(30);
    setDraftCaliber(isThirdParty ? '' : hunterCaliber.trim() || '.30-06');
    setShowConeCaliber(false);
    setShowConeNotes(true);
    setConeFineAdjustOpen(false);
    setImpactPhotoTaken(false);
    setFlightPhotoTaken(false);
    setDraftNotes('');
    setConeMapExpanded(false);
    const defaultAz = targetPost ? computeOutwardAzimuthDeg(targetPost, enceintePoints) : 172;
    setLiveAzimuth(defaultAz);
    setCapturedImpactAzimuth(defaultAz);
    setCapturedFlightAzimuth((defaultAz + 333) % 360);
    setConeAdjustZoom(1.05);
    setConeAdjustPan({ x: 0, y: 0 });
    setWizardStage(isThirdParty ? 'CONE_ADJUST' : uxShotMode === 'HUD_1_SCREEN' ? 'CAMERA_IMPACT' : 'QUALIFY');
    setShotWizardOpen(true);
  };

  const openEditShot = (shot) => {
    const bucketMeta = DISTANCE_LIST.find((d) => d.id === shot.distanceBucket) || DISTANCE_LIST[0];
    setEditingShotId(shot.id);
    setShotTargetPostOverride(null);
    setLastSavedProxyPost(null);
    setProxyPhotoAccordionOpen(false);
    setDraftIsFromLockedPost(shot.isFromLockedPost !== false);
    setDraftSpecies(shot.species);
    setDraftBulletsCount(shot.bulletsCount || 1);
    setDraftOutcome(shot.initialOutcome);
    setDraftDistance(bucketMeta.id);
    const editMeters = typeof shot.distanceMeters === 'number' ? shot.distanceMeters : bucketMeta.defaultMeters;
    setDraftDistanceMeters(editMeters);
    setDraftCaliber(
      shot.caliber && shot.caliber !== 'Non renseigné' ? shot.caliber : hunterCaliber.trim() || '.30-06'
    );
    setShowConeCaliber(false);
    setShowConeNotes(shot.initialOutcome === 'BLESSE' || Boolean((shot.notes || '').trim()));
    setConeFineAdjustOpen(false);
    setDraftNotes(shot.notes || '');
    setConeMapExpanded(false);
    setCapturedImpactAzimuth(shot.shotAzimuth);
    setCapturedFlightAzimuth(shot.initialOutcome === 'BLESSE' ? (shot.flightAzimuth ?? 275) : null);
    setConeAdjustZoom(editMeters >= 100 ? 0.8 : 1.05);
    setConeAdjustPan({ x: 0, y: 0 });
    setShotCustomSpeciesOpen(false);
    setShotCustomSpeciesInput('');
    setWizardStage('CONE_ADJUST');
    setShotWizardOpen(true);
  };

  const cancelShotRightToError = (shotId) => {
    setShots((prev) => prev.map((s) => (s.id === shotId ? { ...s, archived: true } : s)));
    if (selectedShotId === shotId) setSelectedShotId(null);
    showToast('🗑️ Tir annulé (droit à l’erreur) • Quota de bracelets recalculé immédiatement.');
  };

  const restoreArchivedShot = (shotId) => {
    setShots((prev) => prev.map((s) => (s.id === shotId ? { ...s, archived: false } : s)));
    showToast('↩️ Tir restauré sur la carte et dans le décompte.');
  };

  const saveDeclaredShot = () => {
    const distLabel = draftDistanceMeters >= 150 ? '150m+' : `${draftDistanceMeters}m`;
    const effectiveFlightAz = draftOutcome === 'BLESSE' ? capturedFlightAzimuth : null;
    if (editingShotId) {
      setShots((prev) =>
        prev.map((s) =>
          s.id === editingShotId
            ? {
                ...s,
                isFromLockedPost: draftIsFromLockedPost,
                species: draftSpecies,
                bulletsCount: draftBulletsCount,
                caliber: draftCaliber.trim() || hunterCaliber.trim() || 'Non renseigné',
                initialOutcome: draftOutcome,
                distanceBucket: draftDistance,
                distanceMeters: draftDistanceMeters,
                shotAzimuth: capturedImpactAzimuth,
                flightAzimuth: effectiveFlightAz,
                currentStatus:
                  draftOutcome === 'BLESSE'
                    ? 'RECHERCHE_SANG'
                    : draftOutcome === 'MORT_A_VUE'
                    ? 'RECUPERE'
                    : 'A_VERIFIER',
                notes: draftNotes,
              }
            : s
        )
      );
      setShotWizardOpen(false);
      setShotTargetPostOverride(null);
      showToast(`✏️ Tir mis à jour (${getSpeciesMeta(draftSpecies).label} • ${distLabel} • ${draftBulletsCount}b).`);
      return;
    }

    const effectivePost = shotTargetPostOverride || myPostObj;
    const origin =
      shotTargetPostOverride
        ? { x: shotTargetPostOverride.x, y: shotTargetPostOverride.y }
        : draftIsFromLockedPost && simRole !== 'RABATTEUR'
        ? { x: myPostObj.x, y: myPostObj.y }
        : { x: 515, y: 505 };
    const effectivePostNum = shotTargetPostOverride
      ? shotTargetPostOverride.number
      : simRole === 'RABATTEUR'
      ? 'Traque'
      : draftIsFromLockedPost
      ? sessionInfo.postNumber
      : `${sessionInfo.postNumber} (Mobile)`;
    const effectiveHunterLabel = shotTargetPostOverride
      ? (shotTargetPostOverride.occupants?.[0]?.name || `Poste #${shotTargetPostOverride.number}`)
      : simRole === 'RABATTEUR'
      ? `${sessionInfo.hunterName} (Rabatteur)`
      : `${sessionInfo.hunterName} (Vous)`;
    const spLabel = getSpeciesMeta(draftSpecies).label;
    const nowTime = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    const newShot = {
      id: `shot-${Date.now()}`,
      traqueNumber: currentTraqueNum,
      postId: effectivePost?.id || null,
      postNumber: effectivePostNum,
      isFromLockedPost: Boolean(shotTargetPostOverride) || (draftIsFromLockedPost && simRole !== 'RABATTEUR'),
      originCoords: origin,
      hunterName: effectiveHunterLabel,
      shotOrder: shots.filter((s) => !s.archived && s.traqueNumber === currentTraqueNum).length + 1,
      species: draftSpecies,
      bulletsCount: draftBulletsCount,
      caliber: shotTargetPostOverride ? 'Non renseigné' : (draftCaliber.trim() || hunterCaliber.trim() || 'Non renseigné'),
      initialOutcome: draftOutcome,
      distanceBucket: draftDistance,
      distanceMeters: draftDistanceMeters,
      shotAzimuth: capturedImpactAzimuth,
      flightAzimuth: effectiveFlightAz,
      manualOffset: 0,
      manualFlightOffset: 0,
      currentStatus:
        draftOutcome === 'BLESSE'
          ? 'RECHERCHE_SANG'
          : draftOutcome === 'MORT_A_VUE'
          ? 'RECUPERE'
          : 'A_VERIFIER',
      timestamp: nowTime,
      coolingElapsed: '0h 01m',
      groundClues: [],
      exactAnschuss: null,
      braceletTag: '',
      syncedViaQr: isOfflineZoneBlanche,
      notes: draftNotes || `${draftBulletsCount} balle(s) sur ${spLabel} à ~${distLabel}.`,
      archived: false,
    };
    setShots((prev) => [newShot, ...prev]);
    if (isOfflineZoneBlanche) setPendingCloudOutboxCount((c) => c + 1);
    setViewedTraqueFilter(currentTraqueNum);
    setLastSavedProxyPost(
      shotTargetPostOverride && String(shotTargetPostOverride.number) !== String(sessionInfo.postNumber)
        ? shotTargetPostOverride
        : null
    );
    setShotTargetPostOverride(null);
    setWizardStage('SAVED_FLASH');
    const outcomeMeta = OUTCOME_LIST.find((o) => o.id === draftOutcome) || OUTCOME_LIST[2];
    triggerPush(
      '📳 Alerte tir enregistrée (Vibreur silencieux)',
      hideTallyFromHunters
        ? `${effectiveHunterLabel} (Poste #${effectivePostNum}) a signalé un tir (détails visibles Chef / Chefs de ligne).`
        : `${effectiveHunterLabel} au Poste #${effectivePostNum} a tiré (${draftBulletsCount}b) sur ${spLabel} — ${outcomeMeta.label}.`
    );
    showToast(`✓ Tir enregistré (${spLabel} • Poste #${effectivePostNum} • ${distLabel}) !`);
  };

  // ==========================================================================
  // CONE_ADJUST MAP PAN, ZOOM & 360° HANDLE DRAG
  // ==========================================================================
  const clampConeZoom = (z) => Math.min(3.5, Math.max(0.45, Number(z.toFixed(2))));

  const updateVectorFromPointer = (clientX, clientY) => {
    if (!draggingVectorRef.current || !coneSvgRef.current) return;
    const rect = coneSvgRef.current.getBoundingClientRect();
    const svgX = ((clientX - rect.left) / rect.width) * 360;
    const svgY = ((clientY - rect.top) / rect.height) * 340;
    const cx = 180;
    const cy = 195;

    if (draggingVectorRef.current === 'IMPACT') {
      const rawAngle = Math.round(((Math.atan2(svgX - cx, -(svgY - cy)) * 180) / Math.PI + 360) % 360);
      setCapturedImpactAzimuth(rawAngle);
    } else if (draggingVectorRef.current === 'FLIGHT') {
      const coneLen = metersToSvgLength(draftDistanceMeters, draftDistance);
      const impactPt = polarToCartesian(cx, cy, coneLen * 0.78, capturedImpactAzimuth);
      const rawAngle = Math.round(((Math.atan2(svgX - impactPt.x, -(svgY - impactPt.y)) * 180) / Math.PI + 360) % 360);
      setCapturedFlightAzimuth(rawAngle);
    }
  };

  const handleConeMapPointerDown = (e) => {
    if (draggingVectorRef.current) return;
    const pt = e.touches ? e.touches[0] : e;
    coneIsPanningRef.current = true;
    conePanStartRef.current = { x: pt.clientX, y: pt.clientY, panX: coneAdjustPan.x, panY: coneAdjustPan.y };
  };

  const handleConeMapPointerMove = (e) => {
    const pt = e.touches ? e.touches[0] : e;
    if (!pt) return;
    if (draggingVectorRef.current) {
      updateVectorFromPointer(pt.clientX, pt.clientY);
      return;
    }
    if (coneIsPanningRef.current) {
      const dx = pt.clientX - conePanStartRef.current.x;
      const dy = pt.clientY - conePanStartRef.current.y;
      setConeAdjustPan({ x: conePanStartRef.current.panX + dx, y: conePanStartRef.current.panY + dy });
    }
  };

  const handleConeMapPointerUp = () => {
    draggingVectorRef.current = null;
    coneIsPanningRef.current = false;
  };

  // ==========================================================================
  // MAIN TACTICAL MAP PAN & ZOOM
  // ==========================================================================
  const clampZoom = (z) => Math.min(3.5, Math.max(0.45, Number(z.toFixed(2))));

  const handleMapPointerDown = (e) => {
    const pt = e.touches ? e.touches[0] : e;
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartRef.current = { x: pt.clientX, y: pt.clientY, panX: mapPan.x, panY: mapPan.y };
  };

  const handleMapPointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const pt = e.touches ? e.touches[0] : e;
    if (!pt) return;
    const dx = pt.clientX - dragStartRef.current.x;
    const dy = pt.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMovedRef.current = true;
    setMapPan({ x: dragStartRef.current.panX + dx, y: dragStartRef.current.panY + dy });
  };

  const handleMapPointerUp = () => {
    isDraggingRef.current = false;
  };

  const canSeeFullTally = !hideTallyFromHunters || isFullChef || simRole === 'CHEF_LIGNE';
  const myPostLine = useMemo(
    () => huntLines.find((l) => l.id === myPostObj?.lineId) || huntLines[0],
    [huntLines, myPostObj]
  );

  const assignedGuardLine = useMemo(() => {
    if (simRole === 'RABATTEUR' || !myPostObj?.lineId) return null;
    return huntLines.find((l) => l.id === myPostObj.lineId) || null;
  }, [simRole, myPostObj, huntLines]);

  const isUnopenedByPhase = traquePhase === 'MISE_EN_PLACE';
  const isUnopenedByLine =
    traquePhase === 'TRAQUE_ACTIVE' && Boolean(assignedGuardLine && !assignedGuardLine.shootingOpen);
  const isShootingUnopened = isUnopenedByPhase || isUnopenedByLine;
  const isGenuinelyOpen =
    traquePhase === 'TRAQUE_ACTIVE' && (!assignedGuardLine || Boolean(assignedGuardLine.shootingOpen));

  useEffect(() => {
    if (isGenuinelyOpen || (hornAckTraqueNum !== null && hornAckTraqueNum !== currentTraqueNum)) {
      setHornAckTraqueNum(null);
    }
  }, [isGenuinelyOpen, hornAckTraqueNum, currentTraqueNum]);

  // Filtered shots on map
  const activeShots = useMemo(
    () =>
      shots.filter(
        (s) => !s.archived && (viewedTraqueFilter === 'ALL' || s.traqueNumber === viewedTraqueFilter)
      ),
    [shots, viewedTraqueFilter]
  );

  // Active unresolved UNUCR frozen Anschuss from ALL drives of the day (never hidden on Battue #2!)
  const permanentFrozenAnschussShots = useMemo(
    () =>
      shots.filter(
        (s) =>
          !s.archived &&
          (s.currentStatus === 'RECHERCHE_SANG' || s.initialOutcome === 'BLESSE') &&
          s.currentStatus !== 'RECUPERE' &&
          s.currentStatus !== 'RAS_DOUBLON'
      ),
    [shots]
  );

  const visibleActiveShots = useMemo(() => {
    if (canSeeFullTally || traquePhase === 'FIN_RELEVE') return activeShots;
    return activeShots.filter((s) => s.postId === myPostObj?.id || s.postNumber === sessionInfo.postNumber);
  }, [activeShots, canSeeFullTally, traquePhase, myPostObj, sessionInfo.postNumber]);

  const filteredMapShots = useMemo(() => {
    return visibleActiveShots.filter((s) => {
      if (mapFilter === 'A_VERIFIER') return s.currentStatus === 'A_VERIFIER';
      if (mapFilter === 'BLESSES') return s.currentStatus === 'RECHERCHE_SANG' || s.initialOutcome === 'BLESSE';
      if (mapFilter === 'RECUPERE') return s.currentStatus === 'RECUPERE';
      return true;
    });
  }, [visibleActiveShots, mapFilter]);

  const displayedCanvasShots = useMemo(() => {
    const isUnresolvedSafetyShot = (s) =>
      s.currentStatus === 'RECHERCHE_SANG' || s.initialOutcome === 'BLESSE' || s.currentStatus === 'A_VERIFIER';
    let base = filteredMapShots;
    if (mapShotDensityMode === 'SECURITY_ONLY' || (mapShotDensityMode === 'AUTO' && tacticalZoomInt <= 10)) {
      base = filteredMapShots.filter(isUnresolvedSafetyShot);
    }
    // Always merge active inter-drive UNUCR frozen perimeters so dogs/beaters never trample B#1 trails during B#2
    const ids = new Set(base.map((s) => s.id));
    const merged = [...base];
    permanentFrozenAnschussShots.forEach((s) => {
      if (!ids.has(s.id)) merged.push(s);
    });
    return merged;
  }, [filteredMapShots, permanentFrozenAnschussShots, mapShotDensityMode, tacticalZoomInt]);

  // Beater proximity (< 100 m from my post) & GPS freshness
  const beatersWithSafety = useMemo(
    () =>
      beaters.map((b) => {
        const distMeters = myPostObj ? Math.round(Math.hypot(b.x - myPostObj.x, b.y - myPostObj.y) * 0.55) : 999;
        const isStale = (b.lastSeenSec || 0) > 90;
        const isVeryClose = distMeters < 100;
        return { ...b, distMeters, isStale, isVeryClose };
      }),
    [beaters, myPostObj]
  );

  const nearbyBeaterAlert = useMemo(
    () => beatersWithSafety.find((b) => b.isVeryClose) || null,
    [beatersWithSafety]
  );

  const selectedShot = shots.find((s) => s.id === selectedShotId && !s.archived) || null;
  const selectedPost = posts.find((p) => p.id === selectedPostId) || null;
  const selectedPoi = visiblePois.find((p) => p.id === selectedPoiId) || null;
  const bloodDogShot = shots.find((s) => s.id === bloodDogSheetShotId) || null;
  const wizardPolygonMetrics = useMemo(() => computePolygonMetrics(wizardEnceintePoints), [wizardEnceintePoints]);

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center py-2 px-2 font-sans select-none ${isDark ? 'bg-[#050907]' : 'bg-[#E2DFD7]'}`}>
      {/* =====================================================================
          COMPACT COLLAPSIBLE SIMULATION BAR (DECLUTTERED BY DEFAULT)
      ===================================================================== */}
      <div className="w-full max-w-[425px] mb-1.5 px-1">
        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setAppScreen('HOME')}
              className={`px-2 py-1 rounded-full text-[11px] font-black border ${
                appScreen === 'HOME' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
              }`}
              title="Écran de départ à 0 (Créer / Rejoindre / Mes chasses)"
            >
              🏠 0
            </button>
            <button
              onClick={() => {
                setJoinStep(1);
                setAppScreen('JOIN');
              }}
              className={`px-2 py-1 rounded-full text-[11px] font-black border ${
                appScreen === 'JOIN' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
              }`}
            >
              📜 Entrée
            </button>
            <button
              onClick={() => {
                setWizardReturnScreen(appScreen);
                setCreateStep(1);
                setAppScreen('CREATE');
              }}
              className={`px-2 py-1 rounded-full text-[11px] font-black border ${
                appScreen === 'CREATE' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
              }`}
            >
              🗺️ Créer (5)
            </button>
            <button
              onClick={() => setAppScreen('IN_SESSION')}
              className={`px-2 py-1 rounded-full text-[11px] font-black border ${
                appScreen === 'IN_SESSION' ? 'bg-[#1F5E3B] text-white border-[#FF5500]' : ui.card
              }`}
            >
              🌲 Terrain
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setSimToolbarOpen(!simToolbarOpen)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-black border ${
                simToolbarOpen ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
              }`}
            >
              🛠️ Test terrain {simToolbarOpen ? '▴' : '▾'}
            </button>
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className={`px-2 py-1 rounded-full text-[11px] font-black border ${ui.card}`}
              title="Basculer affichage Sombre / Plein soleil"
            >
              {isDark ? '☀️' : '🌙'}
            </button>
          </div>
        </div>

        {simToolbarOpen && (
          <div className={`mt-1.5 p-2 rounded-2xl border grid grid-cols-2 gap-1.5 text-[11px] font-black ${ui.card}`}>
            <div className="col-span-2 grid grid-cols-3 gap-1 pb-1 border-b border-white/10">
              <button
                type="button"
                onClick={() => {
                  setTraquePhase('MISE_EN_PLACE');
                  setHuntLines((prev) => prev.map((l) => ({ ...l, shootingOpen: false })));
                  setPostGpsSyncState('UNSYNCED');
                  setPostGpsOffsetMeters(14);
                  setPosts((prev) =>
                    prev.map((p) =>
                      p.number === sessionInfo.postNumber ? { ...p, gpsLocked: false, manualRadioLocked: false } : p
                    )
                  );
                  setShots([]);
                  setAppScreen('IN_SESSION');
                  setActiveTab(simRole === 'RABATTEUR' ? 'CARTE' : isFullChef ? 'CHEF' : 'POSTE');
                  showToast('🎬 Moment 1 : Arrivée au poste (Mise en place • 0 tir)');
                }}
                className={`py-1.5 px-1.5 rounded-xl border ${
                  traquePhase === 'MISE_EN_PLACE' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                }`}
              >
                🎬 1. Arrivée poste
              </button>
              <button
                type="button"
                onClick={() => {
                  setTraquePhase('TRAQUE_ACTIVE');
                  setHuntLines((prev) => prev.map((l) => ({ ...l, shootingOpen: true })));
                  setPostGpsSyncState('LOCKED');
                  setPostGpsOffsetMeters(0);
                  setPosts((prev) =>
                    prev.map((p) =>
                      p.number === sessionInfo.postNumber ? { ...p, gpsLocked: true } : p
                    )
                  );
                  setShots(INITIAL_SHOTS.slice(0, 2));
                  setAppScreen('IN_SESSION');
                  showToast('🎬 Moment 2 : Battue en cours (lignes ouvertes • 2 tirs)');
                }}
                className={`py-1.5 px-1.5 rounded-xl border ${
                  traquePhase === 'TRAQUE_ACTIVE' ? 'bg-emerald-700 text-white border-white' : ui.cardAlt
                }`}
              >
                2. Battue active
              </button>
              <button
                type="button"
                onClick={() => {
                  setTraquePhase('FIN_RELEVE');
                  setHuntLines((prev) => prev.map((l) => ({ ...l, shootingOpen: false })));
                  setPostGpsSyncState('LOCKED');
                  setPostGpsOffsetMeters(0);
                  setShots(INITIAL_SHOTS);
                  setAppScreen('IN_SESSION');
                  showToast('🎬 Moment 3 : Fin & Bilan (3 tirs + UNUCR chargés)');
                }}
                className={`py-1.5 px-1.5 rounded-xl border ${
                  traquePhase === 'FIN_RELEVE' ? 'bg-amber-500 text-black border-black' : ui.cardAlt
                }`}
              >
                3. Fin &amp; Bilan
              </button>
            </div>
            <button
              onClick={() => {
                const next = !isOfflineZoneBlanche;
                setIsOfflineZoneBlanche(next);
                showToast(
                  next
                    ? '📴 Zone Blanche activée : bracelets sous réserve & partage entre chasseurs privilégié'
                    : '📶 Retour du réseau : carnet de chasse mis à jour avec toute la ligne'
                );
              }}
              className={`py-1.5 px-2 rounded-xl border ${
                isOfflineZoneBlanche ? 'bg-amber-500 text-black border-black' : 'bg-emerald-700 text-white border-white/40'
              }`}
            >
              {isOfflineZoneBlanche ? '📴 Zone Blanche' : '📶 Réseau 4G'}
            </button>
            <button
              onClick={() => {
                if (mapsDownloaded) purgeIgnCache();
                else startIgnDownload('4G_DOWNLOADING');
              }}
              className={`py-1.5 px-2 rounded-xl border ${
                mapsDownloaded ? 'bg-[#1F5E3B] text-white border-emerald-400' : 'bg-red-600 text-white border-white'
              }`}
            >
              {mapsDownloaded ? '🗺️ Cartes : Prêtes' : '⚠️ Cartes : Absentes'}
            </button>
            <button
              onClick={() => {
                if (isMyPostGpsLocked) unlockPostGps();
                else triggerPostGpsSync(false);
              }}
              className={`py-1.5 px-2 rounded-xl border ${
                isMyPostGpsLocked ? 'bg-emerald-700 text-white border-white/40' : 'bg-amber-500 text-black border-black'
              }`}
            >
              {isMyPostGpsLocked ? '🟢 Poste #12 Fixé' : '🟠 Poste non fixé'}
            </button>
            <button
              onClick={() => {
                const next =
                  magnetometerState === 'NOMINAL'
                    ? 'ANOMALY'
                    : magnetometerState === 'ANOMALY'
                    ? 'UNAVAILABLE'
                    : 'NOMINAL';
                setMagnetometerState(next);
                showToast(
                  next === 'ANOMALY'
                    ? '🧲 Anomalie 92 µT (Canon d’arme ou étui aimanté proche)'
                    : next === 'UNAVAILABLE'
                    ? '📵 Téléphone sans boussole'
                    : '🧭 Boussole fiable rétablie'
                );
              }}
              className={`py-1.5 px-2 rounded-xl border ${
                magnetometerState === 'ANOMALY'
                  ? 'bg-red-600 text-white border-white'
                  : magnetometerState === 'UNAVAILABLE'
                  ? 'bg-slate-600 text-amber-200 border-amber-300/70'
                  : 'bg-emerald-700 text-white border-white/40'
              }`}
            >
              <span>
                {magnetometerState === 'ANOMALY'
                  ? '🧲 92 µT Canon !'
                  : magnetometerState === 'UNAVAILABLE'
                  ? '📵 Sans boussole'
                  : '🧭 Boussole fiable'}
              </span>
            </button>
            <button
              onClick={() => {
                setIsApprovedCoChef(false);
                const next =
                  simRole === 'CHEF'
                    ? 'CHEF_LIGNE'
                    : simRole === 'CHEF_LIGNE'
                    ? 'POSTE'
                    : simRole === 'POSTE'
                    ? 'RABATTEUR'
                    : 'CHEF';
                setSimRole(next);
                if ((next === 'POSTE' || next === 'RABATTEUR') && activeTab === 'CHEF') {
                  setActiveTab(next === 'RABATTEUR' ? 'CARTE' : 'POSTE');
                } else if (next === 'RABATTEUR' && activeTab === 'POSTE') {
                  setActiveTab('CARTE');
                  setMapCompassMode('HEADING_UP');
                }
                setSessionInfo((p) => ({
                  ...p,
                  role:
                    next === 'CHEF'
                      ? 'Chef'
                      : next === 'CHEF_LIGNE'
                      ? 'Chef de ligne'
                      : next === 'RABATTEUR'
                      ? 'Rabatteur'
                      : 'Posté',
                }));
                showToast(
                  next === 'CHEF'
                    ? '👑 Aperçu rôle : Chef de chasse (pilotage complet + lignes)'
                    : next === 'CHEF_LIGNE'
                    ? '🚩 Aperçu rôle : Chef de ligne (suit sa ligne & les bracelets)'
                    : next === 'RABATTEUR'
                    ? '🐕 Aperçu rôle : Rabatteur / Piqueux (atterrissage Carte marche + onglet Traque)'
                    : '🎯 Aperçu rôle : Posté épuré (onglet Chef masqué)'
                );
              }}
              className={`py-1.5 px-2 rounded-xl border ${
                simRole === 'CHEF'
                  ? 'bg-[#FF5500] text-[#0B120E] border-white'
                  : simRole === 'CHEF_LIGNE'
                  ? 'bg-sky-600 text-white border-white'
                  : simRole === 'RABATTEUR'
                  ? 'bg-cyan-800 text-cyan-200 border-cyan-300'
                  : 'bg-[#1F5E3B] text-white border-white/40'
              }`}
            >
              {simRole === 'CHEF'
                ? '👑 Rôle : Chef'
                : simRole === 'CHEF_LIGNE'
                ? '🚩 Rôle : Chef ligne'
                : simRole === 'RABATTEUR'
                ? '🐕 Rôle : Rabatteur'
                : '🎯 Rôle : Posté'}
            </button>
            <button
              onClick={() => {
                const next = !hideTallyFromHunters;
                setHideTallyFromHunters(next);
                showToast(
                  next
                    ? '🔒 Tableau discret activé : les postés voient uniquement Tir ouvert / Dernier bracelet / Fermée.'
                    : '👁️ Tableau visible par toute la battue.'
                );
              }}
              className={`py-1.5 px-2 rounded-xl border ${
                hideTallyFromHunters ? 'bg-amber-500 text-black border-black' : 'bg-[#121E18] text-white border-white/30'
              }`}
            >
              {hideTallyFromHunters ? '🔒 Tableau : Discret' : '👁️ Tableau : Public'}
            </button>
            <button
              onClick={() => {
                setSimEmptyHome((v) => !v);
                setAppScreen('HOME');
              }}
              className={`py-1.5 px-2 rounded-xl border ${
                simEmptyHome ? 'bg-amber-500 text-black border-black' : 'bg-[#263C30] text-white border-white/30'
              }`}
            >
              {simEmptyHome ? '📭 Accueil : Vide (1er lanc.)' : '📂 Accueil : Avec chasses'}
            </button>
            <button
              onClick={() => {
                triggerPush(
                  '📳 Alerte tir voisin (Vibreur silencieux)',
                  hideTallyFromHunters && simRole === 'POSTE'
                    ? 'Greg au Poste #11 vient de déclarer un tir (détails réservés Chef / Chefs de ligne).'
                    : 'Greg au Poste #11 a tiré (2 balles) sur 🐗 Sanglier — À vérifier.'
                );
              }}
              className="py-1.5 px-2 rounded-xl border bg-[#263C30] text-white border-white/30"
            >
              💥 Alerte tir voisin
            </button>
            <button
              onClick={() => {
                const next = !simRealSensors;
                setSimRealSensors(next);
                showToast(
                  next
                    ? '📱 Capteurs matériels réels activés (GPS, boussole, µT, réseau).'
                    : '🛠️ Capteurs repassés en mode simulé déterministe.'
                );
              }}
              className={`py-1.5 px-2 rounded-xl border ${
                simRealSensors ? 'bg-emerald-700 text-white border-white/60' : 'bg-[#263C30] text-white border-white/30'
              }`}
            >
              {simRealSensors ? '📱 Capteurs : Réels' : '📱 Capteurs : Simulés'}
            </button>
            <button
              onClick={() => {
                const next = !simRealCamera;
                setSimRealCamera(next);
                showToast(
                  next
                    ? '📷 Caméra matérielle activée pour le viseur + TIR et le scanner QR.'
                    : '📷 Caméra simulée activée pour les tests hors terrain.'
                );
              }}
              className={`py-1.5 px-2 rounded-xl border ${
                simRealCamera ? 'bg-emerald-700 text-white border-white/60' : 'bg-[#263C30] text-white border-white/30'
              }`}
            >
              {simRealCamera ? '📷 Caméra : Vraie' : '📷 Caméra : Simulée'}
            </button>
          </div>
        )}
      </div>

      {/* =====================================================================
          MOBILE DEVICE FRAME
      ===================================================================== */}
      <div className={`w-full max-w-[425px] h-[835px] rounded-[32px] border-2 overflow-hidden shadow-2xl flex flex-col relative ${ui.appBg} ${isDark ? 'border-[#264232]' : 'border-stone-400'}`}>
        {/* PUSH NOTIFICATION BANNER (TOP) */}
        {pushBanner && (
          <div
            className={`absolute top-3 left-3 right-3 z-50 p-3 rounded-2xl shadow-2xl border-2 flex flex-col gap-2 ${
              pushBanner.urgent
                ? 'bg-[#2A0B0B] text-white border-red-500'
                : 'bg-[#121E18] text-white border-[#FF5500]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className={`text-xs font-black ${pushBanner.urgent ? 'text-red-400' : '${ui.textAccent}'}`}>
                  {pushBanner.title}
                </div>
                <div className="text-xs text-neutral-100 mt-0.5 leading-snug">{pushBanner.body}</div>
              </div>
              <button onClick={() => setPushBanner(null)} className="text-neutral-300 hover:text-white font-black text-xs px-2 py-1">
                ✕
              </button>
            </div>
            {pushBanner.actionLabel && pushBanner.onAction && (
              <button
                onClick={pushBanner.onAction}
                className="w-full py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs border border-white/30"
              >
                {pushBanner.actionLabel}
              </button>
            )}
          </div>
        )}

        {/* TOAST FEEDBACK (BOTTOM ABOVE NAV — INDEPENDENT FROM PUSH BANNER, 2 READABLE LINES) */}
        {toastMessage && (
          <div
            className={`absolute ${
              appScreen === 'IN_SESSION' ? 'bottom-[82px]' : 'bottom-4'
            } left-3 right-3 z-50 bg-[#121E18] text-white font-bold text-xs px-3.5 py-2.5 rounded-2xl shadow-2xl border-2 border-[#FF5500] flex items-center justify-between gap-2`}
          >
            <span className="leading-snug line-clamp-2 flex-1">{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="text-neutral-300 hover:text-white px-1.5 py-1 font-black shrink-0">
              ✕
            </button>
          </div>
        )}

        {/* ===================================================================
            SCREEN 0 : 🏠 ACCUEIL / DÉPART À 0 (CRÉER, REJOINDRE OU REPRENDRE)
        =================================================================== */}
        {appScreen === 'HOME' && (
          <div className="flex-1 flex flex-col justify-between p-4 overflow-y-auto space-y-3.5">
            {/* BRAND HERO (CHARTE HALAOU! 1.0.0 — M1-A) */}
            <div className="pt-2 text-center space-y-2">
              <div className="mx-auto w-16 h-16 flex items-center justify-center drop-shadow-xl">
                <TayautStagLogo size={64} />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-wide leading-none">
                  <span className={isDark ? 'text-white' : 'text-[#1F5E3B]'}>HALAOU</span>
                  <span className="text-[#FF5500]">!</span>
                </h1>
                <p className={`text-xs font-bold mt-1 ${ui.muted}`}>
                  Battues organisées, 100 % hors-ligne • Sans compte
                </p>
              </div>
            </div>

            {/* PRIMARY CHOICES : JOIN FIRST (95% OF HUNTERS), CREATE SECOND (5% CHEFS) */}
            <div className="space-y-2.5">
              <button
                onClick={() => {
                  setJoinStep(1);
                  if (simEmptyHome) {
                    setJoinCodeConfirmed(false);
                    setRulesAckAccepted(false);
                    setSessionInfo((p) => ({ ...p, pin: '' }));
                  } else {
                    setJoinCodeConfirmed(true);
                  }
                  setAppScreen('JOIN');
                }}
                className={`w-full p-4 rounded-3xl bg-[#FF5500] hover:bg-[#FF6214] text-[#0B120E] border-2 shadow-xl shadow-[#FF5500]/25 text-left flex items-center justify-between gap-3 active:scale-[0.98] transition-all ${
                  isDark ? 'border-white/90' : 'border-[#0B120E]'
                }`}
              >
                <div className="space-y-1">
                  <div className="text-[11px] font-black uppercase tracking-wider bg-[#0B120E] text-white inline-block px-2.5 py-0.5 rounded-full">
                    🎯 Posté • Chef de ligne • Rabatteur
                  </div>
                  <div className="text-base font-black leading-tight">Rejoindre une chasse</div>
                  <div className="text-xs text-[#0B120E]/85 font-bold">
                    Sans compte • Par lien WhatsApp, code, QR du Chef ou chasseur proche
                  </div>
                </div>
                <span className="text-2xl font-black shrink-0">→</span>
              </button>

              <button
                onClick={() => {
                  setWizardReturnScreen('HOME');
                  setWizardTerritoryDraft(territoryName);
                  setWizardEnceintePoints([]);
                  setWizardEnceinteHistory([]);
                  setSelectedWizardVertexIdx(null);
                  setCreateStep(1);
                  setAppScreen('CREATE');
                }}
                className="w-full p-3.5 rounded-3xl bg-[#1F5E3B] hover:bg-[#277248] text-white border-2 border-emerald-300/60 shadow-lg text-left flex items-center justify-between gap-3 active:scale-[0.98] transition-all"
              >
                <div className="space-y-0.5">
                  <div className="text-[11px] font-black uppercase tracking-wider bg-black/25 inline-block px-2.5 py-0.5 rounded-full">
                    👑 Chef de chasse
                  </div>
                  <div className="text-sm font-black leading-tight">Créer une journée de chasse</div>
                  <div className="text-xs text-emerald-100 font-semibold">
                    Enceinte, plan de chasse, postes, lignes &amp; code d&apos;accès
                  </div>
                </div>
                <span className="text-xl font-black shrink-0">→</span>
              </button>
            </div>

            {/* PERSISTENT LOCAL SESSIONS & REUSABLE ENCLOSURES (V2-READY) */}
            <div className={`rounded-2xl border p-3 space-y-2.5 ${ui.card}`}>
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                  📂 Mes chasses enregistrées
                </span>
                <span className={`text-[11px] font-black px-2 py-0.5 rounded-full ${ui.badgeGreen}`}>
                  📱 Sur ce téléphone
                </span>
              </div>

              {simEmptyHome ? (
                <div className={`p-3 rounded-xl border text-center space-y-1 ${ui.cardAlt}`}>
                  <div className="text-xs font-black">Aucune chasse enregistrée pour l&apos;instant</div>
                  <div className={`text-[11px] font-semibold ${ui.muted}`}>
                    Rejoignez la battue du jour avec le code du Chef ou créez votre première journée ci-dessus.
                  </div>
                </div>
              ) : (
                <>
                  <div className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${ui.cardAlt}`}>
                    <div className="min-w-0">
                      <div className="text-xs font-black truncate">
                        🌲 {sessionInfo.name} <span className={`font-mono ${ui.textAccent}`}>#{sessionInfo.pin}</span>
                      </div>
                      <div className={`text-[11px] font-bold ${ui.muted}`}>
                        {territoryName} • Battue #{currentTraqueNum} •{' '}
                        {simRole === 'CHEF'
                          ? '👑 Chef de battue'
                          : isApprovedCoChef
                          ? `👑 Co-Chef${myPostLine ? ` (${myPostLine.name})` : ''}`
                          : simRole === 'CHEF_LIGNE'
                          ? `🚩 Chef de ligne (Poste #${sessionInfo.postNumber})`
                          : simRole === 'RABATTEUR'
                          ? '🐕 Rabatteur'
                          : `🎯 Poste #${sessionInfo.postNumber}`}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setShotWizardOpen(false);
                        setToolsDrawerOpen(false);
                        setAppScreen('IN_SESSION');
                        if (simRole === 'RABATTEUR') {
                          setActiveTab('CARTE');
                          setMapCompassMode('HEADING_UP');
                        } else if (isFullChef) {
                          setActiveTab('CHEF');
                        } else {
                          setActiveTab('POSTE');
                        }
                      }}
                      className="px-3 py-2.5 rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-xs shrink-0 active:scale-95"
                    >
                      Reprendre →
                    </button>
                  </div>

                  {/* REUSE SAVED ENCLOSURE QUICK SHORTCUTS */}
                  <div className="space-y-1 pt-0.5">
                    <div className={`text-[11px] font-black uppercase ${ui.muted}`}>
                      ♻️ Réutiliser une enceinte enregistrée :
                    </div>
                    <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                      {savedEnceintes.map((enc) => (
                        <button
                          key={enc.id}
                          type="button"
                          onClick={() => loadSavedEnceinteIntoWizard(enc, 'HOME')}
                          className={`px-2.5 py-2 rounded-xl border text-[11px] font-black shrink-0 flex items-center gap-1.5 ${ui.cardAlt}`}
                        >
                          <span>♻️</span>
                          <span>{enc.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <p className={`text-[11px] leading-snug ${ui.muted}`}>
                🔒 Sauvegarde locale automatique : même après redémarrage du téléphone ou en plein bois sans réseau, vous reprenez en 1 geste.
              </p>
            </div>

            <div className={`text-center text-[11px] font-bold pb-1 ${ui.muted}`}>
              Prêt immédiatement • Aucun compte ni mot de passe nécessaire
            </div>
          </div>
        )}

        {/* ===================================================================
            SCREEN 1 : 📜 QUITUS ENTRÉE (JOIN HUNT + RULES PDF + CALIBRATED IGN PACK & P2P)
        =================================================================== */}
        {appScreen === 'JOIN' && (
          <div className="flex-1 flex flex-col justify-between p-3.5 overflow-y-auto space-y-2.5">
            {/* TOP BAR + 2-STEP PROGRESS */}
            <div className="space-y-2">
              <div className="flex items-center justify-between border-b border-[#264232] pb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <TayautStagLogo size={38} />
                  <div className="min-w-0">
                    <div className="text-base font-black tracking-wide leading-tight">
                      <span className={isDark ? 'text-white' : 'text-[#1F5E3B]'}>HALAOU</span>
                      <span className="text-[#FF5500]">!</span>
                    </div>
                    <div className={`text-[11px] font-black uppercase truncate ${ui.textAccent}`}>
                      Rejoindre • {sessionInfo.name}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setJoinStep(1);
                    setAppScreen('HOME');
                  }}
                  className={`px-3 py-2 rounded-full border font-black text-xs shrink-0 ${ui.cardAlt}`}
                >
                  ← Accueil
                </button>
              </div>

              <div className={`grid grid-cols-2 p-1 rounded-2xl border gap-1 ${ui.card}`}>
                <button
                  type="button"
                  onClick={() => setJoinStep(1)}
                  className={`min-h-[38px] py-1.5 px-2 rounded-xl font-black text-[11px] transition-all ${
                    joinStep === 1 ? 'bg-[#1F5E3B] text-white shadow' : ui.muted
                  }`}
                >
                  1. Code, Carte &amp; Règlement
                </button>
                <button
                  type="button"
                  disabled={!joinCodeConfirmed || !rulesAckAccepted}
                  onClick={() => setJoinStep(2)}
                  className={`min-h-[38px] py-1.5 px-2 rounded-xl font-black text-[11px] transition-all disabled:opacity-45 ${
                    joinStep === 2 ? 'bg-[#1F5E3B] text-white shadow' : ui.muted
                  }`}
                >
                  2. Rôle, Ligne &amp; Poste
                </button>
              </div>
            </div>

            {joinStep === 1 ? (
              <div className="space-y-2.5 flex-1">
                {/* STEP 1A : PROGRESSIVE DISCLOSURE — CODE OR QR DU CHEF */}
                <div className={`p-3 rounded-2xl border space-y-2 ${ui.card}`}>
                  <div className="flex items-end gap-1.5">
                    <div className="flex-1 min-w-0">
                      <label className="text-[11px] font-black uppercase block mb-0.5">Code chasse (4–6 chiffres)</label>
                      <div className="flex items-center gap-1">
                        <input
                          type="text"
                          value={sessionInfo.pin}
                          onChange={(e) => {
                            const val = e.target.value;
                            const trimmed = val.trim();
                            setSessionInfo((p) => ({ ...p, pin: val }));
                            if (/^\d{6}$/.test(trimmed)) {
                              setJoinCodeConfirmed(true);
                            } else {
                              setJoinCodeConfirmed(false);
                              setRulesAckAccepted(false);
                            }
                          }}
                          placeholder="Ex: 482916"
                          className={`w-full px-3 py-2 rounded-xl border font-mono font-black text-sm ${ui.cardAlt}`}
                        />
                        {sessionInfo.pin && (
                          <button
                            type="button"
                            onClick={() => {
                              setSessionInfo((p) => ({ ...p, pin: '' }));
                              setJoinCodeConfirmed(false);
                              setRulesAckAccepted(false);
                            }}
                            title="Effacer le code"
                            className={`px-2.5 min-h-[38px] rounded-xl border font-black text-xs shrink-0 ${ui.cardAlt}`}
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    </div>
                    {!joinCodeConfirmed && /^\d{4,6}$/.test(sessionInfo.pin.trim()) && (
                      <button
                        type="button"
                        onClick={() => {
                          setJoinCodeConfirmed(true);
                          showToast(`✓ Code #${sessionInfo.pin.trim()} reconnu : carte et règlement chargés ci-dessous.`);
                        }}
                        className="px-3 min-h-[42px] py-2 rounded-xl bg-[#FF5500] text-[#0B120E] border border-white/60 font-black text-xs shrink-0 active:scale-95"
                      >
                        Valider
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSessionInfo((p) => ({ ...p, pin: '482916', name: 'Chasse Communale' }));
                      setJoinCodeConfirmed(true);
                      showToast('📷 QR du Chef lu (#482916) : enceinte, postes et règlement chargés hors réseau.');
                    }}
                    className="w-full min-h-[44px] py-2 px-3 rounded-xl bg-[#1F5E3B] text-white border border-emerald-400/50 font-black text-xs flex items-center justify-center gap-2 active:scale-95"
                  >
                    <span>📷 Scanner le QR du Chef (sans réseau)</span>
                  </button>

                  {!joinCodeConfirmed ? (
                    <div className={`p-2.5 rounded-xl border text-[11px] font-bold leading-snug ${ui.cardAlt}`}>
                      Saisissez le code communiqué par le Chef de chasse ou scannez son QR Code pour débloquer la carte du secteur et le règlement du jour.
                    </div>
                  ) : (
                    <div className={`px-2.5 py-2 rounded-xl border text-[11px] font-black ${ui.badgeGreen}`}>
                      ✓ Chasse reconnue : {sessionInfo.name} (#{sessionInfo.pin.trim()}) • Battue #{currentTraqueNum}
                    </div>
                  )}
                </div>

                {/* PROGRESSIVE DISCLOSURE : ONLY SHOW MAP PACK, RULES & QUITUS AFTER VALID CODE */}
                {joinCodeConfirmed && (
                  <>
                    {/* CLARIFIED OFFLINE MAP PACK (SINGLE MAIN COMPLETE + NON-TRUNCATED PROXIMITY + DISCREET LITE FALLBACK) */}
                    <div className={`p-3 rounded-2xl border-2 ${mapsDownloaded ? 'border-emerald-600/80' : 'border-red-500'} space-y-2.5 ${ui.card}`}>
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <span className={`text-[11px] font-black uppercase ${mapsDownloaded ? ui.textGreen : ui.textRed}`}>
                            {mapsDownloaded ? '✓ Carte du secteur enregistrée (14,2 Mo)' : '⚠️ Télécharger la carte avant le poste (+300 m)'}
                          </span>
                          <div className={`text-[11px] font-bold ${ui.muted}`}>
                            Le téléchargement continue même si vous passez à l&apos;étape 2.
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full font-mono font-black text-[11px] shrink-0 ${mapsDownloaded ? ui.badgeGreen : ui.badgeRed}`}>
                          {ignDownloadProgress}%
                        </span>
                      </div>

                      <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-black/40' : 'bg-stone-300'}`}>
                        <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${ignDownloadProgress}%` }} />
                      </div>

                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={() => startIgnDownload('4G_DOWNLOADING')}
                          className={`w-full min-h-[48px] py-2.5 px-3 rounded-xl border-2 font-black text-xs flex items-center justify-between gap-2 text-left ${
                            mapsDownloaded ? ui.cardAlt : 'bg-[#FF5500] text-[#0B120E] border-white shadow'
                          }`}
                        >
                          <div className="leading-tight">
                            <div>📥 Télécharger la carte complète (14,2 Mo)</div>
                            <div className={`text-[11px] font-bold ${mapsDownloaded ? ui.muted : 'text-[#0B120E]/85'}`}>
                              Carte IGN + Photo satellite HD + Forêts ONF
                            </div>
                          </div>
                          <span className="text-sm font-black shrink-0">→</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => openP2pModal('P2P')}
                          className="w-full min-h-[48px] py-2.5 px-3 rounded-xl bg-[#1F5E3B] text-white border border-white/40 font-black text-xs flex items-center justify-between gap-2 text-left"
                        >
                          <div className="leading-tight">
                            <div>📲 Copier depuis un chasseur proche</div>
                            <div className="text-[11px] font-bold text-emerald-100">
                              Sans réseau • Cartes &amp; Règlement côte à côte
                            </div>
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-black/30 text-[11px] text-amber-300 shrink-0">Côte à côte</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => startIgnDownload('4G_DOWNLOADING')}
                          className={`w-full py-1.5 px-2 text-center text-[11px] font-bold underline ${ui.muted}`}
                        >
                          ⚡ Connexion très lente ? Prendre uniquement le Plan IGN sans photo satellite (2,4 Mo)
                        </button>
                      </div>
                    </div>

                    {/* CHEF'S REGULATION PDF & PLAN DE CHASSE (STRICT DISCREET TALLY BEFORE CHEF APPROVAL) */}
                    <div className={`p-3 rounded-2xl border space-y-2 ${ui.card}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-[11px] font-black uppercase ${ui.textAccent}`}>📜 Règlement du Chef &amp; Plan de Chasse</span>
                        {huntRules.pdfName && (
                          <button
                            onClick={() => setRulesModalOpen(true)}
                            className="px-3 py-1.5 rounded-full bg-[#1F5E3B] text-white font-black text-[11px] border border-white/30 shrink-0"
                          >
                            📄 Lire ({huntRules.pdfPages} p.)
                          </button>
                        )}
                      </div>

                      {huntRules.chefFreeNote && (
                        <div className={`text-xs p-2 rounded-xl border ${ui.cardAlt}`}>
                          <strong>Consigne du Chef :</strong> {huntRules.chefFreeNote}
                        </div>
                      )}

                      <div className="grid grid-cols-3 gap-1.5 text-center">
                        {harvestTally.rows.map((r) => (
                          <div key={r.id} className={`p-2 rounded-xl border ${ui.cardAlt}`}>
                            <div className="text-xs font-black truncate">
                              {r.icon} {r.label}
                            </div>
                            <div
                              className={`text-[11px] font-black mt-0.5 ${
                                r.isClosed ? ui.textRed : r.isLastBracelet ? ui.textAmber : ui.textGreen
                              }`}
                            >
                              {hideTallyFromHunters
                                ? r.isClosed
                                  ? '🔴 FERMÉE'
                                  : r.isLastBracelet
                                  ? '🟠 DERNIER'
                                  : '🟢 Tir ouvert'
                                : r.unlimited
                                ? '∞ Illimité'
                                : r.isForbidden
                                ? '🔴 Interdit (0)'
                                : `${r.remaining}/${r.quota} bracelets`}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* MANDATORY LEGAL DISCLAIMER CHECKBOX UNLOCKING STEP 2 */}
                    <label className="p-2.5 rounded-2xl border-2 border-amber-500/70 bg-amber-500/10 flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rulesAckAccepted}
                        onChange={(e) => setRulesAckAccepted(e.target.checked)}
                        className="mt-0.5 accent-[#FF5500] w-5 h-5 shrink-0"
                      />
                      <span className="text-[11px] leading-snug font-bold">
                        Consignes lues et confirmées : j&apos;ai pris connaissance du règlement du Chef et du plan de chasse. <strong>Halaou ne remplace pas l&apos;émargement papier officiel</strong> ni les règles légales de sécurité.
                      </span>
                    </label>
                  </>
                )}
              </div>
            ) : (
              <div className="space-y-2.5 flex-1">
                {/* STEP 2 : PRÉNOM, GRILLE RÔLES 2×2 (CO-CHEF, CHEF DE LIGNE, RABATTEUR, POSTÉ), LIGNE & POSTE */}
                <div className={`p-3 rounded-2xl border space-y-3 ${ui.card}`}>
                  <div>
                    <label className="text-[11px] font-black uppercase block mb-0.5">1. Votre Prénom / Indicatif</label>
                    <input
                      type="text"
                      value={sessionInfo.hunterName}
                      onChange={(e) => setSessionInfo({ ...sessionInfo, hunterName: e.target.value })}
                      placeholder="Ex: Jean, Marc..."
                      className={`w-full px-3 py-2 rounded-xl border font-black text-sm ${ui.cardAlt}`}
                    />
                  </div>

                  <div className="space-y-2.5">
                    <div>
                      <label className="text-[11px] font-black uppercase block mb-1">
                        2. Votre place sur le terrain
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {[
                          { id: 'POSTE', label: '🎯 Au poste', sub: 'Mon poste & mes voisins' },
                          { id: 'RABATTEUR', label: '🐕 Dans la traque', sub: 'Carte orientée marche' },
                        ].map((placeOpt) => {
                          const active = joinFieldPlacement === placeOpt.id;
                          return (
                            <button
                              key={placeOpt.id}
                              type="button"
                              onClick={() => {
                                setJoinFieldPlacement(placeOpt.id);
                                if (placeOpt.id === 'RABATTEUR') {
                                  setJoinWantsLineLeader(false);
                                  setJoinRequestedRole(joinWantsCoChef ? 'CO_CHEF' : 'RABATTEUR');
                                  setSessionInfo((prev) => ({ ...prev, role: 'Rabatteur' }));
                                } else {
                                  setJoinRequestedRole(
                                    joinWantsCoChef ? 'CO_CHEF' : joinWantsLineLeader ? 'CHEF_LIGNE' : 'POSTE'
                                  );
                                  setSessionInfo((prev) => ({ ...prev, role: 'Posté' }));
                                }
                              }}
                              className={`px-2.5 min-h-[48px] py-2 rounded-xl border text-left transition-all ${
                                active ? 'bg-[#FF5500] text-[#0B120E] border-white shadow' : ui.cardAlt
                              }`}
                            >
                              <div className="text-xs font-black leading-tight">{placeOpt.label}</div>
                              <div className={`text-[11px] font-bold leading-tight ${active ? 'text-white/90' : ui.muted}`}>
                                {placeOpt.sub}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-black uppercase block mb-1">
                        Encadrement (optionnel, cumulable)
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          disabled={joinFieldPlacement === 'RABATTEUR'}
                          onClick={() => {
                            const nextLeader = !joinWantsLineLeader;
                            setJoinWantsLineLeader(nextLeader);
                            setJoinRequestedRole(
                              joinWantsCoChef ? 'CO_CHEF' : nextLeader ? 'CHEF_LIGNE' : 'POSTE'
                            );
                            if (
                              nextLeader &&
                              huntLines.length > 0 &&
                              !huntLines.some((l) => l.id === joinLineFilter)
                            ) {
                              setJoinLineFilter(huntLines[0].id);
                            }
                          }}
                          className={`px-2.5 min-h-[44px] py-1.5 rounded-xl border text-left transition-all disabled:opacity-40 ${
                            joinWantsLineLeader ? 'bg-[#1F5E3B] text-white border-white shadow' : ui.cardAlt
                          }`}
                        >
                          <div className="text-xs font-black leading-tight">
                            🚩 Chef de ligne {joinWantsLineLeader ? '✓' : ''}
                          </div>
                          <div className={`text-[11px] font-bold leading-tight ${joinWantsLineLeader ? 'text-white/90' : ui.muted}`}>
                            {joinFieldPlacement === 'RABATTEUR' ? 'Réservé aux postés' : 'Gérer ma ligne'}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const nextCo = !joinWantsCoChef;
                            setJoinWantsCoChef(nextCo);
                            setJoinRequestedRole(
                              nextCo
                                ? 'CO_CHEF'
                                : joinFieldPlacement === 'RABATTEUR'
                                ? 'RABATTEUR'
                                : joinWantsLineLeader
                                ? 'CHEF_LIGNE'
                                : 'POSTE'
                            );
                          }}
                          className={`px-2.5 min-h-[44px] py-1.5 rounded-xl border text-left transition-all ${
                            joinWantsCoChef ? 'bg-[#1F5E3B] text-white border-white shadow' : ui.cardAlt
                          }`}
                        >
                          <div className="text-xs font-black leading-tight">
                            👑 Co-Chef {joinWantsCoChef ? '✓' : ''}
                          </div>
                          <div className={`text-[11px] font-bold leading-tight ${joinWantsCoChef ? 'text-white/90' : ui.muted}`}>
                            Adjoint du Chef
                          </div>
                        </button>
                      </div>
                    </div>

                    <div className={`p-2 rounded-xl border text-[11px] font-bold leading-snug ${ui.badgeGreen}`}>
                      {joinFieldPlacement === 'RABATTEUR'
                        ? joinWantsCoChef
                          ? '👉 Spécialisation : Carte orientée marche + onglet « 🐕 Traque » + accès « 👑 Co-Chef » dès validation.'
                          : '👉 Spécialisation : ouverture directe sur la Carte orientée marche + onglet « 🐕 Traque ».'
                        : joinWantsCoChef && joinWantsLineLeader
                        ? '👉 Spécialisation : Poste & voisins + gestion complète « 👑 Co-Chef » et « 🚩 Chef de ligne » dès validation.'
                        : joinWantsCoChef
                        ? '👉 Spécialisation : votre Poste + accès complet « 👑 Chef » dès validation.'
                        : joinWantsLineLeader
                        ? '👉 Spécialisation : votre Poste + accès à votre ligne dans « 👑 Chef » dès validation.'
                        : '👉 Spécialisation : interface « 📍 Poste » épurée (sans onglet Chef).'}
                    </div>

                    {(joinWantsLineLeader || joinWantsCoChef) && (
                      <div className={`p-2.5 rounded-xl border text-[11px] font-bold leading-snug ${ui.badgeAmber}`}>
                        {joinWantsCoChef && joinWantsLineLeader
                          ? '👑🚩 Cumul Co-Chef + Chef de ligne : le Chef validera en 1 clic votre rôle d’adjoint et votre ligne sélectionnée ci-dessous.'
                          : joinWantsLineLeader
                          ? '🚩 Vous entrez en accès Posté : le Chef recevra votre demande pour valider votre rôle de Chef de la ligne sélectionnée ci-dessous.'
                          : '👑 Vous entrez en accès Posté : le Chef recevra votre demande pour activer vos droits Co-Chef / Adjoint.'}
                      </div>
                    )}
                  </div>

                  {joinFieldPlacement === 'RABATTEUR' ? (
                    <div className={`p-3 rounded-xl border text-xs font-bold ${ui.cardAlt}`}>
                      🐕 En tant que <strong>Rabatteur</strong>, vous n&apos;avez pas de poste fixe à sélectionner : votre suivi mobile sera visible sur la carte par le Chef et les postés.
                    </div>
                  ) : (
                    (() => {
                      const fallbackLineId = huntLines[0]?.id || 'ALL';
                      const effectiveJoinLine =
                        joinWantsLineLeader
                          ? (huntLines.some((l) => l.id === joinLineFilter) ? joinLineFilter : fallbackLineId)
                          : joinLineFilter === 'ALL' ||
                            joinLineFilter === 'NONE' ||
                            huntLines.some((l) => l.id === joinLineFilter)
                          ? joinLineFilter
                          : 'ALL';
                      const joinFilteredPosts = posts.filter((p) => {
                        if (effectiveJoinLine === 'ALL') return true;
                        if (effectiveJoinLine === 'NONE') return !p.lineId;
                        return p.lineId === effectiveJoinLine;
                      });
                      const hasUnassignedPosts = posts.some((p) => !p.lineId);

                      return (
                        <div className="space-y-2.5">
                          {huntLines.length > 0 && (
                            <div>
                              <label className="text-[11px] font-black uppercase block mb-1">
                                {joinWantsLineLeader
                                  ? `3. Ligne que vous encadrez (Battue #${currentTraqueNum}) :`
                                  : `3. Votre Ligne (Battue #${currentTraqueNum}) :`}
                              </label>
                              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                                {!joinWantsLineLeader && (
                                  <button
                                    type="button"
                                    onClick={() => setJoinLineFilter('ALL')}
                                    className={`px-3 py-1.5 rounded-full text-[11px] font-black border shrink-0 ${
                                      effectiveJoinLine === 'ALL' ? 'bg-[#1F5E3B] text-white border-white' : ui.cardAlt
                                    }`}
                                  >
                                    Toutes ({posts.length})
                                  </button>
                                )}
                                {huntLines.map((ln) => {
                                  const linePosts = posts.filter((p) => p.lineId === ln.id);
                                  const active = effectiveJoinLine === ln.id;
                                  return (
                                    <button
                                      key={ln.id}
                                      type="button"
                                      onClick={() => setJoinLineFilter(ln.id)}
                                      style={{ borderColor: active ? ln.color : undefined }}
                                      className={`px-2.5 py-1.5 rounded-full text-[11px] font-black border-2 shrink-0 flex items-center gap-1 ${
                                        active ? 'bg-black/85 text-white' : ui.cardAlt
                                      }`}
                                    >
                                      <span>{ln.icon}</span>
                                      <span>{ln.name}</span>
                                      <span className="opacity-75">({linePosts.length})</span>
                                    </button>
                                  );
                                })}
                                {!joinWantsLineLeader && hasUnassignedPosts && (
                                  <button
                                    type="button"
                                    onClick={() => setJoinLineFilter('NONE')}
                                    className={`px-2.5 py-1.5 rounded-full text-[11px] font-black border shrink-0 ${
                                      effectiveJoinLine === 'NONE' ? 'bg-[#1F5E3B] text-white border-white' : ui.cardAlt
                                    }`}
                                  >
                                    ⚪ Sans ligne
                                  </button>
                                )}
                              </div>
                            </div>
                          )}

                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <label className="text-[11px] font-black uppercase">
                                4. Votre Poste (Battue #{currentTraqueNum}) :
                              </label>
                              <button
                                type="button"
                                onClick={() => {
                                  setSessionInfo({ ...sessionInfo, postNumber: 'À attribuer' });
                                  showToast('Poste laissé « Pas encore tiré au sort » : vous pourrez le choisir plus tard.');
                                }}
                                className={`px-2.5 py-1 rounded-lg border text-[11px] font-black ${
                                  sessionInfo.postNumber === 'À attribuer' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                                }`}
                              >
                                🎲 Pas encore tiré
                              </button>
                            </div>
                            <div className="grid grid-cols-3 gap-1.5">
                              {joinFilteredPosts.map((p) => {
                                const line = huntLines.find((l) => l.id === p.lineId);
                                const isSelected = sessionInfo.postNumber === p.number;
                                const occCount = (p.occupants || []).length;
                                const occLabel =
                                  occCount === 0
                                    ? 'Libre'
                                    : occCount >= 2
                                    ? `Binôme (${occCount})`
                                    : p.occupants[0].name.split(' ')[0];
                                return (
                                  <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setSessionInfo({ ...sessionInfo, postNumber: p.number })}
                                    className={`px-2 py-2 rounded-xl font-black text-xs border text-left flex flex-col gap-0.5 ${
                                      isSelected ? 'bg-[#FF5500] text-[#0B120E] border-white shadow' : ui.cardAlt
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-1">
                                      <span>Poste {p.number}</span>
                                      {line && <span className="text-[11px]">{line.icon}</span>}
                                    </div>
                                    <span className={`text-[11px] font-bold truncate ${isSelected ? 'text-white/90' : ui.muted}`}>
                                      {occLabel}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  )}
                </div>
              </div>
            )}

            {/* BOTTOM FOOTER CTA */}
            {joinStep === 1 ? (
              <button
                type="button"
                disabled={!joinCodeConfirmed || !rulesAckAccepted}
                onClick={() => setJoinStep(2)}
                className={`w-full min-h-[48px] py-3 text-xs ${
                  joinCodeConfirmed && rulesAckAccepted
                    ? ui.primaryBtn
                    : 'rounded-full bg-stone-600 text-stone-300 font-black opacity-50 cursor-not-allowed'
                }`}
              >
                SUIVANT : RÔLE, LIGNE &amp; POSTE →
              </button>
            ) : (
              (() => {
                const canJoin = Boolean(joinCodeConfirmed && rulesAckAccepted && sessionInfo.hunterName.trim());
                return (
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setJoinStep(1)}
                      className={`min-h-[48px] py-3 rounded-full border font-black text-xs ${ui.cardAlt}`}
                    >
                      ← Retour
                    </button>
                    <button
                      disabled={!canJoin}
                      onClick={() => {
                        const nowStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
                        const wantsLeader = joinFieldPlacement !== 'RABATTEUR' && joinWantsLineLeader;
                        const wantsCo = joinWantsCoChef;
                        setRulesAckTimestamp(nowStr);
                        setTraquePhase('MISE_EN_PLACE');
                        setShots([]);
                        setIsApprovedCoChef(false);
                        setSimRole(joinFieldPlacement === 'RABATTEUR' ? 'RABATTEUR' : 'POSTE');

                        const selectedLine = huntLines.find((l) => l.id === joinLineFilter);
                        const targetPost = posts.find((p) => p.number === sessionInfo.postNumber) || posts[0];
                        const targetLineId = selectedLine?.id || targetPost?.lineId;

                        setHuntLines((prev) =>
                          prev.map((l) => ({
                            ...l,
                            shootingOpen: false,
                            ...(wantsLeader && l.id === targetLineId
                              ? {
                                  leaderName: sessionInfo.hunterName,
                                  leaderPost: sessionInfo.postNumber,
                                  leaderApproved: false,
                                }
                              : {}),
                          }))
                        );
                        if (wantsLeader && targetLineId) {
                          setMyLineLeaderRequested(true);
                        }
                        if (wantsCo) {
                          setPendingCoChefRequests((prev) => [
                            ...prev,
                            {
                              id: `cochef-${Date.now()}`,
                              hunterName: sessionInfo.hunterName,
                              postNumber: joinFieldPlacement === 'RABATTEUR' ? 'Traque' : sessionInfo.postNumber,
                              requestedLineId: wantsLeader ? targetLineId : null,
                              requestedAt: nowStr,
                            },
                          ]);
                        }
                        if (joinFieldPlacement !== 'RABATTEUR') {
                          setPostGpsSyncState('UNSYNCED');
                          setPostGpsAccuracy(3.4);
                          setPostGpsOffsetMeters(14);
                          setPosteSubTab('POSITION');
                          setPosteModifyOpen(false);
                          setPosts((prev) =>
                            prev.map((p) =>
                              p.number === sessionInfo.postNumber
                                ? {
                                    ...p,
                                    gpsLocked: false,
                                    manualRadioLocked: false,
                                    occupied: true,
                                    occupants: [{ name: sessionInfo.hunterName.trim(), locked: false, isMe: true }],
                                  }
                                : p
                            )
                          );
                        }
                        setShotWizardOpen(false);
                        setToolsDrawerOpen(false);
                        setAppScreen('IN_SESSION');
                        if (joinFieldPlacement === 'RABATTEUR') {
                          setActiveTab('CARTE');
                          setMapCompassMode('HEADING_UP');
                        } else {
                          setActiveTab('POSTE');
                        }
                        setJoinStep(1);
                        showToast(
                          wantsCo && wantsLeader
                            ? `👑🚩 Entrée en Mise en place (${nowStr}) • Demandes Co-Chef + Chef de ligne envoyées !`
                            : wantsCo
                            ? `👑 Entrée en Mise en place (${nowStr}) • Demande Co-Chef envoyée au Chef !`
                            : wantsLeader
                            ? `🚩 Entrée en Mise en place (${nowStr}) • Demande Chef de ligne envoyée !`
                            : joinFieldPlacement === 'RABATTEUR'
                            ? `🐕 Entrée en Mise en place (${nowStr}) • Carte orientée marche activée !`
                            : mapsDownloaded
                            ? `✓ Consignes confirmées (${nowStr}) • Arrivée Poste ${sessionInfo.postNumber} à fixer sur place !`
                            : `✓ Consignes confirmées • Pensez à enregistrer la carte avant le poste.`
                        );
                      }}
                      className={`col-span-2 min-h-[48px] py-3 text-xs ${
                        canJoin ? ui.primaryBtn : 'rounded-full bg-stone-600 text-stone-300 font-black opacity-50 cursor-not-allowed'
                      }`}
                    >
                      ✓ VALIDER &amp; REJOINDRE →
                    </button>
                  </div>
                );
              })()
            )}
          </div>
        )}

        {/* ===================================================================
            SCREEN 2 : 🗺️ CRÉER CHASSE (5-STEP WIZARD : 1.Lieu -> 2.Zone -> 3.Postes -> 4.Gibier -> 5.Récap)
        =================================================================== */}
        {appScreen === 'CREATE' && (
          <div className="flex-1 flex flex-col justify-between p-3 space-y-2 overflow-hidden">
            <div className={`rounded-2xl border p-2.5 space-y-1.5 shrink-0 ${ui.card}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 min-w-0">
                  <TayautStagLogo size={28} />
                  <div className="min-w-0">
                    <span className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                      Préparation de la Chasse • Étape {createStep}/5
                    </span>
                    <h2 className="text-xs font-black truncate">
                      {createStep === 1 && '1. Lieu, Territoire & Règlement'}
                      {createStep === 2 && '2. Enceinte (ha) & Carte (+300 m)'}
                      {createStep === 3 && '3. Postes, Lignes & Repères'}
                      {createStep === 4 && '4. Gibier, Bracelets & Règles'}
                      {createStep === 5 && '5. Récapitulatif & Ouverture'}
                    </h2>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setWizMapFullscreenStep(null);
                    setWizardSearchOpen(false);
                    setAppScreen(wizardReturnScreen === 'IN_SESSION' ? 'IN_SESSION' : 'HOME');
                  }}
                  className={`px-3 py-1.5 rounded-full border text-xs font-black shrink-0 ${ui.cardAlt}`}
                >
                  Fermer ✕
                </button>
              </div>

              <div className="grid grid-cols-5 gap-1">
                {[
                  { s: 1, l: '1. Lieu' },
                  { s: 2, l: '2. Zone' },
                  { s: 3, l: '3. Postes' },
                  { s: 4, l: '4. Gibier' },
                  { s: 5, l: '5. Récap' },
                ].map((st) => (
                  <button
                    key={st.s}
                    onClick={() => {
                      if (st.s > 2 && wizardEnceintePoints.length < 3 && createStep === 2) {
                        showToast('⚠️ Placez au moins 3 plots pour fermer l’enceinte avant de continuer.');
                        return;
                      }
                      setWizMapFullscreenStep(null);
                      setWizardSearchOpen(false);
                      setCreateStep(st.s);
                    }}
                    className={`py-1.5 rounded-xl font-black text-[11px] border ${
                      createStep === st.s
                        ? 'bg-[#FF5500] text-[#0B120E] border-white'
                        : createStep > st.s
                        ? 'bg-[#1F5E3B] text-white border-emerald-400'
                        : ui.cardAlt
                    }`}
                  >
                    {st.l}
                  </button>
                ))}
              </div>
            </div>

            {/* STEP 1 : UNIVERSAL SEARCH + REUSE ENCLOSURE + TERRITORY + DRAGGABLE GPS CENTER */}
            {createStep === 1 && (
              <div className="flex-1 flex flex-col space-y-2 overflow-y-auto">
                {/* REUSE SAVED ENCLOSURE QUICK BAR */}
                <div className={`rounded-2xl border p-2.5 space-y-1.5 ${ui.card}`}>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                      ♻️ Charger une enceinte déjà préparée
                    </span>
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                    {savedEnceintes.map((enc) => (
                      <button
                        key={enc.id}
                        type="button"
                        onClick={() => loadSavedEnceinteIntoWizard(enc, wizardReturnScreen)}
                        className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-black shrink-0 ${ui.cardAlt}`}
                      >
                        ♻️ {enc.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`rounded-2xl border p-2.5 space-y-2 ${ui.card}`}>
                  <div className="relative">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const q = wizardSearchQuery.trim();
                        if (!q) return;
                        const firstMatch = wizardAutocompleteItems[0];
                        const targetPt = firstMatch ? firstMatch.pt : { x: 520, y: 440 };
                        const ll = firstMatch
                          ? { lat: firstMatch.lat, lng: firstMatch.lng }
                          : svgPtToLatLng(targetPt.x, targetPt.y);
                        const label = firstMatch ? firstMatch.label : q;
                        setWizardCenterPt(targetPt);
                        setWizardCoords(ll);
                        setWizardLocationLabel(`${label} (${ll.lat}°N, ${ll.lng}°E)`);
                        setWizMapZoom(firstMatch ? firstMatch.targetZoom : 1.4);
                        setWizMapPan({ x: 0, y: 0 });
                        setWizardSearchOpen(false);
                        if (wizardSearchInputRef.current) wizardSearchInputRef.current.blur();
                        showToast(`🗺️ Carte centrée sur « ${label} » (${firstMatch ? firstMatch.targetZLabel : 'Vue Lieu-dit'})`);
                      }}
                      className="flex gap-1.5"
                    >
                      <input
                        ref={wizardSearchInputRef}
                        type="text"
                        value={wizardSearchQuery}
                        onFocus={() => setWizardSearchOpen(true)}
                        onChange={(e) => {
                          setWizardSearchQuery(e.target.value);
                          setWizardSearchOpen(true);
                        }}
                        placeholder="🔍 Commune, lieu-dit ou coordonnées..."
                        className={`flex-1 px-2.5 py-2 rounded-xl border text-xs font-bold ${ui.cardAlt}`}
                      />
                      {wizardSearchQuery && (
                        <button
                          type="button"
                          onClick={() => {
                            setWizardSearchQuery('');
                            setWizardSearchOpen(false);
                          }}
                          className={`px-2.5 py-2 rounded-xl border text-xs font-black ${ui.cardAlt}`}
                          title="Effacer"
                        >
                          ✕
                        </button>
                      )}
                      <button type="submit" className="px-3.5 py-2 rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-xs">
                        Aller
                      </button>
                    </form>

                    {wizardSearchOpen && (
                      <div className={`mt-1.5 rounded-xl border shadow-xl max-h-40 overflow-y-auto divide-y ${ui.card}`}>
                        <div className="px-2.5 py-1.5 flex items-center justify-between text-[11px] font-black uppercase">
                          <span className={ui.textGreen}>📍 Communes, forêts &amp; lieux-dits (IGN)</span>
                          <button
                            type="button"
                            onClick={() => {
                              setWizardSearchOpen(false);
                              if (wizardSearchInputRef.current) wizardSearchInputRef.current.blur();
                            }}
                            className={`${ui.textAccent}`}
                          >
                            Fermer ✕
                          </button>
                        </div>
                        {wizardAutocompleteItems.length > 0 ? (
                          wizardAutocompleteItems.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setWizardSearchQuery(item.label);
                                setWizardCenterPt(item.pt);
                                setWizardCoords({ lat: item.lat, lng: item.lng });
                                setWizardLocationLabel(`${item.label} (${item.lat}°N, ${item.lng}°E)`);
                                setWizMapZoom(item.targetZoom);
                                setWizMapPan({ x: 0, y: 0 });
                                setWizardSearchOpen(false);
                                if (wizardSearchInputRef.current) wizardSearchInputRef.current.blur();
                                showToast(`🗺️ Centré sur « ${item.label} » • ${item.targetZLabel}`);
                              }}
                              className="w-full text-left px-2.5 py-2 hover:bg-[#1F5E3B]/20 flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-black truncate">{item.label}</div>
                                <div className={`text-[11px] truncate ${ui.muted}`}>{item.context}</div>
                              </div>
                              <span className={`shrink-0 px-2 py-0.5 rounded bg-[#FF5500]/15 ${ui.textAccent} font-mono font-black text-[11px]`}>
                                {item.kind}
                              </span>
                            </button>
                          ))
                        ) : (
                          <div className={`px-2.5 py-2 text-[11px] font-bold ${ui.muted}`}>
                            Aucun résultat exact — appuyez sur « Aller » pour centrer librement.
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* UNIFIED MAP LAYER BAR FOR STEP 1 (NO DUPLICATE GPS BUTTON ABOVE MAP -> LARGER MAP!) */}
                  <div className="flex items-center justify-between gap-1 pt-0.5">
                    <div className="flex items-center gap-1 flex-wrap">
                      <button
                        type="button"
                        onClick={() => setWizardStep2MapBg('SAT')}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-black border ${
                          wizardStep2MapBg === 'SAT' ? 'bg-[#1F5E3B] text-white border-white' : ui.cardAlt
                        }`}
                      >
                        🛰️ Sat
                      </button>
                      <button
                        type="button"
                        onClick={() => setWizardStep2MapBg('TOPO')}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-black border ${
                          wizardStep2MapBg === 'TOPO' ? 'bg-[#1F5E3B] text-white border-white' : ui.cardAlt
                        }`}
                      >
                        🗺️ Plan IGN
                      </button>
                      <button
                        type="button"
                        onClick={() => setWizShowOnf((v) => !v)}
                        className={`px-2 py-1 rounded-lg text-[11px] font-black border ${
                          wizShowOnf ? 'bg-[#1F5E3B] text-white border-emerald-300' : ui.cardAlt
                        }`}
                      >
                        🌲 ONF
                      </button>
                      <button
                        type="button"
                        onClick={() => setWizShowCadastre((v) => !v)}
                        className={`px-2 py-1 rounded-lg text-[11px] font-black border ${
                          wizShowCadastre ? 'bg-amber-500 text-black border-black' : ui.cardAlt
                        }`}
                      >
                        📐 Cadastre
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWizMapFullscreenStep(wizMapFullscreenStep === 1 ? null : 1)}
                      className={`px-2 py-1 rounded-lg text-[11px] font-black border shrink-0 ${ui.cardAlt}`}
                      title="Agrandir la carte"
                    >
                      ⛶
                    </button>
                  </div>

                  <div
                    onWheel={handleWizMapWheel}
                    className={
                      wizMapFullscreenStep === 1
                        ? 'absolute inset-0 z-40 rounded-[30px] overflow-hidden border-2 border-[#FF5500] bg-[#14261B] touch-none'
                        : 'relative h-[260px] rounded-2xl overflow-hidden border-2 border-[#FF5500] bg-[#14261B] touch-none'
                    }
                  >
                    <div className="absolute top-2 left-2 right-14 z-20 flex flex-col items-start gap-1 pointer-events-none">
                      <div className="bg-black/80 text-white px-2.5 py-1 rounded-xl text-[11px] font-black truncate max-w-full">
                        📍 {wizardLocationLabel}
                      </div>
                      <div className="flex items-center gap-1.5 bg-black/75 text-white px-2 py-0.5 rounded-lg text-[11px] font-mono font-black">
                        <span>{wizScaleBar.label}</span>
                        <div className="h-1.5 border-x-2 border-b-2 border-white" style={{ width: `${wizScaleBar.widthPx}px` }} />
                      </div>
                    </div>
                    <div className="absolute right-2 top-2 z-20 flex flex-col gap-1.5">
                      {wizMapFullscreenStep === 1 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setWizMapFullscreenStep(null);
                          }}
                          className="w-11 h-11 rounded-xl border flex items-center justify-center shadow bg-[#FF5500] text-[#0B120E] border-white"
                          title="Réduire la carte"
                        >
                          <IconFullscreen active={true} />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setWizardStep2MapBg((b) => (b === 'SAT' ? 'TOPO' : 'SAT'));
                        }}
                        className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow ${ui.card}`}
                        title={wizardStep2MapBg === 'SAT' ? 'Passer en Carte IGN' : 'Passer en Photo satellite'}
                      >
                        <IconLayersStack />
                      </button>
                      {/* TARGET BUTTON ON STEP 1 MAP : ALWAYS RETURNS TO REAL PHYSICAL GPS POSITION! */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const realGpsPt = { x: 600, y: 520 };
                          setWizardCenterPt(realGpsPt);
                          setWizardCoords({ lat: 47.3914, lng: 0.6821 });
                          setWizardLocationLabel('Position GPS réelle actuelle (47.3914°N, 0.6821°E)');
                          resetWizMapView();
                          showToast('🎯 Carte recentrée sur votre vraie position GPS actuelle !');
                        }}
                        className={`w-11 h-11 rounded-xl border-2 border-[#FF5500] flex items-center justify-center shadow ${ui.card}`}
                        title="Recentrer sur ma position GPS réelle"
                      >
                        <IconGpsReticle />
                      </button>
                    </div>
                    <div className="absolute bottom-2 left-2 z-20 bg-black/75 text-amber-300 px-2.5 py-1 rounded-xl text-[11px] font-black pointer-events-none">
                      ✋ Touchez la carte pour poser le centre • 🎯 = Mon vrai GPS
                    </div>
                    <div
                      className="w-full h-full transition-transform duration-75 ease-out origin-center"
                      style={{ transform: `translate(${wizMapPan.x}px, ${wizMapPan.y}px) scale(${wizMapZoom})` }}
                    >
                      <svg
                        viewBox="150 140 900 820"
                        className="w-full h-full cursor-grab active:cursor-grabbing overflow-visible"
                        preserveAspectRatio="xMidYMid slice"
                        onPointerDown={(e) => {
                          if (draggingWizCenterRef.current) return;
                          startWizMapPan(e);
                        }}
                        onPointerMove={(e) => {
                          if (draggingWizCenterRef.current) {
                            const pt = getSvgCoordsFromEvent(e, e.currentTarget);
                            const ll = svgPtToLatLng(pt.x, pt.y);
                            setWizardCenterPt(pt);
                            setWizardCoords(ll);
                            setWizardLocationLabel(`Point choisi (${ll.lat}°N, ${ll.lng}°E)`);
                            return;
                          }
                          moveWizMapPan(e);
                        }}
                        onPointerUp={() => {
                          draggingWizCenterRef.current = false;
                          endWizMapPan();
                        }}
                        onPointerLeave={() => {
                          draggingWizCenterRef.current = false;
                          endWizMapPan();
                        }}
                        onClick={(e) => {
                          if (wizPanRef.current.moved) {
                            wizPanRef.current.moved = false;
                            return;
                          }
                          const pt = getSvgCoordsFromEvent(e, e.currentTarget);
                          const ll = svgPtToLatLng(pt.x, pt.y);
                          setWizardCenterPt(pt);
                          setWizardCoords(ll);
                          setWizardLocationLabel(`Point choisi (${ll.lat}°N, ${ll.lng}°E)`);
                        }}
                      >
                        <UniformMapSvgBackdrop mode={wizardStep2MapBg} showOnf={wizShowOnf} showCadastre={wizShowCadastre} />
                        {/* REAL DEVICE GPS BLUE DOT (600, 520) */}
                        <g className="pointer-events-none">
                          <circle cx={600} cy={520} r="18" fill="#3B82F6" fillOpacity="0.24" />
                          <circle cx={600} cy={520} r="7" fill="#3B82F6" stroke="#FFF" strokeWidth="2.5" />
                        </g>
                        <g
                          className="cursor-grab active:cursor-grabbing"
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            draggingWizCenterRef.current = true;
                          }}
                        >
                          <line x1={wizardCenterPt.x - 26} y1={wizardCenterPt.y} x2={wizardCenterPt.x + 26} y2={wizardCenterPt.y} stroke="#FF5500" strokeWidth="2" strokeDasharray="4 4" />
                          <line x1={wizardCenterPt.x} y1={wizardCenterPt.y - 26} x2={wizardCenterPt.x} y2={wizardCenterPt.y + 26} stroke="#FF5500" strokeWidth="2" strokeDasharray="4 4" />
                          <circle cx={wizardCenterPt.x} cy={wizardCenterPt.y} r="30" fill="#FF5500" fillOpacity="0.28" />
                          <circle cx={wizardCenterPt.x} cy={wizardCenterPt.y} r="11" fill="#FF5500" stroke="#FFF" strokeWidth="3.5" />
                        </g>
                      </svg>
                    </div>
                  </div>

                  {/* V2-READY OPTIONAL TERRITORY / SOCIETY + HUNT & DRIVE NAMES */}
                  <input
                    type="text"
                    value={wizardTerritoryDraft}
                    onChange={(e) => setWizardTerritoryDraft(e.target.value)}
                    placeholder="Société de chasse / Territoire (optionnel, mémorisé)..."
                    className={`w-full px-2.5 py-1.5 rounded-xl border font-bold text-xs ${ui.cardAlt}`}
                  />

                  <div className="grid grid-cols-2 gap-1.5">
                    <input
                      type="text"
                      value={wizardHuntName}
                      onChange={(e) => setWizardHuntName(e.target.value)}
                      placeholder="Nom de la journée de chasse..."
                      className={`px-2.5 py-1.5 rounded-xl border font-black text-xs ${ui.cardAlt}`}
                    />
                    <input
                      type="text"
                      value={wizardFirstDriveName}
                      onChange={(e) => setWizardFirstDriveName(e.target.value)}
                      placeholder="Nom Battue #1..."
                      className={`px-2.5 py-1.5 rounded-xl border font-bold text-xs ${ui.cardAlt}`}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const next = wizardPdfFileName ? '' : 'Reglement_Securite_Battue_2026.pdf';
                      setWizardPdfFileName(next);
                      showToast(next ? `📄 Règlement « ${next} » joint !` : 'Règlement retiré.');
                    }}
                    className={`w-full px-3 py-2.5 rounded-xl font-black text-xs text-left leading-tight break-words border ${
                      wizardPdfFileName ? 'bg-[#1F5E3B] text-white border-[#FF5500]' : ui.cardAlt
                    }`}
                  >
                    {wizardPdfFileName ? `📄 Règlement joint : ${wizardPdfFileName}` : '📄 + Joindre le règlement PDF (optionnel)'}
                  </button>

                  <div>
                    <label className={`text-[11px] font-black uppercase block mb-0.5 ${ui.muted}`}>
                      Consigne du jour (optionnel)
                    </label>
                    <textarea
                      rows={2}
                      value={wizardChefFreeRule}
                      onChange={(e) => setWizardChefFreeRule(e.target.value)}
                      placeholder="Ex : Rendez-vous cabane à 12h15, chemin nord barré par l'ONF..."
                      className={`w-full px-2.5 py-1.5 rounded-xl border text-xs leading-snug resize-none ${ui.cardAlt}`}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2 : POLYGON DRAWING FROM SCRATCH + PAN/ZOOM + DRAG / UNDO / DELETE / CLEAR */}
            {createStep === 2 && (() => {
              const est = computeEstimatedIgnMb(wizardPolygonMetrics.hectares, wizardDraftPosts.length, wizardIgnLayers);
              return (
              <div className="flex-1 flex flex-col space-y-2 overflow-hidden">
                <div
                  onWheel={handleWizMapWheel}
                  className={
                    wizMapFullscreenStep === 2
                      ? 'absolute inset-0 z-40 rounded-[30px] overflow-hidden border-2 border-[#FF5500] bg-[#14261B] touch-none'
                      : 'relative flex-1 rounded-2xl overflow-hidden border-2 border-[#FF5500] bg-[#14261B] touch-none'
                  }
                >
                  {/* METRICS HEADER */}
                  <div className="absolute top-2 left-2 right-14 z-20 flex flex-col items-start gap-1 pointer-events-none">
                    <div className="bg-black/85 text-white px-2.5 py-1.5 rounded-xl flex items-center justify-between gap-1 text-[11px] font-black w-full">
                      <span className={`${ui.textAccent} truncate`}>
                        {wizardEnceintePoints.length >= 3
                          ? `📐 ${wizardPolygonMetrics.hectares} ha • ${wizardPolygonMetrics.perimeterKm} km (${wizardEnceintePoints.length} plots)`
                          : `📐 ${wizardEnceintePoints.length} plot(s) — min. 3 pour fermer`}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-black/75 text-white px-2 py-0.5 rounded-lg text-[11px] font-mono font-black pointer-events-auto">
                      <span>{wizScaleBar.label}</span>
                      <div className="h-1.5 border-x-2 border-b-2 border-white" style={{ width: `${wizScaleBar.widthPx}px` }} />
                      <span className="text-emerald-300 font-sans">
                        • {wizardStep2MapBg === 'SAT' ? 'Photo satellite' : 'Carte IGN'}
                      </span>
                    </div>
                  </div>

                  {/* COMPACT WIZARD STEP 2 CONTROLS (FULLSCREEN + LAYERS + RECENTRER) */}
                  <div className="absolute right-2 top-2 z-20 flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setWizMapFullscreenStep(wizMapFullscreenStep === 2 ? null : 2);
                      }}
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow ${
                        wizMapFullscreenStep === 2 ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                      }`}
                      title={wizMapFullscreenStep === 2 ? 'Réduire' : 'Plein écran'}
                    >
                      <IconFullscreen active={wizMapFullscreenStep === 2} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setWizardStep2MapBg((b) => (b === 'SAT' ? 'TOPO' : 'SAT'));
                      }}
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow ${ui.card}`}
                      title={wizardStep2MapBg === 'SAT' ? 'Passer en Carte IGN' : 'Passer en Photo satellite'}
                    >
                      <IconLayersStack />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setWizShowOnf((v) => !v);
                      }}
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow ${
                        wizShowOnf ? 'bg-[#1F5E3B] text-white border-emerald-300' : ui.card
                      }`}
                      title="Afficher / masquer le Parcellaire ONF"
                    >
                      <IconForestTree />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); resetWizMapView(); }}
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow ${ui.card}`}
                      title="Recentrer"
                    >
                      <IconGpsReticle />
                    </button>
                  </div>

                  {/* EMPTY / GUIDE OVERLAY */}
                  {wizardEnceintePoints.length < 3 && (
                    <div className="absolute bottom-14 left-3 right-3 z-20 bg-black/80 text-amber-300 px-3 py-1.5 rounded-xl text-[11px] font-black text-center pointer-events-none">
                      👆 Touchez pour poser un plot • Glissez un plot pour ajuster • Glissez la carte pour déplacer
                    </div>
                  )}

                  {/* INTERACTIVE EDITING TOOLBAR (UNDO / DELETE / CLEAR) */}
                  <div className="absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between gap-1.5">
                    <button
                      type="button"
                      disabled={wizardEnceinteHistory.length === 0}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (wizardEnceinteHistory.length === 0) return;
                        const prev = wizardEnceinteHistory[wizardEnceinteHistory.length - 1];
                        setWizardEnceinteHistory((h) => h.slice(0, -1));
                        setWizardEnceintePoints(prev);
                        setSelectedWizardVertexIdx(null);
                      }}
                      className={`flex-1 py-2 px-2 rounded-xl font-black text-[11px] border ${
                        wizardEnceinteHistory.length === 0
                          ? 'bg-black/40 text-neutral-500 border-white/10 cursor-not-allowed'
                          : 'bg-black/85 text-white border-white/30 active:scale-95'
                      }`}
                    >
                      ↩️ Annuler
                    </button>
                    <button
                      type="button"
                      disabled={wizardEnceintePoints.length === 0}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (wizardEnceintePoints.length === 0) return;
                        const idxToRemove =
                          selectedWizardVertexIdx !== null && selectedWizardVertexIdx < wizardEnceintePoints.length
                            ? selectedWizardVertexIdx
                            : wizardEnceintePoints.length - 1;
                        pushWizardEnceintePoints(wizardEnceintePoints.filter((_, i) => i !== idxToRemove));
                        setSelectedWizardVertexIdx(null);
                      }}
                      className={`flex-1 py-2 px-2 rounded-xl font-black text-[11px] border ${
                        wizardEnceintePoints.length === 0
                          ? 'bg-black/40 text-neutral-500 border-white/10 cursor-not-allowed'
                          : 'bg-red-950/90 text-red-200 border-red-400/60 active:scale-95'
                      }`}
                    >
                      🗑️ {selectedWizardVertexIdx !== null ? `Suppr. #${selectedWizardVertexIdx + 1}` : 'Suppr. plot'}
                    </button>
                    <button
                      type="button"
                      disabled={wizardEnceintePoints.length === 0}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (wizardEnceintePoints.length === 0) return;
                        pushWizardEnceintePoints([]);
                        setSelectedWizardVertexIdx(null);
                        showToast('🧹 Enceinte vidée : replacez vos plots sur la carte.');
                      }}
                      className={`flex-1 py-2 px-2 rounded-xl font-black text-[11px] border ${
                        wizardEnceintePoints.length === 0
                          ? 'bg-black/40 text-neutral-500 border-white/10 cursor-not-allowed'
                          : 'bg-black/85 text-amber-300 border-amber-400/50 active:scale-95'
                      }`}
                    >
                      🧹 Vider
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        resetWizMapView();
                        showToast('📍 Carte recentrée sur le Point Étape 1.');
                      }}
                      className="flex-1 py-2 px-2 rounded-xl font-black text-[11px] border bg-black/85 text-sky-300 border-sky-400/60 active:scale-95"
                      title="Recentrer sur le point Étape 1"
                    >
                      📍 Point Étape 1
                    </button>
                  </div>

                  <div
                    className="w-full h-full transition-transform duration-75 ease-out origin-center"
                    style={{ transform: `translate(${wizMapPan.x}px, ${wizMapPan.y}px) scale(${wizMapZoom})` }}
                  >
                    <svg
                      ref={wizSvgRef}
                      viewBox="150 140 900 820"
                      onPointerDown={(e) => {
                        if (draggingWizVertexIdxRef.current !== null) return;
                        startWizMapPan(e);
                      }}
                      onPointerMove={(e) => {
                        if (draggingWizVertexIdxRef.current !== null) {
                          wizVertexDidDragRef.current = true;
                          const pt = getSvgCoordsFromEvent(e, e.currentTarget);
                          const idx = draggingWizVertexIdxRef.current;
                          setWizardEnceintePoints((prev) => prev.map((p, i) => (i === idx ? pt : p)));
                          return;
                        }
                        moveWizMapPan(e);
                      }}
                      onPointerUp={() => {
                        draggingWizVertexIdxRef.current = null;
                        endWizMapPan();
                      }}
                      onPointerLeave={() => {
                        draggingWizVertexIdxRef.current = null;
                        endWizMapPan();
                      }}
                      onClick={(e) => {
                        if (wizVertexDidDragRef.current || wizPanRef.current.moved) {
                          wizVertexDidDragRef.current = false;
                          wizPanRef.current.moved = false;
                          return;
                        }
                        const pt = getSvgCoordsFromEvent(e, e.currentTarget);
                        pushWizardEnceintePoints([...wizardEnceintePoints, pt]);
                        setSelectedWizardVertexIdx(wizardEnceintePoints.length);
                      }}
                      className="w-full h-full cursor-crosshair overflow-visible"
                      preserveAspectRatio="xMidYMid slice"
                    >
                      <UniformMapSvgBackdrop mode={wizardStep2MapBg} showOnf={wizShowOnf} showCadastre={wizShowCadastre} />
                      {/* PASSIVE STEP 1 LOCATION MARKER (NON-BLOCKING) */}
                      <g className="pointer-events-none">
                        <circle cx={wizardCenterPt.x} cy={wizardCenterPt.y} r="18" fill="#38BDF8" fillOpacity="0.22" />
                        <circle cx={wizardCenterPt.x} cy={wizardCenterPt.y} r="8" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
                        <rect
                          x={wizardCenterPt.x - 54}
                          y={wizardCenterPt.y - 38}
                          width="108"
                          height="22"
                          rx="11"
                          fill="#0B120E"
                          fillOpacity="0.88"
                          stroke="#38BDF8"
                          strokeWidth="1.5"
                        />
                        <text
                          x={wizardCenterPt.x}
                          y={wizardCenterPt.y - 23}
                          textAnchor="middle"
                          fill="#E0F2FE"
                          fontSize="11"
                          fontWeight="900"
                        >
                          📍 Point Étape 1
                        </text>
                      </g>
                      {wizardPolygonMetrics.bbox && (
                        <rect
                          x={wizardPolygonMetrics.bbox.x}
                          y={wizardPolygonMetrics.bbox.y}
                          width={wizardPolygonMetrics.bbox.w}
                          height={wizardPolygonMetrics.bbox.h}
                          rx="16"
                          fill="none"
                          stroke="#38BDF8"
                          strokeWidth="4"
                          strokeDasharray="10 6"
                        />
                      )}
                      {wizardEnceintePoints.length >= 3 && (
                        <>
                          <polygon
                            points={wizardEnceintePoints.map((pt) => `${pt.x},${pt.y}`).join(' ')}
                            fill="none"
                            stroke="#0B120E"
                            strokeWidth="9"
                            strokeLinejoin="round"
                          />
                          <polygon
                            points={wizardEnceintePoints.map((pt) => `${pt.x},${pt.y}`).join(' ')}
                            fill="#FF5500"
                            fillOpacity="0.25"
                            stroke="#FF5500"
                            strokeWidth="4.5"
                            strokeLinejoin="round"
                          />
                        </>
                      )}
                      {wizardEnceintePoints.length === 2 && (
                        <line
                          x1={wizardEnceintePoints[0].x}
                          y1={wizardEnceintePoints[0].y}
                          x2={wizardEnceintePoints[1].x}
                          y2={wizardEnceintePoints[1].y}
                          stroke="#FF5500"
                          strokeWidth="5"
                          strokeDasharray="8 6"
                        />
                      )}
                      {wizardEnceintePoints.map((pt, i) => {
                        const isSelected = selectedWizardVertexIdx === i;
                        return (
                          <g
                            key={i}
                            className="cursor-grab"
                            onPointerDown={(e) => {
                              e.stopPropagation();
                              setWizardEnceinteHistory((h) => [...h.slice(-19), wizardEnceintePoints]);
                              draggingWizVertexIdxRef.current = i;
                              wizVertexDidDragRef.current = false;
                              setSelectedWizardVertexIdx(i);
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedWizardVertexIdx(i);
                            }}
                          >
                            {isSelected && <circle cx={pt.x} cy={pt.y} r="24" fill="#F59E0B" fillOpacity="0.35" />}
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r="15"
                              fill={isSelected ? '#F59E0B' : '#FF5500'}
                              stroke="#FFF"
                              strokeWidth="3.5"
                            />
                            <text x={pt.x} y={pt.y + 5} textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="900">
                              {i + 1}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>

                <div className={`rounded-2xl border p-2.5 space-y-1.5 shrink-0 ${ui.card}`}>
                  <div className="flex items-center justify-between text-xs font-black gap-2">
                    <span className={ui.textSky}>
                      📥 Emprise carte +300 m autour de la zone
                    </span>
                    <span className={`font-mono shrink-0 ${ui.textGreen}`}>
                      ~{est.completeMb} Mo (Essentiel {est.vitalMb} Mo)
                    </span>
                  </div>
                  <div className={`text-[11px] font-semibold ${ui.muted}`}>
                    Le téléchargement final inclura les postes et repères posés juste après à l&apos;étape 3 (IGN, Satellite, ONF, Cadastre).
                  </div>
                  <label className="flex items-center gap-2 text-[11px] font-bold pt-0.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={wizardIgnLayers.p2pArchive}
                      onChange={(e) => setWizardIgnLayers((p) => ({ ...p, p2pArchive: e.target.checked }))}
                      className="accent-[#FF5500] w-4 h-4 shrink-0"
                    />
                    <span>📡 Partager les cartes aux collègues côte à côte au rond du matin</span>
                  </label>
                </div>
              </div>
              );
            })()}

            {/* STEP 4 (SWAPPED AFTER POSTS) : GIBIER, PLAN DE CHASSE (0=INTERDIT, RÉSERVATION BLESSÉ & MODE DISCRET) */}
            {createStep === 4 && (
              <div className={`flex-1 rounded-2xl border p-3 space-y-2.5 overflow-y-auto ${ui.card}`}>
                <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                  Espèces du plan de chasse (1 tap pour ajouter / retirer) :
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {COMMON_GAME_PRESETS.map((pr) => {
                    const active = wizardQuotas.some((q) => q.id === pr.id);
                    return (
                      <button
                        key={pr.id}
                        onClick={() => {
                          if (active) setWizardQuotas((prev) => prev.filter((q) => q.id !== pr.id));
                          else
                            setWizardQuotas((prev) => [
                              ...prev,
                              { id: pr.id, label: pr.label, icon: pr.icon, unlimited: pr.defaultUnlimited, quota: pr.defaultQuota },
                            ]);
                        }}
                        className={`py-2 px-1 rounded-xl border text-center font-black text-[11px] ${
                          active ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                        }`}
                      >
                        <div>{pr.icon}</div>
                        <div className="truncate">{pr.label}</div>
                      </button>
                    );
                  })}
                </div>

                {/* FREE CUSTOM SPECIES INPUT WITH QUOTA / UNLIMITED SELECTOR */}
                <div className={`p-2.5 rounded-xl border space-y-1.5 ${ui.cardAlt}`}>
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      value={wizardCustomSpeciesInput}
                      onChange={(e) => setWizardCustomSpeciesInput(e.target.value)}
                      placeholder="Catégorie libre (ex: Chevreuil CEM, Laie > 50 kg)..."
                      className={`flex-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold ${ui.card}`}
                    />
                    <button
                      onClick={() => {
                        if (!wizardCustomSpeciesInput.trim()) return;
                        setWizardQuotas((prev) => [
                          ...prev,
                          {
                            id: `CUSTOM_${Date.now()}`,
                            label: wizardCustomSpeciesInput.trim(),
                            icon: '🎯',
                            unlimited: wizardCustomSpeciesUnlimited,
                            quota: wizardCustomSpeciesUnlimited ? 99 : wizardCustomSpeciesQuota,
                          },
                        ]);
                        setWizardCustomSpeciesInput('');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#FF5500] text-[#0B120E] font-black text-xs shrink-0"
                    >
                      + Ajouter
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-black">
                    <button
                      type="button"
                      onClick={() => setWizardCustomSpeciesUnlimited((u) => !u)}
                      className={`px-2.5 py-1 rounded-lg border ${
                        wizardCustomSpeciesUnlimited ? 'bg-[#1F5E3B] text-white border-white/40' : ui.card
                      }`}
                    >
                      {wizardCustomSpeciesUnlimited ? '∞ Illimité' : 'Bracelets :'}
                    </button>
                    {!wizardCustomSpeciesUnlimited && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setWizardCustomSpeciesQuota((q) => Math.max(0, q - 1))}
                          className={`w-8 h-8 rounded-lg border font-black text-sm ${ui.card}`}
                        >
                          −
                        </button>
                        <span className={`w-8 text-center text-xs font-black ${ui.textAccent}`}>
                          {wizardCustomSpeciesQuota === 0 ? '0 (Int.)' : wizardCustomSpeciesQuota}
                        </span>
                        <button
                          type="button"
                          onClick={() => setWizardCustomSpeciesQuota((q) => q + 1)}
                          className={`w-8 h-8 rounded-lg border font-black text-sm ${ui.card}`}
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  {wizardQuotas.map((item) => (
                    <div key={item.id} className={`p-2 rounded-xl border flex items-center justify-between gap-2 ${ui.cardAlt}`}>
                      <span className="text-xs font-black truncate">
                        {item.icon} {item.label}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() =>
                            setWizardQuotas((prev) =>
                              prev.map((q) => (q.id === item.id ? { ...q, unlimited: !q.unlimited, quota: q.unlimited ? 2 : 99 } : q))
                            )
                          }
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-black border ${
                            item.unlimited ? 'bg-[#1F5E3B] text-white border-white/50' : ui.card
                          }`}
                        >
                          {item.unlimited ? '∞ Illimité' : item.quota === 0 ? '🔴 Interdit (0)' : 'Bracelets'}
                        </button>
                        {!item.unlimited && (
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() =>
                                setWizardQuotas((prev) =>
                                  prev.map((q) => (q.id === item.id ? { ...q, quota: Math.max(0, q.quota - 1) } : q))
                                )
                              }
                              className={`w-8 h-8 rounded-lg border font-black text-sm ${ui.card}`}
                              title="Réduire (0 = Tir interdit)"
                            >
                              −
                            </button>
                            <span className={`w-6 text-center font-black text-xs ${item.quota === 0 ? ui.textRed : '${ui.textAccent}'}`}>
                              {item.quota}
                            </span>
                            <button
                              onClick={() =>
                                setWizardQuotas((prev) => prev.map((q) => (q.id === item.id ? { ...q, quota: q.quota + 1 } : q)))
                              }
                              className={`w-8 h-8 rounded-lg border font-black text-sm ${ui.card}`}
                            >
                              +
                            </button>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => setWizardQuotas((prev) => prev.filter((q) => q.id !== item.id))}
                          className={`w-8 h-8 rounded-lg font-black text-xs flex items-center justify-center ${ui.badgeRed}`}
                          title="Retirer cette espèce"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* PROVISIONAL BRACELET RESERVATION ON WOUNDED GAME */}
                <label className={`rounded-2xl border p-2.5 flex items-start justify-between gap-2 cursor-pointer shrink-0 ${ui.card}`}>
                  <div className="space-y-0.5">
                    <div className={`text-xs font-black ${ui.textAccent}`}>
                      🩸 Réserver 1 bracelet sur animal blessé (Chien de sang)
                    </div>
                    <div className={`text-[11px] leading-snug font-semibold ${ui.muted}`}>
                      Bloque provisoirement 1 bracelet tant que la recherche au sang est en cours (libéré si manqué).
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={wizardReserveWoundedDraft}
                    onChange={(e) => setWizardReserveWoundedDraft(e.target.checked)}
                    className="mt-1 w-5 h-5 accent-[#FF5500] shrink-0"
                  />
                </label>

                {/* CONFIDENTIAL TALLY / ANTI-SCREENSHOT OPTION FOR CHEF */}
                <label className={`rounded-2xl border p-2.5 flex items-start justify-between gap-2 cursor-pointer shrink-0 ${ui.card}`}>
                  <div className="space-y-0.5">
                    <div className={`text-xs font-black ${ui.textAccent}`}>
                      🔒 Masquer le tableau de prélèvements aux postés
                    </div>
                    <div className={`text-[11px] leading-snug font-semibold ${ui.muted}`}>
                      Anti-capture : seuls le Chef et les Chefs de ligne validés voient les comptes. Les postés voient : <strong>🟢 Tir ouvert</strong>, <strong>🟠 Dernier bracelet</strong> ou <strong>🔴 Fermée</strong>.
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={wizardHideTallyDraft}
                    onChange={(e) => setWizardHideTallyDraft(e.target.checked)}
                    className="mt-1 w-5 h-5 accent-[#FF5500] shrink-0"
                  />
                </label>
              </div>
            )}

            {/* STEP 3 (CONTINUOUS SPATIAL FLOW AFTER ZONE) : POSTS, LINES, SHOOTING RULE & PINS (MAP + LIST VIEW) */}
            {createStep === 3 && (
              <div className="flex-1 flex flex-col space-y-1.5 overflow-hidden">
                <div className={`grid grid-cols-2 p-1 rounded-xl border shrink-0 ${ui.card}`}>
                  <button
                    onClick={() => setWizardStep4ViewMode('MAP')}
                    className={`py-1.5 rounded-lg font-black text-xs ${
                      wizardStep4ViewMode === 'MAP' ? 'bg-[#1F5E3B] text-white' : ui.muted
                    }`}
                  >
                    🗺️ Carte ({wizardDraftPosts.length} Postes • {wizardDraftPois.length} Rep.)
                  </button>
                  <button
                    onClick={() => setWizardStep4ViewMode('LIST')}
                    className={`py-1.5 rounded-lg font-black text-xs ${
                      wizardStep4ViewMode === 'LIST' ? 'bg-[#1F5E3B] text-white' : ui.muted
                    }`}
                  >
                    📋 Lignes, Postes &amp; Repères
                  </button>
                </div>

                {/* UNIFIED TOP TOOLBAR : LEVEL 1 (POSTES / REPÈRES + ANNULER) + CONTEXTUAL LEVEL 2 AT SAME POSITION */}
                <div className={`px-2.5 py-2 rounded-xl border space-y-1.5 shrink-0 ${ui.cardAlt}`}>
                  <div className="flex items-center justify-between gap-1.5 flex-wrap">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setWizardMapTool((t) => (t === 'ADD_POST' ? 'MOVE' : 'ADD_POST'))}
                        className={`px-2.5 py-1.5 rounded-xl font-black text-[11px] border ${
                          wizardMapTool === 'ADD_POST' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                        }`}
                      >
                        🎯 Postes ({wizardDraftPosts.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setWizardMapTool((t) => (t === 'ADD_PIN' ? 'MOVE' : 'ADD_PIN'))}
                        className={`px-2.5 py-1.5 rounded-xl font-black text-[11px] border ${
                          wizardMapTool === 'ADD_PIN' ? 'bg-amber-500 text-black border-black' : ui.card
                        }`}
                      >
                        📍 Repères ({wizardDraftPois.length})
                      </button>
                      {wizardStep3UndoStack.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            const last = wizardStep3UndoStack[wizardStep3UndoStack.length - 1];
                            setWizardStep3UndoStack((s) => s.slice(0, -1));
                            if (last.kind === 'POST') {
                              setWizardDraftPosts((prev) => prev.filter((p) => p.id !== last.id));
                            } else {
                              setWizardDraftPois((prev) => prev.filter((p) => p.id !== last.id));
                            }
                            showToast('↩ Dernier élément annulé.');
                          }}
                          className={`px-2 py-1.5 rounded-xl font-black text-[11px] border ${ui.card}`}
                          title="Annuler le dernier poste ou repère posé"
                        >
                          ↩ Annuler
                        </button>
                      )}
                    </div>

                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setWizardShootingRuleDraft('OUTSIDE_ONLY')}
                        className={`px-2 py-1 rounded-lg text-[11px] font-black border ${
                          wizardShootingRuleDraft === 'OUTSIDE_ONLY' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                        }`}
                      >
                        Tir ext. seul
                      </button>
                      <button
                        type="button"
                        onClick={() => setWizardShootingRuleDraft('BOTH')}
                        className={`px-2 py-1 rounded-lg text-[11px] font-black border ${
                          wizardShootingRuleDraft === 'BOTH' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                        }`}
                      >
                        Ext. + Int.
                      </button>
                    </div>
                  </div>

                  {wizardMapTool === 'ADD_PIN' ? (
                    <div className="space-y-1.5 pt-0.5">
                      <div className="flex items-center gap-1 overflow-x-auto">
                        {POI_CATEGORIES.map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => setWizardPinCat(c.id)}
                            className={`px-2.5 py-1 rounded-xl text-[11px] font-black border shrink-0 ${
                              wizardPinCat === c.id ? 'bg-amber-500 text-black border-black' : ui.card
                            }`}
                          >
                            {c.icon} {c.label}
                          </button>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={wizardPinLabel}
                        onChange={(e) => setWizardPinLabel(e.target.value)}
                        placeholder="Nom du repère (optionnel, ex: Route D42, Cabane)..."
                        className={`w-full px-2.5 py-1.5 rounded-xl border text-xs font-bold ${ui.card}`}
                      />
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveWizardLineBrush(null);
                          setWizardMapTool('ADD_POST');
                        }}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-black border-2 shrink-0 ${
                          activeWizardLineBrush === null ? 'bg-[#1F5E3B] text-white border-white' : ui.card
                        }`}
                      >
                        ⚪ Sans ligne ({wizardDraftPosts.filter((p) => !p.lineId).length})
                      </button>
                      {wizardDraftLines.map((ln) => (
                        <div
                          key={ln.id}
                          style={{ borderColor: activeWizardLineBrush === ln.id ? ln.color : undefined }}
                          className={`flex items-center gap-1 pl-2.5 pr-1 py-1 rounded-full text-[11px] font-black border-2 shrink-0 ${
                            activeWizardLineBrush === ln.id ? 'bg-black/85 text-white' : ui.card
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setActiveWizardLineBrush(ln.id);
                              setWizardMapTool('ADD_POST');
                            }}
                            className="flex items-center gap-1"
                          >
                            <span>{ln.icon}</span>
                            <span>{ln.name}</span>
                            <span>({wizardDraftPosts.filter((p) => p.lineId === ln.id).length})</span>
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setConfirmDialog({
                                title: `Supprimer ${ln.name} ?`,
                                body: 'Les postes de cette ligne seront conservés en « Sans ligne ».',
                                confirmLabel: 'Supprimer la ligne',
                                dangerous: true,
                                onConfirm: () => {
                                  setWizardDraftLines((prev) => prev.filter((x) => x.id !== ln.id));
                                  setWizardDraftPosts((prev) => prev.map((p) => (p.lineId === ln.id ? { ...p, lineId: null } : p)));
                                  if (activeWizardLineBrush === ln.id) setActiveWizardLineBrush(null);
                                  showToast(`🗑️ ${ln.name} retirée.`);
                                },
                              });
                            }}
                            className="ml-0.5 w-6 h-6 rounded-full bg-red-600/90 text-white text-[11px] flex items-center justify-center"
                            title={`Supprimer ${ln.name}`}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          const usedNames = new Set(wizardDraftLines.map((l) => l.name));
                          const nextMeta = HUNT_LINE_PALETTE.find((c) => !usedNames.has(c.name));
                          if (!nextMeta) {
                            showToast('Maximum de 7 lignes de couleurs distinctes atteint.');
                            return;
                          }
                          const id = `line-${nextMeta.key}-${Date.now()}`;
                          setWizardDraftLines((prev) => [
                            ...prev,
                            { id, name: nextMeta.name, color: nextMeta.color, icon: nextMeta.icon, leaderName: 'À désigner au rond', leaderPost: '', leaderApproved: false, shootingOpen: false },
                          ]);
                          setActiveWizardLineBrush(id);
                          setWizardMapTool('ADD_POST');
                          showToast(`➕ ${nextMeta.icon} ${nextMeta.name} prête : touchez la carte pour y placer des postes.`);
                        }}
                        className="px-2.5 py-1 rounded-full text-[11px] font-black bg-[#1F5E3B] text-white shrink-0"
                      >
                        + Ligne ({wizardDraftLines.length}/7)
                      </button>
                    </div>
                  )}
                </div>

                {wizardStep4ViewMode === 'MAP' ? (
                  <div className="flex-1 flex flex-col space-y-1.5 overflow-hidden">
                    <div
                      onWheel={handleWizMapWheel}
                      className={
                        wizMapFullscreenStep === 3
                          ? 'absolute inset-0 z-40 rounded-[30px] overflow-hidden border-2 border-[#FF5500] bg-[#14261B] touch-none'
                          : 'relative flex-1 rounded-2xl overflow-hidden border-2 border-[#FF5500] bg-[#14261B] touch-none'
                      }
                    >
                      <div className="absolute top-2 left-2 right-14 z-20 flex flex-col items-start gap-1 pointer-events-none">
                        <div className="bg-black/80 text-amber-300 px-2.5 py-1 rounded-xl text-[11px] font-black w-full">
                          ✋ Glissez un point à tout moment • {wizardMapTool === 'MOVE' ? 'Navigation libre' : wizardMapTool === 'ADD_PIN' ? 'Touchez pour poser un repère' : 'Touchez pour poser un poste'}
                        </div>
                        <div className="flex items-center gap-1.5 bg-black/75 text-white px-2 py-0.5 rounded-lg text-[11px] font-mono font-black">
                          <span>{wizScaleBar.label}</span>
                          <div className="h-1.5 border-x-2 border-b-2 border-white" style={{ width: `${wizScaleBar.widthPx}px` }} />
                        </div>
                        {wizardEnceintePoints.length >= 3 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              resetWizMapView();
                              showToast('🎯 Carte cadrée sur l’enceinte tracée.');
                            }}
                            className="pointer-events-auto px-2.5 py-1 rounded-xl bg-black/85 text-white border border-[#FF5500] text-[11px] font-black shadow active:scale-95"
                          >
                            🎯 Voir l’enceinte
                          </button>
                        )}
                      </div>
                      {/* COMPACT WIZARD STEP 3 MAP CONTROLS (FULLSCREEN + SAT/IGN + ONF + CADASTRE + RECENTRER) */}
                      <div className="absolute right-2 top-2 z-20 flex flex-col gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setWizMapFullscreenStep(wizMapFullscreenStep === 3 ? null : 3);
                          }}
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow ${
                            wizMapFullscreenStep === 3 ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                          }`}
                          title={wizMapFullscreenStep === 3 ? 'Réduire' : 'Plein écran'}
                        >
                          <IconFullscreen active={wizMapFullscreenStep === 3} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setWizardStep2MapBg((b) => (b === 'SAT' ? 'TOPO' : 'SAT'));
                          }}
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow ${ui.card}`}
                          title={wizardStep2MapBg === 'SAT' ? 'Passer en Carte IGN' : 'Passer en Photo satellite'}
                        >
                          <IconLayersStack />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setWizShowOnf((v) => !v);
                          }}
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow ${
                            wizShowOnf ? 'bg-[#1F5E3B] text-white border-emerald-300' : ui.card
                          }`}
                          title="Afficher / masquer le Parcellaire ONF"
                        >
                          <IconForestTree />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setWizShowCadastre((v) => !v);
                          }}
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow ${
                            wizShowCadastre ? 'bg-amber-500 text-black border-white' : ui.card
                          }`}
                          title="Afficher / masquer le Cadastre"
                        >
                          <IconCadastreLots />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); resetWizMapView(); }}
                          className={`w-11 h-11 rounded-xl border flex items-center justify-center shadow ${ui.card}`}
                          title="Recentrer"
                        >
                          <IconGpsReticle />
                        </button>
                      </div>
                      <div
                        className="w-full h-full transition-transform duration-75 ease-out origin-center"
                        style={{ transform: `translate(${wizMapPan.x}px, ${wizMapPan.y}px) scale(${wizMapZoom})` }}
                      >
                        <svg
                          viewBox="150 140 900 820"
                          onPointerDown={(e) => {
                            if (draggingStep4ItemRef.current) return;
                            startWizMapPan(e);
                          }}
                          onPointerMove={(e) => {
                            if (draggingStep4ItemRef.current) {
                              step4DidDragRef.current = true;
                              const pt = getSvgCoordsFromEvent(e, e.currentTarget);
                              const { type, id } = draggingStep4ItemRef.current;
                              if (type === 'POST') {
                                setWizardDraftPosts((prev) => prev.map((p) => (p.id === id ? { ...p, x: pt.x, y: pt.y } : p)));
                              } else {
                                setWizardDraftPois((prev) => prev.map((p) => (p.id === id ? { ...p, x: pt.x, y: pt.y } : p)));
                              }
                              return;
                            }
                            moveWizMapPan(e);
                          }}
                          onPointerUp={() => {
                            draggingStep4ItemRef.current = null;
                            endWizMapPan();
                          }}
                          onPointerLeave={() => {
                            draggingStep4ItemRef.current = null;
                            endWizMapPan();
                          }}
                          onClick={(e) => {
                            if (step4DidDragRef.current || wizPanRef.current.moved) {
                              step4DidDragRef.current = false;
                              wizPanRef.current.moved = false;
                              return;
                            }
                            if (wizardMapTool === 'MOVE') return;
                            const { x, y } = getSvgCoordsFromEvent(e, e.currentTarget);
                            if (wizardMapTool === 'ADD_POST') {
                              const maxNum = wizardDraftPosts.reduce((m, p) => Math.max(m, parseInt(p.number, 10) || 0), 0);
                              const nextNum = maxNum + 1;
                              const newId = `pw-${Date.now()}`;
                              setWizardDraftPosts((p) => [
                                ...p,
                                { id: newId, lineId: activeWizardLineBrush, number: String(nextNum), occupants: [], x, y, occupied: false, gpsLocked: false, note: '' },
                              ]);
                              setWizardStep3UndoStack((s) => [...s.slice(-19), { kind: 'POST', id: newId }]);
                            } else {
                              const cat = POI_CATEGORIES.find((c) => c.id === wizardPinCat) || POI_CATEGORIES[0];
                              const newPoiId = `poiw-${Date.now()}`;
                              setWizardDraftPois((p) => [
                                ...p,
                                {
                                  id: newPoiId,
                                  categoryId: cat.id,
                                  label: wizardPinLabel.trim() || cat.suggestions[0],
                                  notes: 'Repère Chef',
                                  isOfficialChefPin: true,
                                  x,
                                  y,
                                },
                              ]);
                              setWizardStep3UndoStack((s) => [...s.slice(-19), { kind: 'PIN', id: newPoiId }]);
                              setWizardPinLabel('');
                            }
                          }}
                          className={`w-full h-full overflow-visible ${wizardMapTool === 'MOVE' ? 'cursor-grab active:cursor-grabbing' : 'cursor-crosshair'}`}
                          preserveAspectRatio="xMidYMid slice"
                        >
                          <UniformMapSvgBackdrop mode={wizardStep2MapBg} showOnf={wizShowOnf} showCadastre={wizShowCadastre} />
                          {/* PASSIVE STEP 1 LOCATION MARKER (NON-BLOCKING) */}
                          <g className="pointer-events-none">
                            <circle cx={wizardCenterPt.x} cy={wizardCenterPt.y} r="18" fill="#38BDF8" fillOpacity="0.22" />
                            <circle cx={wizardCenterPt.x} cy={wizardCenterPt.y} r="8" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
                            <rect
                              x={wizardCenterPt.x - 54}
                              y={wizardCenterPt.y - 38}
                              width="108"
                              height="22"
                              rx="11"
                              fill="#0B120E"
                              fillOpacity="0.88"
                              stroke="#38BDF8"
                              strokeWidth="1.5"
                            />
                            <text
                              x={wizardCenterPt.x}
                              y={wizardCenterPt.y - 23}
                              textAnchor="middle"
                              fill="#E0F2FE"
                              fontSize="11"
                              fontWeight="900"
                            >
                              📍 Point Étape 1
                            </text>
                          </g>
                          {wizardEnceintePoints.length >= 3 && (
                            <>
                              <polygon
                                points={wizardEnceintePoints.map((pt) => `${pt.x},${pt.y}`).join(' ')}
                                fill="none"
                                stroke="#0B120E"
                                strokeWidth="8"
                                strokeLinejoin="round"
                              />
                              <polygon
                                points={wizardEnceintePoints.map((pt) => `${pt.x},${pt.y}`).join(' ')}
                                fill="#1F5E3B"
                                fillOpacity="0.3"
                                stroke="#FF5500"
                                strokeWidth="4"
                                strokeLinejoin="round"
                              />
                            </>
                          )}
                          {wizardDraftPois.map((poi) => {
                            const cat = POI_CATEGORIES.find((c) => c.id === poi.categoryId) || POI_CATEGORIES[0];
                            return (
                              <g
                                key={poi.id}
                                className="cursor-grab active:cursor-grabbing"
                                onPointerDown={(e) => {
                                  e.stopPropagation();
                                  draggingStep4ItemRef.current = { type: 'PIN', id: poi.id };
                                  step4DidDragRef.current = false;
                                }}
                                onClick={(e) => e.stopPropagation()}
                              >
                                <circle cx={poi.x} cy={poi.y} r="22" fill="#F59E0B" stroke="#FFF" strokeWidth="3.5" />
                                <text x={poi.x} y={poi.y + 7} textAnchor="middle" fontSize="18">
                                  {cat.icon}
                                </text>
                              </g>
                            );
                          })}
                          {wizardDraftPosts.map((post) => {
                            const ln = wizardDraftLines.find((l) => l.id === post.lineId);
                            return (
                              <g
                                key={post.id}
                                className="cursor-pointer"
                                onPointerDown={(e) => {
                                  e.stopPropagation();
                                  draggingStep4ItemRef.current = { type: 'POST', id: post.id };
                                  step4DidDragRef.current = false;
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (!step4DidDragRef.current && wizardMapTool !== 'MOVE') {
                                    setWizardDraftPosts((prev) =>
                                      prev.map((x) => (x.id === post.id ? { ...x, lineId: activeWizardLineBrush } : x))
                                    );
                                  }
                                }}
                              >
                                {ln && <circle cx={post.x} cy={post.y} r="24" fill="none" stroke={ln.color} strokeWidth="3.5" />}
                                <circle cx={post.x} cy={post.y} r="19" fill="#121815" stroke="#FFF" strokeWidth="2.8" />
                                <text x={post.x} y={post.y + 6} textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="900">
                                  {post.number}
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={`flex-1 rounded-2xl border p-2.5 space-y-2.5 overflow-y-auto ${ui.card}`}>
                    {/* CHEFS DE LIGNE */}
                    <div className="space-y-1.5 pb-2 border-b border-stone-600/40">
                      <div className="flex items-center justify-between">
                        <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>Chefs de ligne (optionnel à l&apos;avance)</div>
                        <button
                          type="button"
                          onClick={() => {
                            const usedNames = new Set(wizardDraftLines.map((l) => l.name));
                            const nextMeta = HUNT_LINE_PALETTE.find((c) => !usedNames.has(c.name));
                            if (!nextMeta) {
                              showToast('Maximum de 7 lignes atteint.');
                              return;
                            }
                            setWizardDraftLines((prev) => [
                              ...prev,
                              { id: `line-${nextMeta.key}-${Date.now()}`, name: nextMeta.name, color: nextMeta.color, icon: nextMeta.icon, leaderName: 'À désigner au rond', leaderPost: '', leaderApproved: false, shootingOpen: false },
                            ]);
                          }}
                          className="px-2.5 py-1 rounded-full bg-[#1F5E3B] text-white font-black text-[11px]"
                        >
                          + Ligne ({wizardDraftLines.length}/7)
                        </button>
                      </div>
                      {wizardDraftLines.map((ln) => (
                        <div key={ln.id} className={`p-2 rounded-xl border flex items-center gap-1.5 text-xs ${ui.cardAlt}`}>
                          <span>{ln.icon}</span>
                          <span className="font-black shrink-0">{ln.name}</span>
                          <input
                            type="text"
                            value={ln.leaderName}
                            onChange={(e) =>
                              setWizardDraftLines((prev) =>
                                prev.map((x) => (x.id === ln.id ? { ...x, leaderName: e.target.value } : x))
                              )
                            }
                            placeholder="Chef de ligne..."
                            className={`flex-1 min-w-0 px-2 py-1 rounded border text-xs font-bold ${ui.card}`}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDialog({
                                title: `Supprimer ${ln.name} ?`,
                                body: 'Les postes rattachés resteront disponibles sans ligne.',
                                confirmLabel: 'Supprimer',
                                dangerous: true,
                                onConfirm: () => {
                                  setWizardDraftLines((prev) => prev.filter((x) => x.id !== ln.id));
                                  setWizardDraftPosts((prev) => prev.map((p) => (p.lineId === ln.id ? { ...p, lineId: null } : p)));
                                  if (activeWizardLineBrush === ln.id) setActiveWizardLineBrush(null);
                                },
                              })
                            }
                            className={`w-8 h-8 rounded-lg font-black text-xs flex items-center justify-center shrink-0 ${ui.badgeRed}`}
                            title={`Retirer ${ln.name}`}
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* POSTES ÉDITABLES (NUMÉRO + LIGNE + NOTE + SUPPRESSION CONFIRMÉE) */}
                    <div className="space-y-1.5">
                      <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>Postes ({wizardDraftPosts.length})</div>
                      {wizardDraftPosts.length === 0 ? (
                        <div className={`p-3 rounded-xl border text-center text-xs font-bold ${ui.cardAlt}`}>
                          Aucun poste — passez en Vue Carte pour placer les postes.
                        </div>
                      ) : (
                        wizardDraftPosts.map((p) => (
                          <div key={p.id} className={`p-2 rounded-xl border flex items-center gap-1.5 ${ui.cardAlt}`}>
                            <input
                              type="text"
                              value={p.number}
                              onChange={(e) =>
                                setWizardDraftPosts((prev) =>
                                  prev.map((x) => (x.id === p.id ? { ...x, number: e.target.value } : x))
                                )
                              }
                              className={`w-12 px-1.5 py-1.5 rounded border font-black text-xs text-center ${ui.textAccent} shrink-0 ${ui.card}`}
                              title="Numéro de poste"
                            />
                            <select
                              value={p.lineId || ''}
                              onChange={(e) =>
                                setWizardDraftPosts((prev) =>
                                  prev.map((x) => (x.id === p.id ? { ...x, lineId: e.target.value || null } : x))
                                )
                              }
                              className={`px-1.5 py-1.5 rounded border text-[11px] font-black shrink-0 ${ui.card}`}
                            >
                              <option value="">⚪ Sans ligne</option>
                              {wizardDraftLines.map((ln) => (
                                <option key={ln.id} value={ln.id}>
                                  {ln.icon} {ln.name}
                                </option>
                              ))}
                            </select>
                            <input
                              type="text"
                              value={p.note || ''}
                              onChange={(e) =>
                                setWizardDraftPosts((prev) => prev.map((x) => (x.id === p.id ? { ...x, note: e.target.value } : x)))
                              }
                              placeholder="Note du poste..."
                              className={`flex-1 min-w-0 px-2 py-1.5 rounded border text-xs ${ui.card}`}
                            />
                            <button
                              onClick={() =>
                                setConfirmDialog({
                                  title: `Supprimer le Poste ${p.number} ?`,
                                  body: 'Ce poste sera retiré du dispositif de cette battue.',
                                  confirmLabel: 'Supprimer',
                                  dangerous: true,
                                  onConfirm: () => setWizardDraftPosts((prev) => prev.filter((x) => x.id !== p.id)),
                                })
                              }
                              className={`w-8 h-8 rounded-lg font-black text-xs flex items-center justify-center shrink-0 ${ui.badgeRed}`}
                            >
                              🗑️
                            </button>
                          </div>
                        ))
                      )}
                    </div>

                    {/* REPÈRES OFFICIELS (POIS) ÉDITABLES & SUPPRIMABLES */}
                    <div className="space-y-1.5 pt-1 border-t border-stone-600/40">
                      <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>Repères officiels ({wizardDraftPois.length})</div>
                      {wizardDraftPois.map((poi) => {
                        const cat = POI_CATEGORIES.find((c) => c.id === poi.categoryId) || POI_CATEGORIES[0];
                        return (
                          <div key={poi.id} className={`p-2 rounded-xl border flex items-center gap-2 ${ui.cardAlt}`}>
                            <span>{cat.icon}</span>
                            <input
                              type="text"
                              value={poi.label}
                              onChange={(e) =>
                                setWizardDraftPois((prev) =>
                                  prev.map((x) => (x.id === poi.id ? { ...x, label: e.target.value } : x))
                                )
                              }
                              className={`flex-1 min-w-0 px-2 py-1.5 rounded border text-xs font-bold ${ui.card}`}
                            />
                            <button
                              type="button"
                              onClick={() => setWizardDraftPois((prev) => prev.filter((x) => x.id !== poi.id))}
                              className={`w-8 h-8 rounded-lg font-black text-xs flex items-center justify-center shrink-0 ${ui.badgeRed}`}
                            >
                              🗑️
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 5 : COMPLETE 4-CARD SUMMARY + DYNAMIC IGN SIZE + READY CHECK */}
            {createStep === 5 && (() => {
              const est = computeEstimatedIgnMb(wizardPolygonMetrics.hectares, wizardDraftPosts.length, wizardIgnLayers);
              return (
              <div className={`flex-1 rounded-2xl border p-3 space-y-2 overflow-y-auto ${ui.card}`}>
                <div className={`p-2.5 rounded-xl border space-y-1 text-xs ${ui.cardAlt}`}>
                  <div className="flex items-center justify-between">
                    <span className={`font-black ${ui.textAccent} uppercase text-[11px]`}>1. Lieu, Territoire &amp; Règlement</span>
                    <button onClick={() => setCreateStep(1)} className="text-[11px] font-black underline">
                      Modifier
                    </button>
                  </div>
                  <div className="font-black">
                    {wizardHuntName} • {wizardFirstDriveName}
                  </div>
                  <div className={`text-[11px] font-bold ${ui.muted}`}>
                    🏛️ {wizardTerritoryDraft || 'Territoire non renseigné'} • 📄 {wizardPdfFileName || 'Aucun PDF'}
                  </div>
                  {wizardChefFreeRule && <div className="text-[11px]">« {wizardChefFreeRule} »</div>}
                </div>

                <div className={`p-2.5 rounded-xl border space-y-1.5 text-xs ${ui.cardAlt}`}>
                  <div className="flex items-center justify-between">
                    <span className={`font-black ${ui.textAccent} uppercase text-[11px]`}>2. Contour &amp; Cartes hors-ligne</span>
                    <button onClick={() => setCreateStep(2)} className="text-[11px] font-black underline">
                      Modifier
                    </button>
                  </div>
                  <div>
                    📐 <strong>{wizardPolygonMetrics.hectares} ha</strong> (Périmètre {wizardPolygonMetrics.perimeterKm} km) • Emprise sécurité <strong>+300 m</strong>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => startIgnDownload('4G_DOWNLOADING')}
                      className={`py-2 px-2 rounded-xl border font-black text-[11px] ${ui.card}`}
                    >
                      📥 Essentiel (~{est.vitalMb} Mo)
                    </button>
                    <button
                      type="button"
                      onClick={() => startIgnDownload('4G_DOWNLOADING')}
                      className="py-2 px-2 rounded-xl bg-[#1F5E3B] text-white border border-white/40 font-black text-[11px]"
                    >
                      {mapsDownloaded ? `✓ Pack Prêt (~${est.completeMb} Mo)` : `📥 Complet (~${est.completeMb} Mo)`}
                    </button>
                  </div>
                </div>

                <div className={`p-2.5 rounded-xl border space-y-1 text-xs ${ui.cardAlt}`}>
                  <div className="flex items-center justify-between">
                    <span className={`font-black ${ui.textAccent} uppercase text-[11px]`}>3. Postes, Lignes &amp; Règle de tir</span>
                    <button onClick={() => setCreateStep(3)} className="text-[11px] font-black underline">
                      Modifier
                    </button>
                  </div>
                  <div>
                    🎯 <strong>{wizardDraftPosts.length} postes</strong> • 🚩 <strong>{wizardDraftLines.length} lignes</strong> • 📍 <strong>{wizardDraftPois.length} repères</strong> • 🧭 {wizardShootingRuleDraft === 'OUTSIDE_ONLY' ? 'Tir extérieur seul' : 'Extérieur + Intérieur'}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {wizardDraftLines.map((ln) => (
                      <span key={ln.id} className={`px-2 py-0.5 rounded-full border font-black text-[11px] ${ui.card}`}>
                        {ln.icon} {ln.name} ({ln.leaderName})
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`p-2.5 rounded-xl border space-y-1 text-xs ${ui.cardAlt}`}>
                  <div className="flex items-center justify-between">
                    <span className={`font-black ${ui.textAccent} uppercase text-[11px]`}>4. Gibier &amp; Plan de Chasse ({wizardQuotas.length} espèces)</span>
                    <button onClick={() => setCreateStep(4)} className="text-[11px] font-black underline">
                      Modifier
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {wizardQuotas.map((q) => (
                      <span key={q.id} className={`px-2 py-0.5 rounded-full border font-black text-[11px] ${ui.card}`}>
                        {q.icon} {q.label} : {q.unlimited ? '∞' : q.quota === 0 ? 'Interdit (0)' : `${q.quota} bracelets`}
                      </span>
                    ))}
                  </div>
                  <div className={`text-[11px] font-bold pt-0.5 ${wizardHideTallyDraft ? ui.textAmber : ui.muted}`}>
                    {wizardHideTallyDraft
                      ? '🔒 Tableau discret (Chef & Chefs de ligne uniquement)'
                      : '👁️ Tableau visible par tous'} • {wizardReserveWoundedDraft ? '🩸 Réservation bracelet sur blessé active' : 'Sans réservation sur blessé'}
                  </div>
                </div>
              </div>
              );
            })()}

            <div className="grid grid-cols-2 gap-2 shrink-0">
              <button
                onClick={() =>
                  createStep > 1
                    ? setCreateStep(createStep - 1)
                    : setAppScreen(wizardReturnScreen === 'IN_SESSION' ? 'IN_SESSION' : 'HOME')
                }
                className={`py-2.5 rounded-full border-2 font-black text-xs ${ui.card}`}
              >
                {createStep > 1 ? '← Précédent' : 'Annuler'}
              </button>
              {createStep < 5 ? (
                <button
                  onClick={() => {
                    if (createStep === 2 && wizardEnceintePoints.length < 3) {
                      showToast('⚠️ Placez au moins 3 plots sur la carte pour tracer l’enceinte avant de continuer.');
                      return;
                    }
                    setWizMapFullscreenStep(null);
                    setCreateStep(createStep + 1);
                  }}
                  className={`py-2.5 text-xs ${ui.primaryBtn}`}
                >
                  Suivant ({createStep + 1}/5) →
                </button>
              ) : (
                <button
                  onClick={() => {
                    if (wizardEnceintePoints.length < 3) {
                      setCreateStep(2);
                      showToast('⚠️ Tracez d’abord l’enceinte (minimum 3 plots) à l’étape 2.');
                      return;
                    }
                    setTerritoryName(wizardTerritoryDraft.trim() || territoryName);
                    setHuntQuotas(wizardQuotas);
                    setHideTallyFromHunters(wizardHideTallyDraft);
                    setReserveBraceletOnWounded(wizardReserveWoundedDraft);
                    setShootingDirectionRule(wizardShootingRuleDraft);
                    setHuntLines(wizardDraftLines.map((l) => ({ ...l, shootingOpen: false })));
                    setPosts(wizardDraftPosts.map((p) => ({ ...p, gpsLocked: false, manualRadioLocked: false })));
                    setPois(wizardDraftPois);
                    setShots([]);
                    setTraquePhase('MISE_EN_PLACE');
                    setPostGpsSyncState('UNSYNCED');
                    setPostGpsOffsetMeters(14);
                    setEnceintePoints(wizardEnceintePoints);
                    setP2pRelayActive(wizardIgnLayers.p2pArchive);
                    setHuntRules((p) => ({ ...p, pdfName: wizardPdfFileName, chefFreeNote: wizardChefFreeRule }));
                    setSessionInfo((p) => ({
                      ...p,
                      name: wizardHuntName,
                      role: 'Chef',
                      postNumber: wizardReturnScreen === 'IN_SESSION' ? p.postNumber : 'À attribuer',
                    }));
                    setIsApprovedCoChef(false);
                    setSimRole('CHEF');
                    setChefPilotageExpanded(true);
                    setChefSubTab('PARTAGE');
                    setAppScreen('IN_SESSION');
                    setActiveTab('CHEF');
                    if (!isOfflineZoneBlanche && !mapsDownloaded) {
                      startIgnDownload('4G_DOWNLOADING');
                    }
                    showToast(`🚀 Chasse « ${wizardHuntName} » ouverte (Code #${sessionInfo.pin}) — Partagez le code ou le lien !`);
                  }}
                  className={`py-2.5 text-xs ${ui.secondaryGreenBtn}`}
                >
                  🚀 OUVRIR LA CHASSE &amp; CODE →
                </button>
              )}
            </div>
          </div>
        )}

        {/* ===================================================================
            SCREEN 3 : MAIN FIELD APP (DECLUTTERED 48PX HEADER + CONTEXTUAL ALERTS)
        =================================================================== */}
        {appScreen === 'IN_SESSION' && (
          <>
            {/* REDESIGNED DECLUTTERED FIELD HEADER (SILENCE + SOS + COLLAPSIBLE TOOLS DRAWER) */}
            <header className="border-b-2 border-[#FF5500] bg-[#174A2E] text-white shrink-0 shadow-md">
              {/* ROW 1 : BRAND + 3 CLEAN CONTROLS (SILENCE + SOS + 🧰 OUTILS) */}
              <div className="px-2.5 py-1.5 flex items-center justify-between gap-1.5">
                <button
                  onClick={() =>
                    setConfirmDialog({
                      title: 'Quitter cette chasse ?',
                      message:
                        'Votre journal, vos positions et les tirs enregistrés restent sauvegardés sur votre téléphone.',
                      confirmLabel: 'Revenir à l’accueil',
                      onConfirm: () => {
                        setToolsDrawerOpen(false);
                        setAppScreen('HOME');
                      },
                    })
                  }
                  className="flex items-center gap-1.5 min-w-0 text-left active:opacity-80 min-h-[38px]"
                  title="Retour à l'accueil / Mes chasses"
                >
                  <TayautStagLogo size={28} />
                  <span className="px-1.5 py-0.5 rounded-lg bg-[#0B120E] border border-[#2E7D52] font-black text-[13px] tracking-wide leading-none">
                    <span className="text-white">HALAOU</span>
                    <span className="text-[#FF8A4C]">!</span>
                  </span>
                </button>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !silentPostMode;
                      setSilentPostMode(next);
                      showToast(
                        next
                          ? '🔕 Mode Silence au poste ACTIVÉ : vibreur ultra-discret & luminosité réduite.'
                          : '🔔 Mode Silence désactivé : retours audio et vibrations standards.'
                      );
                    }}
                    className={`min-w-[38px] min-h-[38px] px-2.5 rounded-xl border text-xs font-black flex items-center justify-center ${
                      silentPostMode
                        ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/60'
                        : 'bg-black/25 hover:bg-black/35 border-white/20 text-white'
                    }`}
                    title={silentPostMode ? 'Silence actif — appuyer pour désactiver' : 'Activer le mode Silence au poste'}
                    aria-label="Mode Silence au poste"
                  >
                    {silentPostMode ? '🔕' : '🔔'}
                  </button>

                  <button
                    onClick={() => setSosModalOpen(true)}
                    className="px-2.5 min-h-[38px] rounded-xl bg-red-600 hover:bg-red-700 text-white border border-white/70 text-xs font-black shadow-sm flex items-center gap-1"
                    title="Alerte Secours (Chef + GPS pour le 112)"
                    aria-label="Alerte Secours 112 et Chef"
                  >
                    <span>🆘</span>
                    <span>SOS</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setToolsDrawerOpen((v) => !v)}
                    className={`px-2.5 min-h-[38px] rounded-xl border text-xs font-black flex items-center gap-1.5 ${
                      toolsDrawerOpen
                        ? 'bg-[#FF5500] text-[#0B120E] border-white'
                        : 'bg-black/25 hover:bg-black/35 border-white/25 text-white'
                    }`}
                    title="Règlement, Mémo Corne, Mode Poche, Cartes & Partage"
                  >
                    <span>🧰</span>
                    <span>Outils</span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        !mapsDownloaded
                          ? 'bg-red-400 animate-pulse'
                          : isOfflineZoneBlanche
                          ? 'bg-amber-300'
                          : 'bg-emerald-400'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* COLLAPSIBLE 🧰 OUTILS DRAWER (GROUPS RÈGLES, MÉMO CORNE, MODE POCHE, PARTAGE & STATUT CARTES) */}
              {toolsDrawerOpen && (
                <div className="px-2.5 pb-2.5 pt-1.5 bg-[#0E281A] border-t border-white/15 space-y-2">
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] font-black">
                    <button
                      type="button"
                      onClick={() => {
                        setToolsDrawerOpen(false);
                        setRulesModalOpen(true);
                      }}
                      className="min-h-[42px] px-2.5 py-1.5 rounded-xl bg-black/35 hover:bg-black/50 border border-white/20 text-left flex items-center gap-1.5"
                    >
                      <span>📜</span>
                      <span>Règlement &amp; Consignes</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setToolsDrawerOpen(false);
                        setHornMemoOpen(true);
                      }}
                      className="min-h-[42px] px-2.5 py-1.5 rounded-xl bg-black/35 hover:bg-black/50 border border-white/20 text-left flex items-center gap-1.5"
                    >
                      <span>📯</span>
                      <span>Mémo Corne</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setToolsDrawerOpen(false);
                        setPocketLockEnabled(true);
                        showToast('🔒 Mode Poche ACTIVÉ : écran verrouillé contre les faux appuis.');
                      }}
                      className="min-h-[42px] px-2.5 py-1.5 rounded-xl bg-black/35 hover:bg-black/50 border border-white/20 text-left flex items-center gap-1.5"
                    >
                      <span>🔒</span>
                      <span>Mode Poche</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setToolsDrawerOpen(false);
                        openP2pModal('P2P');
                      }}
                      className="min-h-[42px] px-2.5 py-1.5 rounded-xl bg-black/35 hover:bg-black/50 border border-white/20 text-left flex items-center justify-between gap-1"
                    >
                      <span>📡 Partage / QR</span>
                      <span className={isOfflineZoneBlanche ? 'text-amber-300' : 'text-emerald-300'}>
                        {isOfflineZoneBlanche ? '📴' : '📶'}
                      </span>
                    </button>
                  </div>

                  {/* EXPLICIT OFFLINE MAP STATUS CHIP */}
                  <div
                    className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-black flex items-center justify-between gap-2 ${
                      mapsDownloaded
                        ? 'bg-emerald-950/80 border-emerald-400/50 text-emerald-200'
                        : 'bg-red-950/90 border-red-400 text-red-100'
                    }`}
                  >
                    <span>
                      {mapsDownloaded
                        ? '🗺️ Cartes hors-ligne enregistrées (14,2 Mo)'
                        : '⚠️ Cartes non enregistrées sur ce téléphone'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setToolsDrawerOpen(false);
                        setSettingsSubTab('CARTES');
                        setActiveTab('PARAMETRES');
                      }}
                      className="underline shrink-0 text-white"
                    >
                      {mapsDownloaded ? 'Gérer' : 'Télécharger'}
                    </button>
                  </div>
                </div>
              )}

              {/* ROW 2 : HUMAN-READABLE FIELD STATUS STRIP (POSTE / RÔLE | BATTUE + PHASE) */}
              {(() => {
                const hasAssignedPost = Boolean(
                  sessionInfo.postNumber && sessionInfo.postNumber !== 'À attribuer'
                );
                const needsChefPostChoice =
                  simRole !== 'RABATTEUR' &&
                  isFullChef &&
                  !hasAssignedPost &&
                  traquePhase === 'MISE_EN_PLACE';
                return (
              <div className="px-2.5 py-1 bg-black/30 border-t border-white/10 flex items-center justify-between gap-2 text-[11px]">
                <button
                  onClick={() => {
                    setActiveTab('POSTE');
                    if (needsChefPostChoice) setPosteSelectorOpen(true);
                  }}
                  className={`flex items-center gap-1.5 font-black truncate min-h-[26px] ${
                    simRole === 'RABATTEUR'
                      ? beaterGpsActive
                        ? 'text-cyan-200'
                        : 'text-amber-200'
                      : needsChefPostChoice
                      ? 'px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/70 text-amber-200'
                      : !hasAssignedPost && isFullChef
                      ? 'text-emerald-200'
                      : isMyPostGpsLocked
                      ? 'text-emerald-200'
                      : 'text-amber-300 animate-pulse'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      simRole === 'RABATTEUR'
                        ? beaterGpsActive
                          ? 'bg-cyan-300'
                          : 'bg-amber-400'
                        : needsChefPostChoice
                        ? 'bg-amber-400'
                        : !hasAssignedPost && isFullChef
                        ? 'bg-emerald-400'
                        : isMyPostGpsLocked
                        ? 'bg-emerald-400'
                        : 'bg-amber-400'
                    }`}
                  />
                  <span className="truncate">
                    {simRole === 'RABATTEUR'
                      ? beaterGpsActive
                        ? '🐕 Rabatteur • Position diffusée'
                        : '🐕 Rabatteur • Diffusion en pause'
                      : needsChefPostChoice
                      ? '👑 Chef de battue • Choisir un poste'
                      : !hasAssignedPost && isFullChef
                      ? '👑 Chef de battue • Pilotage'
                      : `Poste ${sessionInfo.postNumber} • ${
                          isMyPostGpsLocked ? 'Poste confirmé' : 'Arrivée à confirmer'
                        }`}
                  </span>
                </button>

                {isFullChef ? (
                  <button
                    onClick={() => setHeaderPhaseSheetOpen((v) => !v)}
                    className="flex items-center gap-1 px-2.5 py-0.5 rounded-full font-black text-black shrink-0 shadow-sm text-[11px]"
                    style={{ backgroundColor: currentPhaseMeta.color }}
                    title="Changer la phase de la battue (Chef)"
                  >
                    <span>Battue #{currentTraqueNum}</span>
                    <span>•</span>
                    <span>{currentPhaseMeta.shortLabel}</span>
                    <span className="text-[11px] ml-0.5">▾</span>
                  </button>
                ) : (
                  <div
                    className="flex items-center gap-1 px-2.5 py-0.5 rounded-full font-black text-black shrink-0 shadow-sm text-[11px]"
                    style={{ backgroundColor: currentPhaseMeta.color }}
                    title="Phase pilotée par le Chef de battue"
                  >
                    <span>Battue #{currentTraqueNum}</span>
                    <span>•</span>
                    <span>{currentPhaseMeta.shortLabel}</span>
                  </div>
                )}
              </div>
                );
              })()}
            </header>

            {headerPhaseSheetOpen && isFullChef && (
              <div className={`px-3 py-2 border-b space-y-1.5 shrink-0 ${ui.subHeaderBg}`}>
                <div className={`flex items-center justify-between text-[11px] font-black uppercase ${ui.textAccent}`}>
                  <span>Phase de la Battue #{currentTraqueNum}</span>
                  <button onClick={() => setHeaderPhaseSheetOpen(false)} className={`${ui.muted} text-xs px-1.5`}>
                    ✕
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {HUNT_PHASES.map((ph) => {
                    const active = traquePhase === ph.id;
                    return (
                      <button
                        key={ph.id}
                        onClick={() => {
                          if (ph.id === 'TRAQUE_ACTIVE' && traquePhase !== 'TRAQUE_ACTIVE') {
                            const missing = posts.filter((p) => !isPostReady(p));
                            setHeaderPhaseSheetOpen(false);
                            setConfirmDialog({
                              title:
                                missing.length > 0
                                  ? `⚠️ ${missing.length} poste(s) non confirmé(s) !`
                                  : `Ouvrir la Battue #${currentTraqueNum} ?`,
                              message:
                                missing.length > 0
                                  ? 'Certains postes ne sont pas encore confirmés avant de sonner le début de battue :'
                                  : 'Tous les postes sont prêts. Confirmer le passage en battue en cours ?',
                              detailItems:
                                missing.length > 0
                                  ? missing.map((mp) => `Poste #${mp.number} (${mp.occupants?.[0]?.name || 'Vacant / Non pointé'})`)
                                  : undefined,
                              confirmLabel:
                                missing.length > 0 ? 'Confirmer malgré tout' : 'Confirmer : Battue en cours',
                              onConfirm: () => {
                                setTraquePhase(ph.id);
                                triggerPush('📯 BATTUE EN COURS', 'Le tir est ouvert. Déclarez vos tirs.');
                                showToast(`Phase active : ${ph.label}`);
                              },
                            });
                            return;
                          }
                          setTraquePhase(ph.id);
                          if (ph.id === 'FIN_RELEVE') {
                            setHuntLines((prev) => prev.map((l) => ({ ...l, shootingOpen: false })));
                          }
                          setHeaderPhaseSheetOpen(false);
                          showToast(`Phase active : ${ph.label}`);
                        }}
                        style={{ backgroundColor: active ? ph.color : undefined, color: active ? '#000' : undefined }}
                        className={`py-2 px-1 rounded-xl border font-black text-[11px] ${!active ? ui.cardAlt : 'border-black/40'}`}
                      >
                        {ph.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* FUSED SINGLE PRIORITY CONTEXTUAL BANNER */}
            {!mapsDownloaded ? (
              <div className="px-2.5 py-1.5 bg-red-600 text-white border-b border-white/30 flex items-center justify-between gap-2 shrink-0">
                <div className="text-[11px] font-black leading-tight">
                  ⚠️ Cartes IGN hors-ligne absentes — Risque d&apos;écran noir en zone blanche
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => startIgnDownload('4G_DOWNLOADING')}
                    className="px-2.5 py-1 rounded-lg bg-white text-red-700 font-black text-[11px]"
                  >
                    📥 4G
                  </button>
                  <button
                    onClick={() => openP2pModal('P2P')}
                    className="px-2 py-1 rounded-lg bg-[#1F5E3B] text-white border border-white font-black text-[11px]"
                  >
                    📡 Proche
                  </button>
                </div>
              </div>
            ) : (harvestTally.hasLastBraceletSpecies || isOfflineZoneBlanche) ? (
              <div className="px-2.5 py-1.5 bg-amber-400 text-black font-black text-[11px] flex items-center justify-between gap-1.5 border-b border-black/25 shrink-0">
                <span className="truncate">
                  {harvestTally.hasLastBraceletSpecies
                    ? isOfflineZoneBlanche
                      ? '🟠 DERNIER BRACELET • Hors-ligne : confirmation corne/radio requise'
                      : '🟠 DERNIER BRACELET sur une espèce — Confirmation corne / radio obligatoire'
                    : '📴 Zone blanche : vos tirs restent sauvegardés • Partagez dès que possible'}
                </span>
                <button
                  onClick={() => openP2pModal('P2P')}
                  className="px-2 py-0.5 rounded bg-black/15 text-[11px] font-black shrink-0"
                >
                  Partage →
                </button>
              </div>
            ) : null}

            {/* MAIN TAB VIEWPORT */}
            <main className="flex-1 overflow-y-auto flex flex-col">
              {/* =============================================================
                  TAB 1 : POSTE (2 SUB-TABS FOR POSTED HUNTERS) OR 🐕 TRAQUE (FOR BEATERS)
              ============================================================= */}
              {activeTab === 'POSTE' && (
                simRole === 'RABATTEUR' ? (
                  /* SPECIALIZED 🐕 TRAQUE VIEW FOR RABATTEURS / PIQUEUX (NO POST SELECTOR!) */
                  <div className="p-3 space-y-2.5 flex-1 flex flex-col">
                    <div
                      className={`rounded-2xl border-2 p-3.5 space-y-2.5 ${
                        beaterGpsActive ? 'border-cyan-400' : 'border-amber-400'
                      } ${ui.card}`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-black uppercase text-cyan-400">
                          🐕 Ma Traque en direct • Battue #{currentTraqueNum}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${beaterGpsActive ? ui.badgeGreen : ui.badgeAmber}`}>
                          {beaterGpsActive ? '📡 Vu des postés' : '⏸️ En pause'}
                        </span>
                      </div>
                      <div className="text-xs font-black">
                        {beaterGpsActive
                          ? 'Les chasseurs postés et le Chef voient votre avancée et votre direction sur la carte.'
                          : 'Votre suivi GPS est temporairement mis en pause.'}
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            const next = !beaterGpsActive;
                            setBeaterGpsActive(next);
                            showToast(
                              next
                                ? '📡 Diffusion GPS reprise vers les postés et le Chef.'
                                : '⏸️ Diffusion GPS mise en pause.'
                            );
                          }}
                          className={`min-h-[46px] py-2 px-2.5 rounded-xl border font-black text-xs ${
                            beaterGpsActive ? ui.cardAlt : 'bg-[#FF5500] text-[#0B120E] border-white'
                          }`}
                        >
                          {beaterGpsActive ? '⏸️ Pause GPS' : '📡 Reprendre GPS'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setMapCompassMode('HEADING_UP');
                            setActiveTab('CARTE');
                            setCarteSubView('MAP');
                          }}
                          className="min-h-[46px] py-2 px-2.5 rounded-xl bg-[#1F5E3B] text-white border border-white/40 font-black text-xs"
                        >
                          🗺️ Carte Marche →
                        </button>
                      </div>
                    </div>

                    {/* DANGERS & FROZEN UNUCR ZONES INSIDE THE DRIVE */}
                    <div className={`rounded-2xl border-2 border-red-500/70 p-3 space-y-2 ${ui.card}`}>
                      <div className={`text-[11px] font-black uppercase ${ui.textRed}`}>
                        ⚠️ Dangers &amp; Zones gelées {BLOOD_ORG_LABEL} dans la traque
                      </div>
                      {nearbyDangerPois.length > 0 &&
                        nearbyDangerPois.map((dp) => (
                          <button
                            key={dp.id}
                            type="button"
                            onClick={() => {
                              setSelectedPoiId(dp.id);
                              setSelectedShotId(null);
                              setSelectedPostId(null);
                              setActiveTab('CARTE');
                              setCarteSubView('MAP');
                            }}
                            className={`w-full p-2 rounded-xl border text-left flex items-center justify-between gap-2 text-xs ${ui.cardAlt}`}
                          >
                            <span className="font-black truncate">⚠️ {dp.label}</span>
                            <span className={`font-mono font-black text-[11px] shrink-0 ${ui.textRed}`}>
                              {dp.distMeters} m • {dp.cardinal} →
                            </span>
                          </button>
                        ))}
                      {permanentFrozenAnschussShots.map((fs) => (
                        <button
                          key={`frz-${fs.id}`}
                          type="button"
                          onClick={() => setBloodDogSheetShotId(fs.id)}
                          className={`w-full p-2 rounded-xl border text-left flex items-center justify-between gap-2 text-xs ${ui.badgeRed}`}
                        >
                          <span className="font-black truncate">
                            ⛔ Anschuss gelé (Poste #{fs.postNumber} • {getSpeciesMeta(fs.species).label})
                          </span>
                          <span className="font-black text-[11px] shrink-0">Fiche →</span>
                        </button>
                      ))}
                    </div>

                    {/* COMPACT GAME CONSIGNES FOR BEATER */}
                    <div className={`rounded-2xl border p-3 space-y-2 ${ui.card}`}>
                      <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                        🐗 Consignes Gibier &amp; Tirs ({visibleActiveShots.length})
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {harvestTally.rows.map((r) => (
                          <span
                            key={r.id}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-black ${
                              r.isClosed ? 'bg-red-600 text-white' : r.isLastBracelet ? 'bg-amber-400 text-black' : ui.cardAlt
                            }`}
                          >
                            {r.icon} {r.label} : {r.isClosed ? '⛔ Fermé' : r.isLastBracelet ? '🟠 Dernier' : '✓ Ouvert'}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* ROLE SWITCH B#1 -> B#2 (BEATER -> POSTED HUNTER) */}
                    <div className={`rounded-2xl border p-3 flex items-center justify-between gap-2 ${ui.card}`}>
                      <span className={`text-xs font-bold ${ui.muted}`}>
                        Vous prenez un poste sur cette battue ?
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSimRole('POSTE');
                          setSessionInfo((p) => ({ ...p, role: 'Posté' }));
                          unlockPostGps(true);
                          setPosteSubTab('POSITION');
                          setPosteSelectorOpen(true);
                          showToast('🎯 Basculé en Posté : choisissez votre ligne et votre poste !');
                        }}
                        className="px-3 min-h-[42px] rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-xs shrink-0"
                      >
                        🎯 Passer Posté
                      </button>
                    </div>
                  </div>
                ) : (
                  /* DECLUTTERED 2-SUB-TAB POSTE VIEW FOR HUNTERS (POSITION & VOISINS | GIBIER & TIRS) */
                  <div className="p-3 space-y-2.5 flex-1 flex flex-col">
                    {/* 2 SEGMENTED SUB-TABS (SAME FAMILIAR PATTERN AS RÉGLAGES & CHEF) */}
                    <div className={`grid grid-cols-2 p-1 rounded-2xl border gap-1 shrink-0 ${ui.card}`}>
                      <button
                        type="button"
                        onClick={() => setPosteSubTab('POSITION')}
                        className={`min-h-[44px] py-2 px-2 rounded-xl font-black text-xs transition-all ${
                          posteSubTab === 'POSITION' ? 'bg-[#1F5E3B] text-white shadow' : ui.muted
                        }`}
                      >
                        📍 Mon Poste &amp; Voisins
                      </button>
                      <button
                        type="button"
                        onClick={() => setPosteSubTab('GIBIER')}
                        className={`min-h-[44px] py-2 px-2 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 transition-all ${
                          posteSubTab === 'GIBIER' ? 'bg-[#1F5E3B] text-white shadow' : ui.muted
                        }`}
                      >
                        <span>🐗 Gibier &amp; Tirs</span>
                        {visibleActiveShots.length > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-[#FF5500] text-[#0B120E] text-[11px] font-black">
                            {visibleActiveShots.length}
                          </span>
                        )}
                      </button>
                    </div>

                    {posteSubTab === 'POSITION' ? (
                      <>
                        {/* BLOCK 1 : MY POSITION (AUTO-COMPACTS WHEN LOCKED TO ELIMINATE VISUAL NOISE & GLOVE MIS-TAPS!) */}
                        <div
                          className={`rounded-2xl border-2 p-3 space-y-2.5 transition-all ${
                            isMyPostGpsLocked
                              ? 'border-emerald-500/85'
                              : postGpsSyncState === 'CALIBRATING'
                              ? 'border-sky-400'
                              : 'border-[#FF5500]'
                          } ${ui.card}`}
                        >
                          {!isMyPostGpsLocked ? (
                            <>
                              <div className="flex items-center justify-between gap-2">
                                <h2 className="text-sm font-black truncate">
                                  📍 Poste #{sessionInfo.postNumber} • Battue #{currentTraqueNum}
                                </h2>
                                <span
                                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-black shrink-0 ${
                                    postGpsSyncState === 'CALIBRATING' ? `${ui.badgeBlue} animate-pulse` : ui.badgeAmber
                                  }`}
                                >
                                  {postGpsSyncState === 'CALIBRATING' ? '📡 Relevé GPS...' : '🟠 À fixer sur place'}
                                </span>
                              </div>

                              <button
                                type="button"
                                onClick={() => setPosteSelectorOpen((v) => !v)}
                                className={`w-full min-h-[42px] px-3 py-2 rounded-xl border font-black text-xs flex items-center justify-between ${ui.cardAlt}`}
                              >
                                <span>🔄 Choisir une autre ligne / un autre poste</span>
                                <span>{posteSelectorOpen ? '▴' : '▾'}</span>
                              </button>

                              {posteSelectorOpen && (() => {
                                const hasUnassigned = posts.some((p) => !p.lineId);
                                const filteredPickerPosts = posts.filter((p) => {
                                  if (!posteLineFilter || posteLineFilter === 'ALL') return true;
                                  if (posteLineFilter === 'NONE') return !p.lineId;
                                  return p.lineId === posteLineFilter;
                                });
                                return (
                                  <div className={`p-2.5 rounded-xl border space-y-2 ${ui.cardAlt}`}>
                                    {huntLines.length > 0 && (
                                      <div className="space-y-1">
                                        <div className={`text-[11px] font-black ${ui.textAccent}`}>1. Choisissez votre ligne :</div>
                                        <div className="flex flex-wrap gap-1.5">
                                          <button
                                            type="button"
                                            onClick={() => setPosteLineFilter('ALL')}
                                            className={`px-2.5 py-1 rounded-full text-[11px] font-black border ${
                                              posteLineFilter === 'ALL' ? 'bg-[#1F5E3B] text-white border-white' : ui.card
                                            }`}
                                          >
                                            Toutes
                                          </button>
                                          {huntLines.map((ln) => (
                                            <button
                                              key={ln.id}
                                              type="button"
                                              onClick={() => setPosteLineFilter(ln.id)}
                                              className={`px-2.5 py-1 rounded-full text-[11px] font-black border ${
                                                posteLineFilter === ln.id ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                                              }`}
                                            >
                                              {ln.icon} {ln.name}
                                            </button>
                                          ))}
                                          {hasUnassigned && (
                                            <button
                                              type="button"
                                              onClick={() => setPosteLineFilter('NONE')}
                                              className={`px-2.5 py-1 rounded-full text-[11px] font-black border ${
                                                posteLineFilter === 'NONE' ? 'bg-[#1F5E3B] text-white border-white' : ui.card
                                              }`}
                                            >
                                              Sans ligne
                                            </button>
                                          )}
                                        </div>
                                      </div>
                                    )}
                                    <div className="space-y-1">
                                      <div className={`text-[11px] font-black ${ui.textAccent}`}>2. Choisissez votre poste :</div>
                                      <div className="flex flex-wrap gap-1.5">
                                        {filteredPickerPosts.map((p) => (
                                          <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                              setSessionInfo({ ...sessionInfo, postNumber: p.number });
                                              setMyLineLeaderRequested(false);
                                              setPostGpsSyncState('UNSYNCED');
                                              setPostGpsAccuracy(3.4);
                                              setPostGpsOffsetMeters(11);
                                              setPosteSelectorOpen(false);
                                              showToast(`📍 Poste #${p.number} sélectionné : fixez votre position une fois sur place.`);
                                            }}
                                            className={`px-3 py-1.5 rounded-xl font-black text-xs border ${
                                              sessionInfo.postNumber === p.number
                                                ? 'bg-[#FF5500] text-[#0B120E] border-white'
                                                : ui.card
                                            }`}
                                          >
                                            Poste {p.number}
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })()}

                              <button
                                type="button"
                                disabled={postGpsSyncState === 'CALIBRATING'}
                                onClick={() => {
                                  setPosteModifyOpen(false);
                                  triggerPostGpsSync(false);
                                }}
                                className={`w-full min-h-[52px] py-3 px-3 text-xs flex items-center justify-center gap-2 ${ui.primaryBtn}`}
                              >
                                <span>
                                  {postGpsSyncState === 'CALIBRATING'
                                    ? '📡 FIXATION DE LA POSITION AU POSTE...'
                                    : `🎯 J'Y SUIS — FIXER LE POSTE #${sessionInfo.postNumber}`}
                                </span>
                              </button>
                            </>
                          ) : (
                            /* COMPACTED CALM BANNER WHEN LOCKED + DISCREET "Modifier ▾" */
                            <>
                              <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0 space-y-0.5">
                                  <div className="text-sm font-black truncate">
                                    🟢 Poste #{sessionInfo.postNumber} confirmé
                                    {myPostObj.note ? <span className={`font-bold text-xs ${ui.muted}`}> ({myPostObj.note})</span> : null}
                                  </div>
                                  {myPostLine && (
                                    <div className="flex items-center gap-1.5 flex-wrap text-[11px] font-black">
                                      <span>
                                        {myPostLine.icon} {myPostLine.name}
                                      </span>
                                      <span>•</span>
                                      <span className={myPostLine.shootingOpen ? ui.textGreen : ui.textAmber}>
                                        {myPostLine.shootingOpen ? 'Tir ouvert' : 'Mise en place'}
                                      </span>
                                    </div>
                                  )}
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setPosteModifyOpen((v) => !v)}
                                  className={`min-h-[40px] px-3 rounded-xl border font-black text-xs shrink-0 ${ui.cardAlt}`}
                                >
                                  {posteModifyOpen ? 'Fermer ▴' : 'Modifier ▾'}
                                </button>
                              </div>

                              {posteModifyOpen && (
                                <div className="pt-2 border-t border-stone-500/30 grid grid-cols-2 gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      triggerPostGpsSync(true);
                                      setPosteModifyOpen(false);
                                    }}
                                    className={`min-h-[42px] py-2 px-2.5 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                                  >
                                    🔄 Recaler GPS (+2 m)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setPosteModifyOpen(false);
                                      setPosteSelectorOpen(true);
                                      unlockPostGps(false);
                                    }}
                                    className={`min-h-[42px] py-2 px-2.5 rounded-xl font-black text-[11px] ${ui.badgeAmber}`}
                                  >
                                    🔓 Changer de poste
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setPosteModifyOpen(false);
                                      setSimRole('RABATTEUR');
                                      setSessionInfo((p) => ({ ...p, role: 'Rabatteur' }));
                                      setMapCompassMode('HEADING_UP');
                                      setActiveTab('CARTE');
                                      showToast('🐕 Rôle basculé en Rabatteur : Carte marche activée !');
                                    }}
                                    className={`min-h-[42px] py-2 px-2.5 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                                  >
                                    🐕 Passer Rabatteur
                                  </button>
                                  {myPostLine && !myPostLine.leaderApproved ? (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setMyLineLeaderRequested(true);
                                        setHuntLines((prev) =>
                                          prev.map((l) =>
                                            l.id === myPostLine.id
                                              ? {
                                                  ...l,
                                                  leaderName: sessionInfo.hunterName,
                                                  leaderPost: sessionInfo.postNumber,
                                                  leaderApproved: false,
                                                }
                                              : l
                                          )
                                        );
                                        setPosteModifyOpen(false);
                                        showToast(`🚩 Demande envoyée au Chef pour encadrer la ${myPostLine.name} !`);
                                      }}
                                      className={`min-h-[42px] py-2 px-2.5 rounded-xl border font-black text-[11px] ${ui.textAccent} ${ui.cardAlt}`}
                                    >
                                      🚩 Chef de ligne
                                    </button>
                                  ) : (
                                    <div className={`min-h-[42px] px-2.5 rounded-xl border flex items-center justify-center text-[11px] font-bold ${ui.cardAlt} ${ui.muted}`}>
                                      Chef : {myPostLine?.leaderName || 'Désigné'} ✓
                                    </div>
                                  )}
                                </div>
                              )}
                            </>
                          )}
                        </div>

                        {/* BLOCK 2 : SEPARATE DEDICATED CARD — MES VOISINS & SÉCURITÉ (TRIPTYCH + CHEF DANGER PINS!) */}
                        <div className={`rounded-2xl border p-3 space-y-2.5 ${ui.card}`}>
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                              👀 Mes Voisins &amp; Sécurité (30°)
                            </span>
                            <span className={`px-2 py-0.5 rounded-lg text-[11px] font-black ${ui.cardAlt}`}>
                              {shootingDirectionRule === 'BOTH' ? '↕️ Tir ext. + intérieur' : '⬆️ Dos traque (Tir extérieur)'}
                            </span>
                          </div>

                          {/* SPATIAL TRIPTYCH : [⬅️ GAUCHE] — [🎯 MOI] — [DROITE ➡️] */}
                          {(() => {
                            const leftNb = immediateNeighbors.find((n) => n.side === 'LEFT') || immediateNeighbors[0] || null;
                            const rightNb =
                              immediateNeighbors.find((n) => n.side === 'RIGHT' && (!leftNb || n.id !== leftNb.id)) ||
                              immediateNeighbors[1] ||
                              null;
                            const renderNeighborCard = (nb, isRight) => {
                              if (!nb) {
                                return (
                                  <div
                                    className={`col-span-4 rounded-xl border border-dashed p-2.5 flex flex-col justify-center items-center text-center text-[11px] ${ui.cardAlt} ${ui.muted}`}
                                  >
                                    <span>{isRight ? 'Droite ➡️' : '⬅️ Gauche'}</span>
                                    <span className="font-bold mt-1">Bout de ligne</span>
                                  </div>
                                );
                              }
                              const occName = nb.occupants?.[0]?.name?.split(' ')[0] || 'Poste libre';
                              const isConfirmed = Boolean(nb.gpsLocked);
                              const isRadio = !isConfirmed && Boolean(nb.manualRadioLocked);
                              return (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedPostId(nb.id);
                                    setSelectedShotId(null);
                                    setActiveTab('CARTE');
                                    setCarteSubView('MAP');
                                  }}
                                  className={`col-span-4 rounded-xl border p-2.5 flex flex-col justify-between gap-1 ${
                                    isRight ? 'text-right items-end' : 'text-left items-start'
                                  } active:scale-[0.98] transition-all ${ui.cardAlt}`}
                                >
                                  <span className={`text-[11px] font-bold ${ui.muted}`}>
                                    {isRight ? 'Droite ➡️' : '⬅️ Gauche'}
                                  </span>
                                  <div className="text-xs font-black">Poste #{nb.number}</div>
                                  <div className={`text-sm font-black ${ui.textAccent} tabular-nums`}>{nb.distMeters} m</div>
                                  <div className="text-[11px] font-bold truncate max-w-full">{occName}</div>
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
                                      isConfirmed ? ui.badgeGreen : isRadio ? ui.badgeBlue : ui.badgeAmber
                                    }`}
                                  >
                                    {isConfirmed ? '✓ Confirmé' : isRadio ? '📻 Pointé' : '~ Carte chef'}
                                  </span>
                                </button>
                              );
                            };

                            const isPhaseFinished = traquePhase === 'FIN_RELEVE' || traquePhase === 'CLOTUREE';
                            return (
                              <div className="grid grid-cols-11 gap-1.5 items-stretch">
                                {renderNeighborCard(leftNb, false)}
                                <div
                                  className={`col-span-3 rounded-xl border-2 p-2 flex flex-col items-center justify-center text-center gap-1 ${ui.appBg} ${
                                    isPhaseFinished
                                      ? 'border-red-500'
                                      : isGenuinelyOpen
                                      ? 'border-[#FF5500]'
                                      : 'border-amber-400'
                                  }`}
                                >
                                  <span className={`text-[10px] font-black ${ui.muted}`}>🌲 Traque</span>
                                  <div className="w-9 h-9 rounded-full bg-[#FF5500] text-[#0B120E] border-2 border-white flex items-center justify-center font-black text-xs shadow">
                                    P{sessionInfo.postNumber}
                                  </div>
                                  {isPhaseFinished ? (
                                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-black leading-tight ${ui.badgeRed}`}>
                                      🛑 Fin de tir
                                    </span>
                                  ) : isGenuinelyOpen ? (
                                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-black leading-tight ${ui.badgeGreen}`}>
                                      ⬇ Secteur tir
                                    </span>
                                  ) : (
                                    <div className="flex flex-col items-center gap-0.5">
                                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-black leading-tight ${ui.badgeAmber}`}>
                                        🔒 Tir fermé
                                      </span>
                                      <span className={`text-[9px] font-bold ${ui.muted}`}>⬇ Futur secteur</span>
                                    </div>
                                  )}
                                </div>
                                {renderNeighborCard(rightNb, true)}
                              </div>
                            );
                          })()}

                          {/* CHEF DANGER PINS VISIBLE DIRECTLY ON POSTE SAFETY CARD */}
                          {nearbyDangerPois.length > 0 && (
                            <div className={`rounded-xl border p-2.5 space-y-1.5 ${ui.badgeRed}`}>
                              <div className="text-[11px] font-black flex items-center justify-between">
                                <span>⚠️ Dangers signalés</span>
                                <span>{nearbyDangerPois.length} repère(s)</span>
                              </div>
                              {nearbyDangerPois.map((dp) => (
                                <button
                                  key={dp.id}
                                  type="button"
                                  onClick={() => {
                                    setSelectedPoiId(dp.id);
                                    setSelectedShotId(null);
                                    setSelectedPostId(null);
                                    setActiveTab('CARTE');
                                    setCarteSubView('MAP');
                                  }}
                                  className="w-full text-left flex items-center justify-between gap-2 text-[11px] font-bold hover:underline"
                                >
                                  <span className="truncate">
                                    ⚠️ {dp.label} {dp.inConeRange ? '(⛔ ±18°)' : ''}
                                  </span>
                                  <span className="font-mono font-black shrink-0">
                                    {dp.distMeters} m • {dp.cardinal}
                                  </span>
                                </button>
                              ))}
                              <div className="text-[10px] font-semibold opacity-90">
                                Secteur ±18° tracé jusqu’à 300 m. Sur une route ou un chemin, vérifiez toute sa longueur.
                              </div>
                            </div>
                          )}

                          <div className="grid grid-cols-2 gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedPostId(myPostObj.id);
                                setSelectedShotId(null);
                                setActiveTab('CARTE');
                                setCarteSubView('MAP');
                              }}
                              className="min-h-[44px] py-2 px-2 rounded-xl bg-[#1F5E3B] hover:bg-[#277248] text-white font-black text-[11px] border border-white/30 flex items-center justify-center gap-1"
                            >
                              <span>🗺️</span>
                              <span>Angles &amp; dangers</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setAngleCheckAzimuth(computeOutwardAzimuthDeg(myPostObj, enceintePoints));
                                setAngleCheckCameraOpen(true);
                              }}
                              className={`min-h-[44px] py-2 px-2 rounded-xl border-2 font-black text-[11px] flex items-center justify-center gap-1 ${ui.cardAlt}`}
                            >
                              <span>📷</span>
                              <span>Repérer à la caméra</span>
                            </button>
                          </div>
                        </div>

                        {/* BLOCK 3 : DISCRETE ACCORDION FOR TECH-SAVVY HUNTERS ("EN FOUILLANT UN PEU") */}
                        <div className={`rounded-2xl border px-3 py-2 ${ui.card}`}>
                          <button
                            type="button"
                            onClick={() => setPosteTechOpen((v) => !v)}
                            className={`w-full min-h-[36px] flex items-center justify-between text-[11px] font-black ${ui.muted}`}
                          >
                            <span>ⓘ Détails GPS, azimuts &amp; batterie (Info expert)</span>
                            <span>{posteTechOpen ? '▴' : '▾'}</span>
                          </button>

                          {posteTechOpen && (
                            <div className="pt-2 mt-1.5 border-t border-stone-500/30 space-y-1.5 text-[11px]">
                              <div className="font-mono">
                                • GPS Poste : <strong>{postExactCoords.lat}° N, {postExactCoords.lng}° E</strong> (±{postGpsAccuracy} m)
                              </div>
                              <div className="font-mono">
                                • Écart point théorique du chef : <strong>{postGpsOffsetMeters} m</strong>
                              </div>
                              <div>
                                • Batterie :{' '}
                                <strong>
                                  {isMyPostGpsLocked ? 'Flux GPS coupé (0 % consommation continue)' : 'Acquisition ponctuelle en approche'}
                                </strong>
                              </div>
                              {immediateNeighbors.map((nb) => (
                                <div key={`tech-${nb.id}`} className="font-mono">
                                  • Poste #{nb.number} ({nb.side === 'LEFT' ? 'Gauche' : 'Droite'}) : Azimut{' '}
                                  <strong>
                                    {nb.bearing}° {nb.cardinal}
                                  </strong>{' '}
                                  • Limite 30° à <strong>{nb.boundaryAz}°</strong>
                                </div>
                              ))}
                              <div className="pt-1 flex justify-end">
                                <button
                                  type="button"
                                  onClick={() =>
                                    showToast(
                                      `📋 Coordonnées GPS du Poste #${sessionInfo.postNumber} (${postExactCoords.lat}° N, ${postExactCoords.lng}° E) copiées !`
                                    )
                                  }
                                  className={`px-2.5 py-1.5 rounded-lg border font-black text-[11px] ${ui.cardAlt}`}
                                >
                                  📋 Copier mes 2 GPS
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </>
                    ) : (
                      /* SUB-TAB 2 : 🐗 GIBIER & TIRS (PRESERVES 100% OF QUOTAS, DISCREET MODE, SHOTS & TRASH RESTORE!) */
                      <>
                        {/* LIVE HARVEST & BRACELETS TABLE */}
                        <div className={`rounded-2xl border p-3 space-y-2 ${ui.card}`}>
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                                {canSeeFullTally ? 'Gibier Autorisé & Bracelets' : 'Consignes de Tir par Espèce'}
                              </span>
                              <h3 className="text-xs font-black">
                                {canSeeFullTally
                                  ? `🦌 ${harvestTally.totalHarvested} prélevé${harvestTally.totalHarvested > 1 ? 's' : ''} • 💥 ${harvestTally.totalBulletsFired} balle${harvestTally.totalBulletsFired > 1 ? 's' : ''}`
                                  : '🔒 Mode discret actif (comptes réservés au Chef)'}
                              </h3>
                            </div>
                            <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-[#1F5E3B] text-white shrink-0">
                              {isOfflineZoneBlanche ? '⚠️ Hors réseau' : '● En direct'}
                            </span>
                          </div>

                          <div className="space-y-1.5">
                            {harvestTally.rows.map((r) => (
                              <div key={r.id} className={`px-2.5 py-2 rounded-xl border flex items-center justify-between gap-2 text-xs ${ui.cardAlt}`}>
                                <span className="font-black">
                                  {r.icon} {r.label}
                                </span>
                                {!canSeeFullTally ? (
                                  <span
                                    className={`px-2.5 py-1 rounded-full text-[11px] font-black shrink-0 ${
                                      r.isClosed
                                        ? 'bg-red-600 text-white'
                                        : r.isLastBracelet
                                        ? 'bg-amber-400 text-black'
                                        : 'bg-emerald-700 text-white'
                                    }`}
                                  >
                                    {r.isClosed
                                      ? r.isForbidden
                                        ? '⛔ INTERDIT'
                                        : '🔴 FERMÉE — NE PLUS TIRER'
                                      : r.isLastBracelet
                                      ? '🟠 DERNIER BRACELET'
                                      : '🟢 Tir ouvert'}
                                  </span>
                                ) : (
                                  <div className="flex items-center gap-1.5 text-[11px] font-black flex-wrap justify-end">
                                    <span className={ui.textGreen}>{r.harvested} prélevé(s)</span>
                                    {r.woundedInSearch > 0 && (
                                      <span className={ui.textRed}>
                                        🩸 {r.woundedInSearch} {BLOOD_ORG_LABEL}
                                      </span>
                                    )}
                                    <span
                                      className={`px-2 py-0.5 rounded-full ${
                                        r.isClosed
                                          ? 'bg-red-600 text-white'
                                          : r.isLastBracelet
                                          ? 'bg-amber-400 text-black'
                                          : ui.badgeAmber
                                      }`}
                                    >
                                      {r.unlimited ? '∞' : r.isForbidden ? 'INTERDIT (0)' : r.isClosed ? 'FERMÉ (0)' : `Reste ${r.remaining}/${r.quota}`}
                                    </span>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* DECLARED SHOTS WITH RIGHT-TO-ERROR EDIT / CANCEL & RESTORE TRASH */}
                        <div className={`rounded-2xl border p-3 flex-1 flex flex-col justify-between ${ui.card}`}>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-black uppercase">
                                {canSeeFullTally || traquePhase === 'FIN_RELEVE'
                                  ? `Tirs de la battue (${visibleActiveShots.length})`
                                  : `Vos tirs déclarés (${visibleActiveShots.length})`}
                              </span>
                            </div>
                            {visibleActiveShots.length === 0 ? (
                              <div className={`p-3 rounded-xl border border-dashed text-center text-xs ${ui.cardAlt} ${ui.muted}`}>
                                Aucun tir enregistré pour l&apos;instant. Utilisez le gros bouton orange <strong>« + TIR »</strong> en bas de l&apos;écran si vous venez de tirer.
                              </div>
                            ) : (
                              visibleActiveShots.map((shot) => {
                                const vis = getShotVisualMeta(shot);
                                const sp = getSpeciesMeta(shot.species);
                                const bc = shot.bulletsCount || 1;
                                return (
                                  <div
                                    key={shot.id}
                                    className={`p-2 rounded-xl border flex items-center justify-between gap-2 ${ui.cardAlt}`}
                                  >
                                    <div
                                      onClick={() => {
                                        setSelectedShotId(shot.id);
                                        setActiveTab('CARTE');
                                        setCarteSubView('MAP');
                                      }}
                                      className="cursor-pointer flex-1 min-w-0 space-y-1"
                                    >
                                      <div className="flex items-center gap-1.5 min-w-0">
                                        <span className="font-black text-xs truncate">
                                          {sp.icon} Poste #{shot.postNumber} • {sp.label}
                                        </span>
                                        <span className={`text-[11px] font-black px-1.5 py-0.5 rounded shrink-0 ${ui.chipNeutral}`}>
                                          {formatShotDistance(shot)} • {bc}b
                                        </span>
                                      </div>
                                      <span
                                        className="inline-block text-[11px] font-black px-2 py-0.5 rounded text-white leading-tight"
                                        style={{ backgroundColor: vis.color }}
                                      >
                                        {vis.label}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-1 shrink-0">
                                      <button
                                        onClick={() => setBloodDogSheetShotId(shot.id)}
                                        className={`px-2 min-h-[38px] rounded-lg border text-[11px] font-black ${ui.card}`}
                                        title="Fiche Conducteur de Chien de Sang (UNUCR)"
                                      >
                                        🩸 Fiche
                                      </button>
                                      <button
                                        onClick={() => openEditShot(shot)}
                                        className={`min-w-[38px] min-h-[38px] rounded-lg border text-xs font-black ${ui.card}`}
                                        title="Modifier ce tir"
                                      >
                                        ✏️
                                      </button>
                                      <button
                                        onClick={() => cancelShotRightToError(shot.id)}
                                        className={`min-w-[38px] min-h-[38px] rounded-lg border text-xs font-black ${
                                          isDark ? 'text-red-400' : 'text-red-700'
                                        } ${ui.card}`}
                                        title="Annuler ce tir (Erreur de saisie)"
                                      >
                                        🗑️
                                      </button>
                                    </div>
                                  </div>
                                );
                              })
                            )}
                          </div>

                          {shots.some((s) => s.archived) && (
                            <div className="pt-2 mt-2 border-t border-dashed border-stone-500/40">
                              <button
                                onClick={() => setShowArchivedTrash(!showArchivedTrash)}
                                className={`text-[11px] font-black ${ui.textAccent} underline py-1`}
                              >
                                🗑️ Tirs annulés ({shots.filter((s) => s.archived).length}) — Restaurer
                              </button>
                              {showArchivedTrash && (
                                <div className="mt-1.5 space-y-1">
                                  {shots
                                    .filter((s) => s.archived)
                                    .map((s) => (
                                      <div key={s.id} className={`flex items-center justify-between text-[11px] p-2 rounded-xl border ${ui.cardAlt}`}>
                                        <span>
                                          Poste #{s.postNumber} • {getSpeciesMeta(s.species).label} ({s.bulletsCount || 1} balle{(s.bulletsCount || 1) > 1 ? 's' : ''})
                                        </span>
                                        <button
                                          onClick={() => restoreArchivedShot(s.id)}
                                          className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-black text-[11px]"
                                        >
                                          ↩️ Restaurer
                                        </button>
                                      </div>
                                    ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                )
              )}

              {/* =============================================================
                  TAB 2 : CARTE TACTIQUE (PROGRESSIVE DISCLOSURE + FROZEN ANSCHUSS UNUCR + GPS POST PILL)
              ============================================================= */}
              {activeTab === 'CARTE' && (
                <div className="flex-1 flex flex-col overflow-hidden relative">
                  {/* UNIFIED TOP BAR (VISIBLE IN ALL HUNT PHASES FROM MISE_EN_PLACE+) */}
                  <div className={`px-2.5 py-1.5 border-b space-y-1.5 z-10 ${ui.subHeaderBg}`}>
                    <div className={`grid grid-cols-3 p-0.5 rounded-full border ${ui.card}`}>
                      <button
                        onClick={() => setCarteSubView('MAP')}
                        className={`py-1.5 rounded-full font-black text-[11px] ${
                          carteSubView === 'MAP' ? 'bg-[#1F5E3B] text-white' : ui.muted
                        }`}
                      >
                        🗺️ Carte
                      </button>
                      <button
                        onClick={() => setCarteSubView('SHOTS_LIST')}
                        className={`py-1.5 rounded-full font-black text-[11px] ${
                          carteSubView === 'SHOTS_LIST' ? 'bg-[#1F5E3B] text-white' : ui.muted
                        }`}
                      >
                        🎯 Tirs ({filteredMapShots.length})
                      </button>
                      <button
                        onClick={() => setCarteSubView('POSTS_PINS_LIST')}
                        className={`py-1.5 rounded-full font-black text-[11px] ${
                          carteSubView === 'POSTS_PINS_LIST' ? 'bg-[#1F5E3B] text-white' : ui.muted
                        }`}
                      >
                        📍 Postes
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-1 overflow-x-auto">
                      <div className="flex items-center gap-1">
                        {[
                          { id: 'ALL', label: `Tous (${visibleActiveShots.length})` },
                          { id: 'BLESSES', label: '🩸 Blessés' },
                          { id: 'A_VERIFIER', label: 'À vérifier' },
                          { id: 'RECUPERE', label: '✓ Récupérés' },
                        ].map((f) => (
                          <button
                            key={f.id}
                            onClick={() => setMapFilter(f.id)}
                            className={`px-2.5 py-1 rounded-lg font-black text-[11px] border shrink-0 ${
                              mapFilter === f.id ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>

                      {/* DRIVE FILTER PILLS (B#1 / B#2 / TOUTES) */}
                      {traquesHistory.length > 1 && (
                        <div className="flex items-center gap-1 shrink-0">
                          {traquesHistory.map((tr) => (
                            <button
                              key={tr.number}
                              onClick={() => setViewedTraqueFilter(tr.number)}
                              className={`px-2.5 py-1 rounded-lg font-black text-[11px] border ${
                                viewedTraqueFilter === tr.number ? 'bg-[#1F5E3B] text-white border-white' : ui.cardAlt
                              }`}
                            >
                              B#{tr.number}
                            </button>
                          ))}
                          <button
                            onClick={() => setViewedTraqueFilter('ALL')}
                            className={`px-2.5 py-1 rounded-lg font-black text-[11px] border ${
                              viewedTraqueFilter === 'ALL' ? 'bg-[#1F5E3B] text-white border-white' : ui.cardAlt
                            }`}
                          >
                            Toutes
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => {
                          setCarteSubView('MAP');
                          setIsPlacingMapPin((v) => !v);
                        }}
                        className={`px-2.5 py-1 rounded-lg font-black text-[11px] border shrink-0 ${
                          isPlacingMapPin ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                        }`}
                      >
                        {isPlacingMapPin ? '📍 Toucher carte...' : '📍 + Repère'}
                      </button>
                    </div>
                  </div>

                  {/* SUBVIEW : SHOTS LIST */}
                  {carteSubView === 'SHOTS_LIST' && (
                    <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
                      {filteredMapShots.length === 0 ? (
                        <div className={`p-5 rounded-2xl border border-dashed text-center space-y-2 ${ui.card}`}>
                          <div className="text-2xl">🎯</div>
                          <div className="text-xs font-black">Aucun tir pour ce filtre</div>
                          <div className={`text-[11px] ${ui.muted}`}>
                            Modifiez les filtres ci-dessus ou déclarez un tir via le bouton orange « + TIR ».
                          </div>
                        </div>
                      ) : (
                        filteredMapShots.map((shot) => {
                          const vis = getShotVisualMeta(shot);
                          const sp = getSpeciesMeta(shot.species);
                          const isWounded = shot.currentStatus === 'RECHERCHE_SANG' || shot.initialOutcome === 'BLESSE';
                          const bc = shot.bulletsCount || 1;
                          const canModifyShot =
                            isFullChef ||
                            shot.hunterName === sessionInfo.hunterName ||
                            String(shot.postNumber) === String(sessionInfo.postNumber);
                          return (
                            <div key={shot.id} className={`rounded-2xl border-2 p-3 space-y-2 ${ui.card}`} style={{ borderColor: vis.color }}>
                              <div className="flex items-center justify-between gap-2">
                                <span className="px-2 py-0.5 rounded text-[11px] font-black text-white" style={{ backgroundColor: vis.color }}>
                                  {vis.label} • Poste #{shot.postNumber}
                                </span>
                                <span className={`text-xs font-black ${ui.textAmber}`}>
                                  📏 {formatShotDistance(shot)} • 💥 {bc} balle{bc > 1 ? 's' : ''}
                                </span>
                              </div>
                              <div className="text-sm font-black">
                                {sp.icon} {sp.label} ({shot.hunterName} • {shot.timestamp})
                              </div>
                              {shot.notes && <div className={`text-xs italic ${ui.muted}`}>« {shot.notes} »</div>}
                              {isWounded && (
                                <div className={`p-2 rounded-xl text-[11px] font-black ${ui.badgeRed}`}>
                                  ⛔ ANSCHUSS GELÉ ({BLOOD_ORG_LABEL}) — NE PAS PIÉTINER NI LÂCHER LES CHIENS
                                </div>
                              )}
                              <div className={`grid ${canModifyShot ? 'grid-cols-3' : 'grid-cols-2'} gap-1.5`}>
                                <button
                                  onClick={() => {
                                    setSelectedShotId(shot.id);
                                    setCarteSubView('MAP');
                                  }}
                                  className="min-h-[42px] py-2 rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-[11px]"
                                >
                                  Voir Carte →
                                </button>
                                <button
                                  onClick={() => setBloodDogSheetShotId(shot.id)}
                                  className="min-h-[42px] py-2 rounded-xl bg-red-600 text-white font-black text-[11px]"
                                >
                                  🩸 Fiche {BLOOD_ORG_LABEL}
                                </button>
                                {canModifyShot && (
                                  <button
                                    onClick={() => openEditShot(shot)}
                                    className={`min-h-[42px] py-2 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                                  >
                                    ✏️ Modifier
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  )}

                  {/* SUBVIEW : POSTS & PINS LIST */}
                  {carteSubView === 'POSTS_PINS_LIST' && (
                    <div className="flex-1 overflow-y-auto p-3 space-y-3">
                      {posts.length === 0 && visiblePois.length === 0 ? (
                        <div className={`p-5 rounded-2xl border border-dashed text-center space-y-2 ${ui.card}`}>
                          <div className="text-2xl">📍</div>
                          <div className="text-xs font-black">Aucun poste ni repère configuré</div>
                          <div className={`text-[11px] ${ui.muted}`}>
                            Les postes et repères définis pour cette battue apparaîtront ici.
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="space-y-1.5">
                            <div className={`text-[11px] font-black uppercase ${ui.textAmber}`}>
                              🎯 Postes de tir ({posts.length})
                            </div>
                            {posts.map((p) => {
                              const line = huntLines.find((l) => l.id === p.lineId);
                              const ready = isPostReady(p);
                              return (
                                <div key={p.id} className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 ${ui.card}`}>
                                  <div className="min-w-0">
                                    <div className="text-xs font-black flex items-center gap-1.5 flex-wrap">
                                      <span>
                                        🎯 Poste #{p.number} {p.number === sessionInfo.postNumber ? '(Vous)' : ''}
                                      </span>
                                      <span
                                        className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                                          p.gpsLocked
                                            ? ui.badgeGreen
                                            : p.manualRadioLocked
                                            ? ui.badgeBlue
                                            : ready
                                            ? ui.badgeGreen
                                            : p.occupants.length > 0
                                            ? ui.badgeAmber
                                            : ui.chipNeutral
                                        }`}
                                      >
                                        {p.gpsLocked
                                          ? '🟢 Confirmé'
                                          : p.manualRadioLocked
                                          ? '📻 Radio'
                                          : p.occupants.length > 0
                                          ? '🟠 En approche'
                                          : '⚪ Libre'}
                                      </span>
                                    </div>
                                    <div className={`text-[11px] mt-0.5 ${ui.muted}`}>
                                      {line ? `${line.icon} ${line.name} • ` : ''}
                                      {p.occupants.map((o) => o.name).join(' + ') || 'Aucun chasseur'}
                                      {p.note ? ` • ${p.note}` : ''}
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setSelectedShotId(null);
                                      setSelectedPoiId(null);
                                      setSelectedPostId(p.id);
                                      setCarteSubView('MAP');
                                    }}
                                    className={`px-3 min-h-[40px] rounded-xl border font-black text-[11px] shrink-0 ${ui.cardAlt}`}
                                  >
                                    Carte →
                                  </button>
                                </div>
                              );
                            })}
                          </div>

                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className={`text-[11px] font-black uppercase ${ui.textAmber}`}>
                                📍 Repères terrain ({visiblePois.length})
                              </span>
                              <button
                                type="button"
                                onClick={() => openAddPinModal(null)}
                                className="px-2.5 py-1 rounded-lg bg-[#FF5500] text-[#0B120E] font-black text-[11px]"
                              >
                                + Ajouter
                              </button>
                            </div>
                            {visiblePois.length === 0 ? (
                              <div className={`p-3 rounded-xl border border-dashed text-[11px] ${ui.cardAlt} ${ui.muted}`}>
                                Aucun repère particulier placé (parking, point d’eau, danger, coulée…).
                              </div>
                            ) : (
                              visiblePois.map((poi) => {
                                const cat = POI_CATEGORIES.find((c) => c.id === poi.categoryId) || POI_CATEGORIES[0];
                                const isPersonal = poi.visibility === 'PERSONAL';
                                const isPending = poi.visibility === 'SHARED' && poi.validationStatus === 'PENDING';
                                return (
                                  <div key={poi.id} className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 ${ui.card}`}>
                                    <div className="min-w-0">
                                      <div className="text-xs font-black flex items-center gap-1.5 flex-wrap">
                                        <span>
                                          {cat.icon} {poi.label}
                                        </span>
                                        <span
                                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                                            isPersonal
                                              ? ui.badgeBlue
                                              : isPending
                                              ? ui.badgeAmber
                                              : poi.categoryId === 'DANGER'
                                              ? ui.badgeRed
                                              : ui.badgeGreen
                                          }`}
                                        >
                                          {isPersonal ? '🔒 Perso' : isPending ? '⏳ À valider' : '✓ Partagé'}
                                        </span>
                                      </div>
                                      <div className={`text-[11px] ${ui.muted}`}>{poi.notes || cat.label}</div>
                                    </div>
                                    <button
                                      onClick={() => {
                                        setSelectedShotId(null);
                                        setSelectedPostId(null);
                                        setSelectedPoiId(poi.id);
                                        setCarteSubView('MAP');
                                      }}
                                      className={`px-3 min-h-[40px] rounded-xl border font-black text-[11px] shrink-0 ${ui.cardAlt}`}
                                    >
                                      Carte →
                                    </button>
                                  </div>
                                );
                              })
                            )}
                          </div>

                          <div className="space-y-1.5">
                            <div className={`text-[11px] font-black uppercase ${ui.textAmber}`}>
                              🐕 Rabatteurs en battue ({beatersWithSafety.length})
                            </div>
                            {beatersWithSafety.map((rab) => {
                              const normHead = ((rab.heading || 0) % 360 + 360) % 360;
                              const cardinal = getCardinal(normHead);
                              const staleMinutes = Math.max(1, Math.round((rab.lastSeenSec || 120) / 60));
                              return (
                                <div key={rab.id} className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 ${ui.card}`}>
                                  <div className="min-w-0">
                                    <div className="text-xs font-black flex items-center gap-1.5 flex-wrap">
                                      <span>🐕 Rabatteur {rab.name}</span>
                                      <span
                                        className={`px-2 py-0.5 rounded-full text-[11px] font-black ${
                                          rab.isStale ? ui.badgeAmber : rab.isVeryClose ? ui.badgeRed : ui.badgeBlue
                                        }`}
                                      >
                                        {rab.isStale
                                          ? `⌛ ${staleMinutes} min`
                                          : `🧭 Cap ${normHead}° (${cardinal})`}
                                      </span>
                                    </div>
                                    <div className={`text-[11px] mt-0.5 ${ui.muted}`}>
                                      {rab.dogs} • {rab.distMeters} m de votre poste
                                      {rab.isStale ? ' • Signal > 90s — Direction inconnue' : ''}
                                    </div>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setSelectedShotId(null);
                                      setSelectedPostId(null);
                                      setSelectedPoiId(null);
                                      setCarteSubView('MAP');
                                      showToast(
                                        rab.isStale
                                          ? `⌛ Rabatteur ${rab.name} (${rab.dogs}) • Dernière position reçue il y a ${staleMinutes} min — Direction inconnue`
                                          : `🐕 Rabatteur ${rab.name} (${rab.dogs}) • ${rab.distMeters} m de votre poste • Direction ${normHead}° (${cardinal})`
                                      );
                                    }}
                                    className={`px-3 min-h-[40px] rounded-xl border font-black text-[11px] shrink-0 ${ui.cardAlt}`}
                                  >
                                    Carte →
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {/* SUBVIEW : INTERACTIVE TACTICAL MAP */}
                  {carteSubView === 'MAP' && (
                    <div className="flex-1 flex flex-col overflow-hidden min-h-0">
                    <div
                      className={
                        tacticalMapFullscreen
                          ? 'absolute inset-0 z-40 overflow-hidden touch-none select-none bg-[#101D15]'
                          : 'relative flex-1 min-h-0 overflow-hidden touch-none select-none'
                      }
                      onWheel={(e) => {
                        e.preventDefault();
                        setMapZoom((z) => clampZoom(z + (e.deltaY < 0 ? 0.22 : -0.22)));
                      }}
                      onMouseDown={handleMapPointerDown}
                      onMouseMove={handleMapPointerMove}
                      onMouseUp={handleMapPointerUp}
                      onMouseLeave={handleMapPointerUp}
                      onTouchStart={handleMapPointerDown}
                      onTouchMove={handleMapPointerMove}
                      onTouchEnd={handleMapPointerUp}
                    >
                      {/* FLOATING QUICK-ACTION PILL : HIDE POST LOCK PILL FOR RABATTEURS */}
                      {simRole === 'RABATTEUR' ? (
                        !beaterGpsActive && (
                          <div className="absolute bottom-3 left-3 right-3 z-30 bg-[#121E18]/95 border-2 border-amber-400 text-white px-3 py-2 rounded-2xl shadow-2xl flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-[11px] font-black text-amber-300 truncate">
                                ⏸️ Diffusion GPS traque en pause
                              </div>
                              <div className="text-[11px] text-neutral-300">
                                Réactivez pour rester visible des postés et du Chef
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setBeaterGpsActive(true);
                                showToast('📡 Diffusion GPS reprise vers les postés et le Chef.');
                              }}
                              className="px-3 min-h-[42px] rounded-full bg-[#FF5500] text-[#0B120E] font-black text-[11px] border border-white shrink-0 active:scale-95"
                            >
                              📡 Reprendre GPS
                            </button>
                          </div>
                        )
                      ) : !isMyPostGpsLocked ? (
                        <div className="absolute bottom-3 left-3 right-3 z-30 bg-[#121E18]/95 border-2 border-[#FF5500] text-white px-3 py-2 rounded-2xl shadow-2xl flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="text-[11px] font-black text-amber-300 truncate">
                              🟠 Poste #{sessionInfo.postNumber} non confirmé (Écart : {postGpsOffsetMeters} m)
                            </div>
                            <div className="text-[11px] text-neutral-300">
                              Confirmez votre arrivée sur place
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              triggerPostGpsSync(false);
                            }}
                            className="px-3 min-h-[42px] rounded-full bg-[#FF5500] text-[#0B120E] font-black text-[11px] border border-white shrink-0 active:scale-95"
                          >
                            {postGpsSyncState === 'CALIBRATING' ? '📡 Relevé...' : '🎯 Je suis au poste'}
                          </button>
                        </div>
                      ) : null}

                      {/* TOP-LEFT SIMPLIFIED OVERLAY (VUE PILL + SCALE BAR + PROXIMITY / MIXED LINE ALERT) */}
                      <div className="absolute left-2.5 top-2.5 right-16 z-20 flex flex-col items-start gap-1.5 pointer-events-none">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const nextZoom =
                                tacticalZoomInt <= 10 ? 0.8 : tacticalZoomInt === 12 ? 1.0 : tacticalZoomInt < 18 ? 2.1 : 0.55;
                              setMapZoom(nextZoom);
                            }}
                            className="px-3 min-h-[34px] rounded-xl bg-black/85 text-white border border-white/25 shadow-lg text-[11px] font-black pointer-events-auto flex items-center gap-1.5"
                            title="Toucher pour changer le niveau de vue (ou pincer la carte)"
                          >
                            <span>
                              🔍 Vue :{' '}
                              {tacticalZoomInt <= 10
                                ? 'Massif'
                                : tacticalZoomInt === 12
                                ? 'Enceinte'
                                : tacticalZoomInt < 18
                                ? 'Battue'
                                : 'Poste'}
                            </span>
                            <span className="text-neutral-400">↻</span>
                          </button>

                          <div className="bg-black/85 text-white px-2.5 py-1 rounded-xl border border-white/20 text-[11px] font-mono font-black flex items-center gap-2">
                            <div className="flex flex-col items-center">
                              <span>{dynamicScaleBar.label}</span>
                              <div className="h-1.5 border-x-2 border-b-2 border-white mt-0.5" style={{ width: `${dynamicScaleBar.widthPx}px` }} />
                            </div>
                          </div>
                        </div>

                        {isPlacingMapPin && (
                          <div className="bg-[#FF5500] text-[#0B120E] border-2 border-white px-2.5 py-1.5 rounded-xl text-[11px] font-black shadow-xl flex items-center gap-2 pointer-events-auto">
                            <span>📍 Touchez un point sur la carte</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openAddPinModal(null);
                              }}
                              className="px-2 py-1 rounded-lg bg-black/35 border border-white/50 text-[10px] font-black shrink-0"
                            >
                              🎯 Ma position GPS
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsPlacingMapPin(false);
                              }}
                              className="px-1.5 py-0.5 rounded-lg bg-black/35 text-[10px] font-black shrink-0"
                              aria-label="Annuler la pose de repère"
                            >
                              ✕
                            </button>
                          </div>
                        )}

                        {nearbyBeaterAlert && (
                          <div className="bg-red-600 text-white border-2 border-white px-2.5 py-1 rounded-xl text-[11px] font-black shadow-xl">
                            ⚠️ RABATTEUR PROCHE : {nearbyBeaterAlert.name.split(' ')[0]} à {nearbyBeaterAlert.distMeters} m — NE PAS TIRER VERS LUI
                          </div>
                        )}

                        {huntLines.some((l) => l.shootingOpen) && huntLines.some((l) => !l.shootingOpen) && (
                          <div className="bg-amber-950/90 text-amber-200 border border-amber-400/70 px-2.5 py-1 rounded-xl text-[11px] font-black">
                            🎺 Tir ouvert {huntLines.filter((l) => l.shootingOpen).map((l) => l.name).join(', ')} • ⚠️{' '}
                            {huntLines.filter((l) => !l.shootingOpen).map((l) => `${l.icon} ${l.name}`).join(', ')} en mise en place
                          </div>
                        )}

                        {isOfflineZoneBlanche && mapsDownloaded && tacticalZoomInt > 18 && (
                          <div className="bg-amber-950/90 text-amber-200 border border-amber-400/60 px-2.5 py-0.5 rounded-lg text-[11px] font-black">
                            🔍 Agrandissement max (carte nette conservée)
                          </div>
                        )}
                      </div>

                      {/* TOP-RIGHT FLOATING RAIL : STRICTLY 3 LARGE GLOVE-FRIENDLY BUTTONS (48 DP) */}
                      <div className="absolute right-2.5 top-2.5 z-20 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLayersSheetOpen(true);
                          }}
                          className={`w-12 h-12 rounded-2xl border-2 flex flex-col items-center justify-center shadow-lg relative ${
                            mapStyle === 'SAT' || showCadastreOverlay || mapShotDensityMode !== 'AUTO'
                              ? 'bg-[#1F5E3B] text-white border-emerald-300'
                              : ui.card
                          }`}
                          title="Couches carte, Tirs, Angles 30° & Recentrer"
                          aria-label="Couches et affichages carte"
                        >
                          <IconLayersStack />
                          {(mapStyle === 'SAT' || showCadastreOverlay || mapShotDensityMode !== 'AUTO') && (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF5500]" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            const next = mapCompassMode === 'NORTH_UP' ? 'HEADING_UP' : 'NORTH_UP';
                            setMapCompassMode(next);
                            showToast(next === 'HEADING_UP' ? '🧭 Carte orientée Cap suivi' : '🧭 Carte orientée Nord en haut');
                          }}
                          className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center shadow-lg ${
                            mapCompassMode === 'HEADING_UP' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                          }`}
                          title={
                            mapCompassMode === 'NORTH_UP'
                              ? 'Orientation : Nord en haut (appuyer pour Cap suivi)'
                              : 'Orientation : Cap suivi (appuyer pour Nord)'
                          }
                          aria-label="Orientation boussole"
                        >
                          <IconCompassNeedle headingUp={mapCompassMode === 'HEADING_UP'} />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setTacticalMapFullscreen((v) => !v);
                          }}
                          className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center shadow-lg ${
                            tacticalMapFullscreen ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                          }`}
                          title={tacticalMapFullscreen ? 'Quitter plein écran' : 'Carte plein écran'}
                          aria-label="Plein écran carte"
                        >
                          <IconFullscreen active={tacticalMapFullscreen} />
                        </button>
                      </div>

                      {/* SVG TACTICAL MAP */}
                      <div
                        className="w-full h-full transition-transform duration-100 ease-out origin-center"
                        style={{
                          transform: `translate(${mapPan.x}px, ${mapPan.y}px) scale(${mapZoom}) rotate(${
                            mapCompassMode === 'HEADING_UP' ? -28 : 0
                          }deg)`,
                        }}
                      >
                        <svg
                          ref={tacticalSvgRef}
                          viewBox="190 150 820 760"
                          onClick={(e) => {
                            if (dragMovedRef.current) return;
                            if (isPlacingMapPin) {
                              let svgX = 600;
                              let svgY = 780;
                              if (tacticalSvgRef.current) {
                                const rect = tacticalSvgRef.current.getBoundingClientRect();
                                if (rect.width > 0 && rect.height > 0) {
                                  svgX = 190 + ((e.clientX - rect.left) / rect.width) * 820;
                                  svgY = 150 + ((e.clientY - rect.top) / rect.height) * 760;
                                }
                              }
                              openAddPinModal({ x: Math.round(svgX), y: Math.round(svgY) });
                              return;
                            }
                            setSelectedShotId(null);
                            setSelectedPostId(null);
                            setSelectedPoiId(null);
                          }}
                          className={`w-full h-full select-none overflow-visible ${
                            isPlacingMapPin ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'
                          }`}
                          preserveAspectRatio="xMidYMid slice"
                        >
                          <UniformMapSvgBackdrop
                            mode={mapStyle}
                            showOnf={tacticalZoomInt >= 14 && showOnfOverlay}
                            showCadastre={tacticalZoomInt >= 14 && showCadastreOverlay}
                          />

                          {/* ENCLOSURE DOUBLE CONTRASTING CASING + DASHED BORDER */}
                          <polygon
                            points={enceintePoints.map((pt) => `${pt.x},${pt.y}`).join(' ')}
                            fill={mapStyle === 'TOPO' ? '#CFE1B9' : '#152A1D'}
                            fillOpacity="0.45"
                            stroke="#0B120E"
                            strokeWidth="7.5"
                            strokeLinejoin="round"
                          />
                          <polygon
                            points={enceintePoints.map((pt) => `${pt.x},${pt.y}`).join(' ')}
                            fill="none"
                            stroke="#FF5500"
                            strokeWidth="3.5"
                            strokeDasharray="12 8"
                            strokeLinejoin="round"
                          />
                          {tacticalZoomInt >= 15 && (
                            <text
                              x="600"
                              y="515"
                              textAnchor="middle"
                              fill={mapStyle === 'SAT' ? '#94A3B8' : '#334155'}
                              fontSize="12"
                              fontWeight="900"
                              opacity="0.5"
                              transform={mapCompassMode === 'HEADING_UP' ? 'rotate(28 600 515)' : undefined}
                            >
                              {shootingDirectionRule === 'BOTH'
                                ? '🐕 ENCEINTE • TIR INTÉRIEUR / EXTÉRIEUR (SELON CONSIGNES)'
                                : "🐕 ENCEINTE • TIR VERS L'EXTÉRIEUR"}
                            </text>
                          )}

                          {/* +300M CALIBRATED BBOX HIGHLIGHT AT Z12 */}
                          {tacticalZoomInt === 12 && (
                            <g>
                              <rect
                                x="255"
                                y="235"
                                width="690"
                                height="555"
                                rx="18"
                                fill="none"
                                stroke="#38BDF8"
                                strokeWidth="3.5"
                                strokeDasharray="10 6"
                              />
                              <g transform={mapCompassMode === 'HEADING_UP' ? 'rotate(28 348 257)' : undefined}>
                                <rect x="270" y="246" width="156" height="22" rx="6" fill="#0369A1" />
                                <text x="348" y="261" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="900">
                                  Marge sécurité +300 m
                                </text>
                              </g>
                            </g>
                          )}

                          {/* SHOTS — ADAPTIVE AUTO / SECURITY-ONLY / ALL MODES + INTER-DRIVE FROZEN ANSCHUSS */}
                          {displayedCanvasShots.map((shot) => {
                            const post = posts.find((p) => p.id === shot.postId) || posts[0];
                            const orig = shot.originCoords || { x: post.x, y: post.y };
                            const coneLen = metersToSvgLength(shot.distanceMeters, shot.distanceBucket);
                            const vis = getShotVisualMeta(shot);
                            const effAz = shot.shotAzimuth + (shot.manualOffset || 0);
                            const halfSpread = tacticalZoomInt < 14 ? 10 : 13;
                            const p1 = polarToCartesian(orig.x, orig.y, coneLen, effAz - halfSpread);
                            const p2 = polarToCartesian(orig.x, orig.y, coneLen, effAz + halfSpread);
                            const impactPt = shot.exactAnschuss || polarToCartesian(orig.x, orig.y, coneLen * 0.78, effAz);
                            const flightPt =
                              shot.flightAzimuth !== null
                                ? polarToCartesian(impactPt.x, impactPt.y, 48, shot.flightAzimuth + (shot.manualFlightOffset || 0))
                                : null;
                            const isFrozenAnschuss = shot.currentStatus === 'RECHERCHE_SANG' || shot.initialOutcome === 'BLESSE';

                            return (
                              <g
                                key={shot.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedPostId(null);
                                  setSelectedPoiId(null);
                                  setSelectedShotId(shot.id);
                                }}
                                className="cursor-pointer"
                              >
                                <polygon
                                  points={`${orig.x},${orig.y} ${p1.x},${p1.y} ${p2.x},${p2.y}`}
                                  fill={vis.color}
                                  fillOpacity={selectedShotId === shot.id ? '0.55' : tacticalZoomInt < 14 ? '0.28' : '0.35'}
                                  stroke={vis.color}
                                  strokeWidth={selectedShotId === shot.id ? '2.8' : '1.7'}
                                />
                                {flightPt && (
                                  <line
                                    x1={impactPt.x}
                                    y1={impactPt.y}
                                    x2={flightPt.x}
                                    y2={flightPt.y}
                                    stroke={vis.color}
                                    strokeWidth={tacticalZoomInt < 14 ? '2' : '2.5'}
                                    strokeDasharray="4 3"
                                  />
                                )}

                                {/* RED FROZEN ANSCHUSS PROTECTION PERIMETER */}
                                {isFrozenAnschuss && (
                                  <g>
                                    <circle
                                      cx={impactPt.x}
                                      cy={impactPt.y}
                                      r={tacticalZoomInt < 14 ? '16' : '24'}
                                      fill="#EF4444"
                                      fillOpacity="0.22"
                                      stroke="#EF4444"
                                      strokeWidth="2"
                                      strokeDasharray="4 3"
                                    />
                                    {tacticalZoomInt >= 15 && (
                                      <g transform={mapCompassMode === 'HEADING_UP' ? `rotate(28 ${impactPt.x} ${impactPt.y - 25})` : undefined}>
                                        <rect x={impactPt.x - 48} y={impactPt.y - 32} width="96" height="14" rx="4" fill="#DC2626" />
                                        <text x={impactPt.x} y={impactPt.y - 22.5} textAnchor="middle" fill="#FFF" fontSize="7.5" fontWeight="900">
                                          ⛔ ANSCHUSS GELÉ {BLOOD_ORG_LABEL}
                                        </text>
                                      </g>
                                    )}
                                  </g>
                                )}

                                <circle cx={impactPt.x} cy={impactPt.y} r={tacticalZoomInt < 14 ? '6' : '7'} fill={vis.color} stroke="#FFF" strokeWidth="2" />
                              </g>
                            );
                          })}

                          {/* OFFICIAL, SHARED & PERSONAL PINS (POIS) — VISIBLE & CLICKABLE AT ALL ZOOM LEVELS */}
                          {visiblePois.map((poi) => {
                            const cat = POI_CATEGORIES.find((c) => c.id === poi.categoryId) || POI_CATEGORIES[0];
                            const poiRadius = tacticalZoomInt <= 10 ? 13 : 12;
                            const isPersonal = poi.visibility === 'PERSONAL';
                            const isPending = poi.visibility === 'SHARED' && poi.validationStatus === 'PENDING';
                            const isDanger = poi.categoryId === 'DANGER';
                            const fillCol = isDanger ? '#DC2626' : isPersonal ? '#0284C7' : '#F59E0B';
                            return (
                              <g
                                key={poi.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedShotId(null);
                                  setSelectedPostId(null);
                                  setSelectedPoiId(poi.id);
                                }}
                                transform={mapCompassMode === 'HEADING_UP' ? `rotate(28 ${poi.x} ${poi.y})` : undefined}
                                className="cursor-pointer"
                              >
                                <circle
                                  cx={poi.x}
                                  cy={poi.y}
                                  r={poiRadius}
                                  fill={fillCol}
                                  stroke={isPending ? '#FDE047' : '#FFF'}
                                  strokeWidth="2"
                                  strokeDasharray={isPending ? '3 2' : undefined}
                                />
                                <text x={poi.x} y={poi.y + 4} textAnchor="middle" fontSize="11">
                                  {cat.icon}
                                </text>
                                {(tacticalZoomInt >= 18 || isDanger || isPersonal || isPending) && (
                                  <text
                                    x={poi.x}
                                    y={poi.y + 22}
                                    textAnchor="middle"
                                    fill={isDanger ? '#FCA5A5' : mapStyle === 'SAT' ? '#FDE68A' : '#1E293B'}
                                    fontSize="8"
                                    fontWeight="900"
                                  >
                                    {isPersonal ? `🔒 ${poi.label}` : isPending ? `⏳ ${poi.label}` : poi.label}
                                  </text>
                                )}
                              </g>
                            );
                          })}

                          {/* POSTS — VISIBLE & CLICKABLE AT ALL ZOOMS WITH LINE COLOR, GPS LOCK & 30° SAFETY ANGLES */}
                          {posts.map((post) => {
                            const isMine = post.number === sessionInfo.postNumber;
                            const isPostGpsSynced = isPostReady(post);
                            const isRadioConfirmed = !isMine && !post.gpsLocked && Boolean(post.manualRadioLocked);
                            const isSelectedPost = selectedPostId === post.id;
                            const postLineColor = (huntLines.find((l) => l.id === post.lineId) || {}).color || '#94A3B8';
                            const sectors30 = computePostSafety30Sectors(post, posts, enceintePoints);
                            const dangerSectors = computePostDangerSectors(post, visiblePois, 300);
                            const show30ForThisPost =
                              tacticalZoomInt >= 12 &&
                              (isSelectedPost ||
                                (mapSafetyAnglesMode === 'ALL_POSTS' && tacticalZoomInt >= 12) ||
                                (mapSafetyAnglesMode === 'MY_POST' && isMine && tacticalZoomInt >= 14));
                            const r30 = tacticalZoomInt >= 18 ? 78 : tacticalZoomInt >= 14 ? 62 : 44;
                            const labelLeft30 = polarToCartesian(post.x, post.y, r30 * 0.68, sectors30.ccwMidAz);
                            const labelRight30 = polarToCartesian(post.x, post.y, r30 * 0.68, sectors30.cwMidAz);

                            // Tier 1: MASSIF (Z10)
                            if (tacticalZoomInt <= 10) {
                              return (
                                <g
                                  key={post.id}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedShotId(null);
                                    setSelectedPoiId(null);
                                    setSelectedPostId(post.id);
                                  }}
                                  className="cursor-pointer"
                                >
                                  {isMine ? (
                                    <>
                                      <circle cx={post.x} cy={post.y} r="17" fill="none" stroke={postLineColor} strokeWidth="2.8" />
                                      <circle
                                        cx={post.x}
                                        cy={post.y}
                                        r="13"
                                        fill="#FF5500"
                                        stroke={isPostGpsSynced ? '#10B981' : '#F59E0B'}
                                        strokeWidth="2.4"
                                      />
                                      <text
                                        x={post.x}
                                        y={post.y + 3.5}
                                        textAnchor="middle"
                                        fill="#FFF"
                                        fontSize="9.5"
                                        fontWeight="900"
                                        transform={mapCompassMode === 'HEADING_UP' ? `rotate(28 ${post.x} ${post.y})` : undefined}
                                      >
                                        {post.number}
                                      </text>
                                    </>
                                  ) : (
                                    <>
                                      <circle cx={post.x} cy={post.y} r="11.5" fill="none" stroke={postLineColor} strokeWidth="2.5" />
                                      <circle
                                        cx={post.x}
                                        cy={post.y}
                                        r="8"
                                        fill={isPostGpsSynced ? '#121815' : '#451A03'}
                                        stroke={isPostGpsSynced ? '#10B981' : '#F59E0B'}
                                        strokeWidth="2"
                                      />
                                    </>
                                  )}
                                </g>
                              );
                            }

                            // Tier 2: ENCEINTE (Z12)
                            if (tacticalZoomInt < 14) {
                              return (
                                <g
                                  key={post.id}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedShotId(null);
                                    setSelectedPoiId(null);
                                    setSelectedPostId(post.id);
                                  }}
                                  className="cursor-pointer"
                                >
                                  {show30ForThisPost && (
                                    <g className="pointer-events-none">
                                      <path
                                        d={describeSvgWedge(post.x, post.y, r30, sectors30.safeStartAz, sectors30.safeEndAz)}
                                        fill={isRadioConfirmed ? '#F59E0B' : '#10B981'}
                                        fillOpacity={isMine || isSelectedPost ? '0.12' : '0.07'}
                                        stroke={isRadioConfirmed ? '#F59E0B' : '#10B981'}
                                        strokeOpacity="0.65"
                                        strokeWidth="1.2"
                                        strokeDasharray={isRadioConfirmed ? '6 4' : '4 3'}
                                      />
                                      <path
                                        d={describeSvgWedge(post.x, post.y, r30, sectors30.ccwLineAz, sectors30.safeStartAz)}
                                        fill={isRadioConfirmed ? '#EA580C' : '#EF4444'}
                                        fillOpacity={isMine || isSelectedPost ? '0.28' : '0.18'}
                                        stroke={isRadioConfirmed ? '#F97316' : '#EF4444'}
                                        strokeWidth="1.3"
                                        strokeDasharray={isRadioConfirmed ? '5 4' : '3 2'}
                                      />
                                      <path
                                        d={describeSvgWedge(post.x, post.y, r30, sectors30.safeEndAz, sectors30.cwLineAz)}
                                        fill={isRadioConfirmed ? '#EA580C' : '#EF4444'}
                                        fillOpacity={isMine || isSelectedPost ? '0.28' : '0.18'}
                                        stroke={isRadioConfirmed ? '#F97316' : '#EF4444'}
                                        strokeWidth="1.3"
                                        strokeDasharray={isRadioConfirmed ? '5 4' : '3 2'}
                                      />
                                      {dangerSectors.map((ds) => (
                                        <path
                                          key={`z12-danger-${post.id}-${ds.id}`}
                                          d={describeSvgWedge(post.x, post.y, r30 * 1.1, ds.startAz, ds.endAz)}
                                          fill="#DC2626"
                                          fillOpacity={isMine || isSelectedPost ? '0.26' : '0.14'}
                                          stroke="#F59E0B"
                                          strokeWidth="1.3"
                                          strokeDasharray="2 2"
                                        />
                                      ))}
                                    </g>
                                  )}
                                  <circle cx={post.x} cy={post.y} r="13" fill="none" stroke={postLineColor} strokeWidth="2.2" />
                                  <circle
                                    cx={post.x}
                                    cy={post.y}
                                    r="10.2"
                                    fill={isMine ? '#FF5500' : '#121815'}
                                    stroke={isPostGpsSynced ? '#10B981' : '#F59E0B'}
                                    strokeWidth="2"
                                    strokeDasharray={isRadioConfirmed ? '3 2' : undefined}
                                  />
                                  <text
                                    x={post.x}
                                    y={post.y + 3.2}
                                    textAnchor="middle"
                                    fill="#FFF"
                                    fontSize="8.5"
                                    fontWeight="900"
                                    transform={mapCompassMode === 'HEADING_UP' ? `rotate(28 ${post.x} ${post.y})` : undefined}
                                  >
                                    {post.number}
                                  </text>
                                </g>
                              );
                            }

                            // Tier 3 & 4: BATTUE (Z14-16) & POSTE (Z18+)
                            return (
                              <g
                                key={post.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedShotId(null);
                                  setSelectedPoiId(null);
                                  setSelectedPostId(post.id);
                                }}
                                className="cursor-pointer"
                              >
                                {show30ForThisPost && (
                                  <g className="pointer-events-none">
                                    <path
                                      d={describeSvgWedge(post.x, post.y, r30, sectors30.safeStartAz, sectors30.safeEndAz)}
                                      fill={isRadioConfirmed ? '#F59E0B' : '#10B981'}
                                      fillOpacity={isMine || isSelectedPost ? '0.12' : '0.07'}
                                      stroke={isRadioConfirmed ? '#F59E0B' : '#10B981'}
                                      strokeOpacity="0.65"
                                      strokeWidth="1.4"
                                      strokeDasharray={isRadioConfirmed ? '6 4' : '5 4'}
                                    />
                                    <path
                                      d={describeSvgWedge(post.x, post.y, r30, sectors30.ccwLineAz, sectors30.safeStartAz)}
                                      fill={isRadioConfirmed ? '#EA580C' : '#EF4444'}
                                      fillOpacity={isMine || isSelectedPost ? '0.28' : '0.18'}
                                      stroke={isRadioConfirmed ? '#F97316' : '#EF4444'}
                                      strokeWidth="1.6"
                                      strokeDasharray={isRadioConfirmed ? '5 4' : '4 2'}
                                    />
                                    <path
                                      d={describeSvgWedge(post.x, post.y, r30, sectors30.safeEndAz, sectors30.cwLineAz)}
                                      fill={isRadioConfirmed ? '#EA580C' : '#EF4444'}
                                      fillOpacity={isMine || isSelectedPost ? '0.28' : '0.18'}
                                      stroke={isRadioConfirmed ? '#F97316' : '#EF4444'}
                                      strokeWidth="1.6"
                                      strokeDasharray={isRadioConfirmed ? '5 4' : '4 2'}
                                    />
                                    {dangerSectors.map((ds) => {
                                      const dLabelPt = polarToCartesian(post.x, post.y, r30 * 0.9, ds.bearing);
                                      return (
                                        <g key={`z14-danger-${post.id}-${ds.id}`}>
                                          <path
                                            d={describeSvgWedge(post.x, post.y, r30 * 1.12, ds.startAz, ds.endAz)}
                                            fill="#DC2626"
                                            fillOpacity={isMine || isSelectedPost ? '0.30' : '0.16'}
                                            stroke="#F59E0B"
                                            strokeWidth="1.6"
                                            strokeDasharray="3 2"
                                          />
                                          {(isMine || isSelectedPost || tacticalZoomInt >= 18) && r30 >= 58 && (
                                            <g transform={mapCompassMode === 'HEADING_UP' ? `rotate(28 ${dLabelPt.x} ${dLabelPt.y})` : undefined}>
                                              <rect
                                                x={dLabelPt.x - 32}
                                                y={dLabelPt.y - 6}
                                                width="64"
                                                height="12"
                                                rx="3"
                                                fill="#7F1D1D"
                                                stroke="#FBBF24"
                                                strokeWidth="1"
                                              />
                                              <text
                                                x={dLabelPt.x}
                                                y={dLabelPt.y + 2.5}
                                                textAnchor="middle"
                                                fill="#FEF3C7"
                                                fontSize="6.4"
                                                fontWeight="900"
                                              >
                                                ⚠️ ±18° DANGER
                                              </text>
                                            </g>
                                          )}
                                        </g>
                                      );
                                    })}
                                    {(isMine || isSelectedPost || tacticalZoomInt >= 18) && r30 >= 58 && (
                                      <>
                                        <g transform={mapCompassMode === 'HEADING_UP' ? `rotate(28 ${labelLeft30.x} ${labelLeft30.y})` : undefined}>
                                          <rect
                                            x={labelLeft30.x - (isRadioConfirmed ? 26 : 11)}
                                            y={labelLeft30.y - 6}
                                            width={isRadioConfirmed ? 52 : 22}
                                            height="12"
                                            rx="3"
                                            fill={isRadioConfirmed ? '#7C2D12' : '#450A0A'}
                                            stroke={isRadioConfirmed ? '#FDBA74' : '#F87171'}
                                            strokeWidth="1"
                                          />
                                          <text
                                            x={labelLeft30.x}
                                            y={labelLeft30.y + 2.5}
                                            textAnchor="middle"
                                            fill="#FECACA"
                                            fontSize="6.8"
                                            fontWeight="900"
                                          >
                                            {isRadioConfirmed ? '~30° Approx.' : '30°'}
                                          </text>
                                        </g>
                                        <g transform={mapCompassMode === 'HEADING_UP' ? `rotate(28 ${labelRight30.x} ${labelRight30.y})` : undefined}>
                                          <rect
                                            x={labelRight30.x - (isRadioConfirmed ? 26 : 11)}
                                            y={labelRight30.y - 6}
                                            width={isRadioConfirmed ? 52 : 22}
                                            height="12"
                                            rx="3"
                                            fill={isRadioConfirmed ? '#7C2D12' : '#450A0A'}
                                            stroke={isRadioConfirmed ? '#FDBA74' : '#F87171'}
                                            strokeWidth="1"
                                          />
                                          <text
                                            x={labelRight30.x}
                                            y={labelRight30.y + 2.5}
                                            textAnchor="middle"
                                            fill="#FECACA"
                                            fontSize="6.8"
                                            fontWeight="900"
                                          >
                                            {isRadioConfirmed ? '~30° Approx.' : '30°'}
                                          </text>
                                        </g>
                                      </>
                                    )}
                                  </g>
                                )}
                                {isMine && isPostGpsSynced && (
                                  <>
                                    <circle
                                      cx={post.x}
                                      cy={post.y}
                                      r="22"
                                      fill="#10B981"
                                      fillOpacity="0.22"
                                      stroke="#10B981"
                                      strokeWidth="2"
                                    />
                                    <circle
                                      cx={post.x}
                                      cy={post.y}
                                      r="16.5"
                                      fill="none"
                                      stroke="#10B981"
                                      strokeWidth="1.8"
                                      strokeDasharray="3 2"
                                    />
                                  </>
                                )}
                                {isMine && !isPostGpsSynced && (
                                  <>
                                    <circle
                                      cx={post.x}
                                      cy={post.y}
                                      r="25"
                                      fill="#F59E0B"
                                      fillOpacity="0.18"
                                      stroke="#FF5500"
                                      strokeWidth="2.5"
                                      strokeDasharray="5 3"
                                    />
                                    {tacticalZoomInt >= 18 && (
                                      <g transform={mapCompassMode === 'HEADING_UP' ? `rotate(28 ${post.x} ${post.y - 29})` : undefined}>
                                        <rect x={post.x - 46} y={post.y - 36} width="92" height="13" rx="4" fill="#F59E0B" />
                                        <text x={post.x} y={post.y - 27} textAnchor="middle" fill="#000" fontSize="7.2" fontWeight="900">
                                          🟠 ARRIVÉE NON CONFIRMÉE
                                        </text>
                                      </g>
                                    )}
                                  </>
                                )}
                                <circle
                                  cx={post.x}
                                  cy={post.y}
                                  r="14.5"
                                  fill="none"
                                  stroke={postLineColor}
                                  strokeWidth="2.2"
                                  opacity="0.9"
                                />
                                <circle
                                  cx={post.x}
                                  cy={post.y}
                                  r="11.5"
                                  fill={isMine ? '#FF5500' : '#121815'}
                                  stroke={isPostGpsSynced ? '#10B981' : '#F59E0B'}
                                  strokeWidth="2.5"
                                  strokeDasharray={isRadioConfirmed ? '3 2' : undefined}
                                />
                                <g transform={mapCompassMode === 'HEADING_UP' ? `rotate(28 ${post.x} ${post.y})` : undefined}>
                                  <text x={post.x} y={post.y + 3.5} textAnchor="middle" fill="#FFF" fontSize="9" fontWeight="900">
                                    {post.number}
                                  </text>
                                  {!isPostGpsSynced && post.deadZoneSince && tacticalZoomInt >= 14 && (
                                    <>
                                      <rect x={post.x + 8} y={post.y - 18} width="16" height="12" rx="4" fill="#7F1D1D" stroke="#FCA5A5" strokeWidth="1" />
                                      <text x={post.x + 16} y={post.y - 9.5} textAnchor="middle" fontSize="7.5">
                                        📴
                                      </text>
                                    </>
                                  )}
                                  {isRadioConfirmed && tacticalZoomInt >= 14 && (
                                    <>
                                      <rect x={post.x + 8} y={post.y - 18} width="16" height="12" rx="4" fill="#78350F" stroke="#FCD34D" strokeWidth="1" />
                                      <text x={post.x + 16} y={post.y - 9.5} textAnchor="middle" fontSize="7.5">
                                        📻
                                      </text>
                                    </>
                                  )}
                                  {tacticalZoomInt >= 18 && post.occupants && post.occupants.length > 0 && (
                                    <text x={post.x} y={post.y + 20} textAnchor="middle" fill={mapStyle === 'SAT' ? '#FFFFFF' : '#0F172A'} fontSize="7.5" fontWeight="900">
                                      {post.occupants[0].name.split(' ')[0]}
                                    </text>
                                  )}
                                </g>
                              </g>
                            );
                          })}

                          {/* BEATERS — LIVE GPS + STALENESS >90s + PROXIMITY WARNING */}
                          {beatersWithSafety.map((rab) => {
                            const normHead = ((rab.heading || 0) % 360 + 360) % 360;
                            const cardinal = getCardinal(normHead);
                            const dirTip = polarToCartesian(rab.x, rab.y, 30, normHead);
                            const trailPts = (rab.trail5m || []).map((pt) => `${pt.x},${pt.y}`).join(' ');
                            const firstName = rab.name.split(' ')[0];
                            const staleMinutes = Math.max(1, Math.round((rab.lastSeenSec || 120) / 60));
                            const rabLabel = rab.isStale
                              ? `🐕 ${firstName} (${staleMinutes}m?)`
                              : rab.isVeryClose
                              ? `🐕 ${firstName} ${rab.distMeters}m ⚠️ · ${cardinal}`
                              : `🐕 ${firstName} · ${cardinal}`;
                            const pillW = Math.max(66, Math.round(rabLabel.length * 5.8 + 14));
                            const arrowGoesUp = !rab.isStale && (normHead <= 90 || normHead >= 270);
                            const labelY = arrowGoesUp ? rab.y + 11 : rab.y - 26;
                            return (
                              <g
                                key={rab.id}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (rab.isStale) {
                                    showToast(
                                      `⌛ Rabatteur ${rab.name} (${rab.dogs}) • Dernière position reçue il y a ${staleMinutes} min — Direction inconnue`
                                    );
                                  } else {
                                    showToast(
                                      `🐕 Rabatteur ${rab.name} (${rab.dogs}) • ${rab.distMeters} m de votre poste • Direction ${normHead}° (${cardinal})`
                                    );
                                  }
                                }}
                                className="cursor-pointer"
                              >
                                {trailPts && (
                                  <polyline
                                    points={trailPts}
                                    fill="none"
                                    stroke={rab.isStale ? '#9CA3AF' : '#06B6D4'}
                                    strokeWidth="2.4"
                                    strokeDasharray="4 4"
                                    strokeLinecap="round"
                                    opacity={rab.isStale ? '0.32' : '0.65'}
                                  />
                                )}
                                {!rab.isStale && (
                                  <>
                                    <path
                                      d={describeSvgWedge(
                                        rab.x,
                                        rab.y,
                                        26,
                                        (normHead + 342) % 360,
                                        (normHead + 18) % 360
                                      )}
                                      fill={rab.isVeryClose ? '#EF4444' : '#22D3EE'}
                                      fillOpacity="0.18"
                                    />
                                    <line
                                      x1={rab.x}
                                      y1={rab.y}
                                      x2={dirTip.x}
                                      y2={dirTip.y}
                                      stroke={rab.isVeryClose ? '#7F1D1D' : '#083344'}
                                      strokeWidth="5"
                                      strokeLinecap="round"
                                    />
                                    <line
                                      x1={rab.x}
                                      y1={rab.y}
                                      x2={dirTip.x}
                                      y2={dirTip.y}
                                      stroke={rab.isVeryClose ? '#EF4444' : '#22D3EE'}
                                      strokeWidth="2.8"
                                      strokeLinecap="round"
                                    />
                                    <g transform={`translate(${dirTip.x} ${dirTip.y}) rotate(${normHead})`}>
                                      <circle
                                        r="6.5"
                                        fill="#08140E"
                                        stroke={rab.isVeryClose ? '#EF4444' : '#22D3EE'}
                                        strokeWidth="1.5"
                                      />
                                      <polygon
                                        points="0,-4.2 3.5,3.2 0,1.5 -3.5,3.2"
                                        fill={rab.isVeryClose ? '#EF4444' : '#22D3EE'}
                                      />
                                    </g>
                                  </>
                                )}
                                {rab.isVeryClose && (
                                  <circle
                                    cx={rab.x}
                                    cy={rab.y}
                                    r="18"
                                    fill="#EF4444"
                                    fillOpacity="0.28"
                                    stroke="#EF4444"
                                    strokeWidth="2"
                                    strokeDasharray="3 2"
                                  />
                                )}
                                <circle
                                  cx={rab.x}
                                  cy={rab.y}
                                  r="9"
                                  fill={rab.isStale ? '#9CA3AF' : rab.isVeryClose ? '#EF4444' : '#06B6D4'}
                                  fillOpacity="0.25"
                                />
                                <circle
                                  cx={rab.x}
                                  cy={rab.y}
                                  r={tacticalZoomInt <= 10 ? '5' : '6'}
                                  fill={rab.isStale ? '#6B7280' : rab.isVeryClose ? '#DC2626' : '#06B6D4'}
                                  stroke={rab.isStale ? '#F59E0B' : '#FFF'}
                                  strokeWidth="2"
                                />
                                {tacticalZoomInt >= 12 && (
                                  <g
                                    className="pointer-events-none"
                                    transform={mapCompassMode === 'HEADING_UP' ? `rotate(28 ${rab.x} ${labelY + 7.5})` : undefined}
                                  >
                                    <rect
                                      x={rab.x - pillW / 2}
                                      y={labelY}
                                      width={pillW}
                                      height="15"
                                      rx="6"
                                      fill={rab.isStale ? '#451A03' : rab.isVeryClose ? '#7F1D1D' : '#083344'}
                                      fillOpacity="0.95"
                                      stroke={rab.isStale ? '#F59E0B' : rab.isVeryClose ? '#FCA5A5' : '#22D3EE'}
                                      strokeWidth="1.5"
                                    />
                                    <text x={rab.x} y={labelY + 10.3} textAnchor="middle" fill="#ECFEFF" fontSize="8.5" fontWeight="900">
                                      {rabLabel}
                                    </text>
                                  </g>
                                )}
                              </g>
                            );
                          })}
                        </svg>
                      </div>
                    </div>

                      {/* SHOT INSPECTION DOCKED RECAP CARD (VISIBLE RIGHT BELOW MAP) */}
                      {selectedShot && (() => {
                        const bc = selectedShot.bulletsCount || 1;
                        const canModifySelectedShot =
                          isFullChef ||
                          selectedShot.hunterName === sessionInfo.hunterName ||
                          String(selectedShot.postNumber) === String(sessionInfo.postNumber);
                        return (
                          <div className={`shrink-0 max-h-[48%] overflow-y-auto border-t-2 border-[#FF5500] p-3 space-y-2 shadow-2xl ${ui.card}`}>
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-xs font-black">
                                    {getSpeciesMeta(selectedShot.species).icon} {getSpeciesMeta(selectedShot.species).label} • Poste #{selectedShot.postNumber}
                                  </span>
                                  <span
                                    className="text-[11px] font-black px-2 py-0.5 rounded text-white"
                                    style={{ backgroundColor: getShotVisualMeta(selectedShot).color }}
                                  >
                                    {getShotVisualMeta(selectedShot).label}
                                  </span>
                                </div>
                                <div className={`text-[11px] font-bold mt-0.5 ${ui.muted}`}>
                                  {selectedShot.hunterName} • 📏 {formatShotDistance(selectedShot)} • 💥 {bc} balle{bc > 1 ? 's' : ''} • 🕒 {selectedShot.timestamp}
                                </div>
                                <div className={`text-[11px] font-bold ${ui.textAmber}`}>
                                  🧭 Azimut impact {selectedShot.shotAzimuth}° • Fuite{' '}
                                  {selectedShot.flightAzimuth !== null ? `${selectedShot.flightAzimuth}°` : 'Sur place'}
                                </div>
                              </div>
                              <button
                                onClick={() => setSelectedShotId(null)}
                                className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm font-black shrink-0 ${ui.cardAlt}`}
                                aria-label="Fermer la fiche tir"
                              >
                                ✕
                              </button>
                            </div>

                            {selectedShot.notes && (
                              <div className={`text-xs px-2.5 py-1.5 rounded-xl border italic ${ui.cardAlt}`}>
                                📝 « {selectedShot.notes} »
                              </div>
                            )}

                            {/* GROUND CLUES QUICK SELECTOR */}
                            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                              {GROUND_CLUES_LIST.map((cl) => {
                                const hasClue = (selectedShot.groundClues || []).includes(cl.id);
                                return (
                                  <button
                                    key={cl.id}
                                    onClick={() => {
                                      setShots((prev) =>
                                        prev.map((s) => {
                                          if (s.id !== selectedShot.id) return s;
                                          const curr = s.groundClues || [];
                                          return {
                                            ...s,
                                            groundClues: hasClue ? curr.filter((x) => x !== cl.id) : [...curr, cl.id],
                                          };
                                        })
                                      );
                                    }}
                                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-black border shrink-0 ${
                                      hasClue ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                                    }`}
                                  >
                                    {cl.label}
                                  </button>
                                );
                              })}
                            </div>

                            {/* FROZEN ANSCHUSS BANNER */}
                            {(selectedShot.currentStatus === 'RECHERCHE_SANG' || selectedShot.initialOutcome === 'BLESSE') && (
                              <div className={`p-2 rounded-xl text-[11px] font-black flex items-center justify-between gap-2 ${ui.badgeRed}`}>
                                <span>⛔ SITE GELÉ {BLOOD_ORG_LABEL} : Ne pas piétiner l&apos;impact</span>
                                <button
                                  onClick={() => {
                                    setShots((prev) =>
                                      prev.map((s) =>
                                        s.id === selectedShot.id
                                          ? { ...s, exactAnschuss: { x: selectedShot.originCoords.x + 48, y: selectedShot.originCoords.y + 42 } }
                                          : s
                                      )
                                    );
                                    showToast(`🩸 Point GPS exact de la 1ère goutte verrouillé pour l’${BLOOD_ORG_LABEL} !`);
                                  }}
                                  className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white shrink-0 text-[11px]"
                                >
                                  📍 1ère goutte GPS
                                </button>
                              </div>
                            )}

                            {/* QUICK STATUS, UNUCR & RESTRICTED EDIT/CANCEL ACTIONS */}
                            <div className={`grid ${isFullChef || canModifySelectedShot ? 'grid-cols-2' : 'grid-cols-1'} gap-1.5 pt-0.5`}>
                              {isFullChef && (
                                <button
                                  onClick={() => {
                                    setShots((prev) =>
                                      prev.map((s) => (s.id === selectedShot.id ? { ...s, currentStatus: 'RECUPERE' } : s))
                                    );
                                    showToast('✓ Animal marqué comme récupéré !');
                                  }}
                                  className="min-h-[42px] py-2 rounded-xl bg-emerald-600 text-white font-black text-[11px]"
                                >
                                  ✓ Récupéré
                                </button>
                              )}
                              <button
                                onClick={() => setBloodDogSheetShotId(selectedShot.id)}
                                className="min-h-[42px] py-2 rounded-xl bg-red-600 text-white font-black text-[11px]"
                              >
                                🩸 Fiche {BLOOD_ORG_LABEL}
                              </button>
                              {canModifySelectedShot && (
                                <>
                                  <button
                                    onClick={() => openEditShot(selectedShot)}
                                    className={`min-h-[42px] py-2 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                                  >
                                    ✏️ Modifier
                                  </button>
                                  <button
                                    onClick={() =>
                                      setConfirmDialog({
                                        title: 'Annuler ce tir ?',
                                        message: `Le tir Poste #${selectedShot.postNumber} sera placé dans les tirs annulés.`,
                                        confirmLabel: 'Annuler ce tir',
                                        dangerous: true,
                                        onConfirm: () => cancelShotRightToError(selectedShot.id),
                                      })
                                    }
                                    className={`min-h-[42px] py-2 rounded-xl font-black text-[11px] ${ui.badgeRed}`}
                                  >
                                    🗑️ Annuler
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        );
                      })()}

                      {/* POST INSPECTION DOCKED CARD BELOW MAP */}
                      {selectedPost && !selectedShot && (
                        <div className={`shrink-0 border-t-2 border-[#FF5500] p-3 space-y-2 shadow-2xl ${ui.card}`}>
                          <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <span className="text-xs font-black">
                                🎯 Poste #{selectedPost.number}{' '}
                                {selectedPost.number === sessionInfo.postNumber ? '(Votre Poste)' : ''}
                              </span>
                              <div className={`text-[11px] font-bold ${ui.textGreen}`}>
                                {selectedPost.occupants.map((o) => o.name).join(' + ') || 'Poste libre'}{' '}
                                {selectedPost.note ? `• ${selectedPost.note}` : ''}
                              </div>
                            </div>
                            <button
                              onClick={() => setSelectedPostId(null)}
                              className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm font-black shrink-0 ${ui.cardAlt}`}
                              aria-label="Fermer la fiche poste"
                            >
                              ✕
                            </button>
                          </div>
                          {selectedPost.number === sessionInfo.postNumber ? (
                            <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                              <span className={`text-[11px] font-black ${isMyPostGpsLocked ? ui.textGreen : ui.textAmber}`}>
                                {isMyPostGpsLocked
                                  ? `🟢 Position fixée au poste (±${postGpsAccuracy} m) • 📐 30°`
                                  : `🟠 En approche (Écart ${postGpsOffsetMeters} m)`}
                              </span>
                              {!isMyPostGpsLocked ? (
                                <button
                                  onClick={() => triggerPostGpsSync(false)}
                                  className="px-3 min-h-[40px] rounded-full bg-[#FF5500] text-[#0B120E] font-black text-[11px]"
                                >
                                  🎯 Confirmer mon arrivée
                                </button>
                              ) : (
                                <button
                                  onClick={() => triggerPostGpsSync(true)}
                                  className={`px-3 min-h-[40px] rounded-full border font-black text-[11px] ${ui.cardAlt}`}
                                >
                                  🔄 Recaler le poste
                                </button>
                              )}
                            </div>
                          ) : (
                            <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                              <span
                                className={`text-[11px] font-black ${
                                  selectedPost.gpsLocked || selectedPost.manualRadioLocked
                                    ? ui.textGreen
                                    : selectedPost.deadZoneSince
                                    ? ui.textRed
                                    : ui.textAmber
                                }`}
                              >
                                {selectedPost.gpsLocked
                                  ? '🟢 En place au poste (±2.1 m) • 📐 Angles 30° affichés'
                                  : selectedPost.manualRadioLocked
                                  ? '📻 Pointé par radio (30° approximatifs) • Sans GPS'
                                  : selectedPost.deadZoneSince
                                  ? `📴 Sans signal depuis ${selectedPost.deadZoneSince} • 📐 30°`
                                  : '🟠 En approche du poste • 📐 Angles 30° affichés'}
                              </span>
                              {(isFullChef || simRole === 'CHEF_LIGNE') && (
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  {!selectedPost.gpsLocked && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const nextVal = !selectedPost.manualRadioLocked;
                                        setPosts((prev) =>
                                          prev.map((x) => (x.id === selectedPost.id ? { ...x, manualRadioLocked: nextVal } : x))
                                        );
                                        showToast(
                                          nextVal
                                            ? `📻 Poste #${selectedPost.number} pointé en place par radio/visuel.`
                                            : `↺ Pointage radio annulé pour Poste #${selectedPost.number}.`
                                        );
                                      }}
                                      className="px-3 min-h-[40px] rounded-full bg-[#1F5E3B] text-white font-black text-[11px]"
                                    >
                                      {selectedPost.manualRadioLocked ? '↺ Annuler pointage' : '📻 Pointer (Radio)'}
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() => openShotWizard(null, true, selectedPost)}
                                    className="px-3 min-h-[40px] rounded-full bg-[#FF5500] text-[#0B120E] font-black text-[11px]"
                                  >
                                    🎯 + Tir
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}

                      {/* POI INSPECTION DOCKED CARD BELOW MAP */}
                      {selectedPoi && !selectedShot && !selectedPost && (() => {
                        const isPersonal = selectedPoi.visibility === 'PERSONAL';
                        const isPending = selectedPoi.visibility === 'SHARED' && selectedPoi.validationStatus === 'PENDING';
                        const canReviewPoi = isFullChef || simRole === 'CHEF_LIGNE';
                        return (
                          <div className={`shrink-0 border-t-2 border-amber-500 p-3 space-y-2 shadow-2xl ${ui.card}`}>
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <div className="text-xs font-black flex items-center gap-1.5 flex-wrap">
                                  <span>📍 {selectedPoi.label}</span>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                                      isPersonal ? ui.badgeBlue : isPending ? ui.badgeAmber : ui.badgeGreen
                                    }`}
                                  >
                                    {isPersonal
                                      ? '🔒 Personnel (moi seul)'
                                      : isPending
                                      ? '⏳ Proposé — en attente validation'
                                      : '✓ Repère partagé'}
                                  </span>
                                </div>
                                <div className={`text-[11px] font-semibold mt-0.5 ${ui.muted}`}>
                                  {selectedPoi.notes || 'Aucune précision'} {selectedPoi.owner ? `• Par ${selectedPoi.owner}` : ''}
                                </div>
                              </div>
                              <button
                                onClick={() => setSelectedPoiId(null)}
                                className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm font-black shrink-0 ${ui.cardAlt}`}
                                aria-label="Fermer le repère"
                              >
                                ✕
                              </button>
                            </div>
                            {isPending && canReviewPoi ? (
                              <div className="grid grid-cols-2 gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => approveSharedPoi(selectedPoi.id)}
                                  className="min-h-[40px] py-1.5 px-2 rounded-xl bg-emerald-600 text-white font-black text-[11px]"
                                >
                                  ✓ Valider &amp; partager
                                </button>
                                <button
                                  type="button"
                                  onClick={() => rejectOrDeletePoi(selectedPoi.id, true)}
                                  className="min-h-[40px] py-1.5 px-2 rounded-xl bg-red-600 text-white font-black text-[11px]"
                                >
                                  ✕ Écarter
                                </button>
                              </div>
                            ) : (selectedPoi.createdByMe || isFullChef) ? (
                              <button
                                type="button"
                                onClick={() => rejectOrDeletePoi(selectedPoi.id, false)}
                                className={`min-h-[38px] px-3 py-1.5 rounded-xl font-black text-[11px] ${ui.badgeRed}`}
                              >
                                🗑️ Supprimer ce repère
                              </button>
                            ) : null}
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              )}

              {/* =============================================================
                  TAB 3 : CHEF DE BATTUE (WITH P2P RELAY HUB & LIVE LINE GPS SYNCHRONIZATION TRACKER)
              ============================================================= */}
              {activeTab === 'CHEF' && (isFullChef || simRole === 'CHEF_LIGNE') && (() => {
                const myLeaderLine =
                  huntLines.find(
                    (l) =>
                      l.leaderPost === sessionInfo.postNumber ||
                      l.id === myPostObj?.lineId
                  ) || huntLines[0];
                const visibleChefLines = isFullChef ? huntLines : myLeaderLine ? [myLeaderLine] : [];
                const missingPostsList = posts.filter((p) => !isPostReady(p));
                const pendingLeaderRequestsCount = huntLines.filter((l) => !l.leaderApproved).length;

                return (
                  <div className="p-3 space-y-2.5 overflow-y-auto">
                    {/* ROLE CONTEXT BANNER FOR CO-CHEF OR LINE LEADERS */}
                    {isApprovedCoChef && simRole !== 'CHEF' ? (
                      <div className={`px-3 py-2 rounded-2xl border-2 text-[11px] font-black flex items-center justify-between gap-2 ${ui.badgeGreen}`}>
                        <span>
                          👑 Vue Co-Chef / Adjoint{myLeaderLine && myLeaderLine.leaderPost === sessionInfo.postNumber ? ` • 🚩 Chef ${myLeaderLine.name}` : ''}
                        </span>
                      </div>
                    ) : !isFullChef && myLeaderLine ? (
                      <div className={`px-3 py-2 rounded-2xl border-2 text-[11px] font-black flex items-center justify-between gap-2 ${ui.badgeAmber}`}>
                        <span>
                          🚩 Vue Chef de ligne ({myLeaderLine.icon} {myLeaderLine.name}) — Pilotage limité à votre ligne
                        </span>
                      </div>
                    ) : null}

                    {/* PINNED DUAL-GPS EMERGENCY ALERT CARD RECEIVED BY CHEF */}
                    {chefSosAlert && (
                      <div
                        className={`rounded-2xl border-2 p-3 space-y-2 shadow-lg ${
                          isDark
                            ? 'bg-red-950/90 border-red-500 text-white'
                            : 'bg-red-50 border-red-600 text-red-950'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-600 text-white text-[11px] font-black uppercase">
                              🚨 Alerte Secours • {chefSosAlert.timestamp}
                            </span>
                            <h3 className="text-sm font-black mt-1">
                              Poste #{chefSosAlert.postNumber} — {chefSosAlert.hunterName} demande assistance
                            </h3>
                          </div>
                          <button
                            onClick={() =>
                              setConfirmDialog({
                                title: 'Clore cette alerte secours ?',
                                message: `Confirmez-vous que ${chefSosAlert.hunterName} (Poste #${chefSosAlert.postNumber}) a été pris en charge ?`,
                                confirmLabel: 'Oui, clore l’alerte',
                                onConfirm: () => {
                                  setChefSosAlert(null);
                                  showToast(`✓ Alerte du Poste #${chefSosAlert.postNumber} acquittée.`);
                                },
                              })
                            }
                            className={`w-9 h-9 rounded-xl text-sm font-black shrink-0 ${
                              isDark ? 'bg-white/10 text-white' : 'bg-red-200 text-red-900'
                            }`}
                            title="Fermer l'alerte"
                            aria-label="Fermer l'alerte"
                          >
                            ✕
                          </button>
                        </div>

                        <div className="grid grid-cols-1 gap-1.5 text-[11px] font-mono">
                          <div
                            className={`p-2 rounded-xl border ${
                              isDark ? 'bg-black/40 border-white/15' : 'bg-white border-red-300'
                            }`}
                          >
                            <div className={`font-sans text-[11px] font-black uppercase ${isDark ? 'text-emerald-300' : 'text-emerald-800'}`}>
                              1. Position du Poste ({chefSosAlert.isStakeLocked ? 'CONFIRMÉE' : 'NON CONFIRMÉE'})
                            </div>
                            <div className="font-bold">
                              {chefSosAlert.lockedCoords.lat}° N, {chefSosAlert.lockedCoords.lng}° E (±{chefSosAlert.lockedAccuracy} m)
                            </div>
                          </div>

                          <div
                            className={`p-2 rounded-xl border ${
                              isDark ? 'bg-black/40 border-red-400/60' : 'bg-white border-red-400'
                            }`}
                          >
                            <div className={`font-sans text-[11px] font-black uppercase ${isDark ? 'text-red-300' : 'text-red-700'}`}>
                              2. Position en direct du chasseur (Écart {chefSosAlert.offsetMeters} m {chefSosAlert.offsetDirection})
                            </div>
                            <div className="font-bold">
                              {chefSosAlert.liveCoords.lat}° N, {chefSosAlert.liveCoords.lng}° E (±{chefSosAlert.liveAccuracy} m)
                            </div>
                          </div>
                        </div>

                        {isFullChef && (
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmDialog({
                                title: "🛑 ARRÊT D'URGENCE DE LA BATTUE ?",
                                message:
                                  'Tous les chasseurs recevront immédiatement la consigne : ARMES DÉCHARGÉES / FIN DE TIR. Voulez-vous arrêter la battue ?',
                                confirmLabel: "🛑 ARRÊTER LA BATTUE",
                                dangerous: true,
                                onConfirm: () => {
                                  setTraquePhase('FIN_RELEVE');
                                  setHuntLines((prev) => prev.map((l) => ({ ...l, shootingOpen: false })));
                                  triggerPush(
                                    "🛑 ARRÊT D'URGENCE BATTUE",
                                    `Secours en cours au Poste #${chefSosAlert.postNumber}. Déchargez les armes immédiatement.`
                                  );
                                  showToast("🛑 Battue arrêtée d'urgence et lignes fermées !");
                                },
                              })
                            }
                            className="w-full min-h-[46px] py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs border-2 border-white shadow-lg"
                          >
                            🛑 ARRÊT D&apos;URGENCE DE LA BATTUE (DÉCHARGER LES ARMES)
                          </button>
                        )}

                        <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                          <button
                            onClick={() => {
                              const p = posts.find((x) => String(x.number) === String(chefSosAlert.postNumber));
                              if (p) setSelectedPostId(p.id);
                              setSelectedShotId(null);
                              setActiveTab('CARTE');
                              setCarteSubView('MAP');
                              showToast(`📍 Carte centrée sur le Poste #${chefSosAlert.postNumber}.`);
                            }}
                            className="min-h-[42px] py-1.5 px-2 rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-[11px]"
                          >
                            📍 Localiser
                          </button>
                          <button
                            onClick={() =>
                              showToast(
                                `📋 Les 2 coordonnées GPS du Poste #${chefSosAlert.postNumber} ont été copiées dans le presse-papiers.`
                              )
                            }
                            className={`min-h-[42px] py-1.5 px-2 rounded-xl font-black text-[11px] border ${
                              isDark ? 'bg-black/40 border-white/25 text-white' : 'bg-white border-red-400 text-red-900'
                            }`}
                          >
                            📋 Copier 2 GPS
                          </button>
                          <button
                            onClick={() =>
                              setConfirmDialog({
                                title: 'Acquitter cette alerte ?',
                                message: `Marquer l'alerte de ${chefSosAlert.hunterName} comme traitée ?`,
                                confirmLabel: '✓ Acquitter',
                                onConfirm: () => {
                                  setChefSosAlert(null);
                                  showToast(`✓ Alerte de ${chefSosAlert.hunterName} acquittée.`);
                                },
                              })
                            }
                            className={`min-h-[42px] py-1.5 px-2 rounded-xl font-black text-[11px] border ${
                              isDark ? 'bg-white/10 border-white/25 text-white' : 'bg-white border-red-400 text-red-900'
                            }`}
                          >
                            ✓ Acquitter
                          </button>
                        </div>
                      </div>
                    )}

                    {/* PINNED SEQUENTIAL PILOTAGE BANNER ABOVE CHEF SUB-TABS (ADR-022 4-LEVEL REDESIGN) */}
                    {isFullChef && (() => {
                      const currentPhaseIndex =
                        traquePhase === 'TRAQUE_ACTIVE' ? 1 : traquePhase === 'FIN_RELEVE' ? 2 : 0;
                      const allPostsReady = syncedGpsPostsCount === posts.length && posts.length > 0;
                      return chefPilotageExpanded ? (
                        <div className={`rounded-2xl border overflow-hidden ${ui.card}`}>
                          <div
                            style={{ borderLeftWidth: '5px', borderLeftColor: currentPhaseMeta.color }}
                            className="p-3 space-y-2.5"
                          >
                            {/* LEVEL 1 : CLEAN 1-LINE HEADER + READY PILL + COLLAPSE */}
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0 space-y-1">
                                <span className={`text-[11px] font-black uppercase ${ui.textAccent} block truncate`}>
                                  📯 GESTION DE LA BATTUE #{currentTraqueNum}
                                </span>
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="text-xs font-black truncate">{sessionInfo.name}</span>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[11px] font-black shrink-0 ${
                                      allPostsReady ? ui.badgeGreen : ui.badgeAmber
                                    }`}
                                  >
                                    {syncedGpsPostsCount}/{posts.length} prêts
                                  </span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => setChefPilotageExpanded(false)}
                                className={`px-2.5 min-h-[38px] py-1.5 rounded-xl border font-black text-[11px] shrink-0 ${ui.cardAlt}`}
                                title="Replier le bandeau Pilotage & Phase"
                              >
                                Réduire ▴
                              </button>
                            </div>

                            {/* LEVEL 2 : UNIFIED CHRONOLOGICAL SEGMENTED PHASE TRACK (1 -> 2 -> 3) */}
                            <div className={`grid grid-cols-3 gap-1 p-1 rounded-xl border ${ui.cardAlt}`}>
                              {HUNT_PHASES.map((ph, idx) => {
                                const active = traquePhase === ph.id;
                                const done = currentPhaseIndex > idx;
                                return (
                                  <button
                                    key={ph.id}
                                    type="button"
                                    onClick={() => {
                                      if (ph.id === traquePhase) return;
                                      if (ph.id === 'TRAQUE_ACTIVE' && missingPostsList.length > 0) {
                                        setChefGpsWarningBanner(true);
                                        return;
                                      }
                                      if (ph.id === 'FIN_RELEVE') {
                                        setConfirmDialog({
                                          title: '📯 Passer en Fin de battue ?',
                                          message:
                                            'Toutes les lignes encore ouvertes seront automatiquement suspendues et les armes devront être déchargées.',
                                          confirmLabel: 'Confirmer Fin / Relève',
                                          dangerous: true,
                                          onConfirm: () => {
                                            setChefGpsWarningBanner(false);
                                            setTraquePhase('FIN_RELEVE');
                                            setHuntLines((prev) => prev.map((l) => ({ ...l, shootingOpen: false })));
                                            triggerPush('📯 FIN DE BATTUE / RELÈVE', 'Armes déchargées. Zones UNUCR activées.');
                                            showToast(`Phase basculée : ${ph.label}`);
                                          },
                                        });
                                        return;
                                      }
                                      setChefGpsWarningBanner(false);
                                      setTraquePhase(ph.id);
                                      showToast(`Phase basculée : ${ph.label}`);
                                    }}
                                    style={{ backgroundColor: active ? ph.color : undefined }}
                                    className={`min-h-[42px] py-1.5 px-1.5 rounded-lg font-black text-[11px] leading-tight flex items-center justify-center gap-1 transition-all ${
                                      active
                                        ? isDark
                                          ? 'text-[#0B120E] border-[1.5px] border-white shadow-sm'
                                          : 'text-[#0B120E] border-[1.5px] border-[#0B120E] shadow-sm'
                                        : ui.muted
                                    }`}
                                  >
                                    <span
                                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                                        active
                                          ? 'bg-[#0B120E] text-white'
                                          : done
                                          ? 'bg-[#1F5E3B] text-white'
                                          : isDark
                                          ? 'bg-[#121E18] border border-[#264232] text-[#F4F7F4]'
                                          : 'bg-white border border-[#CFD8D0] text-[#111C15]'
                                      }`}
                                    >
                                      {done ? '✓' : idx + 1}
                                    </span>
                                    <span className="truncate">{ph.shortLabel}</span>
                                  </button>
                                );
                              })}
                            </div>

                            {/* LEVEL 3 : COHESIVE PRIMARY ACTION CONTAINER */}
                            <div className={`rounded-xl border p-2.5 space-y-2 ${ui.cardAlt}`}>
                              <div className={`text-[11px] font-bold leading-snug ${ui.muted}`}>
                                {traquePhase === 'TRAQUE_ACTIVE'
                                  ? 'Battue en cours : sonnez la fin pour décharger les armes et relever les tirs.'
                                  : traquePhase === 'FIN_RELEVE'
                                  ? 'Relevé des tirs en cours : lancez la battue suivante ou clôturez la journée.'
                                  : 'Placement & pointage : sonnez le début dès que vos postés sont prêts.'}
                              </div>

                              {traquePhase === 'MISE_EN_PLACE' ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (missingPostsList.length > 0) {
                                      setChefGpsWarningBanner(true);
                                      return;
                                    }
                                    setChefGpsWarningBanner(false);
                                    setTraquePhase('TRAQUE_ACTIVE');
                                    triggerPush('📯 BATTUE EN COURS', 'Le tir est ouvert. Déclarez vos tirs.');
                                    showToast(`🎺 Battue #${currentTraqueNum} ouverte !`);
                                  }}
                                  className={`w-full min-h-[48px] py-2.5 px-3 text-xs flex items-center justify-center gap-2 ${ui.primaryBtn}`}
                                >
                                  <span>🎺 SONNER LE DÉBUT DE BATTUE ({syncedGpsPostsCount}/{posts.length} prêts)</span>
                                </button>
                              ) : traquePhase === 'TRAQUE_ACTIVE' ? (
                                <div className="grid grid-cols-5 gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setConfirmDialog({
                                        title: '📯 Passer en Fin de battue ?',
                                        message:
                                          'Toutes les lignes encore ouvertes seront automatiquement suspendues et les armes devront être déchargées.',
                                        confirmLabel: 'Confirmer Fin / Relève',
                                        dangerous: true,
                                        onConfirm: () => {
                                          setTraquePhase('FIN_RELEVE');
                                          setHuntLines((prev) => prev.map((l) => ({ ...l, shootingOpen: false })));
                                          triggerPush('📯 FIN DE BATTUE / RELÈVE', 'Armes déchargées. Zones UNUCR activées.');
                                        },
                                      })
                                    }
                                    className={`col-span-3 min-h-[46px] py-2 px-2 text-xs ${ui.primaryBtn}`}
                                  >
                                    📯 SONNER LA FIN DE BATTUE
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setConfirmDialog({
                                        title: "🛑 ARRÊT D'URGENCE DE LA BATTUE ?",
                                        message:
                                          'Tous les chasseurs recevront immédiatement la consigne : ARMES DÉCHARGÉES / FIN DE TIR.',
                                        confirmLabel: '🛑 ARRÊTER',
                                        dangerous: true,
                                        onConfirm: () => {
                                          setTraquePhase('FIN_RELEVE');
                                          setHuntLines((prev) => prev.map((l) => ({ ...l, shootingOpen: false })));
                                          triggerPush("🛑 ARRÊT D'URGENCE", 'Déchargez immédiatement les armes.');
                                          showToast("🛑 Battue arrêtée d'urgence et lignes fermées !");
                                        },
                                      })
                                    }
                                    className="col-span-2 min-h-[46px] py-2 px-2 rounded-full bg-red-600 hover:bg-red-700 text-white font-black text-xs border-2 border-white shadow"
                                  >
                                    🛑 URGENCE
                                  </button>
                                </div>
                              ) : (
                                <div className="grid grid-cols-2 gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setNewTraqueModalOpen(true)}
                                    className={`min-h-[46px] py-2 px-2.5 text-xs ${ui.primaryBtn}`}
                                  >
                                    🔄 Battue #{currentTraqueNum + 1}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setBilanModalOpen(true)}
                                    className={`min-h-[46px] py-2 px-2.5 text-xs ${ui.secondaryGreenBtn}`}
                                  >
                                    🏁 Clôturer chasse
                                  </button>
                                </div>
                              )}
                            </div>

                            {/* SAFETY WARNING WITH REAL MISSING POSTS LIST */}
                            {chefGpsWarningBanner && missingPostsList.length > 0 && (
                              <div
                                className={`p-2.5 rounded-xl border-2 space-y-2 text-[11px] ${
                                  isDark ? 'bg-amber-500/20 border-amber-400' : 'bg-amber-100 border-amber-600'
                                }`}
                              >
                                <div className={`font-black ${isDark ? 'text-amber-300' : 'text-amber-950'}`}>
                                  ⚠️ Sécurité : {missingPostsList.length} poste(s) non confirmé(s) :{' '}
                                  {missingPostsList
                                    .slice(0, 4)
                                    .map((p) => `Poste #${p.number} (${p.occupants[0]?.name.split(' ')[0] || 'Vide'})`)
                                    .join(', ')}
                                  {missingPostsList.length > 4 ? ` (+${missingPostsList.length - 4})` : ''}
                                </div>
                                <div className="grid grid-cols-2 gap-1.5">
                                  <button
                                    onClick={() => {
                                      const unreachable = missingPostsList.filter((p) => p.deadZoneSince || isOfflineZoneBlanche);
                                      if (unreachable.length > 0) {
                                        triggerPush(
                                          '⚠️ RELANCE EN ATTENTE (ZONE BLANCHE)',
                                          `${unreachable.map((p) => `Poste #${p.number}`).join(', ')} est hors réseau. Vérifiez par radio ou pointez (« 📻 Pointé »).`
                                        );
                                        showToast('⚠️ Relance mise en file : certain(s) poste(s) hors réseau — vérifiez par radio !');
                                      } else {
                                        triggerPush(
                                          '🔔 RAPPEL CHEF DE BATTUE',
                                          `Postes attendus : ${missingPostsList
                                            .map((p) => `Poste #${p.number}`)
                                            .join(', ')}. Confirmez votre arrivée au poste.`
                                        );
                                        showToast('🔔 Relance envoyée aux postes non confirmés.');
                                      }
                                    }}
                                    className="min-h-[42px] py-1.5 px-2 rounded-lg bg-[#1F5E3B] text-white font-black border border-white/40 text-[11px]"
                                  >
                                    🔔 Relancer ({missingPostsList.length})
                                  </button>
                                  <button
                                    onClick={() => {
                                      setChefGpsWarningBanner(false);
                                      setTraquePhase('TRAQUE_ACTIVE');
                                      triggerPush('📯 BATTUE EN COURS', 'La battue est ouverte. Signalez vos tirs.');
                                    }}
                                    className={`min-h-[42px] py-1.5 px-2 rounded-lg bg-[#FF5500] text-[#0B120E] font-black border text-[11px] ${
                                      isDark ? 'border-white' : 'border-[#0B120E]'
                                    }`}
                                  >
                                    Forcer l&apos;ouverture →
                                  </button>
                                </div>
                              </div>
                            )}

                            {/* LEVEL 4 : 2-COLUMN FOOTER (MODIFIER LA PRÉPA | RÈGLEMENT & QUOTAS) */}
                            <div className="grid grid-cols-2 gap-2 pt-0.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setWizardReturnScreen('IN_SESSION');
                                  setCreateStep(1);
                                  setAppScreen('CREATE');
                                }}
                                className={`min-h-[42px] py-2 px-2.5 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                                title="Modifier la préparation de la battue"
                              >
                                🗺️ Modifier la prépa
                              </button>
                              <button
                                type="button"
                                onClick={() => setRulesModalOpen(true)}
                                className={`min-h-[42px] py-2 px-2.5 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                                title="Ouvrir le règlement et les quotas"
                              >
                                📜 Règlement &amp; quotas
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* OBVIOUS COLLAPSED BAR FOR PILOTAGE & PHASE */
                        <button
                          type="button"
                          onClick={() => setChefPilotageExpanded(true)}
                          style={{ borderLeftWidth: '6px', borderLeftColor: currentPhaseMeta.color }}
                          className={`w-full rounded-2xl border-2 px-3 py-2.5 flex items-center justify-between gap-2 text-left shadow ${ui.card}`}
                        >
                          <div className="min-w-0 flex items-center gap-2 flex-wrap">
                            <span
                              className="px-2 py-0.5 rounded-full font-black text-[11px] text-black shrink-0"
                              style={{ backgroundColor: currentPhaseMeta.color }}
                            >
                              📯 Phase : {currentPhaseMeta.shortLabel}
                            </span>
                            <span className={`text-[11px] font-black truncate ${ui.muted}`}>
                              {syncedGpsPostsCount}/{posts.length} prêts
                            </span>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-[11px] border shrink-0 ${
                              isDark ? 'border-white' : 'border-[#0B120E]'
                            }`}
                          >
                            ⚙️ Pilotage &amp; Phase ▾
                          </span>
                        </button>
                      );
                    })()}

                    {/* CHEF 3-SEGMENTED SUB-TABS BAR (1. PARTAGE | 2. LIGNES | 3. TABLEAU & FIN) */}
                    <div className={`grid grid-cols-3 p-1 rounded-2xl border gap-1 ${ui.card}`}>
                      {[
                        {
                          id: 'PARTAGE',
                          label: '📡 Partage',
                          badge: qrScannedHunters.length > 0,
                        },
                        {
                          id: 'LIGNES',
                          label: `🚩 Lignes (${syncedGpsPostsCount}/${posts.length})`,
                          badge: pendingLeaderRequestsCount + pendingCoChefRequests.length + pendingSharedPois.length > 0,
                        },
                        {
                          id: 'TABLEAU',
                          label: `${isFullChef ? '🐗 Tableau & Fin' : '🐗 Tableau'} (${harvestTally.totalHarvested})`,
                          badge: false,
                        },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setChefSubTab(tab.id)}
                          className={`min-h-[42px] py-2 px-1.5 rounded-xl font-black text-[11px] flex items-center justify-center gap-1 leading-tight text-center transition-all ${
                            chefSubTab === tab.id ? 'bg-[#1F5E3B] text-white shadow' : ui.muted
                          }`}
                        >
                          <span>{tab.label}</span>
                          {tab.badge && <span className="w-2 h-2 rounded-full bg-[#FF5500] shrink-0" />}
                        </button>
                      ))}
                    </div>

                    {/* ===================================================
                        CHEF SUB-TAB 2 : LIGNES & MODE HYBRIDE SANS-APPLI
                    =================================================== */}
                    {chefSubTab === 'LIGNES' && (
                      <div className="space-y-2.5">
                        {/* LINES & POST OCCUPANTS LIST (1-LEVEL ACCORDIONS + ALL POSTS ACTIONABLE INCLUDING LINE LEADERS!) */}
                        {(() => {
                          const unassignedPosts = posts.filter((p) => !p.lineId || !huntLines.some((l) => l.id === p.lineId));
                          const allVisibleOpen =
                            visibleChefLines.length > 0 &&
                            visibleChefLines.every((l) => Boolean(expandedChefLineIds[l.id]));

                          const renderHunterRow = (p, lineObj) => {
                            const isMine = p.number === sessionInfo.postNumber;
                            const isMeMissingMap = isMine && !mapsDownloaded;
                            const isOccupied = Boolean(p.occupants && p.occupants.length > 0);
                            const isGpsSynced = isMine ? isMyPostGpsLocked : Boolean(p.gpsLocked);
                            const isProxyGps = Boolean(p.gpsProxyByLeader);
                            const isRadioConfirmed = !isGpsSynced && Boolean(p.manualRadioLocked);
                            const isDeadZone =
                              !isGpsSynced &&
                              !isRadioConfirmed &&
                              isOccupied &&
                              (Boolean(p.deadZoneSince) || (isOfflineZoneBlanche && !isMine));
                            const isLineLeader = lineObj && lineObj.leaderPost === p.number;
                            const hunterLabel = isOccupied ? p.occupants.map((o) => o.name).join(' + ') : '';
                            const ackStamp = isOccupied ? p.rulesAckTime || 'Confirmées ✓' : 'Sans appli';
                            const isEditingName = editingChefPostId === p.id;

                            const toggleRadioConfirm = () => {
                              if (isMine) {
                                if (isMyPostGpsLocked) unlockPostGps(false);
                                else triggerPostGpsSync(false);
                                return;
                              }
                              const nextRadio = !isRadioConfirmed;
                              setPosts((prev) =>
                                prev.map((x) =>
                                  x.id === p.id
                                    ? { ...x, manualRadioLocked: nextRadio, ...(nextRadio ? {} : { gpsLocked: false, gpsProxyByLeader: false }) }
                                    : x
                                )
                              );
                              showToast(
                                nextRadio
                                  ? `📻 Poste #${p.number}${hunterLabel ? ` (${hunterLabel})` : ''} pointé en place !`
                                  : `↺ Pointage annulé pour Poste #${p.number}.`
                              );
                            };

                            const setProxyGpsHere = () => {
                              if (isMine) {
                                triggerPostGpsSync(false);
                                return;
                              }
                              setPosts((prev) =>
                                prev.map((x) =>
                                  x.id === p.id
                                    ? { ...x, gpsLocked: true, gpsProxyByLeader: true, manualRadioLocked: true }
                                    : x
                                )
                              );
                              showToast(
                                `📍 Poste #${p.number}${hunterLabel ? ` (${hunterLabel})` : ''} fixé au GPS réel depuis ce téléphone (±2.6 m) !`
                              );
                            };

                            const saveQuickHunterName = (newNameRaw) => {
                              const clean = newNameRaw.trim();
                              setPosts((prev) =>
                                prev.map((x) =>
                                  x.id === p.id
                                    ? {
                                        ...x,
                                        occupied: Boolean(clean),
                                        occupants: clean ? [{ name: clean, locked: x.gpsLocked, isMe: isMine }] : [],
                                      }
                                    : x
                                )
                              );
                              if (isLineLeader && lineObj && clean) {
                                setHuntLines((prev) =>
                                  prev.map((l) => (l.id === lineObj.id ? { ...l, leaderName: clean } : l))
                                );
                              }
                              setEditingChefPostId(null);
                              setEditingChefPostNameDraft('');
                              showToast(clean ? `👤 Prénom « ${clean} » associé au Poste #${p.number}.` : `Poste #${p.number} laissé sans nom.`);
                            };

                            return (
                              <div
                                key={p.id}
                                style={isLineLeader && lineObj ? { borderColor: lineObj.color } : undefined}
                                className={`p-2.5 rounded-xl border space-y-2 text-[11px] ${ui.card}`}
                              >
                                {/* ROW 1: POSTE + BADGE CHEF LIGNE + EDITABLE QUICK FIRST NAME + STATUS + MAP */}
                                <div className="flex items-center justify-between gap-1.5">
                                  <div className="min-w-0 flex items-center gap-1.5 flex-wrap">
                                    <span className={`font-black ${ui.textAccent}`}>Poste #{p.number}</span>
                                    {isLineLeader && (
                                      <span className="px-1.5 py-0.5 rounded bg-[#1F5E3B] text-white font-black text-[10px]">
                                        🚩 Chef ligne
                                      </span>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => {
                                        if (isEditingName) {
                                          setEditingChefPostId(null);
                                        } else {
                                          setEditingChefPostId(p.id);
                                          setEditingChefPostNameDraft(hunterLabel);
                                        }
                                      }}
                                      className={`px-2 py-0.5 rounded-lg border font-black text-[11px] ${ui.cardAlt}`}
                                      title="Saisir ou modifier le prénom du chasseur (avec ou sans application)"
                                    >
                                      {hunterLabel ? `👤 ${hunterLabel} ✎` : '+ Prénom'}
                                    </button>
                                  </div>

                                  <div className="flex items-center gap-1 font-black shrink-0 text-[11px]">
                                    {isGpsSynced ? (
                                      <span className={`px-2 py-0.5 rounded-lg ${ui.badgeGreen}`}>
                                        {isProxyGps ? '📍 Posé GPS ±2.6m' : `🟢 ±${isMine ? postGpsAccuracy : 2.1} m`}
                                      </span>
                                    ) : isRadioConfirmed ? (
                                      <span className={`px-2 py-0.5 rounded-lg ${ui.badgeBlue}`}>📻 Pointé</span>
                                    ) : !isOccupied ? (
                                      <span className={`px-2 py-0.5 rounded-lg border ${ui.chipNeutral}`}>⚪ Vacant</span>
                                    ) : (
                                      <span className={`px-2 py-0.5 rounded-lg ${isDeadZone ? 'bg-red-700 text-white' : ui.badgeAmber}`}>
                                        {isDeadZone ? `📴 ${p.deadZoneSince || 'Hors réseau'}` : '🟠 En approche'}
                                      </span>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedPostId(p.id);
                                        setActiveTab('CARTE');
                                        setCarteSubView('MAP');
                                      }}
                                      className="min-w-[34px] min-h-[34px] rounded-lg bg-[#1F5E3B] text-white flex items-center justify-center"
                                      title="Voir ce poste sur la carte"
                                    >
                                      📍
                                    </button>
                                  </div>
                                </div>

                                {/* INLINE QUICK FIRST-NAME INPUT FOR NON-APP HUNTERS */}
                                {isEditingName && (
                                  <div className="flex items-center gap-1.5 pt-0.5">
                                    <input
                                      type="text"
                                      value={editingChefPostNameDraft}
                                      onChange={(e) => setEditingChefPostNameDraft(e.target.value)}
                                      placeholder="Prénom (ex: René)..."
                                      className={`flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border font-bold text-xs ${ui.cardAlt}`}
                                    />
                                    <button
                                      type="button"
                                      onClick={() => saveQuickHunterName(editingChefPostNameDraft)}
                                      className="px-2.5 py-1.5 rounded-lg bg-[#FF5500] text-[#0B120E] font-black text-[11px]"
                                    >
                                      OK
                                    </button>
                                    {hunterLabel && (
                                      <button
                                        type="button"
                                        onClick={() => saveQuickHunterName('')}
                                        className={`px-2 py-1.5 rounded-lg font-black text-[11px] ${ui.badgeRed}`}
                                        title="Vider le poste"
                                      >
                                        Vider
                                      </button>
                                    )}
                                  </div>
                                )}

                                {/* ROW 2: UNIVERSAL 3 QUICK FIELD BUTTONS ON ALL POSTS (INCLUDING CHEFS DE LIGNE!) */}
                                <div className="grid grid-cols-3 gap-1.5">
                                  <button
                                    type="button"
                                    onClick={toggleRadioConfirm}
                                    className={`min-h-[36px] px-1.5 rounded-lg border font-black text-[11px] ${
                                      isRadioConfirmed ? ui.badgeBlue : ui.cardAlt
                                    }`}
                                  >
                                    {isRadioConfirmed ? '✓ Pointé' : '📻 Pointé'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={setProxyGpsHere}
                                    className={`min-h-[36px] px-1.5 rounded-lg border font-black text-[11px] ${
                                      isGpsSynced ? ui.badgeGreen : ui.cardAlt
                                    }`}
                                    title="Fixer le GPS réel du poste en déposant le chasseur"
                                  >
                                    📍 Poser GPS
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => openShotWizard(null, true, p)}
                                    className={`min-h-[36px] px-1.5 rounded-lg border border-[#FF5500] font-black text-[11px] ${ui.textAccent} ${ui.cardAlt}`}
                                    title="Déclarer un tir pour ce poste"
                                  >
                                    🎯 + Tir
                                  </button>
                                </div>

                                {/* ROW 3: METADATA + ADMIN LINE REASSIGN & DESIGNATE LEADER */}
                                <div className="flex items-center justify-between gap-1.5 flex-wrap pt-1 border-t border-stone-500/20">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    {isOccupied && (
                                      <span className={`font-black ${ui.textGreen}`}>✓ {ackStamp}</span>
                                    )}
                                    {isMine && (
                                      <span className={isMeMissingMap ? ui.textRed : ui.muted}>
                                        {isMeMissingMap ? '⚠️ Sans carte IGN' : '🗺️ Carte OK'}
                                      </span>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-1 flex-wrap">
                                    {isFullChef && (
                                      <select
                                        value={p.lineId || ''}
                                        onChange={(e) => {
                                          const newLineId = e.target.value || null;
                                          setPosts((prev) =>
                                            prev.map((x) => (x.id === p.id ? { ...x, lineId: newLineId } : x))
                                          );
                                          const dest = huntLines.find((l) => l.id === newLineId);
                                          showToast(
                                            dest
                                              ? `↔️ Poste #${p.number} déplacé vers ${dest.name}.`
                                              : `↔️ Poste #${p.number} retiré de sa ligne.`
                                          );
                                        }}
                                        className={`px-1.5 py-1 rounded-lg border font-bold text-[11px] max-w-[115px] ${ui.cardAlt}`}
                                        title="Changer la ligne de ce poste"
                                      >
                                        <option value="">Sans ligne</option>
                                        {huntLines.map((l) => (
                                          <option key={l.id} value={l.id}>
                                            {l.icon} {l.name}
                                          </option>
                                        ))}
                                      </select>
                                    )}

                                    {isFullChef && lineObj && !isLineLeader && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const candidate = p.occupants?.[0]?.name || `Poste #${p.number}`;
                                          setHuntLines((prev) =>
                                            prev.map((l) =>
                                              l.id === lineObj.id
                                                ? { ...l, leaderName: candidate, leaderPost: p.number, leaderApproved: true }
                                                : l
                                            )
                                          );
                                          showToast(`🚩 ${candidate} (Poste #${p.number}) désigné Chef de ${lineObj.name} !`);
                                        }}
                                        className={`px-2 py-1 rounded-lg border font-black text-[11px] ${ui.cardAlt}`}
                                        title="Désigner Chef de cette ligne"
                                      >
                                        🚩 Nommer Chef
                                      </button>
                                    )}
                                  </div>
                                </div>

                                {isDeadZone && (
                                  <div className={`text-[11px] font-bold leading-snug ${ui.textRed}`}>
                                    Hors réseau depuis {p.deadZoneSince || 'le rond'} • Vérifiez par radio ou touchez « 📻 Pointé ».
                                  </div>
                                )}
                              </div>
                            );
                          };

                          return (
                            <div className={`rounded-2xl border p-3 space-y-2.5 ${ui.card}`}>
                              <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                  <span className={`text-[11px] font-black uppercase ${ui.textAccent} block truncate`}>
                                    🚩 Lignes &amp; Chasseurs ({visibleChefLines.length})
                                  </span>
                                  <div className={`text-[11px] font-bold ${ui.muted}`}>
                                    <span className={syncedGpsPostsCount === posts.length ? ui.textGreen : ui.textAmber}>
                                      {syncedGpsPostsCount}/{posts.length} postés prêts
                                    </span>
                                    {' • '}
                                    {huntLines.filter((l) => l.shootingOpen).length}/{huntLines.length} tir ouvert
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (allVisibleOpen) {
                                      setExpandedChefLineIds({});
                                    } else {
                                      const nextMap = {};
                                      visibleChefLines.forEach((l) => {
                                        nextMap[l.id] = true;
                                      });
                                      setExpandedChefLineIds(nextMap);
                                    }
                                  }}
                                  className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-black shrink-0 ${ui.cardAlt}`}
                                >
                                  {allVisibleOpen ? 'Tout réduire ▴' : 'Tout déplier ▾'}
                                </button>
                              </div>

                              {isFullChef &&
                                pendingCoChefRequests.map((req) => {
                                  const reqLine = req.requestedLineId
                                    ? huntLines.find((l) => l.id === req.requestedLineId)
                                    : null;
                                  return (
                                    <div
                                      key={req.id}
                                      className={`p-2.5 rounded-xl border-2 flex items-center justify-between gap-2 text-[11px] ${ui.badgeAmber}`}
                                    >
                                      <div className="min-w-0">
                                        <div className="font-black">
                                          {reqLine
                                            ? `👑🚩 Demande Co-Chef + Chef ${reqLine.name} : ${req.hunterName} (${req.postNumber === 'Traque' ? 'Traque' : `Poste #${req.postNumber}`})`
                                            : `👑 Demande Co-Chef : ${req.hunterName} (${req.postNumber === 'Traque' ? 'Traque' : `Poste #${req.postNumber}`})`}
                                        </div>
                                        <div className="opacity-90">
                                          Demandé à {req.requestedAt} •{' '}
                                          {reqLine ? 'Direction + encadrement de ligne' : 'Accès direction de battue'}
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-1 shrink-0">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setPendingCoChefRequests((prev) => prev.filter((x) => x.id !== req.id));
                                            if (req.requestedLineId) {
                                              setHuntLines((prev) =>
                                                prev.map((l) =>
                                                  l.id === req.requestedLineId ? { ...l, leaderApproved: true } : l
                                                )
                                              );
                                            }
                                            if (req.hunterName.trim() === sessionInfo.hunterName.trim()) {
                                              setIsApprovedCoChef(true);
                                            }
                                            showToast(
                                              reqLine
                                                ? `✓ ${req.hunterName} validé Co-Chef + Chef de ${reqLine.name} !`
                                                : `✓ ${req.hunterName} validé comme Co-Chef / Adjoint !`
                                            );
                                          }}
                                          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-black text-[11px]"
                                        >
                                          ✓ Valider
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            setPendingCoChefRequests((prev) => prev.filter((x) => x.id !== req.id));
                                            showToast(`✕ Demande refusée pour ${req.hunterName}.`);
                                          }}
                                          className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-black text-[11px]"
                                        >
                                          ✕ Refuser
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })}

                              {isFullChef &&
                                huntLines
                                  .filter(
                                    (ln) =>
                                      !ln.leaderApproved &&
                                      !pendingCoChefRequests.some((r) => r.requestedLineId === ln.id)
                                  )
                                  .map((ln) => (
                                    <div
                                      key={`pending-${ln.id}`}
                                      className={`p-2.5 rounded-xl border-2 flex items-center justify-between gap-2 text-[11px] ${ui.badgeAmber}`}
                                    >
                                      <div className="min-w-0">
                                        <div className="font-black">
                                          🔔 Demande Chef de ligne : {ln.leaderName} ({ln.leaderPost ? `Poste #${ln.leaderPost}` : 'Ligne'})
                                        </div>
                                        <div className="opacity-90">
                                          Pour {ln.icon} {ln.name}
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-1 shrink-0">
                                        <button
                                          onClick={() => {
                                            setHuntLines((prev) =>
                                              prev.map((x) => (x.id === ln.id ? { ...x, leaderApproved: true } : x))
                                            );
                                            if (ln.leaderPost === sessionInfo.postNumber) setMyLineLeaderRequested(false);
                                            showToast(`✓ ${ln.leaderName} validé comme Chef de ${ln.name} !`);
                                          }}
                                          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white font-black text-[11px]"
                                        >
                                          ✓ Valider
                                        </button>
                                        <button
                                          onClick={() => {
                                            setHuntLines((prev) =>
                                              prev.map((x) => (x.id === ln.id ? { ...x, leaderName: 'À désigner', leaderApproved: false } : x))
                                            );
                                            if (ln.leaderPost === sessionInfo.postNumber) setMyLineLeaderRequested(false);
                                            showToast(`✕ Demande refusée pour ${ln.name}.`);
                                          }}
                                          className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white font-black text-[11px]"
                                        >
                                          ✕
                                        </button>
                                      </div>
                                    </div>
                                  ))}

                              {pendingSharedPois.map((poi) => {
                                const cat = POI_CATEGORIES.find((c) => c.id === poi.categoryId) || POI_CATEGORIES[0];
                                return (
                                  <div
                                    key={`pending-poi-${poi.id}`}
                                    className={`p-2.5 rounded-xl border-2 space-y-2 text-[11px] ${
                                      poi.categoryId === 'DANGER' ? ui.badgeRed : ui.badgeAmber
                                    }`}
                                  >
                                    <div className="flex items-start justify-between gap-2">
                                      <div className="min-w-0">
                                        <div className="font-black">
                                          {cat.icon} Repère proposé : {poi.label}
                                        </div>
                                        <div className="opacity-90">
                                          Par {poi.owner || 'Chasseur'}{poi.notes ? ` • ${poi.notes}` : ''}
                                        </div>
                                      </div>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setSelectedShotId(null);
                                          setSelectedPostId(null);
                                          setSelectedPoiId(poi.id);
                                          setActiveTab('CARTE');
                                          setCarteSubView('MAP');
                                        }}
                                        className={`px-2 py-1 rounded-lg border font-black text-[10px] shrink-0 ${ui.card}`}
                                      >
                                        🗺️ Carte
                                      </button>
                                    </div>
                                    <div className="grid grid-cols-2 gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => approveSharedPoi(poi.id)}
                                        className="min-h-[36px] py-1 px-2 rounded-lg bg-emerald-600 text-white font-black text-[11px]"
                                      >
                                        ✓ Valider &amp; partager
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => rejectOrDeletePoi(poi.id, true)}
                                        className="min-h-[36px] py-1 px-2 rounded-lg bg-red-600 text-white font-black text-[11px]"
                                      >
                                        ✕ Écarter
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}

                              {/* 1-LEVEL INDIVIDUALLY COLLAPSIBLE LINE CARDS */}
                              <div className="space-y-2">
                                {visibleChefLines.map((ln) => {
                                  const linePosts = posts.filter((p) => p.lineId === ln.id);
                                  const lockedCount = linePosts.filter(isPostReady).length;
                                  const allLocked = linePosts.length > 0 && lockedCount === linePosts.length;
                                  const isOpen = Boolean(expandedChefLineIds[ln.id]);
                                  return (
                                    <div key={ln.id} className="space-y-1.5">
                                      <div
                                        style={{ borderLeftWidth: '4px', borderLeftColor: ln.color }}
                                        className={`p-2.5 rounded-xl border space-y-2 text-[11px] ${ui.cardAlt}`}
                                      >
                                        <div className="flex items-center justify-between gap-1.5">
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setExpandedChefLineIds((prev) => ({
                                                ...prev,
                                                [ln.id]: !Boolean(prev[ln.id]),
                                              }))
                                            }
                                            className="min-w-0 text-left flex-1 flex items-center gap-1.5"
                                          >
                                            <span className="font-black text-sm">{isOpen ? '▾' : '▸'}</span>
                                            <div className="min-w-0">
                                              <div className="font-black truncate">
                                                {ln.icon} {ln.name} • Chef : {ln.leaderName}
                                                {ln.leaderApproved ? ' ✓' : ' (Attente)'}
                                              </div>
                                              <div className={`text-[11px] font-bold ${allLocked ? ui.textGreen : ui.textAmber}`}>
                                                {lockedCount}/{linePosts.length} postés prêts • {isOpen ? 'Réduire' : 'Toucher pour ouvrir'}
                                              </div>
                                            </div>
                                          </button>

                                          <div className="flex items-center gap-1 shrink-0 flex-wrap justify-end">
                                            {!allLocked && linePosts.length > 0 && (
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  setPosts((prev) =>
                                                    prev.map((x) =>
                                                      x.lineId === ln.id && !isPostReady(x)
                                                        ? { ...x, manualRadioLocked: true }
                                                        : x
                                                    )
                                                  );
                                                  if (linePosts.some((x) => x.number === sessionInfo.postNumber) && !isMyPostGpsLocked) {
                                                    triggerPostGpsSync(false);
                                                  }
                                                  showToast(`✓ Toute la ${ln.name} est pointée en place !`);
                                                }}
                                                className={`min-h-[36px] px-2 rounded-xl font-black text-[11px] ${ui.badgeGreen}`}
                                                title="Pointer tous les postes restants de cette ligne en 1 clic"
                                              >
                                                ✓ Ligne placée
                                              </button>
                                            )}

                                            <button
                                              type="button"
                                              onClick={() => {
                                                if (ln.shootingOpen) {
                                                  if (traquePhase === 'TRAQUE_ACTIVE') {
                                                    setConfirmDialog({
                                                      title: `⏸️ Suspendre le tir sur ${ln.name} ?`,
                                                      message:
                                                        'Les postés de cette ligne verront la ligne suspendue et seront ré-alertés avant toute nouvelle saisie de tir.',
                                                      confirmLabel: '⏸️ Suspendre la ligne',
                                                      dangerous: true,
                                                      onConfirm: () => {
                                                        setHuntLines((prev) =>
                                                          prev.map((x) => (x.id === ln.id ? { ...x, shootingOpen: false } : x))
                                                        );
                                                        showToast(`⏸️ Tir suspendu sur ${ln.name}.`);
                                                      },
                                                    });
                                                    return;
                                                  }
                                                  setHuntLines((prev) =>
                                                    prev.map((x) => (x.id === ln.id ? { ...x, shootingOpen: false } : x))
                                                  );
                                                  showToast(`⏸️ Tir suspendu sur ${ln.name}.`);
                                                  return;
                                                }

                                                /* SAFETY VALIDATION ALERT WHEN OPENING FIRE ON AN UNPLACED LINE! */
                                                if (!allLocked) {
                                                  const missingLinePosts = linePosts.filter((p) => !isPostReady(p));
                                                  setConfirmDialog({
                                                    title: `⚠️ ${ln.name} non entièrement placée !`,
                                                    message: `${missingLinePosts.length} poste(s) ne sont pas encore confirmés sur cette ligne :`,
                                                    detailItems: missingLinePosts.map(
                                                      (mp) =>
                                                        `Poste #${mp.number} (${mp.occupants?.[0]?.name || 'Vacant / Non pointé'})`
                                                    ),
                                                    confirmLabel: '✓ Pointer toute la ligne & Ouvrir',
                                                    dangerous: false,
                                                    onConfirm: () => {
                                                      setPosts((prev) =>
                                                        prev.map((x) =>
                                                          x.lineId === ln.id && !isPostReady(x)
                                                            ? { ...x, manualRadioLocked: true }
                                                            : x
                                                        )
                                                      );
                                                      if (
                                                        linePosts.some((x) => x.number === sessionInfo.postNumber) &&
                                                        !isMyPostGpsLocked
                                                      ) {
                                                        triggerPostGpsSync(false);
                                                      }
                                                      setHuntLines((prev) =>
                                                        prev.map((x) => (x.id === ln.id ? { ...x, shootingOpen: true } : x))
                                                      );
                                                      showToast(`✓ ${ln.name} pointée complète et tir ouvert !`);
                                                    },
                                                    secondaryLabel: '⚠️ Ouvrir malgré poste(s) non confirmé(s)',
                                                    onSecondary: () => {
                                                      setHuntLines((prev) =>
                                                        prev.map((x) => (x.id === ln.id ? { ...x, shootingOpen: true } : x))
                                                      );
                                                      showToast(`⚠️ Tir ouvert sur ${ln.name} (${lockedCount}/${linePosts.length} prêts).`);
                                                    },
                                                  });
                                                  return;
                                                }

                                                setHuntLines((prev) =>
                                                  prev.map((x) => (x.id === ln.id ? { ...x, shootingOpen: true } : x))
                                                );
                                                showToast(`🎺 Tir ouvert sur ${ln.name} (${lockedCount}/${linePosts.length} en place) !`);
                                              }}
                                              className={`min-h-[36px] px-2.5 rounded-xl font-black text-[11px] border ${
                                                ln.shootingOpen
                                                  ? 'bg-emerald-700 text-white border-emerald-300'
                                                  : allLocked
                                                  ? 'bg-[#FF5500] text-[#0B120E] border-white'
                                                  : 'bg-amber-500 text-black border-black'
                                              }`}
                                            >
                                              {ln.shootingOpen
                                                ? '🟢 Ouvert • ⏸️'
                                                : allLocked
                                                ? '🎺 Ouvrir'
                                                : `⚠️ Ouvrir (${lockedCount}/${linePosts.length})`}
                                            </button>

                                            {isFullChef && (
                                              <button
                                                type="button"
                                                disabled={huntLines.length <= 1}
                                                onClick={() =>
                                                  setConfirmDialog({
                                                    title: `Supprimer ${ln.name} ?`,
                                                    message: `Les ${linePosts.length} poste(s) de cette ligne passeront en « Sans ligne ».`,
                                                    confirmLabel: 'Supprimer',
                                                    dangerous: true,
                                                    onConfirm: () => {
                                                      setHuntLines((prev) => prev.filter((x) => x.id !== ln.id));
                                                      setPosts((prev) => prev.map((p) => (p.lineId === ln.id ? { ...p, lineId: null } : p)));
                                                      showToast(`🗑️ ${ln.name} supprimée.`);
                                                    },
                                                  })
                                                }
                                                className={`min-w-[34px] min-h-[36px] rounded-xl border border-red-500/50 font-black text-[11px] disabled:opacity-35 ${
                                                  isDark ? 'text-red-400' : 'text-red-700'
                                                }`}
                                                title={`Retirer ${ln.name}`}
                                              >
                                                ✕
                                              </button>
                                            )}
                                          </div>
                                        </div>
                                      </div>

                                      {isOpen && (
                                        <div
                                          style={{ borderColor: ln.color }}
                                          className="ml-2 pl-2 border-l-2 space-y-1.5"
                                        >
                                          {linePosts.length === 0 ? (
                                            <div className={`text-[11px] italic px-2 py-1 ${ui.muted}`}>Aucun poste sur cette ligne</div>
                                          ) : (
                                            linePosts.map((p) => renderHunterRow(p, ln))
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}

                                {isFullChef && unassignedPosts.length > 0 && (
                                  <div className="space-y-1.5">
                                    <div className={`text-[11px] font-black uppercase px-1 ${ui.muted}`}>
                                      ⚪ Postes sans ligne ({unassignedPosts.length})
                                    </div>
                                    <div className="ml-2 pl-2 border-l-2 border-stone-500 space-y-1.5">
                                      {unassignedPosts.map((p) => renderHunterRow(p, null))}
                                    </div>
                                  </div>
                                )}

                                {isFullChef && huntLines.length < HUNT_LINE_PALETTE.length && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const usedNames = new Set(huntLines.map((l) => l.name));
                                      const nextMeta = HUNT_LINE_PALETTE.find((c) => !usedNames.has(c.name));
                                      if (!nextMeta) return;
                                      const newId = `line-${nextMeta.key}-${Date.now()}`;
                                      setHuntLines((prev) => [
                                        ...prev,
                                        {
                                          id: newId,
                                          name: nextMeta.name,
                                          color: nextMeta.color,
                                          icon: nextMeta.icon,
                                          leaderName: 'À désigner au rond',
                                          leaderPost: '',
                                          leaderApproved: false,
                                          shootingOpen: false,
                                        },
                                      ]);
                                      setExpandedChefLineIds((prev) => ({ ...prev, [newId]: true }));
                                      showToast(`➕ ${nextMeta.icon} ${nextMeta.name} ajoutée !`);
                                    }}
                                    className="w-full min-h-[42px] py-2 rounded-xl bg-[#1F5E3B] text-white font-black text-[11px] border border-white/25"
                                  >
                                    + Ajouter une ligne ({huntLines.length}/7)
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}

                    {/* ===================================================
                        CHEF SUB-TAB 3 : TABLEAU & FIN
                    =================================================== */}
                    {chefSubTab === 'TABLEAU' && (
                      <div className="space-y-2.5">
                        {/* DISCREET MODE & WOUNDED RESERVATION SETTINGS (FULL CHEF) */}
                        {isFullChef && (
                          <div className={`rounded-2xl border p-3 space-y-2 ${ui.card}`}>
                            <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                              Règles d&apos;affichage &amp; Bracelets en battue
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                const next = !hideTallyFromHunters;
                                setHideTallyFromHunters(next);
                                showToast(
                                  next
                                    ? '🔒 Tableau discret activé : les postés voient uniquement Ouvert / Dernier / Fermé.'
                                    : '👁️ Comptes complets visibles par tous les postés.'
                                );
                              }}
                              className={`w-full p-2.5 rounded-xl border flex items-center justify-between gap-2 text-left text-[11px] ${ui.cardAlt}`}
                            >
                              <div>
                                <div className="font-black">
                                  {hideTallyFromHunters ? '🔒 Mode Tableau discret ACTIF' : '👁️ Comptes visibles aux postés'}
                                </div>
                                <div className={ui.muted}>
                                  Masque les nombres aux postés tout en gardant 🟢 Ouvert / 🟠 Dernier / 🔴 Fermée
                                </div>
                              </div>
                              <span
                                className={`px-2.5 py-1 rounded-full font-black text-[11px] shrink-0 ${
                                  hideTallyFromHunters ? 'bg-[#1F5E3B] text-white' : ui.card
                                }`}
                              >
                                {hideTallyFromHunters ? 'ON' : 'OFF'}
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const next = !reserveBraceletOnWounded;
                                setReserveBraceletOnWounded(next);
                                showToast(
                                  next
                                    ? `🛡️ 1 bracelet provisionnel réservé par animal blessé (${BLOOD_ORG_LABEL}).`
                                    : 'Bracelets décomptés uniquement sur animal récupéré / mort à vue.'
                                );
                              }}
                              className={`w-full p-2.5 rounded-xl border flex items-center justify-between gap-2 text-left text-[11px] ${ui.cardAlt}`}
                            >
                              <div>
                                <div className="font-black">🛡️ Réserver 1 bracelet sur animal blessé</div>
                                <div className={ui.muted}>
                                  Évite le dépassement de plan de chasse pendant une recherche {BLOOD_ORG_LABEL}
                                </div>
                              </div>
                              <span
                                className={`px-2.5 py-1 rounded-full font-black text-[11px] shrink-0 ${
                                  reserveBraceletOnWounded ? 'bg-[#1F5E3B] text-white' : ui.card
                                }`}
                              >
                                {reserveBraceletOnWounded ? 'OUI' : 'NON'}
                              </span>
                            </button>
                          </div>
                        )}

                        {/* HARVEST & BRACELETS MANAGER */}
                        <div className={`rounded-2xl border p-3 space-y-2.5 ${ui.card}`}>
                          <div className="flex items-center justify-between gap-1.5">
                            <div className="min-w-0">
                              <span className={`text-[11px] font-black uppercase ${ui.textAccent} block truncate`}>
                                Prélèvements &amp; Bracelets
                              </span>
                              <h3 className="text-xs font-black truncate">
                                🦌 {harvestTally.totalHarvested} prélevé(s) • 💥 {harvestTally.totalBulletsFired} balles
                              </h3>
                            </div>
                            {isFullChef && (
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => setChefQuotaEditMode((v) => !v)}
                                  className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-black ${
                                    chefQuotaEditMode ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                                  }`}
                                >
                                  {chefQuotaEditMode ? '✓ Terminer' : '⚙️ Quotas'}
                                </button>
                                <button
                                  onClick={() => {
                                    setWizardReturnScreen('IN_SESSION');
                                    setCreateStep(4);
                                    setAppScreen('CREATE');
                                  }}
                                  className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-black ${ui.cardAlt}`}
                                >
                                  + Espèce
                                </button>
                              </div>
                            )}
                          </div>

                          {harvestTally.rows.map((r) => (
                            <div key={r.id} className={`p-2.5 rounded-xl border space-y-2 ${ui.cardAlt}`}>
                              <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                  <div className="text-xs font-black truncate">
                                    {r.icon} {r.label}
                                  </div>
                                  <div className={`text-[11px] font-bold leading-snug ${r.isClosed ? ui.textRed : ui.muted}`}>
                                    {r.unlimited
                                      ? '🏷️ Illimité (aucun bracelet requis)'
                                      : r.isClosed
                                      ? `🔴 0/${r.quota} bracelet restant — ESPÈCE FERMÉE`
                                      : r.isLastBracelet
                                      ? `🟠 DERNIER BRACELET (${r.remaining}/${r.quota})`
                                      : `🏷️ ${r.remaining} bracelet${r.remaining > 1 ? 's' : ''} restant${r.remaining > 1 ? 's' : ''} sur ${r.quota}`}
                                    {r.woundedInSearch > 0 ? ` • 🩸 ${r.woundedInSearch} ${BLOOD_ORG_LABEL}` : ''}
                                  </div>
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  <span className={`px-2 py-1 rounded-lg border text-[11px] font-black ${ui.card}`}>
                                    {r.harvested} prélevé{r.harvested > 1 ? 's' : ''}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setChefHarvestModal({
                                        speciesId: r.id,
                                        editingHarvestShotId: null,
                                        selectedPendingShotId: r.pendingShots[0]?.id || null,
                                        targetPostId: posts[0]?.id || 'p1',
                                        braceletTag: '',
                                      })
                                    }
                                    className="px-2.5 min-h-[38px] rounded-xl bg-[#1F5E3B] text-white border border-emerald-400/60 font-black text-[11px] active:scale-95"
                                  >
                                    + Attribuer
                                  </button>
                                </div>
                              </div>

                              {r.pendingShots.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setChefHarvestModal({
                                      speciesId: r.id,
                                      editingHarvestShotId: null,
                                      selectedPendingShotId: r.pendingShots[0].id,
                                      targetPostId: posts[0]?.id || 'p1',
                                      braceletTag: '',
                                    })
                                  }
                                  className={`w-full text-left px-2.5 py-1.5 rounded-xl border text-[11px] font-black ${ui.badgeAmber}`}
                                >
                                  ⏳ {r.pendingShots.length} tir(s) à confirmer ({r.pendingShots.map((s) => `Poste #${s.postNumber} ${s.hunterName.split(' ')[0]}`).join(', ')}) — Rattacher ?
                                </button>
                              )}

                              {r.harvestedShots.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 pt-0.5">
                                  {r.harvestedShots.map((s) => (
                                    <button
                                      key={`harv-${s.id}`}
                                      type="button"
                                      onClick={() =>
                                        setChefHarvestModal({
                                          speciesId: r.id,
                                          editingHarvestShotId: s.id,
                                          selectedPendingShotId: null,
                                          targetPostId: s.postId || 'p1',
                                          braceletTag: s.braceletTag || '',
                                        })
                                      }
                                      className={`px-2.5 py-1 rounded-full border text-[11px] font-black flex items-center gap-1 ${ui.card}`}
                                    >
                                      <span className={ui.textGreen}>✓</span>
                                      <span>Poste #{s.postNumber} {s.hunterName.split(' ')[0]}</span>
                                      <span className={s.braceletTag ? `${ui.textAccent} font-mono` : ui.muted}>
                                        {s.braceletTag ? `• 🏷️ ${s.braceletTag}` : '• + Bracelet'}
                                      </span>
                                      <span>✏️</span>
                                    </button>
                                  ))}
                                </div>
                              )}

                              {chefQuotaEditMode && isFullChef && (
                                <div className="pt-2 border-t border-black/15 flex items-center justify-between gap-2 text-[11px] flex-wrap">
                                  <span className={`font-bold ${ui.muted}`}>🏷️ Bracelets du jour :</span>
                                  {r.unlimited ? (
                                    <div className="flex items-center gap-1.5">
                                      <span className={`font-black ${ui.textGreen}`}>∞ Illimité</span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setHuntQuotas((prev) =>
                                            prev.map((q) => (q.id === r.id ? { ...q, unlimited: false, quota: Math.max(1, r.harvested + 1) } : q))
                                          )
                                        }
                                        className={`px-2.5 py-1 rounded-lg border font-black ${ui.card}`}
                                      >
                                        Limiter
                                      </button>
                                    </div>
                                  ) : (
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setHuntQuotas((prev) =>
                                            prev.map((q) => (q.id === r.id ? { ...q, quota: Math.max(0, q.quota - 1) } : q))
                                          )
                                        }
                                        className={`min-w-[36px] py-1 px-2 rounded-lg border font-black ${ui.card}`}
                                      >
                                        −1
                                      </button>
                                      <span className={`px-1.5 font-black ${ui.textAccent}`}>{r.quota} alloué(s)</span>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setHuntQuotas((prev) =>
                                            prev.map((q) => (q.id === r.id ? { ...q, quota: q.quota + 1 } : q))
                                          )
                                        }
                                        className={`min-w-[36px] py-1 px-2 rounded-lg border font-black ${ui.card}`}
                                      >
                                        +1
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setHuntQuotas((prev) =>
                                            prev.map((q) =>
                                              q.id === r.id
                                                ? { ...q, quota: r.isClosed ? Math.max(1, r.harvested + 1) : 0, unlimited: false }
                                                : q
                                            )
                                          );
                                          showToast(
                                            r.isClosed
                                              ? `🟢 Espèce ${r.label} réouverte.`
                                              : `🔴 Espèce ${r.label} fermée manuellement par le Chef.`
                                          );
                                        }}
                                        className={`py-1 px-2 rounded-lg font-black text-[11px] ${
                                          r.isClosed ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                                        }`}
                                      >
                                        {r.isClosed ? '🟢 Rouvrir' : '🔴 Fermer'}
                                      </button>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* ALL SHOTS RECAP */}
                        {(() => {
                          const chefAllActiveShots = shots.filter((s) => !s.archived);
                          const chefDisplayedShots =
                            chefShotsFilter === 'ALL'
                              ? chefAllActiveShots
                              : chefAllActiveShots.filter((s) => s.traqueNumber === currentTraqueNum);
                          const chefTotalBullets = chefDisplayedShots.reduce((acc, s) => acc + (s.bulletsCount || 1), 0);
                          const chefWoundedCount = chefDisplayedShots.filter(
                            (s) => s.currentStatus === 'RECHERCHE_SANG' || s.initialOutcome === 'BLESSE'
                          ).length;
                          const chefToVerifyCount = chefDisplayedShots.filter((s) => s.currentStatus === 'A_VERIFIER').length;

                          return (
                            <div className={`rounded-2xl border p-3 space-y-2 ${ui.card}`}>
                              <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                  <span className={`text-[11px] font-black uppercase ${ui.textAccent} block`}>
                                    🎯 Tous les tirs ({chefDisplayedShots.length})
                                  </span>
                                  <div className="text-[11px] font-black truncate">
                                    💥 {chefTotalBullets} balle(s) • 🩸 {chefWoundedCount} {BLOOD_ORG_LABEL} • ⏳ {chefToVerifyCount} à vérifier
                                  </div>
                                </div>
                                <div className="flex items-center gap-1 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => setChefShotsFilter((f) => (f === 'CURRENT' ? 'ALL' : 'CURRENT'))}
                                    className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-black ${ui.cardAlt}`}
                                  >
                                    {chefShotsFilter === 'CURRENT' ? `Battue #${currentTraqueNum}` : 'Journée'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setChefShotsExpanded((v) => !v)}
                                    className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-black ${ui.cardAlt}`}
                                  >
                                    {chefShotsExpanded ? 'Réduire ▴' : 'Détail ▾'}
                                  </button>
                                </div>
                              </div>

                              {chefShotsExpanded && (
                                <div className="space-y-1.5">
                                  {chefDisplayedShots.length === 0 ? (
                                    <div className={`text-[11px] font-bold p-2.5 rounded-xl border ${ui.cardAlt}`}>
                                      Aucun tir déclaré sur cette battue pour l&apos;instant.
                                    </div>
                                  ) : (
                                    chefDisplayedShots.map((s) => {
                                      const vis = getShotVisualMeta(s);
                                      const sp = getSpeciesMeta(s.species);
                                      const shotPost = posts.find((p) => p.id === s.postId);
                                      const shotLine = huntLines.find((l) => l.id === shotPost?.lineId);
                                      const bc = s.bulletsCount || 1;
                                      return (
                                        <div
                                          key={`chef-recap-${s.id}`}
                                          className={`p-2 rounded-xl border flex items-center justify-between gap-1.5 text-[11px] ${ui.cardAlt}`}
                                        >
                                          <div className="min-w-0">
                                            <div className="font-black truncate flex items-center gap-1">
                                              {shotLine && <span>{shotLine.icon}</span>}
                                              <span className={`${ui.textAccent}`}>Poste #{s.postNumber}</span>
                                              <span>• {s.hunterName}</span>
                                              <span className="px-1.5 py-0.5 rounded text-[11px] text-white" style={{ backgroundColor: vis.color }}>
                                                {vis.label}
                                              </span>
                                            </div>
                                            <div className={`text-[11px] font-semibold truncate ${ui.muted}`}>
                                              Battue #{s.traqueNumber} • {s.timestamp} • {sp.icon} {sp.label} • {bc} balle{bc > 1 ? 's' : ''} • {formatShotDistance(s)}
                                            </div>
                                          </div>
                                          <div className="flex items-center gap-1 shrink-0">
                                            <button
                                              type="button"
                                              onClick={() => {
                                                setSelectedShotId(s.id);
                                                setActiveTab('CARTE');
                                                setCarteSubView('MAP');
                                              }}
                                              className="min-h-[36px] px-2.5 rounded-lg bg-[#FF5500] text-[#0B120E] font-black text-[11px]"
                                            >
                                              Carte →
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => setBloodDogSheetShotId(s.id)}
                                              className="min-h-[36px] px-2.5 rounded-lg bg-red-600 text-white font-black text-[11px]"
                                              title="Fiche Conducteur UNUCR"
                                            >
                                              🩸
                                            </button>
                                          </div>
                                        </div>
                                      );
                                    })
                                  )}
                                </div>
                              )}
                            </div>
                          );
                        })()}
                        {/* ENCHAÎNEMENT & CLÔTURE BILAN (AT END OF TABLEAU & FIN) */}
                        {isFullChef && (
                          <div className={`rounded-2xl border p-3 space-y-2.5 ${ui.card}`}>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-black">🏁 Fin de battue &amp; Clôture (Battue #{currentTraqueNum})</span>
                              <button
                                onClick={() => setNewTraqueModalOpen(true)}
                                className="min-h-[40px] px-3 rounded-full bg-[#FF5500] text-[#0B120E] font-black text-[11px] shrink-0"
                              >
                                🔄 Battue #{traquesHistory.length + 1}
                              </button>
                            </div>
                            <button onClick={() => setBilanModalOpen(true)} className={`w-full min-h-[48px] py-3 text-xs ${ui.primaryBtn}`}>
                              📊 CLÔTURER &amp; GÉNÉRER LE BILAN DE LA CHASSE
                            </button>
                          </div>
                        )}
                      </div>
                    )}

                    {/* ===================================================
                        CHEF SUB-TAB 1 : PARTAGE & SYNCHRONISATION HORS-RÉSEAU
                    =================================================== */}
                    {chefSubTab === 'PARTAGE' && (() => {
                      const chefHasPost = Boolean(
                        sessionInfo.postNumber && sessionInfo.postNumber !== 'À attribuer'
                      );
                      const chefInTraque = simRole === 'RABATTEUR';
                      const highlightQrCard = traquePhase === 'FIN_RELEVE' || activeShots.length > 0;
                      return (
                      <div className="space-y-2.5">
                        {/* 1. INVITATION PIN, LINK & ENTRY QR MASTER */}
                        <div className={`rounded-2xl border p-3 space-y-2.5 ${ui.card}`}>
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                                1. Invitation &amp; Code de la chasse
                              </div>
                              <div className="text-lg font-black tracking-wider">#{sessionInfo.pin}</div>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                showToast(`📋 Lien d'invitation https://halaou.app/j/${sessionInfo.pin} copié !`)
                              }
                              className={`min-h-[42px] px-3 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                            >
                              📋 Copier le lien
                            </button>
                          </div>
                          <div className={`px-2.5 py-2 rounded-xl border font-mono text-[11px] truncate ${ui.cardAlt}`}>
                            https://halaou.app/j/{sessionInfo.pin}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const inviteText = `🦌 Rejoins la chasse « ${sessionInfo.name} » sur Halaou :\n👉 https://halaou.app/j/${sessionInfo.pin}\nCode chasse : #${sessionInfo.pin}`;
                              if (navigator.clipboard && navigator.clipboard.writeText) {
                                navigator.clipboard.writeText(inviteText).catch(() => {});
                              }
                              showToast(`💬 Invitation WhatsApp / SMS prête (https://halaou.app/j/${sessionInfo.pin}) !`);
                            }}
                            className={`w-full min-h-[46px] py-2.5 px-3 text-xs ${ui.primaryBtn}`}
                          >
                            💬 Inviter sur WhatsApp / SMS
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setQrDisplayRoleMode('CHEF_MASTER');
                              openP2pModal('QR');
                            }}
                            className="w-full min-h-[44px] py-2.5 px-3 rounded-xl bg-[#1F5E3B] text-white border border-emerald-400/50 font-black text-xs leading-tight"
                          >
                            🏁 Présenter le QR du Chef (Entrée &amp; Enceinte)
                          </button>
                          <div className={`text-[11px] leading-snug ${ui.muted}`}>
                            ℹ️ Ce QR transmet l&apos;enceinte, les postes et le règlement (hors fond de carte IGN — utilisez le partage côte à côte ci-dessous pour les cartes).
                          </div>
                        </div>

                        {/* 2. VOTRE PLACE POUR CETTE BATTUE (ADR-022 CHEF PLACEMENT NUDGE) */}
                        {chefInTraque || chefHasPost ? (
                          <div
                            className={`rounded-2xl border p-3 flex items-center justify-between gap-2 ${ui.card} ${
                              chefInTraque || isMyPostGpsLocked
                                ? isDark
                                  ? 'border-emerald-500/70'
                                  : 'border-emerald-700'
                                : ''
                            }`}
                          >
                            <div className="min-w-0">
                              <div
                                className={`text-[11px] font-black uppercase ${
                                  chefInTraque || isMyPostGpsLocked ? ui.textGreen : ui.textAmber
                                }`}
                              >
                                2. Votre place pour cette battue
                              </div>
                              <div className="text-xs font-black truncate">
                                {chefInTraque
                                  ? '🐕 Votre place : Dans la traque'
                                  : isMyPostGpsLocked
                                  ? `🟢 Votre poste : Poste #${sessionInfo.postNumber} • Confirmé`
                                  : `🟠 Votre poste : Poste #${sessionInfo.postNumber} • À confirmer`}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setActiveTab('POSTE')}
                              className={`min-h-[40px] px-3 rounded-xl border font-black text-[11px] shrink-0 ${ui.cardAlt}`}
                            >
                              {chefInTraque || isMyPostGpsLocked ? 'Voir →' : 'Confirmer →'}
                            </button>
                          </div>
                        ) : (
                          <div className={`rounded-2xl border-2 border-[#FF5500]/75 p-3 space-y-2 ${ui.card}`}>
                            <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                              2. Votre place pour cette battue
                            </div>
                            <div className="text-xs font-black">
                              Code partagé ? Pensez à prendre votre poste
                            </div>
                            <div className={`text-[11px] leading-snug ${ui.muted}`}>
                              {posts.length > 0
                                ? 'Choisissez votre poste pour activer vos angles 30° et vos voisins, ou passez dans la traque.'
                                : 'Aucun poste tracé pour le moment : placez vos postes ou passez dans la traque.'}
                            </div>
                            <div className="grid grid-cols-2 gap-2 pt-0.5">
                              <button
                                type="button"
                                onClick={() => {
                                  if (posts.length > 0) {
                                    setActiveTab('POSTE');
                                    setPosteSelectorOpen(true);
                                  } else {
                                    setWizardReturnScreen('IN_SESSION');
                                    setCreateStep(3);
                                    setAppScreen('CREATE');
                                  }
                                }}
                                className={`min-h-[44px] py-2 px-2.5 rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-[11px] border-2 ${
                                  isDark ? 'border-white' : 'border-[#0B120E]'
                                }`}
                              >
                                {posts.length > 0 ? '🎯 Choisir mon poste →' : '🗺️ Placer des postes →'}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setSimRole('RABATTEUR');
                                  setActiveTab('POSTE');
                                  showToast('🐕 Vous passez dans la traque pour cette battue.');
                                }}
                                className={`min-h-[44px] py-2 px-2.5 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                              >
                                🐕 Aller dans la traque
                              </button>
                            </div>
                          </div>
                        )}

                        {/* 3. P2P PROXIMITY BROADCAST */}
                        <div className={`rounded-2xl border-2 ${p2pRelayActive ? 'border-emerald-600' : isDark ? 'border-[#264232]' : 'border-[#CFD8D0]'} p-3 space-y-2.5 ${ui.card}`}>
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className={`text-[11px] font-black uppercase ${isDark ? 'text-emerald-400' : 'text-emerald-800'}`}>
                                3. Cartes IGN &amp; Tirs côte à côte (Sans réseau)
                              </span>
                              <h3 className="text-xs font-black">
                                {p2pRelayActive
                                  ? '● Relais actif : Cartes + Règles + Tirs redistribués'
                                  : '○ Partage de proximité en pause'}
                              </h3>
                            </div>
                            <button
                              onClick={() => {
                                const next = !p2pRelayActive;
                                setP2pRelayActive(next);
                                showToast(
                                  next
                                    ? '📡 Partage activé : cartes et tirs circulent côte à côte !'
                                    : 'Partage mis en pause.'
                                );
                              }}
                              className={`min-h-[42px] px-3 rounded-full font-black text-[11px] border-2 ${
                                p2pRelayActive ? 'bg-emerald-700 text-white border-white' : ui.cardAlt
                              }`}
                            >
                              {p2pRelayActive ? '✓ Actif' : 'Activer'}
                            </button>
                          </div>

                          <button
                            onClick={() => openP2pModal('P2P')}
                            className={`w-full min-h-[44px] py-2 px-3 rounded-xl border font-black text-[11px] leading-tight ${ui.cardAlt}`}
                          >
                            📱 Copier cartes ou synchroniser côte à côte →
                          </button>
                        </div>

                        {/* 4. TWO-STEP QR ROUNDTRIP FOR TOTAL DEAD-ZONE CONVERGENCE */}
                        <div
                          className={`rounded-2xl p-3 space-y-2 ${ui.card} ${
                            highlightQrCard ? 'border-2 border-[#FF5500]' : 'border'
                          }`}
                        >
                          <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                            4. Bilan Zone Blanche par QR Code (Aller-Retour)
                          </div>
                          <div className={`text-[11px] leading-snug ${ui.muted}`}>
                            En l&apos;absence totale de 4G et de relais côte à côte, récoltez d&apos;abord les tirs puis affichez votre QR Bilan consolidé à l&apos;équipe :
                          </div>
                          <button
                            type="button"
                            onClick={() => setQrScannerOpen(true)}
                            className={`w-full min-h-[46px] py-2.5 px-3 rounded-xl font-black text-[11px] flex items-center justify-between gap-2 border ${
                              isDark
                                ? 'bg-[#FF5500]/15 border-[#FF5500] text-orange-200 hover:bg-[#FF5500]/25'
                                : 'bg-orange-50 border-[#FF5500] text-orange-950 hover:bg-orange-100'
                            }`}
                          >
                            <span>📷 1. Scanner les QR des chasseurs</span>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FF5500] text-[#0B120E] text-[11px] shrink-0">
                              Rafale ({qrScannedHunters.length}/{posts.filter((p) => p.occupants?.length > 0).length})
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setQrDisplayRoleMode('CHEF_MASTER');
                              openP2pModal('QR');
                            }}
                            className="w-full min-h-[46px] py-2.5 px-3 rounded-xl bg-[#1F5E3B] text-white border border-emerald-400/50 font-black text-[11px] flex items-center justify-between gap-2"
                          >
                            <span>🏁 2. Redistribuer : QR Bilan du Chef</span>
                            <span className="px-2 py-0.5 rounded-full bg-black/30 text-emerald-200 text-[10px] shrink-0">
                              {activeShots.length} tir(s)
                            </span>
                          </button>
                        </div>
                      </div>
                      );
                    })()}
                  </div>
                );
              })()}

              {/* =============================================================
                  TAB 4 : RÉGLAGES / PARAMÈTRES (2 SOUS-ONGLETS : TERRAIN & PROFIL | CARTES & PARTAGE)
              ============================================================= */}
              {activeTab === 'PARAMETRES' && (
                <div className="p-3 space-y-2.5 overflow-y-auto">
                  {/* SEGMENTED SUB-TABS FOR PARAMETRES */}
                  <div className={`grid grid-cols-2 p-1 rounded-2xl border gap-1 ${ui.card}`}>
                    <button
                      type="button"
                      onClick={() => setSettingsSubTab('TERRAIN')}
                      className={`min-h-[42px] py-2 px-2 rounded-xl font-black text-[11px] leading-tight transition-all ${
                        settingsSubTab === 'TERRAIN' ? 'bg-[#1F5E3B] text-white shadow' : ui.muted
                      }`}
                    >
                      🔫 Terrain &amp; Profil
                    </button>
                    <button
                      type="button"
                      onClick={() => setSettingsSubTab('CARTES')}
                      className={`min-h-[42px] py-2 px-2 rounded-xl font-black text-[11px] leading-tight transition-all ${
                        settingsSubTab === 'CARTES' ? 'bg-[#1F5E3B] text-white shadow' : ui.muted
                      }`}
                    >
                      🗺️ Cartes &amp; Partage
                    </button>
                  </div>

                  {settingsSubTab === 'TERRAIN' ? (
                    <>
                      {/* 1. AFFICHAGE, SILENCE DE POSTE & VERROUILLAGE POCHE */}
                      <div className={`rounded-2xl border p-3 space-y-2.5 ${ui.card}`}>
                        <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                          1. Affichage terrain, Silence &amp; Poche
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setTheme('dark')}
                            className={`min-h-[44px] py-2 px-2 rounded-xl font-black text-xs border-2 leading-tight ${
                              isDark ? 'bg-[#1F5E3B] text-white border-[#FF5500]' : ui.cardAlt
                            }`}
                          >
                            🌑 Sombre Sous-Bois
                          </button>
                          <button
                            onClick={() => setTheme('light')}
                            className={`min-h-[44px] py-2 px-2 rounded-xl font-black text-xs border-2 leading-tight ${
                              !isDark ? 'bg-[#FF5500] text-[#0B120E] border-[#1F5E3B]' : ui.cardAlt
                            }`}
                          >
                            ☀️ Clair Plein Soleil
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            const next = !silentPostMode;
                            setSilentPostMode(next);
                            showToast(
                              next
                                ? '🔕 Mode Silence de poste activé : zéro sonnerie ni flash lumineux.'
                                : '🔔 Sons et notifications réactivés.'
                            );
                          }}
                          className={`w-full p-2.5 rounded-xl border flex items-center justify-between gap-2 text-left text-[11px] ${ui.cardAlt}`}
                        >
                          <div>
                            <div className="font-black">🔕 Mode Silence de Poste</div>
                            <div className={ui.muted}>Coupe bips sonores et flash lumineux quand le gibier approche</div>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full font-black text-[11px] shrink-0 ${
                              silentPostMode ? 'bg-[#1F5E3B] text-white' : ui.card
                            }`}
                          >
                            {silentPostMode ? 'ACTIF' : 'OFF'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const next = !pocketLockEnabled;
                            setPocketLockEnabled(next);
                            showToast(
                              next
                                ? '🔒 Verrouillage tactile poche/pluie activé sur la carte.'
                                : '🔓 Verrouillage poche/pluie désactivé.'
                            );
                          }}
                          className={`w-full p-2.5 rounded-xl border flex items-center justify-between gap-2 text-left text-[11px] ${ui.cardAlt}`}
                        >
                          <div>
                            <div className="font-black">🌧️ Verrouillage tactile poche / pluie</div>
                            <div className={ui.muted}>Évite les clics accidentels quand l&apos;écran est mouillé</div>
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full font-black text-[11px] shrink-0 ${
                              pocketLockEnabled ? 'bg-[#1F5E3B] text-white' : ui.card
                            }`}
                          >
                            {pocketLockEnabled ? 'ACTIF' : 'OFF'}
                          </span>
                        </button>
                      </div>

                      {/* 2. MODE DECLARATION DE TIR */}
                      <div className={`rounded-2xl border p-3 space-y-2 ${ui.card}`}>
                        <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>2. Mode Déclaration de Tir</div>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setUxShotMode('HUD_1_SCREEN')}
                            className={`min-h-[44px] py-2 px-2 rounded-xl font-black text-[11px] border-2 leading-tight ${
                              uxShotMode === 'HUD_1_SCREEN' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                            }`}
                          >
                            Mode Direct (Viseur photo)
                          </button>
                          <button
                            onClick={() => setUxShotMode('GUIDED_2_STEP')}
                            className={`min-h-[44px] py-2 px-2 rounded-xl font-black text-[11px] border-2 leading-tight ${
                              uxShotMode === 'GUIDED_2_STEP' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                            }`}
                          >
                            Mode Guidé (2 étapes)
                          </button>
                        </div>
                      </div>

                      {/* 3. PROFIL, ARME / CALIBRE & TERRITOIRE */}
                      <div className={`rounded-2xl border p-3 space-y-2.5 text-[11px] ${ui.card}`}>
                        <div className={`text-[11px] font-black uppercase ${ui.textGreen}`}>
                          3. Profil, Arme &amp; Territoire
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[11px] font-black block">
                            🔫 Mon arme / calibre habituel :
                          </label>
                          <div className="flex flex-wrap gap-1.5">
                            {COMMON_CALIBERS.map((cal) => {
                              const active = hunterCaliber.trim().toLowerCase() === cal.toLowerCase();
                              return (
                                <button
                                  key={cal}
                                  type="button"
                                  onClick={() => {
                                    setHunterCaliber(cal);
                                    showToast(`🔫 Calibre « ${cal} » enregistré pour vos prochains tirs.`);
                                  }}
                                  className={`px-2.5 py-1.5 rounded-lg border font-black text-[11px] ${
                                    active ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                                  }`}
                                >
                                  {cal}
                                </button>
                              );
                            })}
                          </div>
                          <input
                            type="text"
                            value={hunterCaliber}
                            onChange={(e) => setHunterCaliber(e.target.value)}
                            placeholder="Ou saisie libre (ex : 9,3×62 — Norma Oryx 18,5 g)"
                            className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${ui.cardAlt}`}
                          />
                          <div className={ui.muted}>
                            Pré-rempli automatiquement sur vos prochains tirs et fiches {BLOOD_ORG_LABEL}.
                          </div>
                        </div>

                        <div className="space-y-1 pt-1 border-t border-black/15">
                          <label className="text-[11px] font-bold block">Société de chasse / Territoire (optionnel) :</label>
                          <input
                            type="text"
                            value={territoryName}
                            onChange={(e) => setTerritoryName(e.target.value)}
                            placeholder="Ex : ACCA Saint-Michel"
                            className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${ui.cardAlt}`}
                          />
                        </div>

                        <div>
                          📜 Consignes lues et confirmées :{' '}
                          <strong>Aujourd&apos;hui à {rulesAckTimestamp} (Règlement enregistré)</strong>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* 1. CARTES IGN HORS-LIGNE (+300 M) */}
                      <div className={`rounded-2xl border-2 ${mapsDownloaded ? 'border-emerald-600/80' : 'border-red-500'} p-3 space-y-2.5 ${ui.card}`}>
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                              1. Cartes du secteur (+300 m)
                            </span>
                            <h3 className="text-xs font-black">
                              {mapsDownloaded
                                ? '✓ Carte complète enregistrée (14,2 Mo)'
                                : '⚠️ Cartes du secteur absentes (0 Mo)'}
                            </h3>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-mono font-black text-[11px] shrink-0 ${
                              mapsDownloaded ? ui.badgeGreen : 'bg-red-600 text-white'
                            }`}
                          >
                            {ignDownloadProgress}%
                          </span>
                        </div>

                        <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-black/40' : 'bg-stone-300'}`}>
                          <div
                            className={`h-full transition-all duration-300 ${mapsDownloaded ? 'bg-emerald-500' : 'bg-red-500'}`}
                            style={{ width: `${ignDownloadProgress}%` }}
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          {[
                            '✓ Carte IGN',
                            '✓ Satellite HD',
                            '✓ Forêts ONF',
                            '✓ Cadastre',
                          ].map((txt) => (
                            <div key={txt} className="py-1.5 px-2 rounded-lg font-black text-[11px] border bg-[#1F5E3B] text-white border-white/40 text-center">
                              {txt}
                            </div>
                          ))}
                        </div>

                        <div className="space-y-2 pt-0.5">
                          <button
                            onClick={() => startIgnDownload('4G_DOWNLOADING')}
                            className={`w-full min-h-[48px] py-2.5 px-3 rounded-xl border-2 font-black text-xs flex items-center justify-between gap-2 text-left ${
                              mapsDownloaded ? ui.cardAlt : 'bg-[#FF5500] text-[#0B120E] border-white shadow'
                            }`}
                          >
                            <div className="leading-tight">
                              <div>📥 {mapsDownloaded ? 'Mettre à jour la carte complète (14,2 Mo)' : 'Télécharger la carte complète (14,2 Mo)'}</div>
                              <div className={`text-[11px] font-bold ${mapsDownloaded ? ui.muted : 'text-[#0B120E]/85'}`}>
                                Carte IGN + Photo satellite HD + Forêts ONF
                              </div>
                            </div>
                            <span className="text-sm font-black shrink-0">→</span>
                          </button>

                          <button
                            onClick={() => openP2pModal('P2P')}
                            className="w-full min-h-[48px] py-2.5 px-3 rounded-xl bg-[#1F5E3B] text-white border border-white/40 font-black text-xs flex items-center justify-between gap-2 text-left"
                          >
                            <div className="leading-tight">
                              <div>📲 Copier depuis un chasseur proche</div>
                              <div className="text-[11px] font-bold text-emerald-100">
                                Sans réseau • Cartes &amp; Règlement côte à côte
                              </div>
                            </div>
                            <span className="px-2.5 py-1 rounded-lg bg-black/30 text-[11px] text-amber-300 shrink-0">Côte à côte</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => startIgnDownload('4G_DOWNLOADING')}
                            className={`w-full py-1 px-2 text-center text-[11px] font-bold underline ${ui.muted}`}
                          >
                            ⚡ Connexion très lente ? Prendre uniquement le Plan IGN sans photo satellite (2,4 Mo)
                          </button>

                          {mapsDownloaded && (
                            <button
                              onClick={() =>
                                setConfirmDialog({
                                  title: 'Effacer les cartes hors-ligne ?',
                                  message:
                                    'Si vous n’avez pas de réseau sur le terrain, l’application n’aura plus de fond IGN ni satellite en mémoire.',
                                  confirmLabel: 'Effacer les cartes',
                                  dangerous: true,
                                  onConfirm: purgeIgnCache,
                                })
                              }
                              className={`w-full min-h-[42px] py-2 px-3 rounded-xl font-black text-[11px] ${ui.badgeRed}`}
                            >
                              🗑️ Effacer les cartes enregistrées
                            </button>
                          )}
                        </div>
                      </div>

                      {/* 2. PARTAGE ENTRE CHASSEURS PROCHES & QR */}
                      <div className={`rounded-2xl border p-3 space-y-2 ${ui.card}`}>
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                              2. Partage entre chasseurs proches
                            </span>
                            <div className="text-xs font-black">
                              {p2pRelayActive ? '● Relais proximité actif (côte à côte)' : '○ Relais de proximité en pause'}
                            </div>
                          </div>
                          <button
                            onClick={() => setP2pRelayActive(!p2pRelayActive)}
                            className={`min-h-[40px] px-3 rounded-full font-black text-[11px] border ${
                              p2pRelayActive ? 'bg-emerald-600 text-white border-white' : ui.cardAlt
                            }`}
                          >
                            {p2pRelayActive ? 'Actif' : 'Inactif'}
                          </button>
                        </div>
                        <div className={`text-[11px] leading-snug ${ui.muted}`}>
                          Côte à côte : transmet les cartes IGN (14,2 Mo) et les tirs sans réseau. QR Code : transmet uniquement les données/tirs (hors fond de carte).
                        </div>
                        <button
                          onClick={() => openP2pModal('P2P')}
                          className={`w-full min-h-[42px] py-2 px-3 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                        >
                          📡 Ouvrir le Partage Proximité &amp; QR →
                        </button>
                      </div>

                      {/* 3. SAUVEGARDE SERVEUR (4G / WI-FI) — DISTINCT FROM PROXIMITY P2P! */}
                      <div className={`rounded-2xl border p-3 space-y-2 ${ui.card}`}>
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <span className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                              3. Sauvegarde Serveur (4G / Wi-Fi)
                            </span>
                            <div className="text-xs font-black">
                              {pendingCloudOutboxCount > 0
                                ? `⏳ ${pendingCloudOutboxCount} mise(s) à jour en attente de réseau`
                                : '✓ Carnet synchronisé avec le serveur'}
                            </div>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[11px] font-black ${isOfflineZoneBlanche ? ui.badgeAmber : ui.badgeGreen}`}>
                            {isOfflineZoneBlanche ? '📴 Hors réseau' : '📶 En ligne'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (isOfflineZoneBlanche) {
                              showToast('📴 Pas de réseau 4G/Wi-Fi : sauvegarde locale conservée sur ce téléphone.');
                            } else {
                              setPendingCloudOutboxCount(0);
                              showToast('✓ Mises à jour envoyées au serveur !');
                            }
                          }}
                          className={`w-full min-h-[40px] py-2 px-3 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                        >
                          ☁️ Envoyer les mises à jour en attente
                        </button>
                      </div>

                      {/* 4. ÉTAT DES CAPTEURS & BATTERIE */}
                      <div className={`rounded-2xl border p-3 space-y-1.5 text-[11px] ${ui.card}`}>
                        <div className={`text-[11px] font-black uppercase ${ui.textGreen}`}>
                          4. État des Capteurs &amp; Carnet de Battue
                        </div>
                        <div>
                          📒 Carnet de battue : <strong>Enregistré sur ce téléphone (sauvegarde automatique hors réseau)</strong>
                        </div>
                        <div>
                          🧭 Boussole du téléphone :{' '}
                          <strong>
                            {magnetometerState === 'ANOMALY'
                              ? 'Perturbée par du métal (canon d’arme proche !)'
                              : magnetometerState === 'UNAVAILABLE'
                              ? 'Non disponible (Recalage visuel sur vue aérienne)'
                              : 'Fiable (Calibrée)'}
                          </strong>
                        </div>
                        <div>🔋 Batterie : <strong>GPS coupé au verrouillage de votre poste</strong></div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </main>

            {/* ===============================================================
                BOTTOM NAVIGATION BAR (DYNAMIC POSTE / 🐕 TRAQUE + ROLE-GUARDED CHEF TAB)
            =============================================================== */}
            <nav className="h-[74px] border-t-2 border-[#FF5500] bg-[#1F5E3B] text-white px-2 flex items-center justify-between gap-1 shrink-0 shadow-2xl">
              <button
                onClick={() => setActiveTab('POSTE')}
                className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${
                  activeTab === 'POSTE'
                    ? 'bg-black/30 text-white font-black border-b-2 border-[#FF5500]'
                    : 'text-emerald-100/85 hover:text-white'
                }`}
              >
                {simRole === 'RABATTEUR' ? <span className="text-sm leading-none">🐕</span> : <IconTarget />}
                <span className="text-[11px] mt-0.5 font-black uppercase">
                  {simRole === 'RABATTEUR' ? 'Traque' : 'Poste'}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('CARTE')}
                className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${
                  activeTab === 'CARTE'
                    ? 'bg-black/30 text-white font-black border-b-2 border-[#FF5500]'
                    : 'text-emerald-100/85 hover:text-white'
                }`}
              >
                <IconMap />
                <span className="text-[11px] mt-0.5 font-black uppercase">Carte</span>
              </button>

              {/* CENTRAL ENLARGED SHOT BUTTON (OPTION 1 PILL) */}
              <div className="px-1.5 flex items-center justify-center shrink-0">
                <button
                  onClick={() => openShotWizard()}
                  className="px-5 h-12 rounded-full bg-[#FF5500] hover:bg-[#FF6214] text-[#0B120E] font-black border-2 border-white ring-4 ring-[#FF5500]/90 shadow-xl flex items-center justify-center gap-1.5 active:scale-95 transition-all"
                >
                  <IconTarget />
                  <span className="text-sm font-black tracking-wider">+ TIR</span>
                </button>
              </div>

              {(isFullChef || simRole === 'CHEF_LIGNE') && (
                <button
                  onClick={() => setActiveTab('CHEF')}
                  className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${
                    activeTab === 'CHEF'
                      ? 'bg-black/30 text-white font-black border-b-2 border-[#FF5500]'
                      : 'text-emerald-100/85 hover:text-white'
                  }`}
                >
                  <IconCrown />
                  <span className="text-[11px] mt-0.5 font-black uppercase">
                    {isApprovedCoChef && simRole !== 'CHEF' ? 'Co-Chef' : 'Chef'}
                  </span>
                </button>
              )}

              <button
                onClick={() => setActiveTab('PARAMETRES')}
                className={`flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl transition-all ${
                  activeTab === 'PARAMETRES'
                    ? 'bg-black/30 text-white font-black border-b-2 border-[#FF5500]'
                    : 'text-emerald-100/85 hover:text-white'
                }`}
              >
                <IconGear />
                <span className="text-[11px] mt-0.5 font-black uppercase">Réglages</span>
              </button>
            </nav>
          </>
        )}

        {/* ===================================================================
            MODAL : SHOT DECLARATION (+ TIR)
        =================================================================== */}
        {shotWizardOpen && (() => {
          const isProxyShot = Boolean(
            shotTargetPostOverride && String(shotTargetPostOverride.number) !== String(sessionInfo.postNumber)
          );
          const editingShotObj = editingShotId ? shots.find((s) => s.id === editingShotId) : null;
          const activeOriginPostObj =
            shotTargetPostOverride ||
            (editingShotObj?.postId ? posts.find((p) => p.id === editingShotObj.postId) : null) ||
            myPostObj;
          const canGoBackInShotModal =
            wizardStage !== 'QUALIFY' &&
            wizardStage !== 'SAVED_FLASH' &&
            !(wizardStage === 'CONE_ADJUST' && (isProxyShot || editingShotId));

          return (
          <div className={`absolute inset-0 z-50 flex flex-col ${ui.appBg}`}>
            <div className="px-2.5 py-2 border-b-2 border-[#FF5500] bg-[#1F5E3B] text-white flex items-center justify-between gap-1.5 shrink-0">
              <div className="flex items-center gap-1.5 min-w-0">
                {canGoBackInShotModal ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (wizardStage === 'CAMERA_IMPACT') {
                        if (uxShotMode === 'GUIDED_2_STEP') {
                          setWizardStage('QUALIFY');
                        } else {
                          setShotWizardOpen(false);
                        }
                      } else if (wizardStage === 'CAMERA_FLIGHT') {
                        setWizardStage('CAMERA_IMPACT');
                      } else if (wizardStage === 'CONE_ADJUST') {
                        setWizardStage(draftOutcome === 'BLESSE' ? 'CAMERA_FLIGHT' : 'CAMERA_IMPACT');
                      }
                    }}
                    className="px-2.5 min-h-[34px] rounded-xl bg-black/30 border border-white/30 text-[11px] font-black shrink-0"
                    title="Étape précédente"
                  >
                    ← Retour
                  </button>
                ) : (
                  <TayautStagLogo size={24} />
                )}
                <span className="px-2.5 py-1 rounded-full bg-[#FF5500] text-[#0B120E] text-[11px] font-black border border-white/50 truncate">
                  {editingShotId
                    ? '✏️ MODIFIER TIR'
                    : isProxyShot
                    ? `📻 TIR POSTE #${shotTargetPostOverride.number} • Carte`
                    : simRole === 'RABATTEUR'
                    ? '🎯 NOUVEAU TIR • Traque'
                    : `🎯 NOUVEAU TIR • Poste #${sessionInfo.postNumber}`}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => setShotWizardOpen(false)}
                  className="px-3 min-h-[38px] rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/60 font-black text-[11px] flex items-center justify-center gap-1 shadow-sm active:scale-95"
                  aria-label="Fermer"
                >
                  <span>✕</span>
                  <span>Fermer</span>
                </button>
              </div>
            </div>

            {!editingShotId && wizardStage !== 'SAVED_FLASH' && isShootingUnopened && hornAckTraqueNum === currentTraqueNum && (
              <div className={`px-3 py-1.5 border-b text-[11px] font-black flex items-center gap-1.5 shrink-0 ${ui.badgeAmber}`}>
                <span>📯 Ouverture confirmée au cor (hors-réseau) • Battue #{currentTraqueNum}</span>
              </div>
            )}

            {/* STAGE 1 : MODE A GUIDED QUALIFICATION */}
            {wizardStage === 'QUALIFY' && (
              <div className="p-3.5 space-y-3 flex-1 overflow-y-auto flex flex-col justify-between">
                <div className="space-y-3">
                  <div className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 ${ui.card}`}>
                    <span className="text-xs font-black">Origine :</span>
                    {simRole === 'POSTE' ? (
                      <span className="px-3 py-1 rounded-full font-black text-[11px] bg-[#1F5E3B] text-white border border-white/40">
                        📍 Depuis votre Poste #{sessionInfo.postNumber}
                      </span>
                    ) : (
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          onClick={() => setDraftIsFromLockedPost(true)}
                          className={`px-3 min-h-[36px] rounded-full font-black text-[11px] border ${
                            draftIsFromLockedPost ? 'bg-[#1F5E3B] text-white border-white' : ui.cardAlt
                          }`}
                        >
                          📍 Au Poste #{sessionInfo.postNumber}
                        </button>
                        <button
                          onClick={() => setDraftIsFromLockedPost(false)}
                          className={`px-3 min-h-[36px] rounded-full font-black text-[11px] border ${
                            !draftIsFromLockedPost ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                          }`}
                        >
                          🚶 Hors-poste GPS
                        </button>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="text-[11px] font-black uppercase block mb-1.5">1. Espèce (Plan de chasse actif)</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {harvestTally.rows.map((sp) => (
                        <button
                          key={sp.id}
                          onClick={() => setDraftSpecies(sp.id)}
                          className={`p-2.5 rounded-2xl border-2 text-left flex items-center justify-between gap-1 ${
                            draftSpecies === sp.id
                              ? sp.isClosed
                                ? 'bg-red-700 text-white border-white'
                                : 'bg-[#FF5500] text-[#0B120E] border-white'
                              : sp.isClosed
                              ? `border-red-500/80 ${ui.card}`
                              : ui.card
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-black truncate">
                              {sp.icon} {sp.label}
                            </div>
                            <div className="text-[11px] font-bold opacity-95">
                              {!canSeeFullTally
                                ? sp.isClosed
                                  ? '🔴 FERMÉE'
                                  : sp.isLastBracelet
                                  ? '🟠 DERNIER'
                                  : '🟢 Tir ouvert'
                                : sp.unlimited
                                ? '∞ Illimité'
                                : sp.isClosed
                                ? '🔴 FERMÉE (0)'
                                : sp.isLastBracelet
                                ? `🟠 DERNIER (${sp.remaining}/${sp.quota})`
                                : `${sp.remaining}/${sp.quota} restant(s)`}
                            </div>
                          </div>
                          {draftSpecies === sp.id && <span className="font-black">✓</span>}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setShotCustomSpeciesOpen((v) => !v)}
                        className={`p-2.5 rounded-2xl border-2 text-left flex items-center justify-between gap-1 ${
                          !harvestTally.rows.some((r) => r.id === draftSpecies)
                            ? 'bg-[#FF5500] text-[#0B120E] border-white'
                            : ui.cardAlt
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-black truncate">
                            {!harvestTally.rows.some((r) => r.id === draftSpecies)
                              ? `🎯 ${getSpeciesMeta(draftSpecies).label}`
                              : '+ Autre gibier'}
                          </div>
                          <div className="text-[11px] font-bold opacity-85">Hors plan de chasse</div>
                        </div>
                        <span className="font-black">{shotCustomSpeciesOpen ? '▴' : '+'}</span>
                      </button>
                    </div>
                    {shotCustomSpeciesOpen && (
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <input
                          type="text"
                          value={shotCustomSpeciesInput}
                          onChange={(e) => setShotCustomSpeciesInput(e.target.value)}
                          placeholder="Ex : Renard, Daim, Mouflon..."
                          className={`flex-1 px-2.5 py-2 rounded-xl border text-xs font-bold ${ui.cardAlt}`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const clean = shotCustomSpeciesInput.trim();
                            if (!clean) return;
                            setDraftSpecies(clean);
                            setShotCustomSpeciesInput('');
                            setShotCustomSpeciesOpen(false);
                          }}
                          className="px-3 min-h-[38px] rounded-xl bg-[#FF5500] text-[#0B120E] border border-white font-black text-xs shrink-0"
                        >
                          OK
                        </button>
                      </div>
                    )}
                    {harvestTally.rows.find((r) => r.id === draftSpecies)?.isClosed && (
                      <div className="mt-1.5 p-2 rounded-xl bg-red-600 text-white text-[11px] font-black">
                        ⚠️ Attention : cette espèce est FERMÉE sur le plan de chasse. Vérifiez avant de valider.
                      </div>
                    )}
                  </div>

                  {/* BULLET COUNTER (-) [INPUT] (+) */}
                  <div className={`p-2.5 rounded-2xl border flex items-center justify-between ${ui.card}`}>
                    <span className="text-xs font-black">💥 Nombre de balles tirées :</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setDraftBulletsCount((c) => Math.max(1, (Number(c) || 1) - 1))}
                        className={`w-10 h-10 rounded-xl border font-black text-base ${ui.cardAlt}`}
                        aria-label="Retirer une balle"
                      >
                        -
                      </button>
                      <input
                        type="number"
                        min="1"
                        max="30"
                        value={draftBulletsCount}
                        onChange={(e) => {
                          const val = parseInt(e.target.value, 10);
                          setDraftBulletsCount(isNaN(val) ? 1 : Math.max(1, Math.min(30, val)));
                        }}
                        className={`w-12 h-10 rounded-xl border-2 border-[#FF5500] text-center font-black text-sm ${ui.cardAlt}`}
                      />
                      <button
                        type="button"
                        onClick={() => setDraftBulletsCount((c) => Math.min(30, (Number(c) || 1) + 1))}
                        className="w-10 h-10 rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-base"
                        aria-label="Ajouter une balle"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-black uppercase block mb-1.5">3. Résultat présumé</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {OUTCOME_LIST.map((o) => (
                        <button
                          key={o.id}
                          onClick={() => setDraftOutcome(o.id)}
                          style={{ backgroundColor: draftOutcome === o.id ? o.color : undefined, color: draftOutcome === o.id ? '#FFF' : undefined }}
                          className={`min-h-[44px] py-2.5 rounded-2xl font-black text-xs border-2 ${draftOutcome === o.id ? 'border-white' : ui.card}`}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11px] font-black uppercase block mb-1.5">4. Distance (- 50 m par défaut)</label>
                    <div className="grid grid-cols-3 gap-1.5">
                      {DISTANCE_LIST.map((d) => (
                        <button
                          key={d.id}
                          onClick={() => selectDistanceBucket(d.id)}
                          className={`min-h-[44px] py-2.5 rounded-2xl font-black text-xs border-2 ${
                            draftDistance === d.id ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button onClick={() => setWizardStage('CAMERA_IMPACT')} className={`w-full min-h-[48px] py-3.5 text-xs ${ui.primaryBtn}`}>
                  SUIVANT : VISER IMPACT (CAMÉRA) →
                </button>
              </div>
            )}

            {/* STAGE 2 : CAMERA VIEWFINDER WITH MAGNETIC BARREL / MAGSAFE DETECTOR + LIVE ORIENTATION SAFETY */}
            {(wizardStage === 'CAMERA_IMPACT' || wizardStage === 'CAMERA_FLIGHT') && (() => {
              const camSectors30 = computePostSafety30Sectors(activeOriginPostObj, posts, enceintePoints);
              const camDangerSectors = computePostDangerSectors(activeOriginPostObj, visiblePois, 300);
              const camRedCheck =
                wizardStage === 'CAMERA_IMPACT' && magnetometerState === 'NOMINAL'
                  ? isAzimuthInsideRed30(liveAzimuth, camSectors30, shootingDirectionRule, camDangerSectors)
                  : { inRed: false, kind: null, reason: '' };
              const camIsDangerRed = magnetometerState === 'ANOMALY' || camRedCheck.inRed;

              return (
              <div className="p-2.5 flex-1 flex flex-col justify-between space-y-2 overflow-y-auto">
                <div
                  className={`p-2.5 rounded-2xl border-2 shadow-md shrink-0 ${
                    camRedCheck.inRed
                      ? 'bg-red-700 text-white border-white'
                      : wizardStage === 'CAMERA_IMPACT'
                      ? (isDark ? 'bg-[#FF5500] text-[#0B120E] border-white' : 'bg-[#FF5500] text-[#0B120E] border-[#0B120E]')
                      : 'bg-[#1F5E3B] text-white border-emerald-300'
                  }`}
                >
                  <div className="text-xs font-black tracking-tight">
                    {wizardStage === 'CAMERA_IMPACT'
                      ? draftOutcome === 'BLESSE'
                        ? "🎯 PHOTO 1/2 : VISEZ L'ENDROIT DU TIR (IMPACT)"
                        : "🎯 VISEZ L'ENDROIT DU TIR (IMPACT)"
                      : "🏹 2/2 — VISEZ LA DIRECTION OÙ L'ANIMAL EST PARTI"}
                  </div>
                  <div className="text-[11px] font-bold opacity-95 mt-0.5 leading-snug">
                    {wizardStage === 'CAMERA_IMPACT'
                      ? 'Photographiez là où était l’animal au coup de feu — PAS là où il est parti !'
                      : 'L’animal n’est pas forcément parti dans l’enceinte : visez sa direction réelle.'}
                  </div>
                </div>
                <div
                  onMouseDown={(e) => {
                    cameraDragStartRef.current = { x: e.clientX, startAz: liveAzimuth };
                  }}
                  onMouseMove={(e) => {
                    if (!cameraDragStartRef.current) return;
                    const deltaDeg = Math.round((e.clientX - cameraDragStartRef.current.x) * 0.65);
                    setLiveAzimuth(((cameraDragStartRef.current.startAz + deltaDeg) % 360 + 360) % 360);
                  }}
                  onMouseUp={() => {
                    cameraDragStartRef.current = null;
                  }}
                  className={`relative w-full flex-1 min-h-[175px] rounded-2xl overflow-hidden border-2 bg-[#101D15] cursor-ew-resize select-none ${
                    camIsDangerRed
                      ? 'border-red-500'
                      : magnetometerState === 'UNAVAILABLE'
                      ? 'border-amber-400'
                      : wizardStage === 'CAMERA_IMPACT'
                      ? 'border-[#FF5500]'
                      : 'border-emerald-400'
                  }`}
                >
                  <svg viewBox="0 0 400 260" className="w-full h-full">
                    <rect width="400" height="260" fill={camRedCheck.inRed ? '#2D0909' : '#132219'} />
                    <polygon points="0,145 400,145 400,260 0,260" fill={camRedCheck.inRed ? '#3F0D0D' : '#1C2C21'} />
                    <polygon points="165,145 235,145 320,260 80,260" fill="#2B251D" />
                    <circle
                      cx="200"
                      cy="135"
                      r="36"
                      stroke={
                        camIsDangerRed
                          ? '#EF4444'
                          : magnetometerState === 'UNAVAILABLE'
                          ? '#F59E0B'
                          : '#FF5500'
                      }
                      strokeWidth="2.5"
                      fill="none"
                    />
                    <circle
                      cx="200"
                      cy="135"
                      r="5"
                      fill={
                        camIsDangerRed
                          ? '#EF4444'
                          : magnetometerState === 'UNAVAILABLE'
                          ? '#F59E0B'
                          : '#FF5500'
                      }
                    />
                  </svg>

                  {/* TOP CAMERA HUD : AZIMUTH & 3-STATE MAGNETOMETER */}
                  <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1">
                    <div
                      className={`px-2.5 py-1 rounded-xl border font-mono font-black text-[11px] ${
                        camRedCheck.inRed
                          ? 'bg-red-700/95 text-white border-white'
                          : 'bg-black/85 text-white border-white/20'
                      }`}
                    >
                      {magnetometerState === 'UNAVAILABLE'
                        ? `📐 Direction manuelle ${liveAzimuth}°`
                        : `🧭 ${liveAzimuth}° ${getCardinal(liveAzimuth)}`}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        cycleMagnetometerState();
                      }}
                      className={`px-2.5 py-1 rounded-xl font-black text-[11px] border ${
                        magnetometerState === 'ANOMALY'
                          ? 'bg-red-600 text-white border-white animate-pulse'
                          : magnetometerState === 'UNAVAILABLE'
                          ? 'bg-slate-800/95 text-amber-300 border-amber-400/70'
                          : 'bg-emerald-900/90 text-emerald-300 border-emerald-400/50'
                      }`}
                    >
                      {magnetometerState === 'ANOMALY'
                        ? '🧲 Perturbation canon !'
                        : magnetometerState === 'UNAVAILABLE'
                        ? '📵 Sans boussole'
                        : '🧭 Boussole fiable'}
                    </button>
                  </div>

                  {/* HIGH-CONTRAST MAGNETIC INTERFERENCE / ORIENTATION DANGER / NO-SENSOR BANNER */}
                  <div className="absolute bottom-2 left-2 right-2 pointer-events-none">
                    {magnetometerState === 'ANOMALY' ? (
                      <div className="bg-red-600/95 text-white text-[11px] font-black p-2 rounded-xl border border-white text-center shadow-lg">
                        ⚠️ Boussole perturbée par le métal (canon proche). Éloignez le téléphone ou ajustez sur la carte à l&apos;étape suivante.
                      </div>
                    ) : camRedCheck.inRed ? (
                      <div className="bg-red-600/95 text-white text-[11px] font-black p-2 rounded-xl border-2 border-white text-center shadow-lg">
                        {camRedCheck.reason}
                      </div>
                    ) : magnetometerState === 'UNAVAILABLE' ? (
                      <div className="bg-slate-900/95 text-amber-200 text-[11px] font-black p-2 rounded-xl border border-amber-400/70 text-center shadow-lg">
                        📵 Sans boussole intégrée : vous ajusterez facilement le tir sur la carte juste après.
                      </div>
                    ) : (
                      <div className="bg-black/75 text-white/95 text-[11px] font-bold px-2.5 py-1 rounded-lg text-center">
                        ↔ Glissez sur le viseur ({wizardStage === 'CAMERA_IMPACT' ? 'Photo 1 : Point d’impact' : 'Photo 2 : Direction de fuite'})
                      </div>
                    )}
                  </div>
                </div>

                {/* MODE B (1-SCREEN HUD) COMPLETE DOCK WITH DISCREET SPECIES STATUS & LARGE BULLET STEPPERS */}
                {uxShotMode === 'HUD_1_SCREEN' && (
                  <div className={`p-2.5 rounded-2xl border space-y-2 ${ui.card}`}>
                    {simRole !== 'POSTE' && (
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => setDraftIsFromLockedPost(true)}
                          className={`min-h-[36px] py-1 px-2 rounded-full font-black text-[11px] border ${
                            draftIsFromLockedPost ? 'bg-[#1F5E3B] text-white border-white' : ui.cardAlt
                          }`}
                        >
                          📍 Au Poste #{sessionInfo.postNumber}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDraftIsFromLockedPost(false)}
                          className={`min-h-[36px] py-1 px-2 rounded-full font-black text-[11px] border ${
                            !draftIsFromLockedPost ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                          }`}
                        >
                          🚶 Hors-poste GPS
                        </button>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-1.5 flex-wrap">
                      <div className="flex items-center gap-1">
                        {DISTANCE_LIST.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => selectDistanceBucket(d.id)}
                            className={`px-2.5 min-h-[36px] rounded-full font-black text-[11px] border ${
                              draftDistance === d.id ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                            }`}
                          >
                            {d.short}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] font-black">💥</span>
                        <button
                          type="button"
                          onClick={() => setDraftBulletsCount((c) => Math.max(1, c - 1))}
                          className={`w-9 h-9 rounded-xl border font-black text-sm ${ui.cardAlt}`}
                          aria-label="Retirer une balle"
                        >
                          -
                        </button>
                        <input
                          type="number"
                          value={draftBulletsCount}
                          onChange={(e) => setDraftBulletsCount(Math.max(1, parseInt(e.target.value, 10) || 1))}
                          className={`w-9 h-9 rounded-xl border border-[#FF5500] text-center font-black text-xs ${ui.cardAlt}`}
                        />
                        <button
                          type="button"
                          onClick={() => setDraftBulletsCount((c) => c + 1)}
                          className="w-9 h-9 rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-sm"
                          aria-label="Ajouter une balle"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                      {harvestTally.rows.map((sp) => (
                        <button
                          key={sp.id}
                          type="button"
                          onClick={() => setDraftSpecies(sp.id)}
                          className={`px-2.5 min-h-[36px] rounded-full font-black text-[11px] border-2 shrink-0 flex items-center gap-1 ${
                            draftSpecies === sp.id
                              ? sp.isClosed
                                ? 'bg-red-700 text-white border-white'
                                : 'bg-[#FF5500] text-[#0B120E] border-white'
                              : sp.isClosed
                              ? `border-red-500 ${ui.cardAlt}`
                              : ui.cardAlt
                          }`}
                        >
                          <span>{sp.icon} {sp.label}</span>
                          {sp.isClosed && <span className="px-1 rounded bg-red-600 text-white text-[11px]">🔴 FERMÉE</span>}
                          {!sp.isClosed && sp.isLastBracelet && (
                            <span className="px-1 rounded bg-amber-400 text-black text-[11px]">🟠 DERNIER</span>
                          )}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => setShotCustomSpeciesOpen((v) => !v)}
                        className={`px-2.5 min-h-[36px] rounded-full font-black text-[11px] border-2 shrink-0 flex items-center gap-1 ${
                          !harvestTally.rows.some((r) => r.id === draftSpecies)
                            ? 'bg-[#FF5500] text-[#0B120E] border-white'
                            : ui.cardAlt
                        }`}
                      >
                        <span>
                          {!harvestTally.rows.some((r) => r.id === draftSpecies)
                            ? `🎯 ${getSpeciesMeta(draftSpecies).label}`
                            : '+ Autre gibier'}
                        </span>
                      </button>
                    </div>
                    {shotCustomSpeciesOpen && (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={shotCustomSpeciesInput}
                          onChange={(e) => setShotCustomSpeciesInput(e.target.value)}
                          placeholder="Ex : Renard, Daim, Mouflon..."
                          className={`flex-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold ${ui.cardAlt}`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const clean = shotCustomSpeciesInput.trim();
                            if (!clean) return;
                            setDraftSpecies(clean);
                            setShotCustomSpeciesInput('');
                            setShotCustomSpeciesOpen(false);
                          }}
                          className="px-3 min-h-[36px] rounded-xl bg-[#FF5500] text-[#0B120E] border border-white font-black text-xs shrink-0"
                        >
                          OK
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-3 gap-1.5">
                      {OUTCOME_LIST.map((o) => (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => setDraftOutcome(o.id)}
                          style={{ backgroundColor: draftOutcome === o.id ? o.color : undefined, color: draftOutcome === o.id ? '#FFF' : undefined }}
                          className={`min-h-[38px] py-1.5 rounded-full font-black text-[11px] border ${
                            draftOutcome === o.id ? 'border-white' : ui.cardAlt
                          }`}
                        >
                          {o.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {wizardStage === 'CAMERA_IMPACT' ? (
                  <div className="space-y-1.5 shrink-0">
                    <button
                      onClick={() => {
                        setCapturedImpactAzimuth(liveAzimuth);
                        setImpactPhotoTaken(true);
                        setShowConeNotes(draftOutcome === 'BLESSE');
                        if (draftOutcome !== 'BLESSE') {
                          if (draftOutcome === 'MORT_A_VUE') setCapturedFlightAzimuth(null);
                          setWizardStage('CONE_ADJUST');
                        } else {
                          setLiveAzimuth((liveAzimuth + 30) % 360);
                          setWizardStage('CAMERA_FLIGHT');
                        }
                      }}
                      className={`w-full min-h-[48px] py-3 text-xs ${ui.primaryBtn}`}
                    >
                      {draftOutcome === 'BLESSE'
                        ? `📸 PHOTO 1/2 : CAPTURER IMPACT (${liveAzimuth}°) →`
                        : `📸 CAPTURER IMPACT (${liveAzimuth}°) & VÉRIFIER →`}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCapturedImpactAzimuth(liveAzimuth);
                        setImpactPhotoTaken(false);
                        setShowConeNotes(draftOutcome === 'BLESSE');
                        if (draftOutcome === 'MORT_A_VUE') setCapturedFlightAzimuth(null);
                        setWizardStage('CONE_ADJUST');
                      }}
                      className={`w-full min-h-[40px] py-2 rounded-full border font-black text-[11px] ${ui.cardAlt}`}
                    >
                      Passer la photo (placer directement sur la carte) →
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-1.5 shrink-0">
                    <button
                      onClick={() => {
                        setCapturedFlightAzimuth(null);
                        setFlightPhotoTaken(false);
                        setWizardStage('CONE_ADJUST');
                      }}
                      className={`min-h-[48px] py-3 rounded-full border-2 font-black text-[11px] ${ui.cardAlt}`}
                    >
                      Tombé sur place (Passer)
                    </button>
                    <button
                      onClick={() => {
                        setFlightPhotoTaken(true);
                        setCapturedFlightAzimuth(
                          computeParallaxFlightAzimuth(
                            capturedImpactAzimuth,
                            liveAzimuth,
                            draftDistanceMeters
                          )
                        );
                        setWizardStage('CONE_ADJUST');
                      }}
                      className={`min-h-[48px] py-3 text-[11px] ${ui.secondaryGreenBtn}`}
                    >
                      📸 PHOTO 2/2 : FUITE ({liveAzimuth}°) →
                    </button>
                  </div>
                )}
              </div>
            );
            })()}

            {/* ===============================================================
                STAGE 3 : CONE_ADJUST WITH DYNAMIC 30° SAFETY WEDGES & PINNED FOOTER CTA
            =============================================================== */}
            {wizardStage === 'CONE_ADJUST' && (() => {
              const myPostSectors30 = computePostSafety30Sectors(activeOriginPostObj, posts, enceintePoints);
              const myPostDangerSectors = computePostDangerSectors(activeOriginPostObj, visiblePois, 300);
              const shotRed30Check = isAzimuthInsideRed30(
                capturedImpactAzimuth,
                myPostSectors30,
                shootingDirectionRule,
                myPostDangerSectors
              );
              const inwardMidAz = (myPostSectors30.outwardAz + 180) % 360;
              const inwardLabelPt = polarToCartesian(180, 195, 76, inwardMidAz);
              const labelCcw30 = polarToCartesian(180, 195, 92, myPostSectors30.ccwMidAz);
              const labelCw30 = polarToCartesian(180, 195, 92, myPostSectors30.cwMidAz);

              return (
                <div className="flex-1 flex flex-col overflow-hidden">
                  {/* TOP : INTERACTIVE PANNABLE/ZOOMABLE MAP + 360° HANDLES */}
                  <div
                    className={`relative ${
                      coneMapExpanded ? 'flex-1 min-h-[340px]' : 'h-[225px] shrink-0'
                    } overflow-hidden touch-none select-none cursor-grab active:cursor-grabbing bg-[#0E1D14] transition-all`}
                    onWheel={(e) => {
                      e.preventDefault();
                      setConeAdjustZoom((z) => clampConeZoom(z + (e.deltaY < 0 ? 0.22 : -0.22)));
                    }}
                    onMouseDown={handleConeMapPointerDown}
                    onMouseMove={handleConeMapPointerMove}
                    onMouseUp={handleConeMapPointerUp}
                    onMouseLeave={handleConeMapPointerUp}
                    onTouchStart={handleConeMapPointerDown}
                    onTouchMove={handleConeMapPointerMove}
                    onTouchEnd={handleConeMapPointerUp}
                  >
                    <div className="absolute top-2 left-2 right-12 z-20 flex flex-col items-start gap-1 pointer-events-none">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setConeMapExpanded(!coneMapExpanded);
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-black/85 text-white border border-white/30 font-black text-[11px] pointer-events-auto"
                      >
                        {coneMapExpanded ? 'Réduire Carte ▾' : '🗺️ Agrandir Carte ▴'}
                      </button>

                      {shotRed30Check.inRed && (
                        <div className="bg-red-600 text-white border-2 border-white px-2.5 py-1 rounded-xl text-[11px] font-black shadow-lg">
                          ⚠️ {shotRed30Check.reason}
                        </div>
                      )}

                      {(magnetometerState === 'ANOMALY' || magnetometerState === 'UNAVAILABLE') && (
                        <div className="bg-amber-400 text-black border border-black/30 px-2.5 py-1 rounded-xl text-[11px] font-black shadow">
                          👉 Glissez le rond orange <strong>✥ TIR</strong> ou utilisez <strong>-5° / +5°</strong> ci-dessous
                        </div>
                      )}
                    </div>

                    <div className="absolute right-2 top-2 z-20 flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setConeMapLayer(coneMapLayer === 'SAT' ? 'TOPO' : 'SAT');
                        }}
                        className="w-9 h-9 rounded-xl bg-black/85 text-white border border-white/30 flex items-center justify-center"
                        title={coneMapLayer === 'SAT' ? 'Basculer vers Carte IGN' : 'Basculer vers Vue satellite'}
                      >
                        <IconLayersStack />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowOnfOverlay((v) => !v);
                        }}
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
                          showOnfOverlay ? 'bg-[#1F5E3B] text-white border-emerald-300' : 'bg-black/85 text-white border-white/30'
                        }`}
                        title="Afficher / masquer le Parcellaire ONF"
                      >
                        <IconForestTree />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowCadastreOverlay((v) => !v);
                        }}
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
                          showCadastreOverlay ? 'bg-amber-500 text-black border-white' : 'bg-black/85 text-white border-white/30'
                        }`}
                        title="Afficher / masquer le Cadastre"
                      >
                        <IconCadastreLots />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setConeAdjustZoom(1.15);
                          setConeAdjustPan({ x: 0, y: 0 });
                        }}
                        className="w-9 h-9 rounded-xl bg-[#1F5E3B] text-white border border-white/40 flex items-center justify-center"
                        title="Recentrer sur le poste"
                      >
                        <IconGpsReticle />
                      </button>
                    </div>

                    {(() => {
                      const cx = 180;
                      const cy = 195;
                      const coneLen = metersToSvgLength(draftDistanceMeters, draftDistance);
                      const impactPtPreview = polarToCartesian(cx, cy, coneLen * 0.78, capturedImpactAzimuth);
                      const handleImpactPreview = polarToCartesian(cx, cy, coneLen + 16, capturedImpactAzimuth);
                      const flightDistPreview = Math.max(78, Math.round(coneLen * 0.65));
                      const flightPreview =
                        capturedFlightAzimuth !== null
                          ? polarToCartesian(impactPtPreview.x, impactPtPreview.y, flightDistPreview, capturedFlightAzimuth)
                          : null;
                      const needsZoomOut =
                        coneAdjustPan.x === 0 &&
                        coneAdjustPan.y === 0 &&
                        ((flightPreview &&
                          (flightPreview.x < 24 || flightPreview.x > 336 || flightPreview.y < 24 || flightPreview.y > 316)) ||
                          handleImpactPreview.x < 24 ||
                          handleImpactPreview.x > 336 ||
                          handleImpactPreview.y < 24 ||
                          handleImpactPreview.y > 316);
                      const effectiveConeZoom = needsZoomOut ? Math.min(coneAdjustZoom, 0.72) : coneAdjustZoom;
                      return (
                    <div
                      className="w-full h-full transition-transform duration-75 ease-out origin-center"
                      style={{ transform: `translate(${coneAdjustPan.x}px, ${coneAdjustPan.y}px) scale(${effectiveConeZoom})` }}
                    >
                      <svg ref={coneSvgRef} viewBox="0 0 360 340" className="w-full h-full select-none overflow-visible" preserveAspectRatio="xMidYMid slice">
                        <rect x="-400" y="-400" width="1200" height="1200" fill={coneMapLayer === 'SAT' ? '#0D1A12' : '#E4E9D5'} />
                        {showOnfOverlay && (
                          <g stroke={coneMapLayer === 'SAT' ? '#4ADE80' : '#3F6248'} strokeWidth="1.2" strokeDasharray="6 5" opacity="0.55">
                            <line x1="120" y1="-80" x2="110" y2="420" />
                            <line x1="270" y1="-80" x2="280" y2="420" />
                          </g>
                        )}
                        {showCadastreOverlay && (
                          <g stroke={coneMapLayer === 'SAT' ? '#FBBF24' : '#B45309'} strokeWidth="1" strokeDasharray="3 3" opacity="0.55">
                            <rect x="65" y="195" width="115" height="110" fill="none" />
                            <rect x="180" y="195" width="120" height="110" fill="none" />
                          </g>
                        )}

                        {/* DYNAMIC 30° SAFETY SECTORS COMPUTED FOR THIS POST */}
                        <g className="pointer-events-none">
                          <path
                            d={describeSvgWedge(180, 195, 138, myPostSectors30.safeStartAz, myPostSectors30.safeEndAz)}
                            fill="#10B981"
                            fillOpacity="0.14"
                            stroke="#10B981"
                            strokeOpacity="0.55"
                            strokeWidth="1.4"
                            strokeDasharray="5 4"
                          />
                          {shootingDirectionRule === 'BOTH' ? (
                            <path
                              d={describeSvgWedge(
                                180,
                                195,
                                138,
                                (myPostSectors30.cwLineAz + 30) % 360,
                                (myPostSectors30.ccwLineAz + 330) % 360
                              )}
                              fill="#10B981"
                              fillOpacity="0.10"
                              stroke="#10B981"
                              strokeOpacity="0.45"
                              strokeWidth="1.2"
                              strokeDasharray="5 4"
                            />
                          ) : (
                            <path
                              d={describeSvgWedge(180, 195, 138, myPostSectors30.cwLineAz, myPostSectors30.ccwLineAz)}
                              fill="#EF4444"
                              fillOpacity="0.14"
                              stroke="#EF4444"
                              strokeOpacity="0.45"
                              strokeWidth="1.3"
                              strokeDasharray="5 4"
                            />
                          )}
                          <path
                            d={describeSvgWedge(180, 195, 138, myPostSectors30.ccwLineAz, myPostSectors30.safeStartAz)}
                            fill="#EF4444"
                            fillOpacity="0.28"
                            stroke="#EF4444"
                            strokeWidth="1.6"
                            strokeDasharray="4 3"
                          />
                          <path
                            d={describeSvgWedge(180, 195, 138, myPostSectors30.safeEndAz, myPostSectors30.cwLineAz)}
                            fill="#EF4444"
                            fillOpacity="0.28"
                            stroke="#EF4444"
                            strokeWidth="1.6"
                            strokeDasharray="4 3"
                          />
                          {myPostDangerSectors.map((ds) => {
                            const dLabelPt = polarToCartesian(180, 195, 118, ds.bearing);
                            return (
                              <g key={`cone-danger-${ds.id}`}>
                                <path
                                  d={describeSvgWedge(180, 195, 152, ds.startAz, ds.endAz)}
                                  fill="#DC2626"
                                  fillOpacity="0.30"
                                  stroke="#F59E0B"
                                  strokeWidth="1.8"
                                  strokeDasharray="3 2"
                                />
                                <rect
                                  x={dLabelPt.x - 42}
                                  y={dLabelPt.y - 6.5}
                                  width="84"
                                  height="13"
                                  rx="4"
                                  fill="#7F1D1D"
                                  stroke="#FBBF24"
                                  strokeWidth="1"
                                />
                                <text
                                  x={dLabelPt.x}
                                  y={dLabelPt.y + 2.5}
                                  textAnchor="middle"
                                  fill="#FEF3C7"
                                  fontSize="6.4"
                                  fontWeight="900"
                                >
                                  ⛔ DANGER : {ds.label}
                                </text>
                              </g>
                            );
                          })}
                          <rect x={labelCcw30.x - 28} y={labelCcw30.y - 6} width="56" height="12" rx="4" fill="#450A0A" stroke="#F87171" strokeWidth="1" />
                          <text x={labelCcw30.x} y={labelCcw30.y + 2.5} textAnchor="middle" fill="#FECACA" fontSize="6.5" fontWeight="900">
                            ⛔ 30° VOISIN
                          </text>
                          <rect x={labelCw30.x - 28} y={labelCw30.y - 6} width="56" height="12" rx="4" fill="#450A0A" stroke="#F87171" strokeWidth="1" />
                          <text x={labelCw30.x} y={labelCw30.y + 2.5} textAnchor="middle" fill="#FECACA" fontSize="6.5" fontWeight="900">
                            ⛔ 30° VOISIN
                          </text>
                          <rect x={inwardLabelPt.x - 58} y={inwardLabelPt.y - 7} width="116" height="13" rx="4" fill={shootingDirectionRule === 'BOTH' ? '#064E3B' : '#450A0A'} />
                          <text x={inwardLabelPt.x} y={inwardLabelPt.y + 2.5} textAnchor="middle" fill="#FFF" fontSize="6.8" fontWeight="900">
                            {shootingDirectionRule === 'BOTH'
                              ? 'TRAQUE (TIR AUTORISÉ)'
                              : 'TRAQUE (TIR INTERDIT)'}
                          </text>
                        </g>

                        {/* 50m / 100m / 150m rings */}
                        <circle cx="180" cy="195" r="76" fill="none" stroke="#FFFFFF" strokeOpacity="0.25" strokeDasharray="3 3" />
                        <text x="180" y="116" textAnchor="middle" fill="#A3B8AB" fontSize="7.5" fontWeight="900">
                          50 m
                        </text>
                        <circle cx="180" cy="195" r="125" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeDasharray="3 3" />
                        <text x="180" y="67" textAnchor="middle" fill="#A3B8AB" fontSize="7.5" fontWeight="900">
                          100 m
                        </text>
                        <circle cx="180" cy="195" r="168" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeDasharray="2 4" />
                        <text x="180" y="25" textAnchor="middle" fill="#A3B8AB" fontSize="7.5" fontWeight="900">
                          150 m+
                        </text>

                        {(() => {
                          const cx = 180;
                          const cy = 195;
                          const coneLen = metersToSvgLength(draftDistanceMeters, draftDistance);
                          const p1 = polarToCartesian(cx, cy, coneLen, capturedImpactAzimuth - 13);
                          const p2 = polarToCartesian(cx, cy, coneLen, capturedImpactAzimuth + 13);
                          const impactPt = polarToCartesian(cx, cy, coneLen * 0.78, capturedImpactAzimuth);
                          const handleImpactPt = polarToCartesian(cx, cy, coneLen + 16, capturedImpactAzimuth);
                          const flightDistSvg = Math.max(78, Math.round(coneLen * 0.65));
                          const flightPt =
                            capturedFlightAzimuth !== null
                              ? polarToCartesian(impactPt.x, impactPt.y, flightDistSvg, capturedFlightAzimuth)
                              : null;
                          const flightMidPt =
                            flightPt && capturedFlightAzimuth !== null
                              ? polarToCartesian(impactPt.x, impactPt.y, flightDistSvg * 0.52, capturedFlightAzimuth)
                              : null;
                          const chevronTip =
                            flightMidPt && capturedFlightAzimuth !== null
                              ? polarToCartesian(flightMidPt.x, flightMidPt.y, 7.5, capturedFlightAzimuth)
                              : null;
                          const chevronLeft =
                            flightMidPt && capturedFlightAzimuth !== null
                              ? polarToCartesian(flightMidPt.x, flightMidPt.y, 6, capturedFlightAzimuth + 140)
                              : null;
                          const chevronRight =
                            flightMidPt && capturedFlightAzimuth !== null
                              ? polarToCartesian(flightMidPt.x, flightMidPt.y, 6, capturedFlightAzimuth - 140)
                              : null;

                          return (
                            <g>
                              <polygon points={`${cx},${cy} ${p1.x},${p1.y} ${p2.x},${p2.y}`} fill="#FF5500" fillOpacity="0.45" stroke="#FF5500" strokeWidth="2.5" />
                              <circle cx={impactPt.x} cy={impactPt.y} r="5.5" fill="#FF5500" stroke="#FFF" strokeWidth="2" />

                              {flightPt && (
                                <g>
                                  <line x1={impactPt.x} y1={impactPt.y} x2={flightPt.x} y2={flightPt.y} stroke="#08140E" strokeWidth="6.5" strokeLinecap="round" strokeOpacity="0.88" />
                                  <line x1={impactPt.x} y1={impactPt.y} x2={flightPt.x} y2={flightPt.y} stroke="#00D4FF" strokeWidth="3.2" strokeDasharray="7 4" strokeLinecap="round" />
                                  {chevronTip && chevronLeft && chevronRight && (
                                    <polygon
                                      points={`${chevronTip.x},${chevronTip.y} ${chevronLeft.x},${chevronLeft.y} ${chevronRight.x},${chevronRight.y}`}
                                      fill="#00D4FF"
                                      stroke="#08140E"
                                      strokeWidth="1.4"
                                    />
                                  )}
                                  <g
                                    onMouseDown={(e) => {
                                      e.stopPropagation();
                                      draggingVectorRef.current = 'FLIGHT';
                                    }}
                                    onTouchStart={(e) => {
                                      e.stopPropagation();
                                      draggingVectorRef.current = 'FLIGHT';
                                    }}
                                    className="cursor-grab active:cursor-grabbing"
                                  >
                                    <circle cx={flightPt.x} cy={flightPt.y} r="13" fill="#00D4FF" stroke="#08140E" strokeWidth="2.2" />
                                    <text x={flightPt.x} y={flightPt.y + 2.5} textAnchor="middle" fill="#08140E" fontSize="7" fontWeight="900">
                                      ✥
                                    </text>
                                    <rect x={flightPt.x - 16} y={flightPt.y + 15} width="32" height="11" rx="4" fill="#08140E" fillOpacity="0.9" stroke="#00D4FF" strokeWidth="0.9" />
                                    <text x={flightPt.x} y={flightPt.y + 22.5} textAnchor="middle" fill="#00D4FF" fontSize="6.5" fontWeight="900">
                                      FUITE
                                    </text>
                                  </g>
                                </g>
                              )}

                              <g
                                onMouseDown={(e) => {
                                  e.stopPropagation();
                                  draggingVectorRef.current = 'IMPACT';
                                }}
                                onTouchStart={(e) => {
                                  e.stopPropagation();
                                  draggingVectorRef.current = 'IMPACT';
                                }}
                                className="cursor-grab active:cursor-grabbing"
                              >
                                <circle cx={handleImpactPt.x} cy={handleImpactPt.y} r="13" fill="#FF5500" stroke="#FFFFFF" strokeWidth="2.2" />
                                <text x={handleImpactPt.x} y={handleImpactPt.y + 2.5} textAnchor="middle" fill="#FFF" fontSize="7" fontWeight="900">
                                  ✥
                                </text>
                                <rect x={handleImpactPt.x - 13} y={handleImpactPt.y - 25} width="26" height="11" rx="4" fill="#08140E" fillOpacity="0.9" stroke="#FF5500" strokeWidth="0.9" />
                                <text x={handleImpactPt.x} y={handleImpactPt.y - 17.5} textAnchor="middle" fill="#FF8C42" fontSize="6.5" fontWeight="900">
                                  TIR
                                </text>
                              </g>

                              <circle cx={cx} cy={cy} r="9.5" fill="#1F5E3B" stroke="#FFFFFF" strokeWidth="2.5" />
                              <text x={cx} y={cy + 3} textAnchor="middle" fill="#FFF" fontSize="7.5" fontWeight="900">
                                {activeOriginPostObj?.number || sessionInfo.postNumber}
                              </text>
                            </g>
                          );
                        })()}
                      </svg>
                    </div>
                      );
                    })()}
                  </div>

                  {/* MIDDLE SCROLLABLE CONTROLS : PROPOSITION A (AUTONOMOUS SPECIES+BULLETS FOR PROXY/EDIT + COLLAPSIBLE AJUSTER ▾) */}
                  <div className={`flex-1 border-t-2 border-[#FF5500] px-3 py-2.5 space-y-2 overflow-y-auto ${ui.card}`}>
                    {isProxyShot && (
                      <div className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-black ${ui.badgeAmber}`}>
                        📻 Saisie directe pour Poste #{shotTargetPostOverride.number} ({shotTargetPostOverride.occupants?.[0]?.name || 'Sans appli'}) — Sans caméra
                      </div>
                    )}

                    {/* AUTONOMOUS SPECIES + BULLET COUNT BAR (ESSENTIAL WHEN ARRIVING DIRECTLY ON CONE_ADJUST) */}
                    <div className="flex items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1 overflow-x-auto pb-0.5 flex-1 min-w-0">
                        {harvestTally.rows.map((sp) => (
                          <button
                            key={`cone-sp-${sp.id}`}
                            type="button"
                            onClick={() => setDraftSpecies(sp.id)}
                            className={`px-2.5 min-h-[34px] rounded-xl font-black text-[11px] border shrink-0 flex items-center gap-1 ${
                              draftSpecies === sp.id
                                ? sp.isClosed
                                  ? 'bg-red-700 text-white border-white'
                                  : 'bg-[#FF5500] text-[#0B120E] border-white'
                                : ui.cardAlt
                            }`}
                          >
                            <span>{sp.icon} {sp.label}</span>
                            {sp.isClosed && <span className="text-[10px]">🔴</span>}
                            {!sp.isClosed && sp.isLastBracelet && <span className="text-[10px]">🟠</span>}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => setDraftBulletsCount((c) => Math.max(1, (Number(c) || 1) - 1))}
                          className={`w-8 h-8 rounded-lg border font-black text-xs ${ui.cardAlt}`}
                          aria-label="Retirer une balle"
                        >
                          -
                        </button>
                        <span className="px-1 font-mono font-black text-xs">💥{draftBulletsCount}</span>
                        <button
                          type="button"
                          onClick={() => setDraftBulletsCount((c) => Math.min(30, (Number(c) || 1) + 1))}
                          className="w-8 h-8 rounded-lg bg-[#FF5500] text-[#0B120E] font-black text-xs"
                          aria-label="Ajouter une balle"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* ROW 0 : COMPACT 3-COL OUTCOMES (NUDGE AUTO-OPEN NOTES ON BLESSE) */}
                    <div className="grid grid-cols-3 gap-1.5">
                      {OUTCOME_LIST.map((o) => {
                        const active = draftOutcome === o.id;
                        return (
                          <button
                            key={o.id}
                            type="button"
                            onClick={() => {
                              setDraftOutcome(o.id);
                              if (o.id === 'MORT_A_VUE') setCapturedFlightAzimuth(null);
                              if (o.id === 'BLESSE') {
                                setShowConeNotes(true);
                                if (capturedFlightAzimuth === null) {
                                  setCapturedFlightAzimuth((capturedImpactAzimuth + 25) % 360);
                                }
                              } else {
                                setShowConeNotes(Boolean(draftNotes.trim()));
                              }
                            }}
                            className={`min-h-[38px] px-2 rounded-xl border font-black text-[11px] truncate ${
                              active ? 'text-white border-white shadow-sm' : ui.cardAlt
                            }`}
                            style={active ? { backgroundColor: o.color } : undefined}
                          >
                            {o.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* ROW 1 : DISTINCT CAMERA ACTION (NAVIGATES TO CAMERA ➔ — NEVER AN ACCORDION ▾) */}
                    {isProxyShot && !proxyPhotoAccordionOpen ? (
                      <button
                        type="button"
                        onClick={() => setProxyPhotoAccordionOpen(true)}
                        className={`w-full min-h-[40px] py-2 px-3 rounded-2xl border border-dashed text-[11px] font-bold flex items-center justify-between gap-2 ${ui.cardAlt} ${ui.muted}`}
                      >
                        <span>📷 Sur place au poste avec le tireur ? Joindre une photo</span>
                        <span className={`${ui.textAccent} font-black shrink-0`}>Ouvrir ➔</span>
                      </button>
                    ) : (
                      <div className={draftOutcome === 'BLESSE' ? 'grid grid-cols-2 gap-1.5' : 'grid grid-cols-1'}>
                        <button
                          type="button"
                          onClick={() => setWizardStage('CAMERA_IMPACT')}
                          className={`min-h-[42px] px-3 py-2 rounded-2xl border-2 border-dashed border-[#FF5500]/60 flex items-center justify-between gap-1.5 text-[11px] font-black ${ui.card}`}
                        >
                          <span className="truncate">{impactPhotoTaken ? '📷 Photo Impact ✓' : '📷 Photo Impact'}</span>
                          <span className="px-2 py-0.5 rounded-lg bg-[#FF5500] text-[#0B120E] text-[10px] font-black shrink-0">
                            {impactPhotoTaken ? 'Refaire ➔' : 'Prendre ➔'}
                          </span>
                        </button>
                        {draftOutcome === 'BLESSE' && (
                          <button
                            type="button"
                            onClick={() => setWizardStage('CAMERA_FLIGHT')}
                            className={`min-h-[42px] px-3 py-2 rounded-2xl border-2 border-dashed border-[#FF5500]/60 flex items-center justify-between gap-1.5 text-[11px] font-black ${ui.card}`}
                          >
                            <span className="truncate">{flightPhotoTaken ? '📷 Photo Fuite ✓' : '📷 Photo Fuite (2/2)'}</span>
                            <span className="px-2 py-0.5 rounded-lg bg-[#FF5500] text-[#0B120E] text-[10px] font-black shrink-0">
                              {flightPhotoTaken ? 'Refaire ➔' : 'Prendre ➔'}
                            </span>
                          </button>
                        )}
                      </div>
                    )}

                    {/* ROW 2 : UNIFORM ACCORDION 1 — DISTANCE & ANGLES */}
                    <div className={`rounded-2xl border ${ui.cardAlt}`}>
                      <button
                        type="button"
                        onClick={() => setConeFineAdjustOpen((v) => !v)}
                        className="w-full min-h-[44px] px-3 py-2 flex items-center justify-between gap-2 text-left"
                      >
                        <span className="text-[11px] font-black shrink-0">📐 Distance &amp; angles</span>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className={`font-mono font-black text-[11px] ${ui.textAccent} truncate`}>
                            ~{draftDistanceMeters} m • {capturedImpactAzimuth}°
                            {capturedFlightAzimuth !== null ? ` ➔ ${capturedFlightAzimuth}°` : ''}
                          </span>
                          <span className={`w-6 h-6 rounded-lg border flex items-center justify-center text-[11px] font-black shrink-0 ${ui.card}`}>
                            {coneFineAdjustOpen ? '▴' : '▾'}
                          </span>
                        </div>
                      </button>

                      {coneFineAdjustOpen && (
                        <div className="px-3 pb-3 pt-2 border-t border-black/15 space-y-2">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between gap-1.5">
                              <div className="flex items-center gap-1">
                                {DISTANCE_LIST.map((d) => (
                                  <button
                                    key={d.id}
                                    type="button"
                                    onClick={() => selectDistanceBucket(d.id)}
                                    className={`px-2 py-1 rounded-lg font-black text-[11px] border ${
                                      draftDistance === d.id ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                                    }`}
                                  >
                                    {d.short}
                                  </button>
                                ))}
                              </div>
                              <span className={`font-mono font-black text-xs ${ui.textAmber}`}>
                                {draftDistanceMeters >= 150 ? '150 m+' : `${draftDistanceMeters} m`}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handlePreciseDistanceSlider(Math.max(5, Number(draftDistanceMeters) - 10))}
                                className={`px-2 min-h-[32px] rounded-xl border font-black text-[11px] ${ui.card}`}
                              >
                                -10m
                              </button>
                              <input
                                type="range"
                                min="5"
                                max="150"
                                step="5"
                                value={draftDistanceMeters}
                                onChange={(e) => handlePreciseDistanceSlider(e.target.value)}
                                className="flex-1 accent-[#FF5500] h-2.5 cursor-pointer"
                              />
                              <button
                                type="button"
                                onClick={() => handlePreciseDistanceSlider(Math.min(150, Number(draftDistanceMeters) + 10))}
                                className={`px-2 min-h-[32px] rounded-xl border font-black text-[11px] ${ui.card}`}
                              >
                                +10m
                              </button>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <span className={`text-[11px] font-black ${ui.textAccent} w-16 shrink-0`}>🧭 Impact</span>
                            <button
                              type="button"
                              onClick={() => setCapturedImpactAzimuth((a) => (a - 5 + 360) % 360)}
                              className={`px-2 min-h-[32px] rounded-xl border font-black text-[11px] shrink-0 ${ui.card}`}
                            >
                              -5°
                            </button>
                            <input
                              type="range"
                              min="0"
                              max="359"
                              value={capturedImpactAzimuth}
                              onChange={(e) => setCapturedImpactAzimuth(Number(e.target.value))}
                              className="flex-1 accent-[#FF5500] h-2.5 cursor-pointer"
                            />
                            <button
                              type="button"
                              onClick={() => setCapturedImpactAzimuth((a) => (a + 5) % 360)}
                              className={`px-2 min-h-[32px] rounded-xl border font-black text-[11px] shrink-0 ${ui.card}`}
                            >
                              +5°
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setCapturedFlightAzimuth(capturedFlightAzimuth === null ? (capturedImpactAzimuth + 30) % 360 : null)}
                              className={`px-2 min-h-[32px] rounded-xl font-black text-[11px] border w-24 shrink-0 ${
                                capturedFlightAzimuth === null ? 'bg-emerald-600 text-white border-white' : ui.card
                              }`}
                            >
                              {capturedFlightAzimuth === null ? '✓ Sur place' : '🏹 Fuite'}
                            </button>
                            {capturedFlightAzimuth !== null ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => setCapturedFlightAzimuth((a) => ((a || 0) - 5 + 360) % 360)}
                                  className={`px-2 min-h-[32px] rounded-xl border font-black text-[11px] shrink-0 ${ui.card}`}
                                >
                                  -5°
                                </button>
                                <input
                                  type="range"
                                  min="0"
                                  max="359"
                                  value={capturedFlightAzimuth}
                                  onChange={(e) => setCapturedFlightAzimuth(Number(e.target.value))}
                                  className="flex-1 accent-emerald-500 h-2.5 cursor-pointer"
                                />
                                <button
                                  type="button"
                                  onClick={() => setCapturedFlightAzimuth((a) => ((a || 0) + 5) % 360)}
                                  className={`px-2 min-h-[32px] rounded-xl border font-black text-[11px] shrink-0 ${ui.card}`}
                                >
                                  +5°
                                </button>
                              </>
                            ) : (
                              <span className={`text-[11px] italic ${ui.muted}`}>
                                Tombé sur place
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* ROW 3 : UNIFORM ACCORDION 2 — INDICES & NOTES (AUTO-OPEN ONLY ON BLESSE) */}
                    <div className={`rounded-2xl border ${ui.cardAlt}`}>
                      <button
                        type="button"
                        onClick={() => setShowConeNotes((v) => !v)}
                        className="w-full min-h-[44px] px-3 py-2 flex items-center justify-between gap-2 text-left"
                      >
                        <span className="text-[11px] font-black shrink-0">📝 Indices &amp; notes</span>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className={`text-[11px] font-bold truncate ${draftNotes.trim() ? ui.textGreen : ui.muted}`}>
                            {draftNotes.trim() ? 'Renseigné ✓' : 'Aucun'}
                          </span>
                          <span className={`w-6 h-6 rounded-lg border flex items-center justify-center text-[11px] font-black shrink-0 ${ui.card}`}>
                            {showConeNotes ? '▴' : '▾'}
                          </span>
                        </div>
                      </button>

                      {showConeNotes && (
                        <div className="px-2.5 pb-2.5 space-y-2 border-t border-black/15 pt-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {UNUCR_CLUE_CHIPS.map((chip) => {
                              const selected = isQuickNoteChipSelected(chip);
                              return (
                                <button
                                  key={chip}
                                  type="button"
                                  onClick={() => toggleQuickNoteTag(chip)}
                                  className={`px-2.5 py-1.5 rounded-lg border font-black text-[11px] active:scale-95 ${
                                    selected ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                                  }`}
                                >
                                  {chip}
                                </button>
                              );
                            })}
                            {draftNotes && (
                              <button
                                type="button"
                                onClick={() => setDraftNotes('')}
                                className={`px-2 py-1 rounded-lg font-black text-[11px] underline ${ui.muted}`}
                              >
                                Effacer
                              </button>
                            )}
                          </div>
                          <textarea
                            rows={2}
                            value={draftNotes}
                            onChange={(e) => setDraftNotes(e.target.value)}
                            placeholder="Observations ou indices rapides (ex: Sanglier ~60kg, rentré dans le roncier)..."
                            className={`w-full px-3 py-2 rounded-xl border text-xs font-bold leading-snug resize-none focus:outline-none focus:ring-2 focus:ring-[#FF5500] ${ui.card}`}
                          />
                        </div>
                      )}
                    </div>

                    {/* ROW 4 : UNIFORM ACCORDION 3 — CALIBER */}
                    <div className={`rounded-2xl border ${ui.cardAlt}`}>
                      <button
                        type="button"
                        onClick={() => setShowConeCaliber((v) => !v)}
                        className="w-full min-h-[44px] px-3 py-2 flex items-center justify-between gap-2 text-left"
                      >
                        <span className="text-[11px] font-black shrink-0">
                          {isProxyShot ? '🔫 Calibre du tireur' : '🔫 Calibre'}
                        </span>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className={`text-[11px] font-bold truncate ${draftCaliber.trim() ? '${ui.textAccent}' : ui.muted}`}>
                            {draftCaliber.trim() || 'Non renseigné'}
                          </span>
                          <span className={`w-6 h-6 rounded-lg border flex items-center justify-center text-[11px] font-black shrink-0 ${ui.card}`}>
                            {showConeCaliber ? '▴' : '▾'}
                          </span>
                        </div>
                      </button>

                      {showConeCaliber && (
                        <div className="px-2.5 pb-2.5 space-y-2 border-t border-black/15 pt-2">
                          <div className="flex flex-wrap gap-1.5">
                            {COMMON_CALIBERS.map((cal) => {
                              const active = draftCaliber.trim().toLowerCase() === cal.toLowerCase();
                              return (
                                <button
                                  key={cal}
                                  type="button"
                                  onClick={() => setDraftCaliber(cal)}
                                  className={`px-2.5 py-1.5 rounded-lg border font-black text-[11px] ${
                                    active ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                                  }`}
                                >
                                  {cal}
                                </button>
                              );
                            })}
                          </div>
                          <input
                            type="text"
                            value={draftCaliber}
                            onChange={(e) => setDraftCaliber(e.target.value)}
                            placeholder="Autre calibre (ex: .270 WSM)"
                            className={`w-full px-3 py-2 rounded-xl border text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#FF5500] ${ui.card}`}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* FIXED PINNED FOOTER CTA */}
                  <div className={`shrink-0 border-t px-3 py-2.5 ${ui.card}`}>
                    <button onClick={saveDeclaredShot} className={`w-full min-h-[48px] py-3 text-xs ${ui.primaryBtn}`}>
                      ✓ VALIDER &amp; ENREGISTRER LE TIR
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* STAGE 4 : CONFIRMATION FLASH WITH 3 CLEAR ACTIONS */}
            {wizardStage === 'SAVED_FLASH' && (
              <div className="p-5 flex-1 flex flex-col justify-between items-center text-center">
                <div className="my-auto space-y-3 w-full">
                  <div className="text-4xl">🎯</div>
                  <h3 className="text-xl font-black">Tir enregistré avec succès !</h3>
                  <p className={`text-xs ${ui.muted}`}>
                    {getSpeciesMeta(draftSpecies).label} • {draftBulletsCount} balle{draftBulletsCount > 1 ? 's' : ''} • ~{draftDistanceMeters} m
                  </p>
                  <button
                    onClick={() =>
                      openShotWizard(draftSpecies, true, lastSavedProxyPost || null)
                    }
                    className={`w-full min-h-[48px] py-3.5 text-xs ${ui.primaryBtn}`}
                  >
                    {lastSavedProxyPost
                      ? `🎯 + 2e tir pour Poste #${lastSavedProxyPost.number} (Doublé)`
                      : '🎯 + Déclarer un 2e animal (Doublé)'}
                  </button>
                </div>
                <div className="w-full grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setShotWizardOpen(false);
                      setLastSavedProxyPost(null);
                      setActiveTab('CARTE');
                      setCarteSubView('MAP');
                    }}
                    className={`min-h-[46px] py-3 rounded-full font-black text-xs border-2 ${ui.cardAlt}`}
                  >
                    🗺️ Voir sur la carte
                  </button>
                  <button
                    onClick={() => {
                      setShotWizardOpen(false);
                      if (lastSavedProxyPost) {
                        setLastSavedProxyPost(null);
                        setActiveTab('CHEF');
                        setChefSubTab('LIGNES');
                      } else {
                        setActiveTab('POSTE');
                      }
                    }}
                    className={`min-h-[46px] py-3 rounded-full font-black text-xs border-2 ${ui.cardAlt}`}
                  >
                    {lastSavedProxyPost
                      ? '🚩 Retour aux Lignes'
                      : simRole === 'RABATTEUR'
                      ? '🐕 Retour Traque'
                      : '📍 Retour au Poste'}
                  </button>
                </div>
              </div>
            )}
          </div>
          );
        })()}

        {/* ===================================================================
            MODAL : STANDALONE UNUCR BLOODHOUND HANDLER SHEET
        =================================================================== */}
        {bloodDogSheetShotId && bloodDogShot && (() => {
          const sp = getSpeciesMeta(bloodDogShot.species);
          const origLat = bloodDogShot.originLat ?? 47.39142;
          const origLng = bloodDogShot.originLng ?? 0.68215;
          const ansLat = bloodDogShot.exactAnschussLat ?? Number((origLat - 0.00024).toFixed(5));
          const ansLng = bloodDogShot.exactAnschussLng ?? Number((origLng + 0.00049).toFixed(5));
          const cluesText =
            (bloodDogShot.groundClues || [])
              .map((cid) => GROUND_CLUES_LIST.find((c) => c.id === cid)?.label || cid)
              .join(' + ') || 'Aucun indice relevé';
          const isTrackPolluted =
            bloodDogShot.pistePolluee === true ||
            (typeof bloodDogShot.pistePolluee === 'string' && !bloodDogShot.pistePolluee.toLowerCase().startsWith('non'));
          const smsSummary = [
            `FICHE RECHERCHE AU SANG (${BLOOD_ORG_LABEL}) - Halaou`,
            `Chasse : ${sessionInfo.name}${territoryName ? ` (${territoryName})` : ''}`,
            `Date/Heure tir : ${bloodDogShot.shotDate || "Aujourd'hui"} à ${bloodDogShot.timestamp} (${bloodDogShot.coolingElapsed || 'récent'})`,
            `Tireur : Poste #${bloodDogShot.postNumber} ${bloodDogShot.hunterName}${bloodDogShot.hunterPhone ? ` (${bloodDogShot.hunterPhone})` : ''}`,
            `Gibier : ${sp.label} (${bloodDogShot.estimatedWeightClass || 'Poids NC'}) • ${formatShotDistance(bloodDogShot)} • Cal. ${bloodDogShot.caliber || 'NC'}`,
            `Réaction : ${bloodDogShot.impactReaction || 'À préciser'} • Indices : ${cluesText}`,
            isTrackPolluted ? '⚠️ Piste polluée par chiens courants' : '✓ Piste intacte (Anschuss gelé)',
            `GPS 1ère goutte (Anschuss) : ${ansLat}, ${ansLng}`,
            `Lien GPS universel : geo:${ansLat},${ansLng}?q=${ansLat},${ansLng}(Anschuss)`,
            `Carte web : https://maps.google.com/?q=${ansLat},${ansLng}`,
          ].join('\n');

          return (
            <div
              onClick={() => setBloodDogSheetShotId(null)}
              className="absolute inset-0 z-50 bg-black/65 backdrop-blur-sm p-3 flex items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-h-[92%] rounded-3xl border-2 border-red-600 shadow-2xl flex flex-col overflow-hidden ${
                  isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'
                }`}
              >
                {/* MODAL HEADER */}
                <div
                  className={`px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0 ${
                    isDark ? 'bg-red-950/40 border-red-900/60' : 'bg-red-50 border-red-200'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full bg-red-600 text-white">
                      Conducteur Agréé {BLOOD_ORG_LABEL}
                    </span>
                    <h3 className="text-sm font-black mt-1 truncate">🩸 Fiche Recherche au Sang</h3>
                  </div>
                  <button
                    onClick={() => setBloodDogSheetShotId(null)}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center font-black text-sm shrink-0 ${ui.cardAlt}`}
                    aria-label="Fermer la fiche recherche au sang"
                  >
                    ✕
                  </button>
                </div>

                {/* MODAL BODY */}
                <div className="p-3.5 space-y-2.5 flex-1 overflow-y-auto text-xs">
                  {!isFullChef &&
                    String(bloodDogShot.postNumber) !== String(sessionInfo.postNumber) && (
                      <div className={`p-2 rounded-xl border text-[11px] font-bold ${ui.badgeAmber}`}>
                        👁️ Consultation seule : seuls le tireur concerné ou le Chef peuvent modifier cette fiche.
                      </div>
                    )}
                  <div className="grid grid-cols-2 gap-2">
                    <div className={`p-2.5 rounded-2xl border ${ui.cardAlt}`}>
                      <div className={`text-[11px] font-bold ${ui.muted}`}>Tir &amp; Refroidissement</div>
                      <div className={`text-xs font-black ${ui.textAccent} mt-0.5`}>
                        {bloodDogShot.timestamp} • {bloodDogShot.coolingElapsed || 'Récent'}
                      </div>
                      <div className={`text-[11px] ${ui.muted}`}>{bloodDogShot.shotDate || "Aujourd'hui"}</div>
                    </div>
                    <div className={`p-2.5 rounded-2xl border ${ui.cardAlt}`}>
                      <div className={`text-[11px] font-bold ${ui.muted}`}>Gibier &amp; Calibre</div>
                      <div className="text-xs font-black mt-0.5">
                        {sp.icon} {sp.label} • {formatShotDistance(bloodDogShot)}
                      </div>
                      <div className={`text-[11px] ${ui.muted}`}>
                        {bloodDogShot.caliber || 'Cal. NC'} • {bloodDogShot.estimatedWeightClass || 'Poids NC'}
                      </div>
                    </div>
                  </div>

                  {/* EXACT POST & 1ST DROP ANSCHUSS GPS */}
                  <div className={`p-3 rounded-2xl border space-y-2 font-mono text-[11px] ${ui.cardAlt}`}>
                    <div className="font-sans font-bold">
                      📍 Poste #{bloodDogShot.postNumber} — {bloodDogShot.hunterName}
                      {bloodDogShot.hunterPhone ? ` (${bloodDogShot.hunterPhone})` : ''}
                    </div>
                    <div className={ui.muted}>
                      Poste : {origLat}° N, {origLng}° E
                    </div>
                    <div className={`font-bold ${ui.textRed}`}>
                      🩸 1ère goutte ({bloodDogShot.exactAnschuss ? 'GPS vérifié' : 'Estimée'}) : {ansLat}° N, {ansLng}° E
                    </div>
                    <div className="font-sans">
                      🧭 Tir : {bloodDogShot.shotAzimuth}° • Fuite :{' '}
                      {bloodDogShot.flightAzimuth !== null ? `${bloodDogShot.flightAzimuth}°` : 'Sur place'}
                      {bloodDogShot.parkingCoords ? ` • 🚗 Parking : ${bloodDogShot.parkingCoords}` : ''}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShots((prev) =>
                          prev.map((s) =>
                            s.id === bloodDogShot.id
                              ? {
                                  ...s,
                                  exactAnschuss: {
                                    x: (s.originCoords?.x || 520) + 48,
                                    y: (s.originCoords?.y || 480) + 42,
                                  },
                                  exactAnschussLat: Number((origLat - 0.00021).toFixed(5)),
                                  exactAnschussLng: Number((origLng + 0.00044).toFixed(5)),
                                }
                              : s
                          )
                        );
                        showToast(`📍 Position GPS exacte de la 1ère goutte verrouillée pour l’${BLOOD_ORG_LABEL} !`);
                      }}
                      className="w-full min-h-[40px] py-1.5 rounded-xl bg-red-600 text-white font-sans font-black text-[11px]"
                    >
                      📍 Verrouiller GPS 1ère goutte sur ma position
                    </button>
                  </div>

                  {/* UNUCR FIELD QUALIFICATION CHIPS + LIVE CALIBER EDIT */}
                  <div className={`p-2.5 rounded-2xl border space-y-2 ${ui.cardAlt}`}>
                    <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                      Éléments pour le conducteur {BLOOD_ORG_LABEL}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['-30 kg', '30-60 kg', '60-90 kg', '+90 kg'].map((wt) => (
                        <button
                          key={wt}
                          type="button"
                          onClick={() =>
                            setShots((prev) =>
                              prev.map((s) => (s.id === bloodDogShot.id ? { ...s, estimatedWeightClass: wt } : s))
                            )
                          }
                          className={`px-2.5 py-1 rounded-lg border font-black text-[11px] ${
                            bloodDogShot.estimatedWeightClass === wt ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                          }`}
                        >
                          {wt}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() =>
                          setShots((prev) =>
                            prev.map((s) => (s.id === bloodDogShot.id ? { ...s, pistePolluee: !isTrackPolluted } : s))
                          )
                        }
                        className={`px-2.5 py-1 rounded-lg border font-black text-[11px] ${
                          isTrackPolluted ? 'bg-amber-400 text-black border-black' : ui.card
                        }`}
                      >
                        {isTrackPolluted ? '⚠️ Piste polluée (chiens)' : '✓ Piste intacte'}
                      </button>
                    </div>

                    <div className="space-y-1 pt-1 border-t border-black/15">
                      <div className="text-[11px] font-black">🔫 Calibre / Balle utilisée :</div>
                      <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                        {COMMON_CALIBERS.slice(0, 6).map((cal) => {
                          const active = (bloodDogShot.caliber || '').trim().toLowerCase() === cal.toLowerCase();
                          return (
                            <button
                              key={`unucr-${cal}`}
                              type="button"
                              onClick={() =>
                                setShots((prev) =>
                                  prev.map((s) => (s.id === bloodDogShot.id ? { ...s, caliber: cal } : s))
                                )
                              }
                              className={`px-2 py-1 rounded-lg border font-black text-[11px] shrink-0 ${
                                active ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.card
                              }`}
                            >
                              {cal}
                            </button>
                          );
                        })}
                      </div>
                      <input
                        type="text"
                        value={bloodDogShot.caliber || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setShots((prev) =>
                            prev.map((s) => (s.id === bloodDogShot.id ? { ...s, caliber: val } : s))
                          );
                        }}
                        placeholder="Saisie libre calibre / ogive..."
                        className={`w-full px-2.5 py-1.5 rounded-xl border text-[11px] font-bold ${ui.card}`}
                      />
                    </div>

                    <div className="text-[11px] font-semibold">
                      🔍 Indices : <strong>{cluesText}</strong>
                    </div>
                    {bloodDogShot.impactReaction && (
                      <div className="text-[11px]">
                        Réaction au tir : <strong>{bloodDogShot.impactReaction}</strong>
                        {bloodDogShot.weatherNote ? ` • Météo : ${bloodDogShot.weatherNote}` : ''}
                      </div>
                    )}
                  </div>

                  {/* ANSCHUSS PROTECTION & SEARCH CLOSURE (CHEF ONLY PER RLS / ADR-021) */}
                  <div className={`p-2.5 rounded-2xl border space-y-2 text-[11px] font-bold ${ui.badgeRed}`}>
                    <div>⛔ ZONE GELÉE {BLOOD_ORG_LABEL} — Ne pas piétiner ni lâcher les chiens autour du point d&apos;impact.</div>
                    {isFullChef ? (
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setShots((prev) =>
                              prev.map((s) =>
                                s.id === bloodDogShot.id
                                  ? { ...s, currentStatus: 'RECUPERE', unucrResult: 'RETROUVE' }
                                  : s
                              )
                            );
                            showToast('✓ Recherche terminée : gibier retrouvé et comptabilisé !');
                          }}
                          className="min-h-[40px] py-1.5 px-2 rounded-xl bg-emerald-700 text-white font-black text-[11px]"
                        >
                          ✓ Retrouvé
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShots((prev) =>
                              prev.map((s) =>
                                s.id === bloodDogShot.id
                                  ? { ...s, currentStatus: 'MANQUE', unucrResult: 'NEGATIF' }
                                  : s
                              )
                            );
                            showToast('✕ Recherche clôturée négative (non retrouvé).');
                          }}
                          className="min-h-[40px] py-1.5 px-2 rounded-xl bg-stone-800 text-white font-black text-[11px] border border-white/30"
                        >
                          ✕ Recherche négative
                        </button>
                      </div>
                    ) : (
                      <div className={`text-[11px] font-semibold ${ui.muted}`}>
                        ℹ️ La clôture de la recherche (Retrouvé / Négative) est réservée au Chef de battue.
                      </div>
                    )}
                  </div>
                </div>

                {/* MODAL FOOTER */}
                <div className={`px-3.5 py-2.5 border-t space-y-2 shrink-0 ${ui.subHeaderBg}`}>
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        showToast(`🧭 Ouverture GPS vers la 1ère goutte (${ansLat}°N, ${ansLng}°E) !`)
                      }
                      className="min-h-[42px] py-2 px-2 rounded-xl bg-[#1F5E3B] text-white border border-emerald-400/50 font-black text-[11px]"
                    >
                      🧭 Ouvrir GPS
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                          navigator.clipboard.writeText(smsSummary).catch(() => {});
                        }
                        showToast(`💬 Message SMS ${BLOOD_ORG_LABEL} (GPS + indices) prêt à envoyer !`);
                      }}
                      className={`min-h-[42px] py-2 px-2 rounded-xl text-[11px] ${ui.primaryBtn}`}
                    >
                      💬 Envoyer SMS
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        showToast(`📄 Fiche PDF ${BLOOD_ORG_LABEL} générée hors réseau (photos & GPS inclus) !`)
                      }
                      className={`min-h-[42px] py-2 px-2 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                    >
                      📄 Fiche PDF
                    </button>
                  </div>
                  <button
                    onClick={() => setBloodDogSheetShotId(null)}
                    className={`w-full min-h-[40px] py-2 rounded-full border font-black text-xs ${ui.cardAlt}`}
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ===================================================================
            MODAL : CHEF'S PDF REGULATION & LIVE BRACELETS VIEWER
        =================================================================== */}
        {rulesModalOpen && (
          <div
            onClick={() => setRulesModalOpen(false)}
            className="absolute inset-0 z-50 bg-black/65 backdrop-blur-sm p-3 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-h-[92%] rounded-3xl border-2 border-[#FF5500] shadow-2xl flex flex-col overflow-hidden ${
                isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'
              }`}
            >
              <div className={`px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0 ${ui.subHeaderBg}`}>
                <div className="min-w-0">
                  <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                    Document PDF du Chef ({huntRules.pdfPages} pages)
                  </div>
                  <h3 className="text-sm font-black truncate">📜 {huntRules.pdfName}</h3>
                </div>
                <button
                  onClick={() => setRulesModalOpen(false)}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center font-black text-sm shrink-0 ${ui.cardAlt}`}
                  aria-label="Fermer le règlement"
                >
                  ✕
                </button>
              </div>

              <div className="p-3.5 flex-1 overflow-y-auto space-y-3 text-xs">
                <div className="bg-white text-stone-900 rounded-2xl p-3.5 border border-stone-300 shadow-sm space-y-2.5">
                  <div className="whitespace-pre-line leading-relaxed font-medium">{huntRules.pdfContent}</div>
                  {huntRules.chefFreeNote && (
                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 font-bold">
                      📌 Consigne du jour : {huntRules.chefFreeNote}
                    </div>
                  )}
                </div>

                <div className={`p-3 rounded-2xl border space-y-2 ${ui.cardAlt}`}>
                  <div className={`font-black uppercase text-[11px] ${ui.textGreen}`}>
                    État des Bracelets &amp; Quotas du jour :
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {harvestTally.rows.map((r) => (
                      <div key={r.id} className={`p-2 rounded-xl border text-center ${ui.card}`}>
                        <div className="font-black text-xs truncate">
                          {r.icon} {r.label}
                        </div>
                        <div className={`text-[11px] font-bold mt-0.5 ${ui.muted}`}>
                          {!canSeeFullTally
                            ? r.isClosed
                              ? '🔴 FERMÉE'
                              : r.isLastBracelet
                              ? '🟠 DERNIER BRACELET'
                              : '🟢 Tir ouvert'
                            : r.unlimited
                            ? '∞ Illimité'
                            : r.isClosed
                            ? '🔴 FERMÉE (0)'
                            : `${r.remaining}/${r.quota} restant(s)`}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`px-4 py-3 border-t shrink-0 ${ui.subHeaderBg}`}>
                <button onClick={() => setRulesModalOpen(false)} className={`w-full min-h-[46px] py-2.5 text-xs ${ui.primaryBtn}`}>
                  FERMER LE RÈGLEMENT
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            MODAL : UNIFIED P2P COLLEAGUE / CHEF PAIRING & MASTER QR SYNC
        =================================================================== */}
        {qrSyncModalOpen && (
          <div
            onClick={() => setQrSyncModalOpen(false)}
            className="absolute inset-0 z-50 bg-black/65 backdrop-blur-sm p-3 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-h-[92%] rounded-3xl border-2 shadow-2xl flex flex-col overflow-hidden ${
                isDark ? 'bg-[#101B15] border-[#2E523D] text-[#F4F7F4]' : 'bg-[#FAFBF8] border-[#B6C5B9] text-[#111C15]'
              }`}
            >
              {/* HEADER + TABS */}
              <div className={`px-4 pt-3 pb-2.5 border-b space-y-2.5 shrink-0 ${ui.subHeaderBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>Partage Côte à Côte (Sans réseau)</div>
                    <h3 className="text-sm font-black">📡 Chasseurs proches &amp; QR Code</h3>
                  </div>
                  <button
                    onClick={() => setQrSyncModalOpen(false)}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center font-black text-sm shrink-0 ${ui.cardAlt}`}
                    aria-label="Fermer le partage"
                  >
                    ✕
                  </button>
                </div>

                <div className={`grid grid-cols-2 gap-1 p-1 rounded-xl border ${ui.card}`}>
                  <button
                    onClick={() => setSyncModalTab('P2P')}
                    className={`min-h-[38px] py-1.5 rounded-lg font-black text-[11px] transition-all ${
                      syncModalTab === 'P2P' ? 'bg-[#FF5500] text-[#0B120E] shadow' : ui.muted
                    }`}
                  >
                    📡 Chasseurs proches
                  </button>
                  <button
                    onClick={() => setSyncModalTab('QR')}
                    className={`min-h-[38px] py-1.5 rounded-lg font-black text-[11px] transition-all ${
                      syncModalTab === 'QR' ? 'bg-[#FF5500] text-[#0B120E] shadow' : ui.muted
                    }`}
                  >
                    🏁 QR Code (Caméra)
                  </button>
                </div>
              </div>

              {/* BODY */}
              {syncModalTab === 'P2P' ? (
                <div className="p-3.5 flex-1 overflow-y-auto space-y-3 text-xs">
                  {/* 1. AUTOMATIC PROXIMITY RELAY */}
                  <div
                    className={`p-3 rounded-2xl border-2 space-y-2 ${
                      autoProximityMesh
                        ? isDark
                          ? 'border-emerald-500 bg-emerald-950/35'
                          : 'border-emerald-600 bg-emerald-50'
                        : ui.cardAlt
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className={`text-[11px] font-black uppercase ${ui.textGreen}`}>
                          ⚡ Relais automatique entre chasseurs
                        </div>
                        <div className="font-black text-xs">
                          {autoProximityMesh
                            ? '● Positions, tirs & alertes relayés dès qu’on se croise'
                            : '○ Relais de proximité désactivé'}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const next = !autoProximityMesh;
                          setAutoProximityMesh(next);
                          showToast(
                            next
                              ? '⚡ Relais auto activé : positions et tirs circulent via voisins et rabatteurs.'
                              : '⏸️ Relais auto mis en pause.'
                          );
                        }}
                        className={`px-3 min-h-[36px] rounded-full font-black text-[11px] border shrink-0 ${
                          autoProximityMesh ? 'bg-emerald-700 text-white border-white' : ui.card
                        }`}
                      >
                        {autoProximityMesh ? '✓ Actif' : 'Activer'}
                      </button>
                    </div>
                    <div className={`text-[11px] leading-snug ${ui.muted}`}>
                      Quand un voisin ou un rabatteur passe à portée, vos arrivées au poste et vos tirs se mettent à jour automatiquement sans rien toucher — et passent sur Internet dès qu&apos;un chasseur capte la 4G.
                    </div>
                    {meshRelayLog.length > 0 && (
                      <div className="space-y-1">
                        {meshRelayLog.slice(0, 2).map((entry) => (
                          <div key={entry.id} className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-bold ${ui.card}`}>
                            <span className={`${ui.textGreen} font-mono`}>{entry.time}</span> • {entry.text}
                          </div>
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        const nowLabel = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
                        const p9StillWaiting = posts.some((p) => p.id === 'p9' && !p.gpsLocked);
                        setPosts((prev) =>
                          prev.map((p) =>
                            p.id === 'p9' ? { ...p, gpsLocked: true, manualRadioLocked: false, deadZoneSince: null } : p
                          )
                        );
                        setMeshRelayLog((prev) => [
                          {
                            id: `hop-${Date.now()}`,
                            time: nowLabel,
                            text: p9StillWaiting
                              ? 'Poste #9 (Marc, zone blanche) récupéré par 🐕 Thomas → transmis au Chef !'
                              : 'Tirs et positions synchronisés via 🐕 Thomas → Poste #7.',
                          },
                          ...prev,
                        ]);
                        showToast(
                          p9StillWaiting
                            ? '⚡ Relais réussi : Poste #9 (Marc) confirmé via Thomas (Rabatteur) !'
                            : '⚡ Mise à jour de proximité reçue !'
                        );
                      }}
                      className="w-full min-h-[38px] py-1.5 px-2.5 rounded-xl bg-[#1F5E3B] text-white font-black text-[11px] border border-emerald-300/60"
                    >
                      🔄 Simuler un passage à proximité (Poste #9 → Chef)
                    </button>
                  </div>

                  {/* 2. MANUAL SIDE-BY-SIDE TRANSFER FOR HEAVY MAP PACKAGES */}
                  <div className={`p-3 rounded-2xl border space-y-2 ${ui.cardAlt}`}>
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                          📦 Copier les Cartes IGN (Côte à côte au rond)
                        </div>
                        <div className={`text-[11px] leading-snug ${ui.muted}`}>
                          Choisissez un téléphone à côté du vôtre pour copier les cartes hors-ligne et le règlement.
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setP2pRelayActive(!p2pRelayActive)}
                        className={`px-2.5 min-h-[36px] rounded-full font-black text-[11px] border shrink-0 ${
                          p2pRelayActive ? 'bg-emerald-700 text-white border-white' : ui.card
                        }`}
                      >
                        {p2pRelayActive ? '✓ Partage' : 'Partager'}
                      </button>
                    </div>
                    <div className={`px-2.5 py-1.5 rounded-xl border flex items-center justify-between gap-2 text-[11px] ${ui.card}`}>
                      <span className="truncate font-bold">
                        🔗 <span className={`${ui.textAccent} font-mono`}>https://halaou.app/j/{sessionInfo.pin}</span>
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            showToast(`💬 Invitation WhatsApp / SMS prête (https://halaou.app/j/${sessionInfo.pin}) !`)
                          }
                          className="px-2.5 py-1 rounded-lg bg-[#FF5500] text-[#0B120E] font-black text-[11px]"
                        >
                          💬 WhatsApp
                        </button>
                        <button
                          type="button"
                          onClick={() => showToast(`📋 Lien d’invitation https://halaou.app/j/${sessionInfo.pin} copié !`)}
                          className="px-2.5 py-1 rounded-lg bg-[#1F5E3B] text-white font-black text-[11px]"
                        >
                          Copier
                        </button>
                      </div>
                    </div>

                    {[
                      {
                        id: 'peer-chef',
                        name: '👑 Henri (Chef de battue • Poste #1)',
                        dist: 'À 2 m • Côte à côte',
                        payload: 'Cartes IGN (14,2 Mo) + Règlement',
                      },
                      {
                        id: 'peer-luc',
                        name: '🦌 Luc (Chasseur voisin • Poste #11)',
                        dist: 'À 4 m • Côte à côte',
                        payload: 'Cartes IGN (14,2 Mo) + Tirs à jour',
                      },
                    ].map((peer) => (
                      <div key={peer.id} className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${ui.card}`}>
                        <div className="min-w-0">
                          <div className="font-black text-xs truncate">{peer.name}</div>
                          <div className={`text-[11px] font-bold ${ui.textGreen}`}>{peer.dist}</div>
                          <div className={`text-[11px] truncate ${ui.muted}`}>{peer.payload}</div>
                        </div>
                        <button
                          onClick={() => startIgnDownload('P2P_TRANSFERRING', peer.name)}
                          className="px-3 min-h-[40px] rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-[11px] shrink-0 active:scale-95"
                        >
                          {mapsDownloaded ? 'Mettre à jour' : 'Copier cartes'}
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* TRANSFER PROGRESS BAR */}
                  <div className={`p-2.5 rounded-2xl border space-y-1.5 ${ui.cardAlt}`}>
                    <div className="flex items-center justify-between text-[11px] font-black">
                      <span className="truncate">
                        {mapsDownloaded
                          ? `✓ Cartes IGN & Tirs à jour${p2pConnectedPeerId ? ` via ${p2pConnectedPeerId}` : ''}`
                          : '⚠️ En attente de téléchargement ou d’un chasseur proche'}
                      </span>
                      <span className={`font-mono shrink-0 ml-2 ${ui.textGreen}`}>
                        {ignDownloadProgress}%
                      </span>
                    </div>
                    <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-stone-300'}`}>
                      <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${ignDownloadProgress}%` }} />
                    </div>
                  </div>

                  {/* 3. COLLAPSIBLE LOCAL WI-FI HOTSPOT (ANDROID <-> IPHONE) */}
                  <div className={`rounded-2xl border overflow-hidden ${ui.cardAlt}`}>
                    <button
                      type="button"
                      onClick={() => setWifiHotspotOpen((v) => !v)}
                      className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left text-[11px] font-black"
                    >
                      <span>📶 Point d&apos;accès Wi-Fi local (Android ↔ iPhone)</span>
                      <span className={ui.muted}>{wifiHotspotOpen ? 'Masquer ▴' : 'Ouvrir ▾'}</span>
                    </button>
                    {wifiHotspotOpen && (
                      <div className="px-3 pb-3 pt-2 border-t border-black/15 space-y-1.5 text-[11px]">
                        <div className={ui.muted}>
                          Sans réseau mobile (0 Mo 4G consommé) : activez le partage de connexion du Chef pour transférer les cartes aux iPhone et Android en même temps.
                        </div>
                        <div className={`px-2.5 py-1.5 rounded-xl border font-mono font-bold ${ui.card}`}>
                          TYH1:192.168.43.1:8742:a9f3e1c8
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-4 flex-1 overflow-y-auto flex flex-col justify-center space-y-3 text-center">
                  {(isFullChef || simRole === 'CHEF_LIGNE') && (
                    <div className={`grid grid-cols-2 p-1 rounded-xl border gap-1 ${ui.cardAlt}`}>
                      <button
                        type="button"
                        onClick={() => setQrDisplayRoleMode('CHEF_MASTER')}
                        className={`min-h-[38px] py-1.5 rounded-lg font-black text-[11px] ${
                          qrDisplayRoleMode === 'CHEF_MASTER' ? 'bg-[#1F5E3B] text-white' : ui.muted
                        }`}
                      >
                        🏁 QR du Chef (Bilan)
                      </button>
                      <button
                        type="button"
                        onClick={() => setQrDisplayRoleMode('HUNTER_SUMMARY')}
                        className={`min-h-[38px] py-1.5 rounded-lg font-black text-[11px] ${
                          qrDisplayRoleMode === 'HUNTER_SUMMARY' ? 'bg-[#FF5500] text-[#0B120E]' : ui.muted
                        }`}
                      >
                        📱 Mon QR Chasseur
                      </button>
                    </div>
                  )}

                  <div className="mx-auto w-36 h-36 bg-white p-3 rounded-2xl border-2 border-stone-300 shadow-md">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <rect width="100" height="100" fill="#FFF" />
                      <rect x="8" y="8" width="26" height="26" fill="#000" />
                      <rect x="66" y="8" width="26" height="26" fill="#000" />
                      <rect x="8" y="66" width="26" height="26" fill="#000" />
                      <rect
                        x="38"
                        y="38"
                        width="24"
                        height="24"
                        fill={qrDisplayRoleMode === 'CHEF_MASTER' && (isFullChef || simRole === 'CHEF_LIGNE') ? '#1F5E3B' : '#FF5500'}
                      />
                    </svg>
                  </div>

                  {qrDisplayRoleMode === 'CHEF_MASTER' && (isFullChef || simRole === 'CHEF_LIGNE') ? (
                    <>
                      <div className={`text-xs font-black ${ui.textGreen}`}>
                        🏁 QR Bilan du Chef — Code #{sessionInfo.pin} ({posts.length} postes • {activeShots.length} tirs • {harvestTally.totalHarvested} prélevés)
                      </div>
                      <div className={`text-[11px] p-2.5 rounded-2xl border font-semibold ${ui.badgeGreen}`}>
                        1. À l&apos;entrée (« Rejoindre ») : charge l&apos;enceinte, les postes et le règlement.
                        <br />
                        2. En fin de battue : redistribue à toute l&apos;équipe les tirs et bracelets récoltés sans 4G !
                      </div>
                      <div className={`text-[11px] p-2.5 rounded-2xl border font-bold leading-snug ${ui.badgeAmber}`}>
                        ⚠️ <strong>Hors fond de carte IGN :</strong> un QR code (quelques centaines d&apos;octets) ne peut pas transporter les cartes satellite/IGN (2,4 à 14,2 Mo). Pour copier la carte sans réseau, passez à l&apos;onglet <strong>« 📡 Chasseurs proches »</strong> côte à côte.
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={`text-xs font-black ${ui.textGreen}`}>
                        ✓ Mon QR Code bilan ({activeShots.length} tir{activeShots.length > 1 ? 's' : ''}) — Poste #{sessionInfo.postNumber}
                      </div>
                      <div className={`text-[11px] p-2.5 rounded-2xl border font-semibold ${ui.badgeAmber}`}>
                        1. Présentez cet écran au Chef pour remonter vos tirs.
                        <br />
                        2. Puis utilisez le bouton ci-dessous pour scanner le <strong>QR Bilan du Chef</strong> et récupérer tous les tirs du groupe.
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* FOOTER */}
              <div className={`px-4 py-3 border-t grid grid-cols-3 gap-2 shrink-0 ${ui.subHeaderBg}`}>
                <button
                  type="button"
                  onClick={() => setQrSyncModalOpen(false)}
                  className={`min-h-[46px] py-2.5 px-2 rounded-full border font-black text-xs ${ui.cardAlt}`}
                >
                  FERMER
                </button>
                <button
                  onClick={() => {
                    setQrSyncModalOpen(false);
                    if (syncModalTab === 'P2P') {
                      if (!mapsDownloaded) {
                        startIgnDownload('P2P_TRANSFERRING', '👑 Henri (Chef • Poste #1)');
                      } else {
                        showToast('📲 Mise à jour de proximité effectuée : cartes, tirs et bracelets à jour !');
                      }
                      return;
                    }
                    if (qrDisplayRoleMode === 'CHEF_MASTER' && (isFullChef || simRole === 'CHEF_LIGNE')) {
                      setQrScannerOpen(true);
                    } else {
                      setShots((prev) => (prev.length === 0 ? INITIAL_SHOTS : prev));
                      showToast('🏁 QR Bilan du Chef scanné : tous les tirs et bracelets de la battue sont à jour !');
                    }
                  }}
                  className={`col-span-2 min-h-[46px] py-2.5 px-2 text-[11px] ${ui.primaryBtn}`}
                >
                  {syncModalTab === 'P2P'
                    ? '📡 METTRE À JOUR AVEC LE GROUPE'
                    : qrDisplayRoleMode === 'CHEF_MASTER' && (isFullChef || simRole === 'CHEF_LIGNE')
                    ? '📷 SCANNER LES QR CHASSEURS'
                    : '📷 SCANNER LE QR BILAN DU CHEF'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            MODAL : BUILT-IN BURST QR CAMERA SCANNER (WITH MISSING POSTS TRACKING)
        =================================================================== */}
        {qrScannerOpen && (() => {
          const occupiedPosts = posts.filter((p) => p.occupants && p.occupants.length > 0);
          const scannedSet = new Set(qrScannedHunters.map((h) => String(h.post)));
          const missingHunters = occupiedPosts.filter((p) => !scannedSet.has(String(p.number)));

          return (
            <div className="absolute inset-0 z-50 bg-[#050A07] text-white flex flex-col justify-between p-4 gap-2">
              {/* TOP BAR */}
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full bg-[#FF5500] text-[#0B120E]">
                    Scan rafale • {qrScannedHunters.length} / {occupiedPosts.length} récolté{qrScannedHunters.length > 1 ? 's' : ''}
                  </span>
                  <h3 className="text-sm font-black mt-1">📷 Scanner les QR Chasseurs</h3>
                </div>
                <button
                  onClick={() => setQrScannerOpen(false)}
                  className="w-10 h-10 rounded-full bg-white/15 border border-white/25 flex items-center justify-center font-black text-sm"
                  aria-label="Fermer le scanner QR"
                >
                  ✕
                </button>
              </div>

              {missingHunters.length > 0 && (
                <div className="px-3 py-2 rounded-xl bg-amber-400 text-black text-[11px] font-black">
                  ⏳ Manquent ({missingHunters.length}) :{' '}
                  {missingHunters
                    .slice(0, 4)
                    .map((p) => `Poste #${p.number} (${p.occupants[0]?.name.split(' ')[0]})`)
                    .join(', ')}
                  {missingHunters.length > 4 ? ` (+${missingHunters.length - 4})` : ''}
                </div>
              )}

              {/* SIMULATED CAMERA VIEWFINDER */}
              <div className="relative flex-1 rounded-3xl overflow-hidden border-2 border-[#2E523D] bg-gradient-to-b from-[#0E1B14] via-[#13261B] to-[#0A130E] flex flex-col items-center justify-center p-4">
                <div className="relative w-48 h-48 flex items-center justify-center">
                  <div className="absolute top-0 left-0 w-9 h-9 border-t-4 border-l-4 border-[#FF5500] rounded-tl-2xl" />
                  <div className="absolute top-0 right-0 w-9 h-9 border-t-4 border-r-4 border-[#FF5500] rounded-tr-2xl" />
                  <div className="absolute bottom-0 left-0 w-9 h-9 border-b-4 border-l-4 border-[#FF5500] rounded-bl-2xl" />
                  <div className="absolute bottom-0 right-0 w-9 h-9 border-b-4 border-r-4 border-[#FF5500] rounded-br-2xl" />
                  <div className="w-40 h-0.5 bg-[#FF5500] shadow-[0_0_12px_#FF5500] animate-pulse" />
                  <div className="absolute bottom-3 text-[11px] font-black text-neutral-300 text-center px-2">
                    Visez le QR Code bilan du chasseur
                  </div>
                </div>

                {/* SCANNED BURST LIST */}
                <div className="w-full mt-3 space-y-1.5 max-h-28 overflow-y-auto">
                  {qrScannedHunters.length === 0 ? (
                    <div className="text-center text-[11px] text-neutral-300 font-bold">
                      Aucun chasseur scanné • Enchaînez les scans sans quitter l&apos;écran
                    </div>
                  ) : (
                    qrScannedHunters.map((h) => (
                      <div
                        key={h.id}
                        className="px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/60 flex items-center justify-between text-[11px]"
                      >
                        <span className="font-black text-emerald-300">
                          ✓ Poste #{h.post} ({h.name})
                        </span>
                        <span className="text-emerald-100 font-bold">{h.summary}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* FOOTER ACTIONS */}
              <div className="space-y-2 shrink-0">
                <button
                  onClick={() => {
                    const candidate = missingHunters[0];
                    const next = candidate
                      ? {
                          post: String(candidate.number),
                          name: candidate.occupants[0]?.name.split(' ')[0] || `Poste ${candidate.number}`,
                          summary: 'Tirs & arrivée poste synchronisés',
                        }
                      : { post: '11', name: 'Luc', summary: 'Déjà synchronisé' };
                    if (!scannedSet.has(next.post)) {
                      setQrScannedHunters((prev) => [{ id: `qr-${Date.now()}`, ...next }, ...prev]);
                    }
                    showToast(`✓ QR Poste #${next.post} (${next.name}) ajouté : ${next.summary}`);
                  }}
                  className={`w-full min-h-[46px] py-3 text-xs ${ui.primaryBtn}`}
                >
                  📸 SIMULER SCAN CHASSEUR SUIVANT ({qrScannedHunters.length}/{occupiedPosts.length})
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      setQrScannerOpen(false);
                      setQrDisplayRoleMode('CHEF_MASTER');
                      openP2pModal('QR');
                      showToast('🏁 QR du Chef affiché : les chasseurs peuvent le scanner !');
                    }}
                    className="min-h-[42px] py-2 px-2 rounded-full bg-[#1F5E3B] border border-emerald-400/70 font-black text-[11px]"
                  >
                    🏁 Présenter QR du Chef
                  </button>
                  <button
                    onClick={() => setQrScannerOpen(false)}
                    className="min-h-[42px] py-2 rounded-full bg-white/10 border border-white/20 font-black text-[11px]"
                  >
                    Terminer ({qrScannedHunters.length})
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ===================================================================
            MODAL : MULTI-DRIVE SWITCHER (B#1 -> B#2)
        =================================================================== */}
        {newTraqueModalOpen && (() => {
          const unresolvedCurrentShots = shots.filter(
            (s) =>
              !s.archived &&
              s.traqueNumber === currentTraqueNum &&
              (s.currentStatus === 'RECHERCHE_SANG' || s.currentStatus === 'A_VERIFIER')
          );
          return (
            <div
              onClick={() => setNewTraqueModalOpen(false)}
              className="absolute inset-0 z-50 bg-black/65 backdrop-blur-sm p-4 flex items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-h-[90%] rounded-3xl border-2 border-[#FF5500] shadow-2xl flex flex-col overflow-hidden ${
                  isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'
                }`}
              >
                <div className={`px-4 py-3 border-b flex items-center justify-between shrink-0 ${ui.subHeaderBg}`}>
                  <h3 className="text-sm font-black">🔄 Lancer la Battue #{traquesHistory.length + 1}</h3>
                  <button
                    onClick={() => setNewTraqueModalOpen(false)}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center font-black text-sm ${ui.cardAlt}`}
                    aria-label="Fermer"
                  >
                    ✕
                  </button>
                </div>
                <div className="p-4 space-y-3 overflow-y-auto">
                  {savedEnceintes.length > 0 && (
                    <div className="space-y-1.5">
                      <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                        ♻️ Charger une enceinte enregistrée (optionnel)
                      </div>
                      <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                        {savedEnceintes.map((enc) => (
                          <button
                            key={enc.id}
                            type="button"
                            onClick={() => {
                              setNewTraqueNameDraft(`Battue #${traquesHistory.length + 1} — ${enc.name}`);
                              if (enc.points) setEnceintePoints(enc.points);
                              if (enc.lines) setHuntLines(enc.lines.map((l) => ({ ...l, shootingOpen: false })));
                              if (enc.posts) {
                                setPosts(enc.posts.map((p) => ({ ...p, gpsLocked: false, manualRadioLocked: false })));
                              }
                              if (enc.pois) setPois(enc.pois);
                              showToast(`♻️ Enceinte « ${enc.name} » préchargée pour la prochaine battue.`);
                            }}
                            className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-black shrink-0 ${ui.cardAlt}`}
                          >
                            ♻️ {enc.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className={`text-[11px] font-black uppercase block mb-1 ${ui.muted}`}>
                      Nom de la nouvelle battue
                    </label>
                    <input
                      type="text"
                      value={newTraqueNameDraft}
                      onChange={(e) => setNewTraqueNameDraft(e.target.value)}
                      className={`w-full px-3 py-2.5 rounded-xl border text-xs font-bold ${ui.cardAlt}`}
                    />
                  </div>

                  {unresolvedCurrentShots.length > 0 && (
                    <div className={`text-[11px] p-2.5 rounded-2xl border-2 font-black ${ui.badgeAmber}`}>
                      ⚠️ {unresolvedCurrentShots.length} tir(s) encore « À vérifier » ou « Recherche au sang » sur la Battue #{currentTraqueNum}. Les zones gelées {BLOOD_ORG_LABEL} resteront affichées en rouge sur la carte.
                    </div>
                  )}

                  <div className={`text-[11px] p-2.5 rounded-2xl border leading-snug font-semibold ${ui.badgeGreen}`}>
                    • Les prélèvements de la journée restent cumulés dans le plan de chasse.
                    <br />• Tous les postes et lignes repassent en « Mise en place » pour le placement suivant.
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => setNewTraqueModalOpen(false)}
                      className={`min-h-[46px] py-2.5 rounded-full border font-black text-xs ${ui.cardAlt}`}
                    >
                      Annuler
                    </button>
                    <button
                      onClick={() => {
                        const nextNum = traquesHistory.length + 1;
                        setTraquesHistory((p) => [
                          ...p,
                          {
                            number: nextNum,
                            name: newTraqueNameDraft.trim() || `Battue #${nextNum}`,
                            savedPostNumber: sessionInfo.postNumber,
                          },
                        ]);
                        setCurrentTraqueNum(nextNum);
                        setViewedTraqueFilter(nextNum);
                        setTraquePhase('MISE_EN_PLACE');
                        setCarteSubView('MAP');
                        setActiveTab('CARTE');
                        unlockPostGps(true);
                        setPosts((prev) => prev.map((p) => ({ ...p, gpsLocked: false, manualRadioLocked: false })));
                        setHuntLines((prev) => prev.map((l) => ({ ...l, shootingOpen: false })));
                        setNewTraqueModalOpen(false);
                        triggerPush(
                          `🔄 BATTUE #${nextNum} OUVERTE`,
                          'Nouvelle battue : rejoignez votre poste et confirmez votre arrivée sur place.'
                        );
                      }}
                      className={`min-h-[46px] py-2.5 text-xs ${ui.primaryBtn}`}
                    >
                      Ouvrir Battue #{traquesHistory.length + 1} →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ===================================================================
            MODAL : BILAN DE FIN DE CHASSE (4 BLOCKS + SDGC PDF VS WHATSAPP)
        =================================================================== */}
        {bilanModalOpen && (() => {
          const allActiveShots = shots.filter((s) => !s.archived);
          const unresolvedShots = allActiveShots.filter(
            (s) => s.currentStatus === 'A_VERIFIER' || s.currentStatus === 'RECHERCHE_SANG'
          );
          const woundedOpenShots = allActiveShots.filter((s) => s.currentStatus === 'RECHERCHE_SANG');
          const buildWhatsAppSummary = () => {
            const lines = [
              `📯 *BILAN CHASSE — ${sessionInfo.name}*`,
              territoryName ? `Territoire : ${territoryName}` : null,
              `Chef de battue : ${sessionInfo.hunterName} • ${traquesHistory.length} battue(s)`,
              '',
              hideTallyFromHunters
                ? '🔒 Mode tableau discret actif (détail réservé au registre du Chef).'
                : `🦌 Total prélevé : ${harvestTally.totalHarvested} • 💥 Munitions : ${harvestTally.totalBulletsFired} balle(s)`,
              ...(!hideTallyFromHunters
                ? harvestTally.rows.map(
                    (r) =>
                      `• ${r.label} : ${r.harvested} prélevé(s)${r.unlimited ? '' : ` (Reste ${r.remaining}/${r.quota})`}`
                  )
                : []),
              woundedOpenShots.length > 0
                ? `\n🩸 Recherches au sang ${BLOOD_ORG_LABEL} en cours : ${woundedOpenShots.length} (zones gelées sur carte)`
                : null,
              '',
              '—',
              'Partagé avec Halaou — halaou.app',
            ].filter((x) => x !== null);
            return lines.join('\n');
          };

          return (
            <div
              onClick={() => setBilanModalOpen(false)}
              className="absolute inset-0 z-50 bg-black/65 backdrop-blur-sm p-3 flex items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-h-[92%] rounded-3xl border-2 border-[#FF5500] shadow-2xl flex flex-col overflow-hidden ${
                  isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'
                }`}
              >
                <div className={`px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0 ${ui.subHeaderBg}`}>
                  <div className="min-w-0">
                    <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>Registre &amp; Clôture</div>
                    <h3 className="text-sm font-black truncate">📊 Bilan • {sessionInfo.name}</h3>
                  </div>
                  <button
                    onClick={() => setBilanModalOpen(false)}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center font-black text-sm shrink-0 ${ui.cardAlt}`}
                    aria-label="Fermer le bilan"
                  >
                    ✕
                  </button>
                </div>

                <div className="p-3.5 flex-1 overflow-y-auto space-y-3 text-xs">
                  {unresolvedShots.length > 0 && (
                    <div className={`p-2.5 rounded-2xl border-2 text-[11px] font-black ${ui.badgeAmber}`}>
                      ⚠️ {unresolvedShots.length} tir(s) encore en attente (« À vérifier » ou « Recherche au sang ») avant clôture définitive.
                    </div>
                  )}

                  {/* BLOC 1 : IDENTITÉ & TERRITOIRE */}
                  <div className={`p-3 rounded-2xl border space-y-1 ${ui.cardAlt}`}>
                    <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>1. Identité de la journée</div>
                    <div className="font-black text-xs">{sessionInfo.name}</div>
                    <div className={`text-[11px] font-semibold ${ui.muted}`}>
                      {territoryName || 'Territoire non renseigné'} • Chef : {sessionInfo.hunterName} • {traquesHistory.length} battue(s)
                    </div>
                  </div>

                  {/* BLOC 2 : TABLEAU PAR ESPÈCE & BRACELETS */}
                  <div className={`p-3 rounded-2xl border space-y-1.5 ${ui.cardAlt}`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-[11px] font-black uppercase ${ui.textAccent}`}>2. Plan de chasse &amp; Munitions</span>
                      <span className="text-[11px] font-black">
                        🦌 {harvestTally.totalHarvested} prélevé(s) • 💥 {harvestTally.totalBulletsFired} balle(s)
                      </span>
                    </div>
                    {harvestTally.rows.map((r) => (
                      <div key={r.id} className={`px-2.5 py-1.5 rounded-xl border flex items-center justify-between text-[11px] ${ui.card}`}>
                        <span className="font-black">
                          {r.icon} {r.label}
                        </span>
                        <span className="font-bold">
                          {r.harvested} prélevé(s) •{' '}
                          {r.unlimited ? 'Illimité' : `Reste ${r.remaining}/${r.quota}`}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* BLOC 3 : DÉTAIL DES TIRS (STATUTS EN FRANÇAIS) */}
                  <div className="space-y-1.5">
                    <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                      3. Journal des tirs ({allActiveShots.length})
                    </div>
                    {allActiveShots.length === 0 ? (
                      <div className={`p-3 rounded-xl border text-[11px] ${ui.cardAlt} ${ui.muted}`}>
                        Aucun tir déclaré sur cette chasse.
                      </div>
                    ) : (
                      allActiveShots.map((s) => {
                        const vis = getShotVisualMeta(s);
                        const bc = s.bulletsCount || 1;
                        return (
                          <div key={s.id} className={`p-2.5 rounded-2xl border flex items-center justify-between gap-2 ${ui.cardAlt}`}>
                            <div className="min-w-0">
                              <div className="font-black truncate text-xs">
                                Battue #{s.traqueNumber} • Poste #{s.postNumber} ({s.hunterName}) — {getSpeciesMeta(s.species).label}
                              </div>
                              <div className={`text-[11px] font-semibold ${ui.muted}`}>
                                {bc} balle{bc > 1 ? 's' : ''} • {formatShotDistance(s)}{' '}
                                {s.braceletTag ? `• 🏷️ Bracelet ${s.braceletTag}` : ''}
                              </div>
                            </div>
                            <span
                              className="text-[11px] font-black px-2 py-0.5 rounded-md text-white shrink-0"
                              style={{ backgroundColor: vis.color }}
                            >
                              {vis.label}
                            </span>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* BLOC 4 : RECHERCHES AU SANG EN COURS */}
                  {woundedOpenShots.length > 0 && (
                    <div className={`p-3 rounded-2xl border-2 space-y-1 text-[11px] font-bold ${ui.badgeRed}`}>
                      <div className="font-black uppercase">4. Recherches au sang ({BLOOD_ORG_LABEL}) actives</div>
                      {woundedOpenShots.map((ws) => (
                        <div key={`unucr-${ws.id}`}>
                          • Poste #{ws.postNumber} ({getSpeciesMeta(ws.species).label} à {ws.timestamp}) — Anschuss gelé
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className={`px-3.5 py-3 border-t space-y-2 shrink-0 ${ui.subHeaderBg}`}>
                  <div className={`grid ${isFullChef ? 'grid-cols-2' : 'grid-cols-1'} gap-2`}>
                    {isFullChef && (
                      <button
                        onClick={() => {
                          showToast('📄 Export PDF Registre Officiel (SDGC) généré hors réseau avec n° de bracelets !');
                        }}
                        className={`min-h-[44px] py-2 px-2 rounded-full bg-[#1F5E3B] text-white border border-emerald-400/60 font-black text-[11px]`}
                      >
                        📄 Registre officiel PDF (SDGC)
                      </button>
                    )}
                    <button
                      onClick={() => {
                        const summary = buildWhatsAppSummary();
                        if (navigator.clipboard && navigator.clipboard.writeText) {
                          navigator.clipboard.writeText(summary).catch(() => {});
                        }
                        showToast('💬 Résumé équipe (WhatsApp / SMS) copié avec pied de page halaou.app !');
                      }}
                      className={`min-h-[44px] py-2 px-2 rounded-full border font-black text-[11px] ${ui.cardAlt}`}
                    >
                      💬 Partager le résumé équipe
                    </button>
                  </div>
                  {isFullChef && traquePhase !== 'CLOTUREE' && (
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmDialog({
                          title: '🏁 Clôturer définitivement la chasse ?',
                          message:
                            'La journée passera en statut « Clôturée » (toutes les lignes fermées). Le registre PDF SDGC et le bilan resteront consultables.',
                          confirmLabel: 'Clôturer la chasse',
                          dangerous: false,
                          onConfirm: () => {
                            setTraquePhase('CLOTUREE');
                            setHuntLines((prev) => prev.map((l) => ({ ...l, shootingOpen: false })));
                            setBilanModalOpen(false);
                            triggerPush('🏁 CHASSE CLÔTURÉE', `La chasse « ${sessionInfo.name} » est officiellement clôturée.`);
                          },
                        })
                      }
                      className={`w-full min-h-[46px] py-2.5 text-xs ${ui.primaryBtn}`}
                    >
                      🏁 CLÔTURER LA CHASSE
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        {/* ===================================================================
            MODAL : CHEF SPECIMEN HARVEST & BRACELET ATTRIBUTION (TRACEABLE SSOT)
        =================================================================== */}
        {chefHarvestModal && (() => {
          const sp = getSpeciesMeta(chefHarvestModal.speciesId);
          const quotaRow = harvestTally.rows.find((r) => r.id === chefHarvestModal.speciesId);
          const pendingShots = quotaRow ? quotaRow.pendingShots : [];
          const otherPendingShots = shots.filter(
            (s) =>
              !s.archived &&
              s.species !== chefHarvestModal.speciesId &&
              (s.currentStatus === 'A_VERIFIER' || s.currentStatus === 'RECHERCHE_SANG')
          );
          const editingShot = chefHarvestModal.editingHarvestShotId
            ? shots.find((s) => s.id === chefHarvestModal.editingHarvestShotId && !s.archived)
            : null;
          const cleanTag = chefHarvestModal.braceletTag.trim().toUpperCase();
          const duplicateTagShot = cleanTag
            ? shots.find(
                (s) =>
                  !s.archived &&
                  s.id !== editingShot?.id &&
                  (s.braceletTag || '').trim().toUpperCase() === cleanTag
              )
            : null;
          const bulletsVal = Math.max(1, Number(chefHarvestModal.bulletsCount) || 1);

          return (
            <div
              onClick={() => setChefHarvestModal(null)}
              className="absolute inset-0 z-50 bg-black/65 backdrop-blur-sm p-3 flex items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-h-[90%] rounded-3xl border-2 border-[#FF5500] shadow-2xl flex flex-col overflow-hidden ${
                  isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'
                }`}
              >
                <div className={`px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0 ${ui.subHeaderBg}`}>
                  <div className="min-w-0">
                    <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                      {editingShot ? 'Modifier le spécimen prélevé' : 'Attribution Prélèvement & Bracelet'}
                    </div>
                    <h3 className="text-sm font-black truncate">
                      {sp.icon} {sp.label}{' '}
                      {quotaRow && !quotaRow.unlimited ? `• ${quotaRow.remaining}/${quotaRow.quota} restant(s)` : '• ∞ Illimité'}
                    </h3>
                  </div>
                  <button
                    onClick={() => setChefHarvestModal(null)}
                    className={`w-10 h-10 rounded-full border flex items-center justify-center font-black text-sm shrink-0 ${ui.cardAlt}`}
                    aria-label="Fermer"
                  >
                    ✕
                  </button>
                </div>

                <div className="p-3.5 flex-1 overflow-y-auto space-y-3 text-xs">
                  {!editingShot && quotaRow && !quotaRow.unlimited && quotaRow.remaining === 0 && (
                    <div className={`p-2.5 rounded-2xl border-2 text-[11px] font-black ${ui.badgeRed}`}>
                      ⚠️ Quota atteint (0 bracelet restant sur {sp.label}) — vérifiez avant d&apos;attribuer un bracelet supplémentaire.
                    </div>
                  )}

                  {/* OPTIONAL BRACELET TAG INPUT + STRICT UNIQUENESS CHECK */}
                  <div className={`p-3 rounded-2xl border space-y-1.5 ${ui.cardAlt}`}>
                    <label className={`text-[11px] font-black uppercase ${ui.textAccent} block`}>
                      🏷️ Numéro de bracelet ({quotaRow && !quotaRow.unlimited ? 'recommandé registre' : 'optionnel'})
                    </label>
                    <input
                      type="text"
                      value={chefHarvestModal.braceletTag}
                      onChange={(e) => setChefHarvestModal((prev) => ({ ...prev, braceletTag: e.target.value }))}
                      placeholder={quotaRow && !quotaRow.unlimited ? 'Ex : CHI-043' : 'Optionnel'}
                      className={`w-full px-3 py-2 rounded-xl border font-mono font-black text-xs uppercase ${ui.card}`}
                    />
                    {duplicateTagShot && (
                      <div className="p-2 rounded-xl bg-red-600 text-white text-[11px] font-black">
                        ⛔ Bracelet {cleanTag} déjà attribué au Poste #{duplicateTagShot.postNumber} ({duplicateTagShot.hunterName}) ! Choisissez un autre numéro.
                      </div>
                    )}
                  </div>

                  {editingShot ? (
                    <>
                      <div className={`p-3 rounded-2xl border space-y-1 ${ui.cardAlt}`}>
                        <div className="text-xs font-black">
                          📍 Poste #{editingShot.postNumber} • {editingShot.hunterName} ({editingShot.timestamp})
                        </div>
                        <div className={`text-[11px] font-semibold ${ui.muted}`}>
                          {editingShot.notes || 'Prélèvement confirmé au registre'}
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={Boolean(duplicateTagShot)}
                        onClick={() => {
                          setShots((prev) =>
                            prev.map((s) => (s.id === editingShot.id ? { ...s, braceletTag: cleanTag } : s))
                          );
                          setChefHarvestModal(null);
                          showToast(
                            cleanTag
                              ? `🏷️ Bracelet ${cleanTag} attribué au Poste #${editingShot.postNumber} (${sp.label}) !`
                              : `🏷️ Numéro de bracelet retiré sur Poste #${editingShot.postNumber}.`
                          );
                        }}
                        className={`w-full min-h-[46px] py-2.5 text-xs disabled:opacity-40 ${ui.secondaryGreenBtn}`}
                      >
                        ✓ ENREGISTRER LE BRACELET
                      </button>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setShots((prev) =>
                              prev.map((s) =>
                                s.id === editingShot.id
                                  ? { ...s, currentStatus: 'A_VERIFIER', initialOutcome: 'RATE_INCERTAIN', braceletTag: '' }
                                  : s
                              )
                            );
                            setChefHarvestModal(null);
                            showToast(`↩️ Tir Poste #${editingShot.postNumber} repassé en « À vérifier » (bracelet rendu).`);
                          }}
                          className={`min-h-[42px] py-2 px-2 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                        >
                          ↩️ Repasser « À vérifier »
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShots((prev) => prev.map((s) => (s.id === editingShot.id ? { ...s, archived: true } : s)));
                            setChefHarvestModal(null);
                            showToast(`🗑️ Prélèvement Poste #${editingShot.postNumber} annulé (bracelet rendu).`);
                          }}
                          className="min-h-[42px] py-2 px-2 rounded-xl bg-red-600 text-white font-black text-[11px]"
                        >
                          🗑️ Annuler prélèvement
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* 1. LINK TO EXISTING UNCONFIRMED SHOT ON SAME SPECIES */}
                      {pendingShots.length > 0 && (
                        <div className={`p-3 rounded-2xl border-2 border-amber-500/70 space-y-2 ${ui.cardAlt}`}>
                          <div className={`text-[11px] font-black uppercase ${ui.textAmber}`}>
                            1. Rattacher à un tir {sp.label} déjà déclaré
                          </div>
                          <div className="space-y-1.5">
                            {pendingShots.map((ps) => {
                              const vis = getShotVisualMeta(ps);
                              return (
                                <div key={`pend-${ps.id}`} className={`p-2 rounded-xl border flex items-center justify-between gap-2 ${ui.card}`}>
                                  <div className="min-w-0">
                                    <div className="font-black text-[11px] truncate">
                                      📍 Poste #{ps.postNumber} • {ps.hunterName} ({ps.timestamp})
                                    </div>
                                    <div className="text-[11px] font-bold" style={{ color: vis.color }}>
                                      {vis.label} • {formatShotDistance(ps)}
                                    </div>
                                  </div>
                                  <button
                                    type="button"
                                    disabled={Boolean(duplicateTagShot)}
                                    onClick={() => {
                                      setShots((prev) =>
                                        prev.map((s) =>
                                          s.id === ps.id
                                            ? { ...s, currentStatus: 'RECUPERE', braceletTag: cleanTag || s.braceletTag }
                                            : s
                                        )
                                      );
                                      setChefHarvestModal(null);
                                      showToast(
                                        `✓ Tir Poste #${ps.postNumber} (${ps.hunterName}) validé PRÉLEVÉ${cleanTag ? ` • 🏷️ ${cleanTag}` : ''} !`
                                      );
                                    }}
                                    className="px-3 min-h-[38px] rounded-xl bg-[#1F5E3B] text-white font-black text-[11px] shrink-0 disabled:opacity-40"
                                  >
                                    ✓ Valider
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 1B. RECLASSIFY PENDING SHOT FROM ANOTHER SPECIES */}
                      {otherPendingShots.length > 0 && (
                        <div className={`p-3 rounded-2xl border space-y-2 ${ui.cardAlt}`}>
                          <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                            Autres tirs en attente (reclasser en {sp.label})
                          </div>
                          <div className="space-y-1.5">
                            {otherPendingShots.map((ps) => (
                              <div key={`reclass-${ps.id}`} className={`p-2 rounded-xl border flex items-center justify-between gap-2 ${ui.card}`}>
                                <div className="min-w-0 text-[11px]">
                                  <div className="font-black truncate">
                                    Poste #{ps.postNumber} • {getSpeciesMeta(ps.species).label} ({ps.hunterName})
                                  </div>
                                  <div className={ui.muted}>{ps.timestamp} • {formatShotDistance(ps)}</div>
                                </div>
                                <button
                                  type="button"
                                  disabled={Boolean(duplicateTagShot)}
                                  onClick={() => {
                                    setShots((prev) =>
                                      prev.map((s) =>
                                        s.id === ps.id
                                          ? {
                                              ...s,
                                              species: chefHarvestModal.speciesId,
                                              currentStatus: 'RECUPERE',
                                              braceletTag: cleanTag || s.braceletTag,
                                            }
                                          : s
                                      )
                                    );
                                    setChefHarvestModal(null);
                                    showToast(`✓ Tir Poste #${ps.postNumber} reclassé en ${sp.label} & validé prélevé !`);
                                  }}
                                  className="px-2.5 min-h-[36px] rounded-xl bg-[#FF5500] text-[#0B120E] font-black text-[11px] shrink-0 disabled:opacity-40"
                                >
                                  Reclasser ✓
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 2. DECLARE NEW RADIO / NO-PHONE HARVEST OR DOUBLÉ */}
                      <div className={`p-3 rounded-2xl border space-y-2.5 ${ui.cardAlt}`}>
                        <div className={`text-[11px] font-black uppercase ${ui.textAccent}`}>
                          2. Nouveau prélèvement (Radio / Sans téléphone / Doublé)
                        </div>
                        <select
                          value={chefHarvestModal.targetPostId}
                          onChange={(e) => setChefHarvestModal((prev) => ({ ...prev, targetPostId: e.target.value }))}
                          className={`w-full px-3 py-2 rounded-xl border font-black text-xs ${ui.card}`}
                        >
                          {posts.map((p) => {
                            const ln = huntLines.find((l) => l.id === p.lineId);
                            const occ = p.occupants.map((o) => o.name.split(' ')[0]).join(' + ') || 'Chasseur';
                            return (
                              <option key={`opt-${p.id}`} value={p.id}>
                                {ln ? `${ln.icon} ` : ''}Poste #{p.number} ({occ})
                              </option>
                            );
                          })}
                          <option value="TRAQUE">🐕 Rabatteur / Intérieur traque</option>
                        </select>

                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-black">💥 Balles tirées :</span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                setChefHarvestModal((prev) => ({
                                  ...prev,
                                  bulletsCount: Math.max(1, (Number(prev.bulletsCount) || 1) - 1),
                                }))
                              }
                              className={`w-9 h-9 rounded-xl border font-black ${ui.card}`}
                            >
                              -
                            </button>
                            <span className="w-8 text-center font-black">{bulletsVal}</span>
                            <button
                              type="button"
                              onClick={() =>
                                setChefHarvestModal((prev) => ({
                                  ...prev,
                                  bulletsCount: Math.min(20, (Number(prev.bulletsCount) || 1) + 1),
                                }))
                              }
                              className="w-9 h-9 rounded-xl bg-[#FF5500] text-[#0B120E] font-black"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {(() => {
                          const createRadioHarvest = (keepOpenForDouble) => {
                            const isBeater = chefHarvestModal.targetPostId === 'TRAQUE';
                            const chosenPost = !isBeater
                              ? posts.find((p) => p.id === chefHarvestModal.targetPostId) || posts[0]
                              : null;
                            const origin = isBeater ? { x: 515, y: 505 } : { x: chosenPost.x, y: chosenPost.y };
                            const outAz = chosenPost ? computeOutwardAzimuthDeg(chosenPost, enceintePoints) : 170;
                            const hunterLabel = chosenPost
                              ? chosenPost.occupants[0]?.name || `Poste #${chosenPost.number}`
                              : 'Rabatteur';
                            const nowStr = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
                            const created = {
                              id: `shot-chef-${Date.now()}`,
                              traqueNumber: currentTraqueNum,
                              postId: isBeater ? null : chosenPost?.id || null,
                              postNumber: isBeater ? 'Traque' : chosenPost.number,
                              isFromLockedPost: Boolean(chosenPost),
                              originCoords: origin,
                              hunterName: hunterLabel,
                              shotOrder: shots.filter((s) => !s.archived && s.traqueNumber === currentTraqueNum).length + 1,
                              species: chefHarvestModal.speciesId,
                              bulletsCount: bulletsVal,
                              initialOutcome: 'MORT_A_VUE',
                              distanceBucket: 'SHORT_0_50M',
                              distanceMeters: 35,
                              shotAzimuth: outAz,
                              flightAzimuth: null,
                              manualOffset: 0,
                              manualFlightOffset: 0,
                              currentStatus: 'RECUPERE',
                              timestamp: nowStr,
                              coolingElapsed: '0h 01m',
                              groundClues: [],
                              exactAnschuss: null,
                              braceletTag: cleanTag,
                              syncedViaQr: false,
                              notes: 'Prélèvement saisi par le Chef (radio / hors appli).',
                              archived: false,
                            };
                            setShots((prev) => [created, ...prev]);
                            if (keepOpenForDouble) {
                              setChefHarvestModal((prev) => ({ ...prev, braceletTag: '', bulletsCount: 1 }));
                              showToast(`✓ 1er spécimen enregistré ! Saisissez le bracelet du 2e spécimen (Doublé).`);
                            } else {
                              setChefHarvestModal(null);
                              showToast(
                                `✓ ${sp.icon} ${sp.label} enregistré • ${chosenPost ? `Poste #${chosenPost.number} (${hunterLabel})` : 'Traque'}${cleanTag ? ` • 🏷️ ${cleanTag}` : ''} !`
                              );
                            }
                          };

                          return (
                            <div className="space-y-1.5">
                              <button
                                type="button"
                                disabled={Boolean(duplicateTagShot)}
                                onClick={() => createRadioHarvest(false)}
                                className={`w-full min-h-[46px] py-2.5 text-xs disabled:opacity-40 ${ui.primaryBtn}`}
                              >
                                ✓ ENREGISTRER CE PRÉLÈVEMENT
                              </button>
                              <button
                                type="button"
                                disabled={Boolean(duplicateTagShot)}
                                onClick={() => createRadioHarvest(true)}
                                className={`w-full min-h-[40px] py-2 rounded-xl border font-black text-[11px] disabled:opacity-40 ${ui.card}`}
                              >
                                🎯 Enregistrer + Doublé (2e spécimen même poste)
                              </button>
                            </div>
                          );
                        })()}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        {/* ===================================================================
            NEW MODAL 1 : TACTICAL LAYERS & FILTERS BOTTOM SHEET (FROM 3-BUTTON RAIL)
        =================================================================== */}
        {layersSheetOpen && (
          <div
            onClick={() => setLayersSheetOpen(false)}
            className="absolute inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-end justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-h-[86%] rounded-t-3xl border-t-2 border-[#FF5500] shadow-2xl flex flex-col overflow-hidden ${
                isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'
              }`}
            >
              <div className={`px-4 py-3 border-b flex items-center justify-between ${ui.subHeaderBg}`}>
                <h3 className="text-sm font-black">🗺️ Couches &amp; Affichages de la Carte</h3>
                <button
                  onClick={() => setLayersSheetOpen(false)}
                  className={`w-10 h-10 rounded-full border flex items-center justify-center font-black text-sm ${ui.cardAlt}`}
                  aria-label="Fermer les couches"
                >
                  ✕
                </button>
              </div>
              <div className="p-4 space-y-3 overflow-y-auto text-xs">
                <div>
                  <div className={`text-[11px] font-black uppercase ${ui.textAccent} mb-1.5`}>Fond de carte</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setMapStyle('TOPO')}
                      className={`min-h-[44px] py-2 rounded-xl border-2 font-black text-xs ${
                        mapStyle === 'TOPO' ? 'bg-[#1F5E3B] text-white border-[#FF5500]' : ui.cardAlt
                      }`}
                    >
                      🗺️ Carte IGN
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapStyle('SAT')}
                      className={`min-h-[44px] py-2 rounded-xl border-2 font-black text-xs ${
                        mapStyle === 'SAT' ? 'bg-[#1F5E3B] text-white border-[#FF5500]' : ui.cardAlt
                      }`}
                    >
                      🛰️ Photo satellite
                    </button>
                  </div>
                </div>

                <div>
                  <div className={`text-[11px] font-black uppercase ${ui.textAccent} mb-1.5`}>Surcouches terrain</div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setShowOnfOverlay((v) => !v)}
                      className={`min-h-[44px] py-2 rounded-xl border-2 font-black text-xs ${
                        showOnfOverlay ? 'bg-[#1F5E3B] text-white border-emerald-300' : ui.cardAlt
                      }`}
                    >
                      🌲 Forêts ONF {showOnfOverlay ? '✓' : ''}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCadastreOverlay((v) => !v)}
                      className={`min-h-[44px] py-2 rounded-xl border-2 font-black text-xs ${
                        showCadastreOverlay ? 'bg-amber-500 text-black border-white' : ui.cardAlt
                      }`}
                    >
                      📐 Cadastre {showCadastreOverlay ? '✓' : ''}
                    </button>
                  </div>
                </div>

                <div>
                  <div className={`text-[11px] font-black uppercase ${ui.textAccent} mb-1.5`}>Tirs visibles</div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'AUTO', label: '👁️ Auto' },
                      { id: 'SECURITY_ONLY', label: '🛡️ Sécurité' },
                      { id: 'ALL', label: '🎯 Tous' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMapShotDensityMode(opt.id)}
                        className={`min-h-[42px] py-2 rounded-xl border font-black text-[11px] ${
                          mapShotDensityMode === opt.id ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className={`text-[11px] font-black uppercase ${ui.textAccent} mb-1.5`}>Angles de sécurité 30°</div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'MY_POST', label: 'Mon poste' },
                      { id: 'ALL_POSTS', label: 'Tous postes' },
                      { id: 'OFF', label: 'Masqués' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMapSafetyAnglesMode(opt.id)}
                        className={`min-h-[42px] py-2 rounded-xl border font-black text-[11px] ${
                          mapSafetyAnglesMode === opt.id ? 'bg-red-700 text-white border-white' : ui.cardAlt
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className={`text-[11px] font-black uppercase ${ui.textAccent} mb-1.5`}>Niveau de zoom rapide</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[
                      { val: 0.55, label: 'Massif' },
                      { val: 0.8, label: 'Enceinte' },
                      { val: 1.0, label: 'Battue' },
                      { val: 2.1, label: 'Poste' },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setMapZoom(preset.val);
                          setLayersSheetOpen(false);
                        }}
                        className={`min-h-[40px] py-1.5 rounded-xl border font-black text-[11px] ${ui.cardAlt}`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setLayersSheetOpen(false);
                      openAddPinModal(null);
                    }}
                    className={`min-h-[46px] py-2.5 text-xs ${ui.primaryBtn}`}
                  >
                    📍 + Repère terrain
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMapZoom(1.0);
                      setMapPan({ x: 0, y: 0 });
                      setLayersSheetOpen(false);
                      showToast('🎯 Carte recentrée sur l’enceinte.');
                    }}
                    className={`min-h-[46px] py-2.5 text-xs ${ui.secondaryGreenBtn}`}
                  >
                    🎯 Recentrer enceinte
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            NEW MODAL 2 : 1-TAP SOS & 112 EMERGENCY MODAL
        =================================================================== */}
        {sosModalOpen && (
          <div
            onClick={() => setSosModalOpen(false)}
            className="absolute inset-0 z-50 bg-black/75 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full rounded-3xl border-2 border-red-600 shadow-2xl overflow-hidden ${
                isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'
              }`}
            >
              <div className="px-4 py-3 bg-red-600 text-white flex items-center justify-between">
                <h3 className="text-sm font-black">🆘 SECOURS &amp; URGENCE • Poste #{sessionInfo.postNumber}</h3>
                <button
                  onClick={() => setSosModalOpen(false)}
                  className="w-9 h-9 rounded-full bg-black/25 border border-white/40 font-black text-sm flex items-center justify-center"
                  aria-label="Fermer"
                >
                  ✕
                </button>
              </div>
              <div className="p-4 space-y-3 text-xs">
                <div className={`p-3 rounded-2xl border space-y-1.5 ${ui.cardAlt}`}>
                  <div className="font-black text-xs">1. Secours d&apos;urgence (112)</div>
                  <div className={`text-[11px] ${ui.muted}`}>
                    En cas d&apos;accident grave ou de malaise, appelez le <strong>112</strong> depuis votre téléphone et dictez vos coordonnées GPS exactes :
                  </div>
                  <div className="font-mono text-[11px] font-bold">
                    Poste : {postExactCoords.lat}° N, {postExactCoords.lng}° E (±{postGpsAccuracy} m)
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const liveLat = Number((postExactCoords.lat + 0.00032).toFixed(5));
                      const liveLng = Number((postExactCoords.lng + 0.00041).toFixed(5));
                      const gpsMsg = `URGENCE CHASSE - Poste #${sessionInfo.postNumber}\n1. Position poste : ${postExactCoords.lat}, ${postExactCoords.lng}\n2. Position actuelle : ${liveLat}, ${liveLng}`;
                      if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(gpsMsg).catch(() => {});
                      }
                      showToast('📋 Vos 2 positions GPS (Poste + Position actuelle) ont été copiées !');
                    }}
                    className={`w-full min-h-[42px] py-2 rounded-xl border font-black text-[11px] ${ui.card}`}
                  >
                    📋 Copier mes 2 GPS (Poste + Position actuelle)
                  </button>
                </div>

                {isOfflineZoneBlanche && (
                  <div className={`p-2.5 rounded-2xl border-2 text-[11px] font-black ${ui.badgeAmber}`}>
                    📵 Zone blanche : l&apos;alerte au Chef attendra un relais. Sonnez immédiatement des coups répétés rapides à la corne de chasse !
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    triggerSosAlertToChef();
                    setSosModalOpen(false);
                  }}
                  className="w-full min-h-[48px] py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-black text-xs border-2 border-white shadow-lg"
                >
                  🚨 ENVOYER L&apos;ALERTE SECOURS AU CHEF
                </button>

                <button
                  type="button"
                  onClick={() => setSosModalOpen(false)}
                  className={`w-full min-h-[42px] py-2 rounded-full border font-black text-xs ${ui.cardAlt}`}
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            NEW MODAL 3 : HUNTING HORN SIGNALS MEMO
        =================================================================== */}
        {hornMemoOpen && (
          <div
            onClick={() => setHornMemoOpen(false)}
            className="absolute inset-0 z-50 bg-black/65 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full rounded-3xl border-2 border-[#FF5500] shadow-2xl overflow-hidden ${
                isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'
              }`}
            >
              <div className={`px-4 py-3 border-b flex items-center justify-between ${ui.subHeaderBg}`}>
                <h3 className="text-sm font-black">📯 Mémo des Coups de Trompe / Corne</h3>
                <button
                  onClick={() => setHornMemoOpen(false)}
                  className={`w-9 h-9 rounded-full border flex items-center justify-center font-black text-sm ${ui.cardAlt}`}
                  aria-label="Fermer"
                >
                  ✕
                </button>
              </div>
              <div className="p-4 space-y-2 text-xs">
                {HORN_SIGNALS_MEMO.map((sig) => (
                  <div key={sig.id} className={`p-3 rounded-2xl border space-y-0.5 ${ui.cardAlt}`}>
                    <div className={`font-black ${ui.textAccent} text-xs`}>📯 {sig.calls}</div>
                    <div className="font-bold text-[11px] leading-snug">{sig.meaning}</div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setHornMemoOpen(false)}
                  className={`w-full min-h-[44px] py-2.5 text-xs ${ui.primaryBtn}`}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
            POCKET LOCK OVERLAY (ANTI-MIS-TAP SCREEN SHIELD)
        =================================================================== */}
        {pocketLockEnabled && appScreen === 'IN_SESSION' && (
          <div className="absolute inset-0 z-[55] bg-[#070D0A]/95 text-white p-6 flex flex-col items-center justify-between text-center">
            <div className="pt-6 space-y-2">
              <div className="text-4xl">🔒</div>
              <h3 className="text-base font-black tracking-wide">MODE POCHE ACTIF</h3>
              <p className="text-xs text-emerald-200 font-bold">
                {simRole === 'RABATTEUR' ? '🐕 Rabatteur' : `📍 Poste #${sessionInfo.postNumber}`} • Battue #{currentTraqueNum} ({currentPhaseMeta.shortLabel})
              </p>
              <p className="text-[11px] text-neutral-400">
                Écran protégé contre les faux appuis avec des gants ou dans la veste.
              </p>
            </div>
            <div className="w-full space-y-2.5 pb-4">
              <button
                type="button"
                onClick={() => {
                  setPocketLockEnabled(false);
                  setSosModalOpen(true);
                }}
                className="w-full min-h-[48px] py-3 rounded-full bg-red-600 text-white font-black text-xs border-2 border-white"
              >
                🆘 URGENCE SECOURS / 112
              </button>
              <button
                type="button"
                onClick={() => setPocketLockEnabled(false)}
                className="w-full min-h-[52px] py-3 rounded-full bg-[#FF5500] text-[#0B120E] font-black text-xs border-2 border-white shadow-lg"
              >
                🔓 DÉVERROUILLER L&apos;ÉCRAN
              </button>
            </div>
          </div>
        )}

        {/* ===================================================================
            NEW MODAL 3B : CAMERA ANGLE CHECKER (VOISINS 30° & DANGERS <= 300M)
        =================================================================== */}
        {angleCheckCameraOpen && (() => {
          const checkSectors30 = computePostSafety30Sectors(myPostObj, posts, enceintePoints);
          const checkDangerSectors = computePostDangerSectors(myPostObj, visiblePois, 300);
          const angleRedCheck =
            magnetometerState === 'NOMINAL'
              ? isAzimuthInsideRed30(angleCheckAzimuth, checkSectors30, shootingDirectionRule, checkDangerSectors)
              : { inRed: false, kind: null, reason: '' };
          const isAlertRed = magnetometerState === 'ANOMALY' || angleRedCheck.inRed;
          const isPhaseFinished = traquePhase === 'FIN_RELEVE' || traquePhase === 'CLOTUREE';

          return (
            <div
              onClick={() => setAngleCheckCameraOpen(false)}
              className="absolute inset-0 z-[55] bg-black/80 backdrop-blur-sm p-3 flex items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={`w-full rounded-3xl border-2 shadow-2xl overflow-hidden flex flex-col ${
                  isAlertRed ? 'border-red-500' : 'border-[#FF5500]'
                } ${isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'}`}
              >
                <div className="px-4 py-3 bg-[#1F5E3B] text-white flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="text-sm font-black truncate">📷 Repérer mes angles — Poste #{sessionInfo.postNumber}</h3>
                    <div className="text-[11px] font-bold opacity-90">
                      🔒 À l&apos;installation uniquement — Arme déchargée
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAngleCheckCameraOpen(false)}
                    className="w-9 h-9 rounded-full bg-black/30 border border-white/40 flex items-center justify-center font-black text-sm shrink-0"
                    aria-label="Fermer le repérage caméra"
                  >
                    ✕
                  </button>
                </div>

                <div className="p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-black">
                    <span className={`px-2 py-0.5 rounded-full ${isPhaseFinished ? ui.badgeRed : isGenuinelyOpen ? ui.badgeGreen : ui.badgeAmber}`}>
                      {isPhaseFinished ? '🛑 Fin de tir' : isGenuinelyOpen ? '⬇ Secteur tir ouvert' : '🔒 Tir encore fermé'}
                    </span>
                    <button
                      type="button"
                      onClick={cycleMagnetometerState}
                      className={`px-2 py-0.5 rounded-full border ${
                        magnetometerState === 'ANOMALY'
                          ? 'bg-red-600 text-white border-white'
                          : magnetometerState === 'UNAVAILABLE'
                          ? ui.badgeAmber
                          : ui.cardAlt
                      }`}
                    >
                      {magnetometerState === 'ANOMALY' ? '🧲 Métal détecté' : magnetometerState === 'UNAVAILABLE' ? '📵 Sans boussole' : '🧭 Boussole fiable'}
                    </button>
                  </div>

                  <div
                    onMouseDown={(e) => {
                      angleCheckDragRef.current = { x: e.clientX, startAz: angleCheckAzimuth };
                    }}
                    onMouseMove={(e) => {
                      if (!angleCheckDragRef.current) return;
                      const deltaDeg = Math.round((e.clientX - angleCheckDragRef.current.x) * 0.65);
                      setAngleCheckAzimuth(((angleCheckDragRef.current.startAz + deltaDeg) % 360 + 360) % 360);
                    }}
                    onMouseUp={() => {
                      angleCheckDragRef.current = null;
                    }}
                    className={`relative h-48 rounded-2xl overflow-hidden border-2 cursor-ew-resize select-none ${
                      isAlertRed ? 'border-red-500 bg-[#2A0909]' : 'border-emerald-500 bg-[#101D15]'
                    }`}
                  >
                    <svg viewBox="0 0 400 220" className="w-full h-full">
                      <rect width="400" height="220" fill={isAlertRed ? '#2D0909' : '#132219'} />
                      <polygon points="0,120 400,120 400,220 0,220" fill={isAlertRed ? '#450A0A' : '#1C2C21'} />
                      <circle cx="200" cy="110" r="34" stroke={isAlertRed ? '#EF4444' : '#10B981'} strokeWidth="3" fill="none" />
                      <circle cx="200" cy="110" r="5" fill={isAlertRed ? '#EF4444' : '#10B981'} />
                    </svg>

                    <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-2">
                      <span className={`px-2.5 py-1 rounded-xl font-mono font-black text-xs border ${isAlertRed ? 'bg-red-700 text-white border-white' : 'bg-black/80 text-white border-white/25'}`}>
                        🧭 {angleCheckAzimuth}° ({getCardinal(angleCheckAzimuth)})
                      </span>
                      <span className="px-2 py-1 rounded-xl bg-black/75 text-white text-[10px] font-bold">
                        ↔ Glisser pour viser
                      </span>
                    </div>

                    <div className="absolute bottom-2 left-2 right-2">
                      {magnetometerState === 'ANOMALY' ? (
                        <div className="bg-red-600 text-white border-2 border-white p-2 rounded-xl text-[11px] font-black text-center">
                          ⚠️ Perturbation métallique (canon / veste) : éloignez le téléphone pour repérer l&apos;angle.
                        </div>
                      ) : angleRedCheck.inRed ? (
                        <div className="bg-red-600 text-white border-2 border-white p-2 rounded-xl text-[11px] font-black text-center">
                          {angleRedCheck.reason}
                        </div>
                      ) : (
                        <div className={`p-2 rounded-xl border text-[11px] font-black text-center ${
                          isGenuinelyOpen
                            ? 'bg-emerald-950/90 text-emerald-200 border-emerald-400'
                            : 'bg-amber-950/90 text-amber-200 border-amber-400'
                        }`}>
                          {isGenuinelyOpen
                            ? '🟢 Hors angles 30° & dangers — vérifiez le tir fichant sur le terrain.'
                            : '🔒 Futur secteur dégagé — attendez le coup long de corne pour charger.'}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* QUICK DIRECTION PRESETS FOR INSTANT VERIFICATION */}
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAngleCheckAzimuth(checkSectors30.ccwLineAz)}
                      className={`px-2 py-1 rounded-lg border font-black text-[10px] ${ui.badgeRed}`}
                    >
                      ⬅️ Voisin G
                    </button>
                    <button
                      type="button"
                      onClick={() => setAngleCheckAzimuth((checkSectors30.outwardAz + 180) % 360)}
                      className={`px-2 py-1 rounded-lg border font-black text-[10px] ${ui.badgeRed}`}
                    >
                      🌲 Traque
                    </button>
                    {checkDangerSectors[0] && (
                      <button
                        type="button"
                        onClick={() => setAngleCheckAzimuth(checkDangerSectors[0].bearing)}
                        className={`px-2 py-1 rounded-lg border font-black text-[10px] ${ui.badgeRed}`}
                      >
                        ⚠️ {checkDangerSectors[0].label}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setAngleCheckAzimuth(checkSectors30.outwardAz)}
                      className={`px-2 py-1 rounded-lg border font-black text-[10px] ${ui.badgeGreen}`}
                    >
                      ⬇ Secteur
                    </button>
                    <button
                      type="button"
                      onClick={() => setAngleCheckAzimuth(checkSectors30.cwLineAz)}
                      className={`px-2 py-1 rounded-lg border font-black text-[10px] ${ui.badgeRed}`}
                    >
                      ➡️ Voisin D
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ===================================================================
            NEW MODAL 3C : ADD PERSONAL OR SHARED MAP PIN (VALIDATED BY CHEF / CHEF DE LIGNE)
        =================================================================== */}
        {addPinModalOpen && (() => {
          const activeCat = POI_CATEGORIES.find((c) => c.id === newPinCategory) || POI_CATEGORIES[0];
          const canPublishImmediately = isFullChef || simRole === 'CHEF_LIGNE';
          return (
            <div
              onClick={() => setAddPinModalOpen(false)}
              className="absolute inset-0 z-[55] bg-black/75 backdrop-blur-sm p-3 flex items-end sm:items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-h-[88%] rounded-3xl border-2 border-[#FF5500] shadow-2xl overflow-hidden flex flex-col ${
                  isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'
                }`}
              >
                <div className={`px-4 py-3 border-b flex items-center justify-between ${ui.subHeaderBg}`}>
                  <h3 className="text-sm font-black">📍 Ajouter un repère carte</h3>
                  <button
                    type="button"
                    onClick={() => setAddPinModalOpen(false)}
                    className={`w-9 h-9 rounded-full border flex items-center justify-center font-black text-sm ${ui.cardAlt}`}
                    aria-label="Fermer"
                  >
                    ✕
                  </button>
                </div>

                <div className="p-3.5 space-y-3 overflow-y-auto text-xs">
                  {/* SCOPE : PERSONAL VS SHARED */}
                  <div>
                    <div className={`text-[11px] font-black uppercase ${ui.textAccent} mb-1.5`}>Visibilité du repère</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setNewPinScope('PERSONAL')}
                        className={`p-2 rounded-2xl border-2 text-left ${
                          newPinScope === 'PERSONAL' ? 'bg-sky-700 text-white border-white' : ui.cardAlt
                        }`}
                      >
                        <div className="text-xs font-black">🔒 Personnel</div>
                        <div className="text-[10px] opacity-90">Visible par moi seul (local)</div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewPinScope('SHARED')}
                        className={`p-2 rounded-2xl border-2 text-left ${
                          newPinScope === 'SHARED' ? 'bg-[#1F5E3B] text-white border-white' : ui.cardAlt
                        }`}
                      >
                        <div className="text-xs font-black">👥 Partagé battue</div>
                        <div className="text-[10px] opacity-90">
                          {canPublishImmediately ? 'Publié immédiatement' : 'Validé par Chef / Chef ligne'}
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* LOCATION MODE */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setNewPinCoordsMode('MAP_POINT')}
                      className={`min-h-[38px] py-1.5 px-2 rounded-xl border font-black text-[11px] ${
                        newPinCoordsMode === 'MAP_POINT' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                      }`}
                    >
                      📍 Point carte
                    </button>
                    <button
                      type="button"
                      onClick={() => setNewPinCoordsMode('MY_GPS')}
                      className={`min-h-[38px] py-1.5 px-2 rounded-xl border font-black text-[11px] ${
                        newPinCoordsMode === 'MY_GPS' ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                      }`}
                    >
                      🎯 Ma position GPS
                    </button>
                  </div>

                  {/* CATEGORY GRID */}
                  <div>
                    <div className={`text-[11px] font-black uppercase ${ui.textAccent} mb-1.5`}>Type de repère</div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {POI_CATEGORIES.map((cat) => (
                        <button
                          key={`add-poi-${cat.id}`}
                          type="button"
                          onClick={() => setNewPinCategory(cat.id)}
                          className={`px-2.5 py-2 rounded-xl border font-black text-[11px] text-left flex items-center gap-1.5 ${
                            newPinCategory === cat.id ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                          }`}
                        >
                          <span>{cat.icon}</span>
                          <span className="truncate">{cat.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* QUICK SUGGESTIONS + LABEL */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap gap-1">
                      {(activeCat.suggestions || []).map((sug) => (
                        <button
                          key={sug}
                          type="button"
                          onClick={() => setNewPinLabel(sug)}
                          className={`px-2 py-1 rounded-lg border text-[10px] font-black ${
                            newPinLabel === sug ? 'bg-[#FF5500] text-[#0B120E] border-white' : ui.cardAlt
                          }`}
                        >
                          {sug}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={newPinLabel}
                      onChange={(e) => setNewPinLabel(e.target.value)}
                      placeholder={`Nom du repère (ex : ${activeCat.suggestions?.[0] || activeCat.label})`}
                      className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${ui.cardAlt}`}
                    />
                    <input
                      type="text"
                      value={newPinNotes}
                      onChange={(e) => setNewPinNotes(e.target.value)}
                      placeholder="Précision utile (optionnel)"
                      className={`w-full px-3 py-2 rounded-xl border text-xs font-bold ${ui.cardAlt}`}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={submitNewMapPin}
                    className={`w-full min-h-[46px] py-2.5 text-xs ${ui.primaryBtn}`}
                  >
                    {newPinScope === 'PERSONAL'
                      ? '🔒 Enregistrer repère personnel'
                      : canPublishImmediately
                      ? '✓ Publier repère partagé'
                      : '⏳ Proposer au Chef / Chef de ligne'}
                  </button>
                </div>
              </div>
            </div>
          );
        })()}

        {/* ===================================================================
            NEW MODAL 4 : GLOBAL REUSABLE CONFIRMATION DIALOG (SUPPORTS DETAIL LIST & SECONDARY ACTION)
        =================================================================== */}
        {confirmDialog && (
          <div
            onClick={() => setConfirmDialog(null)}
            className="absolute inset-0 z-[60] bg-black/75 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className={`w-full rounded-3xl border-2 ${confirmDialog.dangerous ? 'border-red-600' : 'border-[#FF5500]'} shadow-2xl overflow-hidden ${
                isDark ? 'bg-[#101B15] text-[#F4F7F4]' : 'bg-[#FAFBF8] text-[#111C15]'
              }`}
            >
              <div className={`px-4 py-3 border-b ${ui.subHeaderBg}`}>
                <h3 className="text-sm font-black">{confirmDialog.title}</h3>
              </div>
              <div className="p-4 space-y-3 text-xs">
                <p className={`leading-relaxed font-semibold ${ui.muted}`}>
                  {confirmDialog.message || confirmDialog.body}
                </p>
                {confirmDialog.detailItems && confirmDialog.detailItems.length > 0 && (
                  <div className={`p-2.5 rounded-xl border space-y-1 text-[11px] font-black ${ui.badgeRed}`}>
                    {confirmDialog.detailItems.map((item, idx) => (
                      <div key={`det-${idx}`}>• {item}</div>
                    ))}
                  </div>
                )}
                {confirmDialog.secondaryLabel ? (
                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        const fn = confirmDialog.onConfirm;
                        setConfirmDialog(null);
                        if (fn) fn();
                      }}
                      className="w-full min-h-[46px] py-2.5 px-3 rounded-full font-black text-xs text-white bg-[#1F5E3B] hover:bg-[#174A2E] border border-emerald-400"
                    >
                      {confirmDialog.confirmLabel || 'Confirmer'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const secFn = confirmDialog.onSecondary;
                        setConfirmDialog(null);
                        if (secFn) secFn();
                      }}
                      className="w-full min-h-[44px] py-2 px-3 rounded-full font-black text-xs text-[#0B120E] bg-[#FF5500] hover:bg-[#FF6214]"
                    >
                      {confirmDialog.secondaryLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDialog(null)}
                      className={`w-full min-h-[42px] py-2 px-3 rounded-full border font-black text-xs ${ui.cardAlt}`}
                    >
                      Annuler
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setConfirmDialog(null)}
                      className={`min-h-[48px] py-2.5 px-3 rounded-full border font-black text-xs ${ui.cardAlt}`}
                    >
                      Annuler
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const fn = confirmDialog.onConfirm;
                        setConfirmDialog(null);
                        if (fn) fn();
                      }}
                      className={`min-h-[48px] py-2.5 px-3 rounded-full font-black text-xs text-white ${
                        confirmDialog.dangerous ? 'bg-red-600 hover:bg-red-700' : 'bg-[#1F5E3B] hover:bg-[#174A2E]'
                      }`}
                    >
                      {confirmDialog.confirmLabel || 'Confirmer'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}