import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Sparkles, Palmtree } from 'lucide-react';
import { ProjectedPin } from '../types/globe';

interface MonumentPinsOverlayProps {
  pins: ProjectedPin[];
  selectedMonumentId: string | null;
  unlockedIds: Set<string>;
  hasLeftSidebar: boolean;
  hasRightSidebar: boolean;
  onSelectMonument: (monumentId: string) => void;
}

interface ResolvedPin extends ProjectedPin {
  displayX: number;
  displayY: number;
  halfW: number;
  liftPx: number;
  mode: 'full' | 'dot';
}

const PILL_HEIGHT = 22;
const PILL_GAP_X = 8;
const PILL_GAP_Y = 6;

// Candidate offsets relative to (pin.x, pin.y - liftPx); all dy <= 0 so pills float ABOVE their 3D model
const CANDIDATE_OFFSETS: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [0, -16],
  [-22, -6],
  [22, -6],
  [0, -30],
  [-38, -14],
  [38, -14],
  [-54, -4],
  [54, -4],
  [-26, -32],
  [26, -32],
  [-66, -16],
  [66, -16],
];

const OVERLAY_STYLES = `
@keyframes mp-tooltip-in {
  from {
    opacity: 0;
    transform: translate(-50%, calc(-100% + 4px)) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -100%) scale(1);
  }
}

.mp-pill {
  position: fixed;
  z-index: 18;
  transform: translate(-50%, -100%);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px 0 6px;
  max-width: 152px;
  border-radius: 999px;
  background: rgba(8, 15, 30, 0.84);
  backdrop-filter: blur(10px) saturate(145%);
  -webkit-backdrop-filter: blur(10px) saturate(145%);
  border: 1px solid rgba(125, 211, 252, 0.38);
  box-shadow:
    0 4px 12px rgba(2, 6, 18, 0.52),
    0 0 8px rgba(56, 189, 248, 0.12),
    inset 0 1px 0 rgba(224, 242, 254, 0.16);
  color: #f1f5f9;
  font-family: var(--font-display);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.015em;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition:
    transform 0.15s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.15s ease,
    background 0.15s ease,
    box-shadow 0.15s ease,
    max-width 0.18s ease;
}

.mp-pill-label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mp-pill-icon {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.mp-pill--nature {
  border-color: rgba(45, 212, 191, 0.44);
  box-shadow:
    0 4px 12px rgba(2, 6, 18, 0.52),
    0 0 8px rgba(45, 212, 191, 0.12),
    inset 0 1px 0 rgba(204, 251, 241, 0.15);
}

.mp-pill--unlocked {
  border-color: rgba(52, 211, 153, 0.5);
  box-shadow:
    0 4px 12px rgba(2, 6, 18, 0.52),
    0 0 8px rgba(52, 211, 153, 0.15),
    inset 0 1px 0 rgba(209, 250, 229, 0.18);
}

.mp-pill:hover,
.mp-pill:focus-visible {
  outline: none;
  max-width: 240px;
  background: rgba(12, 28, 56, 0.94);
  border-color: rgba(186, 230, 253, 0.88);
  box-shadow:
    0 6px 18px rgba(2, 6, 18, 0.62),
    0 0 14px rgba(56, 189, 248, 0.32),
    inset 0 1px 0 rgba(224, 242, 254, 0.3);
  transform: translate(-50%, calc(-100% - 2px)) scale(1.03);
  z-index: 24 !important;
}

.mp-pill--selected {
  max-width: 220px;
  background: linear-gradient(180deg, rgba(133, 62, 14, 0.92) 0%, rgba(76, 30, 6, 0.94) 100%);
  border-color: rgba(251, 191, 36, 0.92);
  color: #fef9c3;
  box-shadow:
    0 6px 18px rgba(2, 6, 18, 0.62),
    0 0 16px rgba(251, 191, 36, 0.34),
    inset 0 1px 0 rgba(254, 243, 199, 0.32);
}

.mp-pill--selected:hover,
.mp-pill--selected:focus-visible {
  background: linear-gradient(180deg, rgba(161, 76, 16, 0.95) 0%, rgba(92, 37, 7, 0.96) 100%);
  border-color: #fde047;
  box-shadow:
    0 8px 20px rgba(2, 6, 18, 0.68),
    0 0 18px rgba(251, 191, 36, 0.48),
    inset 0 1px 0 rgba(254, 249, 195, 0.42);
}

.mp-beacon {
  position: fixed;
  z-index: 16;
  transform: translate(-50%, -50%);
  width: 20px;
  height: 20px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
}

.mp-beacon:focus-visible {
  outline: none;
}

.mp-beacon-ring {
  position: absolute;
  width: 13px;
  height: 13px;
  border-radius: 2px;
  transform: rotate(45deg) scale(0.85);
  border: 1px solid rgba(125, 211, 252, 0.35);
  opacity: 0.65;
  transition: transform 0.16s ease, opacity 0.16s ease, border-color 0.16s ease;
}

.mp-beacon-core {
  width: 7px;
  height: 7px;
  border-radius: 1.5px;
  transform: rotate(45deg);
  background: #38bdf8;
  border: 1px solid #e0f2fe;
  box-shadow:
    0 0 8px rgba(56, 189, 248, 0.85),
    0 1px 3px rgba(2, 6, 18, 0.75);
  transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.16s ease, background 0.16s ease;
}

.mp-beacon--nature .mp-beacon-ring {
  border-color: rgba(45, 212, 191, 0.38);
}

.mp-beacon--nature .mp-beacon-core {
  background: #2dd4bf;
  border-color: #ccfbf1;
  box-shadow:
    0 0 8px rgba(45, 212, 191, 0.85),
    0 1px 3px rgba(2, 6, 18, 0.75);
}

.mp-beacon--unlocked .mp-beacon-ring {
  border-color: rgba(251, 191, 36, 0.42);
}

.mp-beacon--unlocked .mp-beacon-core {
  background: #fbbf24;
  border-color: #fef9c3;
  box-shadow:
    0 0 9px rgba(251, 191, 36, 0.92),
    0 1px 3px rgba(2, 6, 18, 0.75);
}

.mp-beacon:hover,
.mp-beacon:focus-visible {
  z-index: 23;
}

.mp-beacon:hover .mp-beacon-ring,
.mp-beacon:focus-visible .mp-beacon-ring {
  transform: rotate(45deg) scale(1.24);
  opacity: 1;
  border-color: rgba(224, 242, 254, 0.85);
}

.mp-beacon:hover .mp-beacon-core,
.mp-beacon:focus-visible .mp-beacon-core {
  transform: rotate(45deg) scale(1.3);
  box-shadow:
    0 0 14px rgba(125, 211, 252, 0.95),
    0 0 4px #ffffff;
}

.mp-beacon--unlocked:hover .mp-beacon-core,
.mp-beacon--unlocked:focus-visible .mp-beacon-core {
  box-shadow:
    0 0 14px rgba(251, 191, 36, 1),
    0 0 4px #fef9c3;
}

.mp-hover-tooltip {
  position: fixed;
  z-index: 29;
  pointer-events: none;
  transform: translate(-50%, -100%);
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 9px 0 7px;
  border-radius: 999px;
  background: rgba(8, 17, 36, 0.94);
  backdrop-filter: blur(12px) saturate(160%);
  -webkit-backdrop-filter: blur(12px) saturate(160%);
  border: 1px solid rgba(186, 230, 253, 0.78);
  box-shadow:
    0 8px 22px rgba(2, 6, 18, 0.68),
    0 0 16px rgba(56, 189, 248, 0.32),
    inset 0 1px 0 rgba(224, 242, 254, 0.28);
  color: #f8fafc;
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.015em;
  line-height: 1;
  white-space: nowrap;
  animation: mp-tooltip-in 0.14s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.mp-hover-tooltip--unlocked {
  border-color: rgba(251, 191, 36, 0.85);
  box-shadow:
    0 8px 22px rgba(2, 6, 18, 0.68),
    0 0 16px rgba(251, 191, 36, 0.32),
    inset 0 1px 0 rgba(254, 243, 199, 0.3);
}

.mp-hover-tooltip--nature {
  border-color: rgba(45, 212, 191, 0.82);
  box-shadow:
    0 8px 22px rgba(2, 6, 18, 0.68),
    0 0 16px rgba(45, 212, 191, 0.3),
    inset 0 1px 0 rgba(204, 251, 241, 0.28);
}

.mp-hover-sub {
  color: #94a3b8;
  font-size: 9.5px;
  font-weight: 500;
  padding-left: 2px;
}

@media (max-width: 767px) {
  .mp-pill {
    max-width: 132px;
    height: 21px;
    padding: 0 7px 0 5px;
    gap: 4px;
    font-size: 10px;
  }
  .mp-pill--selected {
    max-width: 168px;
  }
  .mp-pill:hover,
  .mp-pill:focus-visible {
    max-width: 168px;
  }
  .mp-beacon {
    min-width: 28px;
    min-height: 28px;
    width: 28px;
    height: 28px;
  }
}

@media (hover: none), (pointer: coarse) {
  .mp-beacon {
    min-width: 28px;
    min-height: 28px;
    width: 28px;
    height: 28px;
  }
  .mp-hover-tooltip {
    display: none;
  }
}

/* ---- Voxel signpost geometry: square corners + hard stepped shadows (matches HUD panels) ---- */
.mp-pill,
.mp-hover-tooltip {
  border-radius: 0 !important;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  border-width: 2px;
  background: rgba(8, 15, 30, 0.94);
  box-shadow:
    inset 1px 1px 0 rgba(186, 230, 253, 0.28),
    inset -2px -2px 0 rgba(2, 6, 18, 0.85),
    3px 3px 0 #02050f;
}
.mp-pill--nature,
.mp-hover-tooltip--nature { border-color: #2dd4bf; }
.mp-pill--unlocked,
.mp-hover-tooltip--unlocked { border-color: #fbbf24; }
.mp-pill:hover,
.mp-pill:focus-visible {
  border-color: #bae6fd;
  box-shadow:
    inset 1px 1px 0 rgba(224, 242, 254, 0.4),
    inset -2px -2px 0 rgba(2, 6, 18, 0.85),
    4px 4px 0 #02050f,
    0 0 12px rgba(56, 189, 248, 0.35);
}
.mp-pill--selected {
  border-color: #fde047;
  box-shadow:
    inset 1px 1px 0 rgba(254, 243, 199, 0.4),
    inset -2px -2px 0 rgba(69, 26, 3, 0.9),
    4px 4px 0 #02050f,
    0 0 14px rgba(251, 191, 36, 0.4);
}
.mp-beacon-ring,
.mp-beacon-core { border-radius: 0 !important; }
`;

// Anchors prioritized when viewing densely packed countries from overview altitude
const PRIORITY_IDS = new Set([
  // India
  'goa-beach-aguada',
  'taj-mahal',
  'gateway-of-india',
  'kerala-backwaters',
  'meenakshi-temple',
  'golden-temple',
  'kaziranga-assam',
  'dal-lake-kashmir',
  'victoria-memorial',
  'charminar',
  // France
  'eiffel-tower',
  'mont-saint-michel',
  'cote-dazur-nice',
  'chamonix-mont-blanc',
  'dune-du-pilat',
  'strasbourg-cathedral',
  'chateau-chambord',
  'fr2-cite-de-carcassonne',
  'fr2-etretat-chalk-arches',
  'fr2-palais-des-papes-avignon',
  'fr2-bonifacio-cliff-citadel',
  // Spain
  'sagrada-familia',
  'alhambra-granada',
  'royal-palace-madrid',
  'ibiza-cala-beach',
  'guggenheim-bilbao',
  'santiago-compostela',
  'mount-teide-tenerife',
  // United States
  'statue-of-liberty',
  'golden-gate-bridge',
  'grand-canyon',
  'miami-south-beach',
  'yellowstone-geyser',
  'chicago-skyline-bean',
  'space-needle',
  'waikiki-hawaii',
  'denali-alaska',
  'us2-yosemite-half-dome',
  'us2-delicate-arch',
  'us2-french-quarter-st-louis',
  'us2-independence-hall',
  'us2-gateway-arch',
  'us2-niagara-falls-usa',
  // Italy
  'colosseum',
  'venice-rialto',
  'florence-duomo',
  'milan-duomo',
  'amalfi-positano',
  'dolomites-tre-cime',
  'mount-etna-sicily',
  'sardinia-emerald-coast',
  'it2-cinque-terre-vernazza',
  'it2-matera-sassi',
  'it2-valley-of-the-temples',
  'it2-siena-piazza-del-campo',
  // Turkey
  'hagia-sophia',
  'cappadocia-balloons',
  'pamukkale-terraces',
  'antalya-turquoise-coast',
  'ephesus-celsus',
  'mount-nemrut',
  'sumela-monastery',
  // Japan
  'mount-fuji-pagoda',
  'tokyo-tower',
  'fushimi-inari',
  'himeji-castle',
  'sapporo-snow-castle',
  'miyajima-torii',
  'okinawa-coral-shuri',
  'jp2-kinkakuji-golden-pavilion',
  'jp2-matsumoto-crow-castle',
  'jp2-kumano-nachi-pagoda',
  'jp2-mount-aso-caldera',
  // United Kingdom
  'big-ben',
  'tower-bridge',
  'stonehenge',
  'edinburgh-castle',
  'loch-ness-highlands',
  'giants-causeway',
  'snowdonia-conwy',
  'cornwall-st-michaels',
  // Mexico
  'chichen-itza',
  'tulum-cliff-beach',
  'teotihuacan-sun',
  'cabo-el-arco',
  'guanajuato-hills',
  'oaxaca-monte-alban',
  'copper-canyon',
  // Thailand
  'bangkok-grand-palace',
  'phi-phi-maya-bay',
  'wat-rong-khun',
  'wat-arun-bangkok',
  'railay-beach-krabi',
  'ayutthaya-ruins',
  'erawan-waterfalls',
  // Australia
  'sydney-opera-house',
  'uluru-monolith',
  'great-barrier-reef',
  'twelve-apostles',
  'whitehaven-beach',
  'cradle-mountain-tasmania',
  'rottnest-pink-lake',
  'kangaroo-island',
  // China
  'great-wall',
  'forbidden-city',
  'terracotta-army',
  'oriental-pearl',
  'zhangjiajie-pillars',
  'guilin-li-river',
  'chengdu-panda',
  'cn2-potala-palace',
  'cn2-west-lake-leifeng-pagoda',
  'cn2-harbin-ice-snow-world',
  'cn2-mount-huangshan',
  'cn2-hongyadong-chongqing',
  'cn2-leshan-giant-buddha',
  // Brazil
  'christ-redeemer',
  'sugarloaf-copacabana',
  'iguazu-falls',
  'amazon-rainforest',
  'brasilia-cathedral',
  'lencois-maranhenses',
  // Egypt
  'great-pyramid-giza',
  'abu-simbel',
  'luxor-karnak',
  'red-sea-coral',
  'bibliotheca-alexandrina',
  // Germany
  'brandenburg-gate',
  'neuschwanstein-castle',
  'cologne-cathedral',
  'hamburg-elbphilharmonie',
  'black-forest-chalet',
  'dresden-frauenkirche',
  // Greece
  'parthenon',
  'santorini-oia',
  'meteora-monasteries',
  'navagio-shipwreck',
  'knossos-crete',
  'mount-olympus',
  // Canada
  'cn-tower',
  'niagara-falls',
  'banff-lake-louise',
  'chateau-frontenac',
  'vancouver-capilano',
  'churchill-polar-bear',
  // South Korea
  'n-seoul-tower',
  'gyeongbokgung-palace',
  'jeju-island-hallasan',
  'busan-gamcheon-beach',
  'seoraksan-autumn',
  'gyeongju-bulguksa',
  // UAE
  'burj-khalifa',
  'burj-al-arab',
  'palm-jumeirah',
  'sheikh-zayed-mosque',
  'museum-of-future',
  // Peru
  'machu-picchu',
  'rainbow-mountain-peru',
  'lake-titicaca-uros',
  'nazca-lines',
  'huacachina-oasis',
  // South Africa
  'table-mountain-cape',
  'kruger-safari-giraffe',
  'boulders-beach-penguins',
  'drakensberg-amphitheatre',
  'blyde-river-canyon',
  // Russia
  'st-basils',
  'lake-baikal-ice',
  'hermitage-winter-palace',
  'kamchatka-volcanoes',
  'kizhi-pogost',
  // Switzerland
  'matterhorn-zermatt',
  'lauterbrunnen-valley',
  'landwasser-viaduct',
  'geneva-jet-deau',
  // Norway
  'geirangerfjord',
  'lofoten-rorbu',
  'preikestolen-pulpit',
  'tromso-arctic-cathedral',
  // Indonesia
  'bali-tanah-lot',
  'borobudur-java',
  'komodo-pink-beach',
  'raja-ampat-papua',
  // Vietnam
  'ha-long-bay',
  'da-nang-golden-bridge',
  'hoi-an-lanterns',
  'sapa-rice-terraces',
  // Argentina
  'perito-moreno-glacier',
  'mount-fitz-roy',
  'buenos-aires-caminito',
  'humahuaca-seven-colors',
  // Morocco
  'chefchaouen-blue-pearl',
  'sahara-erg-chebbi',
  'marrakesh-koutoubia',
  'hassan-ii-mosque',
  // New Zealand
  'milford-sound',
  'hobbiton-shire',
  'aoraki-mount-cook',
  'rotorua-geothermal',
  // Portugal
  'pena-palace-sintra',
  'belem-tower-lisbon',
  'benagil-sea-cave',
  'azores-sete-cidades',
  // Kenya
  'maasai-mara-elephant',
  'amboseli-kilimanjaro',
  'lake-nakuru-flamingos',
  'diani-beach-kenya',
  // Netherlands
  'amsterdam-canals',
  'kinderdijk-windmills',
  'keukenhof-tulips',
  'rotterdam-cube-houses',
  // Saudi Arabia
  'alula-hegra-elephant',
  'riyadh-kingdom-centre',
  'diriyah-atturaif',
  'jeddah-floating-mosque',
  // Poland
  'krakow-wawel-castle',
  'warsaw-old-town',
  'gdansk-crane-motlawa',
  'malbork-castle',
  // Jordan
  'petra-treasury',
  'wadi-rum-mars',
  'dead-sea-jordan',
  'jerash-roman-plaza',
  // Cambodia
  'angkor-wat',
  'bayon-smiling-faces',
  'ta-prohm-roots',
  'phnom-penh-palace',
  // Iceland
  'iceland-blue-lagoon',
  'hallgrimskirkja-reykjavik',
  'kirkjufell-aurora',
  'diamond-beach-iceland',
  // Chile
  'easter-island-moai',
  'torres-del-paine',
  'atacama-observatory',
  'valparaiso-hills',
  // Colombia
  'cartagena-walled-city',
  'cocora-wax-palms',
  'guatape-el-penon',
  'cano-cristales-river',
  // Sweden
  'stockholm-gamla-stan',
  'kiruna-icehotel',
  'turning-torso-malmo',
  'abisko-aurora-station',
  // Austria
  'hallstatt-lake-village',
  'schonbrunn-vienna',
  'salzburg-hohensalzburg',
  'innsbruck-golden-roof',
  // Croatia
  'dubrovnik-old-town',
  'plitvice-lakes',
  'diocletian-palace-split',
  'pula-roman-arena',
  // Czechia
  'prague-charles-bridge',
  'prague-astronomical-clock',
  'cesky-krumlov-castle',
  'karlovy-vary-colonnade',
  // Hungary
  'budapest-parliament',
  'fishermans-bastion',
  'szechenyi-thermal-bath',
  'lake-balaton-tihany',
  // Belgium
  'brussels-grand-place',
  'atomium-brussels',
  'bruges-belfry-canals',
  'ghent-gravensteen',
  // Ireland
  'cliffs-of-moher',
  'dublin-hapenny-temple',
  'rock-of-cashel',
  'ring-of-kerry-skellig',
  // Denmark
  'copenhagen-nyhavn',
  'kronborg-hamlet-castle',
  'oresund-bridge-denmark',
  'skagen-grenen-lighthouse',
  // Finland
  'helsinki-cathedral',
  'rovaniemi-santa-village',
  'kakslauttanen-glass-igloos',
  'olavinlinna-castle',
  // Slovenia
  'lake-bled-island',
  'ljubljana-dragon-bridge',
  'predjama-cave-castle',
  'piran-adriatic-peninsula',
  // Romania
  'bran-dracula-castle',
  'peles-castle-sinaia',
  'bucharest-parliament',
  'transfagarasan-highway',
  // Malta
  'valletta-grand-harbour',
  'blue-lagoon-comino',
  'mdina-silent-city',
  'hagar-qim-megaliths',
  // Cyprus
  'aphrodites-rock-paphos',
  'nissi-beach-ayia-napa',
  'kourion-amphitheatre',
  'kykkos-troodos-monastery',
  // Montenegro
  'kotor-bay-fortress',
  'sveti-stefan-island',
  'durmitor-black-lake',
  'ostrog-cliff-monastery',
  // Singapore
  'marina-bay-sands',
  'gardens-by-the-bay',
  'jewel-changi-vortex',
  'merlion-park-singapore',
  // Malaysia
  'petronas-twin-towers',
  'batu-caves-murugan',
  'penang-george-town',
  'mount-kinabalu-sabah',
  // Philippines
  'el-nido-palawan',
  'chocolate-hills-bohol',
  'banaue-rice-terraces',
  'mayon-volcano-albay',
  // Sri Lanka
  'sigiriya-lion-rock',
  'nine-arch-bridge-ella',
  'galle-dutch-fort',
  'temple-of-tooth-kandy',
  // Nepal
  'mount-everest-nepal',
  'boudhanath-stupa',
  'pokhara-phewa-fishtail',
  'bhaktapur-nyatapola',
  // Maldives
  'maldives-overwater-villas',
  'vaadhoo-sea-of-stars',
  'male-friday-mosque',
  'baa-atoll-manta-reef',
  // Taiwan
  'taipei-101',
  'jiufen-lantern-alley',
  'taroko-gorge-shrine',
  'sun-moon-lake-pagoda',
  // Oman
  'sultan-qaboos-mosque',
  'nizwa-fort-souq',
  'wahiba-sands-dunes',
  'wadi-shab-emerald-canyon',
  // Qatar
  'museum-islamic-art-doha',
  'national-museum-qatar',
  'doha-west-bay-dhow',
  'lusail-katara-towers',
  // Georgia
  'gergeti-trinity-kazbegi',
  'tbilisi-old-town-bridge',
  'svaneti-stone-towers',
  'vardzia-cave-monastery',
  // Uzbekistan
  'registan-samarkand',
  'bukhara-kalyan-minaret',
  'khiva-kalta-minor',
  'shah-i-zinda-samarkand',
  // Laos
  'pha-that-luang-vientiane',
  'kuang-si-falls-luang-prabang',
  'vang-vieng-karst-balloons',
  'plain-of-jars-xiangkhouang',
  // Bhutan
  'tigers-nest-paro-taktsang',
  'punakha-dzong-fortress',
  'buddha-dordenma-thimphu',
  'dochula-pass-108-chortens',
  // Costa Rica
  'arenal-volcano-springs',
  'monteverde-cloud-forest',
  'manuel-antonio-coast',
  'rio-celeste-waterfall',
  // Ecuador (Galápagos)
  'galapagos-giant-tortoise',
  'galapagos-kicker-rock',
  'quito-mitad-del-mundo',
  'cotopaxi-snow-volcano',
  // Bolivia
  'salar-de-uyuni-mirror',
  'la-paz-mi-teleferico',
  'laguna-colorada-flamingos',
  'lake-titicaca-isla-sol',
  // Cuba
  'havana-capitolio-cars',
  'vinales-mogotes-valley',
  'trinidad-colonial-plaza',
  'varadero-turquoise-beach',
  // Dominican Republic
  'punta-cana-bavaro',
  'santo-domingo-alcazar',
  'saona-island-starfish',
  'samana-el-limon-whales',
  // Jamaica
  'dunns-river-falls',
  'negril-ricks-cliff',
  'blue-mountains-coffee',
  'port-antonio-blue-lagoon',
  // Guatemala
  'tikal-mayan-jaguar',
  'antigua-santa-catalina-arch',
  'lake-atitlan-volcanoes',
  'semuc-champey-pools',
  // Panama
  'panama-canal-locks',
  'panama-city-screw-tower',
  'san-blas-guna-yala',
  'bocas-del-toro-bungalows',
  // Bahamas
  'exuma-pig-beach',
  'nassau-atlantis-paradise',
  'harbour-island-pink-sand',
  'deans-blue-hole',
  // Tanzania
  'mount-kilimanjaro-uhuru',
  'serengeti-great-migration',
  'ngorongoro-crater-rim',
  'zanzibar-stone-town-rock',
  // Namibia
  'sossusvlei-deadvlei-trees',
  'etosha-salt-pan-oryx',
  'skeleton-coast-shipwreck',
  'fish-river-canyon-namibia',
  // Madagascar
  'avenue-of-the-baobabs',
  'tsingy-de-bemaraha',
  'isalo-canyon-lemurs',
  'nosy-be-iranja-sandbar',
  // Tunisia
  'sidi-bou-said-village',
  'el-jem-roman-amphitheatre',
  'carthage-antonine-baths',
  'sahara-matmata-star-wars',
  // Ethiopia
  'lalibela-rock-church',
  'danakil-dallol-springs',
  'simien-mountains-gelada',
  'axum-ancient-obelisks',
  // Botswana
  'okavango-delta-mokoro',
  'chobe-river-elephants',
  'makgadikgadi-salt-meerkats',
  'tsodilo-hills-rock-art',
  // Seychelles
  'anse-source-dargent',
  'vallee-de-mai-coco-de-mer',
  'aldabra-giant-tortoise-atoll',
  'victoria-clocktower-mahe',
  // Mauritius
  'le-morne-underwater-waterfall',
  'chamarel-seven-colored-earth',
  'ganga-talao-shiva-statue',
  'ile-aux-cerfs-lagoon',
  // Fiji
  'mamanuca-bures-reef',
  'yasawa-blue-lagoon',
  'taveuni-tavoro-falls',
  'nadi-sri-siva-subramaniya',
  // Albania
  'berat-thousand-windows',
  'gjirokaster-stone-citadel',
  'ksamil-albanian-riviera',
  'butrint-ancient-ruins',
  // Bulgaria
  'rila-monastery-bulgaria',
  'sofia-alexander-nevsky',
  'plovdiv-roman-amphitheatre',
  'veliko-tarnovo-tsarevets',
  // Estonia
  'tallinn-old-town-toompea',
  'lahemaa-viru-bog',
  'saaremaa-kuressaare-castle',
  'tallinn-kadriorg-palace',
  // Slovakia
  'spis-castle-slovakia',
  'high-tatras-strbske-pleso',
  'bratislava-castle-ufo',
  'bojnice-fairytale-castle',
  // Bosnia & Herzegovina
  'mostar-stari-most-bridge',
  'sarajevo-bascarsija-sebilj',
  'kravica-emerald-waterfalls',
  'blagaj-tekija-cliff-spring',
  // Israel
  'jerusalem-old-city-dome',
  'masada-desert-fortress',
  'tel-aviv-bauhaus-beach',
  'haifa-bahai-gardens',
  // Azerbaijan
  'baku-flame-towers',
  'gobustan-mud-volcanoes',
  'sheki-khan-palace',
  'baku-heydar-aliyev-center',
  // Armenia
  'tatev-monastery-wings',
  'khor-virap-mount-ararat',
  'garni-pagan-temple',
  'lake-sevan-sevanavank',
  // Kazakhstan
  'astana-bayterek-khan-shatyr',
  'charyn-canyon-valley-castles',
  'big-almaty-lake-turquoise',
  'kaindy-sunken-forest-lake',
  // Mongolia
  'genghis-khan-equestrian-statue',
  'gobi-flaming-cliffs-bayanzag',
  'erdene-zuu-monastery-karakorum',
  'khongoryn-els-singing-dunes',
  // Myanmar
  'bagan-ancient-temples-balloons',
  'yangon-shwedagon-pagoda',
  'inle-lake-leg-rowing-fishermen',
  'kyaiktiyo-golden-rock-pagoda',
  // Zimbabwe
  'victoria-falls-mosi-oa-tunya',
  'great-zimbabwe-stone-ruins',
  'matobo-hills-balancing-rocks',
  'hwange-giant-elephant-waterhole',
  // Rwanda
  'volcanoes-park-mountain-gorillas',
  'lake-kivu-emerald-islands',
  'nyungwe-forest-canopy-walkway',
  'kigali-convention-centre-dome',
  // Uganda
  'murchison-falls-devils-cauldron',
  'bwindi-impenetrable-gorilla-forest',
  'jinja-source-of-the-nile',
  'rwenzori-mountains-of-the-moon',
  // Uruguay
  'punta-del-este-la-mano-sculpture',
  'colonia-del-sacramento-old-town',
  'montevideo-palacio-salvo-rambla',
  'casapueblo-white-cliff-sculpture',
  // Belize
  'belize-great-blue-hole-reef',
  'caracol-maya-sky-palace',
  'ambergris-caye-hol-chan-reef',
  'caye-caulker-the-split',
  // Greenland
  'ilulissat-icefjord-giant-icebergs',
  'nuuk-colorful-arctic-houses',
  'scoresby-sund-worlds-largest-fjord',
  'tasiilaq-east-greenland-aurora',
  // Antarctica
  'antarctica-south-pole-marker',
  'antarctica-mcmurdo-station',
  'antarctica-mount-erebus-volcano',
  'antarctica-emperor-penguin-colony',
  // Algeria
  'tassili-najjer-sandstone-arches',
  'constantine-suspension-bridges',
  'timgad-roman-ruins-trajan',
  'casbah-of-algiers-medina',
  // Iran
  'iran-persepolis-achaemenid-ruins',
  'isfahan-naqsh-e-jahan-square',
  'shiraz-nasir-al-mulk-pink-mosque',
  'tehran-azadi-tower',
  // Pakistan
  'lahore-badshahi-mosque',
  'islamabad-faisal-mosque',
  'hunza-valley-baltit-fort',
  'pakistan-k2-savage-mountain',
  // Venezuela
  'venezuela-angel-falls-canaima',
  'mount-roraima-lost-world-tepui',
  'los-roques-coral-archipelago',
  'catatumbo-lightning-maracaibo',
  // Ukraine
  'kyiv-st-sophia-motherland',
  'lviv-rynok-square-old-town',
  'kamianets-podilskyi-castle',
  'kyiv-pechersk-lavra-monastery',
  // French Polynesia
  'bora-bora-overwater-otemanu',
  'moorea-belvedere-twin-bays',
  'tahiti-teahupoo-wave-black-sand',
  'rangiroa-blue-lagoon-atoll',
  // Latvia
  'riga-house-of-the-blackheads',
  'rundale-baroque-palace',
  'gauja-turaida-red-brick-castle',
  'jurmala-baltic-beach-villas',
  // Lithuania
  'trakai-island-lake-castle',
  'vilnius-gediminas-tower-old-town',
  'lithuania-hill-of-crosses',
  'curonian-spit-nida-dunes',
  // Serbia
  'belgrade-kalemegdan-fortress',
  'uvac-canyon-emerald-meanders',
  'novi-sad-petrovaradin-fortress',
  'golubac-fortress-iron-gates',
  // Lebanon
  'baalbek-roman-temple-jupiter',
  'beirut-pigeon-rocks-raouche',
  'jeita-grotto-stalactite-cavern',
  'byblos-phoenician-harbor-castle',
  // Kyrgyzstan
  'issyk-kul-alpine-pearl-lake',
  'burana-tower-silk-road-minaret',
  'song-kol-nomadic-yurt-lake',
  'skazka-fairytale-canyon',
  // Ghana
  'cape-coast-castle-atlantic',
  'kakum-rainforest-canopy-walkway',
  'larabanga-ancient-mud-mosque',
  'mole-national-park-elephants',
  // Senegal
  'dakar-african-renaissance-monument',
  'senegal-lake-retba-pink-lake',
  'goree-island-pastel-colonial',
  'saint-louis-colonial-island-bridge',
  // Zambia
  'livingstone-devils-pool-victoria-falls',
  'south-luangwa-walking-safari',
  'kariba-dam-zambezi-wall',
  'kalambo-falls-gorge',
  // Hong Kong
  'hk-victoria-peak',
  'hk-tian-tan-buddha',
  'hk-bank-of-china-tower',
  'hk-victoria-harbour-junk',
  // Macao
  'macao-ruins-st-pauls',
  'macao-grand-lisboa',
  'macao-tower-skywalk',
  'macao-senado-square',
  // Puerto Rico
  'pr-castillo-el-morro',
  'pr-old-san-juan-streets',
  'pr-el-yunque-rainforest',
  'pr-mosquito-bio-bay',
  // Saint Lucia
  'stlucia-twin-pitons',
  'stlucia-marigot-bay',
  'stlucia-sulphur-springs',
  'stlucia-pigeon-island-fort',
  // Barbados
  'barbados-bathsheba-rocks',
  'barbados-harrisons-cave',
  'barbados-historic-bridgetown',
  'barbados-carlisle-bay-wrecks',
  // Curaçao
  'curacao-willemstad-handelskade',
  'curacao-klein-lighthouse',
  'curacao-shete-boka-caves',
  'curacao-playa-kenepa-grandi',
  // Monaco
  'monaco-monte-carlo-casino',
  'monaco-princes-palace',
  'monaco-port-hercule-yachts',
  'monaco-oceanographic-museum',
  // Luxembourg
  'lux-vianden-castle',
  'lux-bock-casemates',
  'lux-adolphe-bridge',
  'lux-grund-old-quarter',
  // Vatican City
  'st-peters-basilica-vatican',
  'sistine-chapel-vatican',
  'vatican-egyptian-obelisk',
  'bramante-spiral-staircase',
  // North Macedonia
  'lake-ohrid-st-john-kaneo',
  'matka-canyon-emerald-gorge',
  'skopje-stone-bridge-kale',
  'samuils-fortress-ohrid',
  // Faroe Islands
  'mulafossur-cliff-waterfall',
  'sorvagsvatn-floating-lake',
  'saksun-turf-cottages',
  'kallur-lighthouse-kalsoy',
  // Honduras
  'copan-maya-hieroglyphic-ruins',
  'roatan-caribbean-coral-reef',
  'pulhapanzak-jungle-waterfall',
  'cayos-cochinos-turquoise-cays',
  // Nicaragua
  'ometepe-twin-volcanoes',
  'granada-yellow-cathedral',
  'masaya-active-lava-crater',
  'cerro-negro-volcano-boarding',
  // Bahrain
  'bahrain-world-trade-center',
  'qalat-al-bahrain-fort',
  'bahrain-tree-of-life',
  'al-fateh-grand-mosque',
  // Kuwait
  'kuwait-towers-three-spheres',
  'kuwait-liberation-tower',
  'grand-mosque-of-kuwait',
  'al-hamra-twisted-skyscraper',
  // Paraguay
  'py-itaipu-dam',
  'py-trinidad-jesuit-missions',
  'py-palacio-de-lopez',
  'py-saltos-del-monday',
  // Nigeria
  'ng-zuma-rock-monolith',
  'ng-olumo-rock-abeokuta',
  'ng-lekki-canopy-walkway',
  'ng-yankari-wikki-springs',
  // Sudan
  'sd-meroe-pyramids',
  'sd-jebel-barkal-mesa',
  'sd-khartoum-nile-confluence',
  'sd-naqa-lion-temple',
  // Mali
  'ml-great-mosque-djenne',
  'ml-timbuktu-sankore',
  'ml-bandiagara-dogon-cliffs',
  'ml-tomb-of-askia-gao',
  // DR Congo
  'cd-mount-nyiragongo-lava',
  'cd-virunga-mountain-gorillas',
  'cd-livingstone-congo-rapids',
  'cd-kahuzi-biega-gorillas',
  // Angola
  'ao-kalandula-falls',
  'ao-miradouro-da-lua',
  'ao-tundavala-volcanic-gap',
  'ao-serra-da-leba-hairpins',
  // Mozambique
  'mz-bazaruto-archipelago',
  'mz-ilha-de-mocambique',
  'mz-tofo-whale-shark-reef',
  'mz-gorongosa-mount-plains',
  // Libya
  'ly-leptis-magna-ruins',
  'ly-ubari-oasis-lakes',
  'ly-sabratha-roman-theatre',
  'ly-ghadames-old-town',
  // Iraq
  'iq-ziggurat-of-ur',
  'iq-babylon-ishtar-gate',
  'iq-samarra-malwiya-minaret',
  'iq-erbil-ancient-citadel',
  // Turkmenistan
  'tm-darvaza-gas-crater',
  'tm-ashgabat-neutrality-arch',
  'tm-yangykala-pink-canyons',
  'tm-ancient-merv-sanjar',
  // Bangladesh
  'sundarbans-bengal-mangroves',
  'sixty-dome-mosque-bagerhat',
  'dhaka-lalbagh-fort',
  'coxs-bazar-sea-beach',
  // Papua New Guinea
  'sepik-haus-tambaran',
  'kokoda-jungle-mountain-track',
  'rabaul-tavurvur-volcano',
  'mount-wilhelm-highlands-peak',
  // Yemen
  'socotra-dragons-blood-trees',
  'shibam-mud-skyscrapers',
  'sanaa-gingerbread-towers',
  'dar-al-hajar-rock-palace',
  // Brunei
  'omar-ali-saifuddien-mosque',
  'kampong-ayer-water-village',
  'ulu-temburong-canopy-walk',
  'jame-asr-hassanil-bolkiah-mosque',
  // Palau
  'palau-rock-islands-mushrooms',
  'palau-golden-jellyfish-lake',
  'palau-milky-way-lagoon',
  'palau-blue-corner-wall',
  // Vanuatu
  'mount-yasur-tanna-volcano',
  'efate-blue-lagoon-vanuatu',
  'santo-champagne-white-beach',
  'pentecost-land-diving-tower',
  // Samoa
  'to-sua-ocean-trench-samoa',
  'alofaaga-coastal-blowholes',
  'lalomanu-beach-fales-samoa',
  'papapapaitai-jungle-waterfall',
  // Aruba
  'aruba-eagle-beach-divi-divi',
  'aruba-california-lighthouse',
  'aruba-conchi-natural-pool',
  'aruba-oranjestad-waterfront',
  // El Salvador
  'santa-ana-turquoise-crater-lake',
  'tazumal-stepped-maya-pyramid',
  'el-tunco-surf-city-rock',
  'joya-de-ceren-maya-pompeii',
  // Guyana
  'kaieteur-falls-guyana',
  'iwokrama-canopy-walkway',
  'georgetown-st-georges-cathedral',
  'mount-roraima-guyana-protrusion',
  // Tajikistan
  'pamir-highway-tajikistan',
  'iskanderkul-lake-tajikistan',
  'dushanbe-rudaki-flagpole-tajikistan',
  'seven-lakes-haft-kul-tajikistan',
  // Syria
  'palmyra-colonnade-syria',
  'krak-des-chevaliers-syria',
  'umayyad-mosque-damascus-syria',
  'aleppo-citadel-syria',
  // Cabo Verde
  'pico-do-fogo-caboverde',
  'santa-maria-pier-caboverde',
  'pedra-de-lume-crater-caboverde',
  'santo-antao-paul-valley-caboverde',
  // Falkland Islands
  'volunteer-point-penguins-falklands',
  'stanley-whalebone-arch-falklands',
  'saunders-island-cliffs-falklands',
  'gypsy-cove-falklands',
  // Andorra
  'grandvalira-peaks-andorra',
  'caldea-thermal-spire-andorra',
  'casa-de-la-vall-andorra',
  'roc-del-quer-skywalk-andorra',
  // San Marino
  'guaita-first-tower-sanmarino',
  'cesta-second-tower-sanmarino',
  'palazzo-pubblico-sanmarino',
  'montale-third-tower-sanmarino',
  // Liechtenstein
  'vaduz-castle-liechtenstein',
  'kunstmuseum-vaduz-liechtenstein',
  'malbun-alpine-village-liechtenstein',
  'gutenberg-castle-liechtenstein',
  // Belarus
  'mir-castle-belarus',
  'nesvizh-palace-belarus',
  'brest-fortress-belarus',
  'minsk-national-library-belarus',
  // Moldova
  'orheiul-vechi-moldova',
  'milestii-mici-cellars-moldova',
  'cricova-wine-city-moldova',
  'soroca-round-fortress-moldova',
  // Suriname
  'sr-paramaribo-wooden-cathedral',
  'sr-brownsberg-plateau',
  'sr-fort-zeelandia',
  'sr-commewijne-dolphins',
  // Mauritania
  'mr-richat-eye-of-sahara',
  'mr-chinguetti-desert-library',
  'mr-banc-darguin-sandbars',
  'mr-ouadane-stone-ruins',
  // Chad
  'td-ennedi-aloba-arch',
  'td-ounianga-striped-lakes',
  'td-zakouma-elephants',
  'td-tibesti-emi-koussi',
  // Niger
  'ne-agadez-great-mosque',
  'ne-air-tenere-dunes',
  'ne-dabous-giraffe-carvings',
  'ne-w-national-park-niger',
  // São Tomé and Príncipe
  'st-pico-cao-grande',
  'st-rolas-equator-monument',
  'st-roca-agostinho-neto',
  'st-principe-banana-beach',
  // Micronesia
  'fm-nan-madol-basalt-city',
  'fm-chuuk-lagoon-reef',
  'fm-yap-rai-stone-money',
  'fm-kepirohi-waterfall',
  // Haiti
  'ht-citadelle-laferriere',
  'ht-sans-souci-palace',
  'ht-bassin-bleu-pools',
  'ht-labadee-peninsula',
  // Malawi
  'mw-lake-malawi-cape-maclear',
  'mw-mount-mulanje-sapitwa',
  'mw-liwonde-shire-elephants',
  'mw-nyika-highland-plateau',
  // Cameroon
  'cm-mount-cameroon-volcano',
  'cm-waza-savanna-park',
  'cm-foumban-sultan-palace',
  'cm-kribi-lobe-falls',
  // Côte d’Ivoire
  'ci-yamoussoukro-basilica',
  'ci-abidjan-st-pauls-cathedral',
  'ci-grand-bassam-coast',
  'ci-tai-rainforest-chimps',
  // Djibouti
  'dj-lake-assal-salt-crater',
  'dj-lac-abbe-limestone-chimneys',
  'dj-ghoubbet-whale-shark-bay',
  'dj-moucha-island-reef',
  // Lesotho
  'ls-maletsunyane-falls',
  'ls-sani-pass-switchbacks',
  'ls-katse-dam-wall',
  'ls-sehlabathebe-arches',
  // Trinidad and Tobago
  'tt-la-brea-pitch-lake',
  'tt-maracas-bay-palms',
  'tt-fort-king-george',
  'tt-pigeon-point-jetty',
  // Dominica
  'dm-boiling-lake-crater',
  'dm-emerald-pool-grotto',
  'dm-trafalgar-twin-falls',
  'dm-champagne-reef-bubbles',
  // Afghanistan
  'af-band-e-amir-lakes',
  'af-minaret-of-jam',
  'af-bamiyan-cliff-niches',
  'af-mazar-blue-mosque',
  // Bermuda
  'bm-horseshoe-bay-pink',
  'bm-gibbs-hill-lighthouse',
  'bm-crystal-caves-stalactites',
  'bm-st-georges-old-town',
  // Turks and Caicos
  'tc-grace-bay-beach',
  'tc-chalk-sound-islets',
  'tc-mudjin-dragon-cay',
  'tc-grand-turk-lighthouse',
  // Cayman Islands
  'ky-seven-mile-beach',
  'ky-stingray-city-sandbar',
  'ky-hell-black-limestone',
  'ky-pedro-st-james-house',
  // Antigua and Barbuda
  'ag-nelsons-dockyard',
  'ag-shirley-heights-overlook',
  'ag-devils-bridge-arch',
  'ag-barbuda-pink-frigate',
  // Grenada
  'gd-underwater-sculpture-park',
  'gd-grand-anse-beach',
  'gd-st-georges-carenage',
  'gd-grand-etang-lake',
  // St. Kitts and Nevis
  'kn-brimstone-hill-fortress',
  'kn-nevis-peak-volcano',
  'kn-timothy-hill-overlook',
  'kn-pinneys-palm-beach',
  // St. Vincent and the Grenadines
  'vc-tobago-cays-lagoon',
  'vc-bequia-admiralty-bay',
  'vc-la-soufriere-volcano',
  'vc-mustique-macaroni-beach',
  // Cook Islands
  'ck-aitutaki-one-foot-island',
  'ck-rarotonga-muri-lagoon',
  'ck-te-rua-manga-needle',
  'ck-atiu-anatakitaki-caves',
  // New Caledonia
  'nc-heart-of-voh-mangrove',
  'nc-isle-of-pines-piscine',
  'nc-amedee-lighthouse-atoll',
  'nc-noumea-tjibaou-center',
  // Tonga
  'to-haamonga-trilithon',
  'to-vavau-whale-lagoon',
  'to-mapu-a-vaea-blowholes',
  'to-nukualofa-royal-palace',
  // British Virgin Islands
  'vg-the-baths-virgin-gorda',
  'vg-white-bay-jost-van-dyke',
  'vg-anegada-reef-flamingos',
  'vg-rms-rhone-shipwreck',
  // Isle of Man
  'im-peel-island-castle',
  'im-laxey-great-wheel',
  'im-snaefell-electric-railway',
  'im-castle-rushen-fortress',
  // Benin
  'bj-ganvie-stilt-village',
  'bj-royal-palaces-abomey',
  'bj-ouidah-door-no-return',
  'bj-pendjari-lions-elephants',
  // Burkina Faso
  'bf-ruins-of-loropeni',
  'bf-sindou-sandstone-peaks',
  'bf-tiebele-kassena-houses',
  'bf-bobo-dioulasso-mosque',
  // Burundi
  'bi-lake-tanganyika-saga',
  'bi-rusizi-delta-hippos',
  'bi-karera-tiered-waterfalls',
  'bi-gishora-drum-sanctuary',
  // Central African Republic
  'cf-dzanga-sangha-elephants',
  'cf-boali-twin-waterfalls',
  'cf-dzanga-lowland-gorillas',
  'cf-bouar-ancient-megaliths',
  // Comoros
  'km-mount-karthala-caldera',
  'km-moheli-marine-park',
  'km-moroni-friday-mosque',
  'km-lac-sale-crater-lake',
  // Republic of the Congo
  'cg-odzala-gorillas',
  'cg-st-anne-basilica',
  'cg-diosso-gorge',
  'cg-nabemba-tower',
  // Equatorial Guinea
  'gq-pico-basile',
  'gq-malabo-cathedral',
  'gq-arena-blanca',
  'gq-monte-alen',
  // Eritrea
  'er-fiat-tagliero',
  'er-cinema-impero',
  'er-massawa-old-town',
  'er-dahlak-archipelago',
  // eSwatini
  'sz-sibebe-rock',
  'sz-hlane-rhinos',
  'sz-mlilwane-sanctuary',
  'sz-mantenga-falls',
  // Gabon
  'ga-loango-hippos',
  'ga-lope-rainforest',
  'ga-kongou-falls',
  'ga-st-michael-church',
  // The Gambia
  'gm-kunta-kinteh',
  'gm-wassu-stone-circles',
  'gm-banjul-arch22',
  'gm-kotu-kololi-beach',
  // Guinea
  'gn-fouta-djallon',
  'gn-mount-nimba',
  'gn-iles-de-los',
  'gn-conakry-mosque',
  // Guinea-Bissau
  'gw-bijagos-hippos',
  'gw-orango-park',
  'gw-bissau-fortaleza',
  'gw-bolama-ruins',
  // Liberia
  'lr-sapo-hippo',
  'lr-robertsport-surf',
  'lr-providence-island',
  'lr-nimba-blue-lake',
  // Sierra Leone
  'sl-bunce-cotton-tree',
  'sl-river-no2-beach',
  'sl-tacugama-chimps',
  'sl-tiwai-island',
  // Somalia
  'so-laas-geel',
  'so-lido-beach-mogadishu',
  'so-arbaa-rukun-mosque',
  'so-berbera-ottoman-port',
  // South Sudan
  'ss-sudd-wetlands',
  'ss-boma-kob-migration',
  'ss-nimule-fula-rapids',
  'ss-juba-freedom-bridge',
  // Togo
  'tg-koutammakou',
  'tg-lome-independence-monument',
  'tg-lake-togo-togoville',
  'tg-cascade-de-wome',
  // North Korea
  'kp-mount-paektu',
  'kp-juche-tower',
  'kp-ryugyong-hotel',
  'kp-mount-kumgang',
  // Palestine
  'ps-bethlehem-nativity',
  'ps-jericho-temptation',
  'ps-hebron-patriarchs',
  'ps-mar-saba-monastery',
  // Timor-Leste
  'tl-cristo-rei-dili',
  'tl-atauro-island-reef',
  'tl-mount-ramelau',
  'tl-jaco-island',
  // Solomon Islands
  'sb-marovo-lagoon',
  'sb-kennedy-island-gizo',
  'sb-tenaru-waterfall',
  'sb-rennell-lake-tegano',
  // Marshall Islands
  'mh-bikini-atoll',
  'mh-majuro-laura-beach',
  'mh-arno-atoll-lagoon',
  'mh-alele-museum-canoes',
  // Kiribati
  'ki-kiritimati-atoll',
  'ki-tarawa-causeways',
  'ki-phoenix-islands-atoll',
  'ki-millennium-caroline-island',
  // Nauru
  'nr-anibare-bay',
  'nr-command-ridge',
  'nr-buada-lagoon',
  'nr-phosphate-pinnacles',
  // U.S. Virgin Islands
  'vi-trunk-bay-snorkel-trail',
  'vi-magens-bay-crescent',
  'vi-buck-island-reef',
  'vi-annaberg-sugar-ruins',
  // Sint Maarten
  'sx-maho-beach-jets',
  'sx-great-bay-philipsburg',
  'sx-fort-amsterdam-peninsula',
  'sx-simpson-bay-lagoon',
  // Saint Martin
  'mf-orient-bay-beach',
  'mf-marigot-fort-louis',
  'mf-grand-case-gourmet-pier',
  'mf-pinel-island-sandbar',
  // Saint Barthélemy
  'bl-gustavia-red-roof-harbor',
  'bl-shell-beach-shellona',
  'bl-colombier-crescent-bay',
  'bl-st-jean-runway-beach',
  // Anguilla
  'ai-shoal-bay-east',
  'ai-meads-bay-horizon',
  'ai-sandy-island-sandbar',
  'ai-little-bay-cliff-cove',
  // Montserrat
  'ms-soufriere-hills-volcano',
  'ms-plymouth-buried-pompeii',
  'ms-rendezvous-white-beach',
  'ms-little-bay-black-cliffs',
  // Saint Pierre and Miquelon
  'pm-saint-pierre-colorful-harbor',
  'pm-ile-aux-marins-village',
  'pm-pointe-aux-canons-lighthouse',
  'pm-miquelon-langlade-isthmus',
  // Guam
  'gu-two-lovers-point',
  'gu-tumon-bay-crescent',
  'gu-latte-stone-park',
  'gu-ritidian-point-beach',
  // Northern Mariana Islands
  'mp-saipan-grotto-sinkhole',
  'mp-managaha-coral-islet',
  'mp-tinian-taga-latte',
  'mp-bird-island-sanctuary',
  // American Samoa
  'as-national-park-tutuila',
  'as-pago-pago-fjord-harbor',
  'as-ofu-island-coral-beach',
  'as-pola-island-sea-stack',
  // Niue
  'nu-matapa-chasm-gorge',
  'nu-talava-sea-arches',
  'nu-avaiki-reef-cave',
  'nu-limu-pools-basins',
  // Norfolk Island
  'nf-kingston-emily-bay',
  'nf-norfolk-pines-avenue',
  'nf-mount-pitt-summit',
  'nf-st-barnabas-chapel',
  // Wallis and Futuna
  'wf-lake-lalolalo-crater',
  'wf-mata-utu-cathedral',
  'wf-talietumu-fortress',
  'wf-faioa-lagoon-islets',
  // Pitcairn Islands
  'pn-bounty-bay-cliff',
  'pn-adamstown-village-bell',
  'pn-henderson-coral-atoll',
  'pn-st-pauls-sea-pool',
  // Jersey
  'je-mont-orgueil-castle',
  'je-la-corbiere-lighthouse',
  'je-elizabeth-castle-fort',
  'je-la-hougue-bie-mound',
  // Guernsey
  'gg-castle-cornet-harbor',
  'gg-hauteville-house-hugo',
  'gg-little-chapel-mosaic',
  'gg-sark-la-coupee-bridge',
  // Åland Islands
  'ax-mariehamn-pommern-ship',
  'ax-kastelholm-granite-castle',
  'ax-bomarsund-fortress-ruins',
  'ax-kobba-klintar-pilot',
  // Saint Helena
  'sh-jacobs-ladder-steps',
  'sh-longwood-house-napoleon',
  'sh-dianas-peak-cloud-forest',
  'sh-plantation-house-jonathan',
  // Western Sahara
  'eh-dakhla-white-dune-lagoon',
  'eh-dragon-island-sandbar',
  'eh-laayoune-grand-mosque',
  'eh-boujdour-coastal-lighthouse',
  // South Georgia and the South Sandwich Islands
  'gs-salisbury-plain-penguins',
  'gs-grytviken-whaling-church',
  'gs-st-andrews-bay-glacier',
  'gs-gold-harbour-glacier',
  // British Indian Ocean Territory
  'io-diego-garcia-atoll',
  'io-salomon-islands-atoll',
  'io-peros-banhos-coral-ring',
  'io-great-chagos-bank',
  // French Southern and Antarctic Lands
  'tf-kerguelen-port-christmas',
  'tf-crozet-king-penguins',
  'tf-saint-paul-caldera-lagoon',
  'tf-amsterdam-island-cliffs',
  // Heard Island and McDonald Islands
  'hm-mawson-peak-big-ben',
  'hm-atlas-cove-lagoon',
  'hm-spit-bay-penguins-seals',
  'hm-compton-glacier-icefalls',
  // Deep Expansion Step 2 — Spain
  'es2-ronda-puente-nuevo',
  'es2-mezquita-cordoba',
  'es2-park-guell',
  'es2-timanfaya-volcanic-craters',
  // Deep Expansion Step 2 — United Kingdom
  'gb2-old-man-of-storr',
  'gb2-glenfinnan-viaduct',
  'gb2-bath-roman-baths',
  'gb2-durdle-door-arch',
  // Deep Expansion Step 2 — Germany
  'de2-rothenburg-plonlein',
  'de2-eltz-castle',
  'de2-zugspitze-summit',
  'de2-rakotzbrucke-devils-bridge',
  // Deep Expansion Step 2 — Turkey
  'tr2-oludeniz-lagoon',
  'tr2-topkapi-bosphorus',
  'tr2-gobekli-tepe',
  'tr2-mount-ararat',
  // Deep Expansion Step 2 — Mexico
  'mx2-san-miguel-parroquia',
  'mx2-cenote-ik-kil',
  'mx2-hierve-el-agua',
  'mx2-cholula-pyramid',
  // Deep Expansion Step 2 — Brazil
  'br2-fernando-noronha',
  'br2-sao-paulo-masp',
  'br2-ouro-preto-hills',
  'br2-curitiba-botanical',
  // Deep Expansion Step 2 — Australia
  'au2-three-sisters',
  'au2-bondi-icebergs',
  'au2-kata-tjuta',
  'au2-wineglass-bay',
  // Deep Expansion Step 2 — Canada
  'ca2-moraine-lake',
  'ca2-parliament-hill-ottawa',
  'ca2-old-montreal-notre-dame',
  'ca2-yellowknife-aurora',
  // Deep Expansion Step 3 — Russia
  'ru3-moscow-kremlin',
  'ru3-spilled-blood',
  'ru3-kazan-kremlin',
  'ru3-mount-elbrus',
  // Deep Expansion Step 3 — Thailand
  'th3-doi-suthep',
  'th3-wat-pho-buddha',
  'th3-james-bond-island',
  'th3-wat-rong-suea-ten',
  // Deep Expansion Step 3 — Indonesia
  'id3-prambanan-temple',
  'id3-mount-ijen-crater',
  'id3-ulun-danu-beratan',
  'id3-pura-lempuyang-gates',
  // Deep Expansion Step 3 — Vietnam
  'vn3-hue-imperial-citadel',
  'vn3-phong-nha-son-doong',
  'vn3-ban-gioc-waterfalls',
  'vn3-mu-cang-chai-terraces',
  // Deep Expansion Step 3 — South Korea
  'kr3-bukchon-hanok-village',
  'kr3-jeju-seongsan-ilchulbong',
  'kr3-busan-haedong-yonggungsa',
  'kr3-gyeongju-cheomseongdae',
  // Deep Expansion Step 3 — Egypt
  'eg3-valley-of-the-kings',
  'eg3-temple-of-hatshepsut',
  'eg3-saqqara-step-pyramid',
  'eg3-white-desert-chalk',
  // Deep Expansion Step 3 — Greece
  'gr3-delphi-apollo-sanctuary',
  'gr3-epidaurus-ancient-theatre',
  'gr3-milos-sarakiniko-cliffs',
  'gr3-rhodes-grand-master-palace',
  // Deep Expansion Step 3 — South Africa
  'za3-tsitsikamma-suspension-bridge',
  'za3-johannesburg-soweto-towers',
  'za3-durban-moses-mabhida',
  'za3-hermanus-whale-cliffs',
  // Deep Expansion Step 3 — Argentina
  'ar3-mount-aconcagua',
  'ar3-peninsula-valdes',
  'ar3-salinas-grandes',
  'ar3-cueva-de-las-manos',
  // Deep Expansion Step 3 — Peru
  'pe3-arequipa-santa-catalina',
  'pe3-huaraz-laguna-69',
  'pe3-chan-chan-adobe-city',
  'pe3-sacsayhuaman-fortress',
  // Deep Expansion Step 4 — Switzerland
  'ch4-chateau-chillon',
  'ch4-bern-zytglogge',
  'ch4-rhine-falls',
  'ch4-great-aletsch-glacier',
  // Deep Expansion Step 4 — Norway
  'no4-trolltunga',
  'no4-nordkapp-globe',
  'no4-svalbard-seed-vault',
  'no4-nidaros-cathedral',
  // Deep Expansion Step 4 — Iceland
  'is4-landmannalaugar',
  'is4-dettifoss',
  'is4-studlagil-canyon',
  'is4-thingvellir-rift',
  // Deep Expansion Step 4 — Sweden
  'se4-drottningholm-palace',
  'se4-oresund-bridge',
  'se4-uppsala-cathedral',
  'se4-ales-stenar',
  // Deep Expansion Step 4 — Portugal
  'pt4-quinta-da-regaleira',
  'pt4-obidos-walled-town',
  'pt4-evora-roman-temple',
  'pt4-nazare-giant-waves',
  // Deep Expansion Step 4 — Netherlands
  'nl4-utrecht-dom-tower',
  'nl4-delft-nieuwe-kerk',
  'nl4-castle-de-haar',
  'nl4-rotterdam-erasmus-markthal',
  // Deep Expansion Step 4 — Poland
  'pl4-wroclaw-market-square',
  'pl4-torun-old-town',
  'pl4-bialowieza-forest',
  'pl4-dunajec-niedzica-castle',
  // Deep Expansion Step 4 — Austria
  'at4-melk-benedictine-abbey',
  'at4-vienna-belvedere-palace',
  'at4-eisriesenwelt-ice-cave',
  'at4-graz-schlossberg-murinsel',
  // Deep Expansion Step 4 — Morocco
  'ma4-todra-gorge',
  'ma4-ouzoud-waterfalls',
  'ma4-volubilis-arch',
  'ma4-rabat-hassan-tower',
  // Deep Expansion Step 4 — UAE
  'ae4-qasr-al-watan',
  'ae4-ain-dubai-wheel',
  'ae4-hatta-mountain-dam',
  'ae4-yas-ferrari-world',
  // Deep Expansion Step 4 — Kenya
  'ke4-lamu-old-town',
  'ke4-hells-gate-gorge',
  'ke4-ol-pejeta-rhinos',
  'ke4-lake-bogoria-geysers',
  // Deep Expansion Step 4 — New Zealand
  'nz4-lake-tekapo-church',
  'nz4-tongariro-emerald-lakes',
  'nz4-cathedral-cove-arch',
  'nz4-cape-reinga-lighthouse',
  // Deep Expansion Step 4 — Colombia
  'co4-ciudad-perdida',
  'co4-las-lajas-sanctuary',
  'co4-zipaquira-salt-cathedral',
  'co4-san-agustin-monoliths',
  // Deep Expansion Step 4 — Chile
  'cl4-el-tatio-geysers',
  'cl4-mano-del-desierto',
  'cl4-chiloe-wooden-churches',
  'cl4-san-rafael-glacier',
  // Deep Expansion Step 5 — Saudi Arabia
  'sa5-alula-maraya',
  'sa5-masjid-an-nabawi',
  'sa5-al-balad-jeddah',
  'sa5-rijal-almaa',
  // Deep Expansion Step 5 — Jordan
  'jo5-wadi-mujib',
  'jo5-mount-nebo',
  'jo5-karak-castle',
  'jo5-little-petra',
  // Deep Expansion Step 5 — Sri Lanka
  'lk5-dambulla-cave-temple',
  'lk5-adams-peak',
  'lk5-horton-plains-worlds-end',
  'lk5-trincomalee-koneswaram',
  // Deep Expansion Step 5 — Nepal
  'np5-annapurna-sanctuary',
  'np5-patan-durbar-square',
  'np5-pashupatinath-ghats',
  'np5-upper-mustang',
  // Deep Expansion Step 5 — Cambodia
  'kh5-banteay-srei',
  'kh5-preah-vihear',
  'kh5-koh-rong-samloem',
  'kh5-koh-ker-pyramid',
  // Deep Expansion Step 5 — Philippines
  'ph5-coron-kayangan-lake',
  'ph5-puerto-princesa-river',
  'ph5-vigan-calle-crisologo',
  'ph5-taal-volcano-lake',
  // Deep Expansion Step 5 — Malaysia
  'my5-gunung-mulu-pinnacles',
  'my5-sipadan-turtle-dropoff',
  'my5-putrajaya-putra-mosque',
  'my5-kuching-darul-hana',
  // Deep Expansion Step 5 — Croatia
  'hr5-rovinj-bell-tower',
  'hr5-krka-skradinski-buk',
  'hr5-zagreb-st-marks',
  'hr5-bisevo-blue-cave',
  // Deep Expansion Step 5 — Czechia
  'cz5-pravcicka-brana',
  'cz5-hluboka-castle',
  'cz5-telc-square',
  'cz5-olomouc-trinity-column',
  // Deep Expansion Step 5 — Hungary
  'hu5-esztergom-basilica',
  'hu5-hortobagy-nine-hole-bridge',
  'hu5-tokaj-wine-hills',
  'hu5-pecs-mosque-church',
  // Deep Expansion Step 5 — Ireland
  'ie5-newgrange-tomb',
  'ie5-trinity-college-long-room',
  'ie5-kylemore-abbey',
  'ie5-dun-aonghasa',
  // Deep Expansion Step 5 — Romania
  'ro5-corvin-castle',
  'ro5-salina-turda',
  'ro5-voronet-monastery',
  'ro5-sibiu-eyes-square',
  // Deep Expansion Step 5 — Tanzania
  'tz5-lake-natron',
  'tz5-pemba-underwater-room',
  'tz5-kilwa-kisiwani-mosque',
  'tz5-mount-meru-crater',
  // Deep Expansion Step 5 — Namibia
  'na5-sandwich-harbour',
  'na5-twyfelfontein',
  'na5-quiver-tree-forest',
  'na5-christuskirche',
  // Deep Expansion Step 5 — Madagascar
  'mg5-ranomafana-cloud-forest',
  'mg5-tsingy-rouge',
  'mg5-rova-antananarivo',
  'mg5-anja-lemur-reserve',
  // Deep Expansion Step 5 — Ethiopia
  'et5-erta-ale-lava-lake',
  'et5-harar-jugol',
  'et5-abuna-yemata-guh',
  'et5-bale-mountains',
  // Deep Expansion Step 6 — Belgium
  'be6-ghent-graslei',
  'be6-antwerp-cathedral',
  'be6-leuven-town-hall',
  'be6-waterloo-lions-mound',
  // Deep Expansion Step 6 — Denmark
  'dk6-aarhus-aros-rainbow',
  'dk6-frederiksborg-palace',
  'dk6-mons-klint',
  'dk6-copenhagen-rosenborg',
  // Deep Expansion Step 6 — Finland
  'fi6-porvoo-warehouses',
  'fi6-levi-arctic-fells',
  'fi6-tampere-nasinneula',
  'fi6-koli-lakelands',
  // Deep Expansion Step 6 — Slovenia
  'si6-lake-bohinj-savica',
  'si6-mount-triglav',
  'si6-skocjan-canyon',
  'si6-velika-planina',
  // Deep Expansion Step 6 — Costa Rica
  'cr6-poas-volcano',
  'cr6-marino-ballena-whaletail',
  'cr6-nauyaca-waterfalls',
  'cr6-cartago-basilica',
  // Deep Expansion Step 6 — Ecuador
  'ec6-cuenca-cathedral',
  'ec6-chimborazo-summit',
  'ec6-bartolome-pinnacle',
  'ec6-ingapirca-sun-temple',
  // Deep Expansion Step 6 — Bolivia
  'bo6-potosi-cerro-rico',
  'bo6-laguna-verde',
  'bo6-samaipata-carved-rock',
  'bo6-cristo-de-la-concordia',
  // Deep Expansion Step 6 — Cuba
  'cu6-santiago-morro-fortress',
  'cu6-santa-clara-che-memorial',
  'cu6-cayo-largo-playa-sirena',
  'cu6-el-nicho-waterfalls',
  // Deep Expansion Step 6 — Oman
  'om6-jebel-shams',
  'om6-bimmah-sinkhole',
  'om6-bahla-fort',
  'om6-muscat-royal-opera',
  // Deep Expansion Step 6 — Taiwan
  'tw6-chiang-kai-shek-hall',
  'tw6-yehliu-queens-head',
  'tw6-fo-guang-shan',
  'tw6-yushan-jade-mountain',
  // Deep Expansion Step 6 — Georgia
  'ge6-katskhi-pillar',
  'ge6-uplistsikhe-cave-city',
  'ge6-ananuri-fortress',
  'ge6-david-gareja',
  // Deep Expansion Step 6 — Uzbekistan
  'uz6-bibi-khanym-mosque',
  'uz6-chor-minor',
  'uz6-ak-saray-arch',
  'uz6-moynaq-ship-graveyard',
  // Deep Expansion Step 6 — Kazakhstan
  'kz6-baikonur-cosmodrome',
  'kz6-ascension-cathedral',
  'kz6-kolsai-lakes',
  'kz6-altyn-emel-dune',
  // Deep Expansion Step 6 — Mongolia
  'mn6-gandan-sukhbaatar',
  'mn6-tsagaan-suvarga',
  'mn6-khorgo-terkhiin',
  'mn6-amarbayasgalant',
  // Deep Expansion Step 6 — Iran
  'ir6-si-o-se-pol',
  'ir6-golestan-palace',
  'ir6-pasargadae-cyrus',
  'ir6-kaluts-lut-desert',
  // Deep Expansion Step 6 — Pakistan
  'pk6-skardu-shangrila',
  'pk6-shalimar-gardens',
  'pk6-derawar-fort',
  'pk6-taxila-stupa',
  // Deep Expansion Step 7 — Ukraine
  'ua7-khotyn-fortress',
  'ua7-mount-hoverla',
  'ua7-lake-synevyr',
  'ua7-palanok-castle',
  // Deep Expansion Step 7 — Bulgaria
  'bg7-buzludzha-monument',
  'bg7-koprivshtitsa-houses',
  'bg7-devetashka-cave',
  'bg7-kazanlak-roses',
  // Deep Expansion Step 7 — Serbia
  'rs7-saint-sava-church',
  'rs7-tara-banjska-stena',
  'rs7-drina-rock-house',
  'rs7-felix-romuliana',
  // Deep Expansion Step 7 — Slovakia
  'sk7-bratislava-blue-church',
  'sk7-devin-castle',
  'sk7-vlkolinec-village',
  'sk7-lomnicky-stit',
  // Deep Expansion Step 7 — Bosnia and Herzegovina
  'ba7-visegrad-bridge',
  'ba7-travnik-mosque-fortress',
  'ba7-sutjeska-tjentiste',
  'ba7-sarajevo-vijecnica',
  // Deep Expansion Step 7 — Albania
  'al7-syri-i-kalter',
  'al7-shkoder-rozafa',
  'al7-lake-koman-fjord',
  'al7-apollonia-temple',
  // Deep Expansion Step 7 — Estonia
  'ee7-haapsalu-kuursaal',
  'ee7-rummu-quarry',
  'ee7-hiiumaa-kopu',
  'ee7-soomaa-flood-forest',
  // Deep Expansion Step 7 — Latvia
  'lv7-cape-kolka',
  'lv7-sigulda-cable-car',
  'lv7-daugavpils-fortress',
  'lv7-aglona-basilica',
  // Deep Expansion Step 7 — Lithuania
  'lt7-gate-of-dawn',
  'lt7-kernave-hillforts',
  'lt7-pazaislis-monastery',
  'lt7-palanga-amber-pier',
  // Deep Expansion Step 7 — Israel
  'il7-acre-crusader-halls',
  'il7-mitzpe-ramon-crater',
  'il7-old-jaffa-harbor',
  'il7-timna-solomon-pillars',
  // Deep Expansion Step 7 — Azerbaijan
  'az7-ateshgah-fire-temple',
  'az7-alinja-sky-fortress',
  'az7-khizi-candy-cane',
  'az7-goygol-emerald-lake',
  // Deep Expansion Step 7 — Armenia
  'am7-etchmiadzin-cathedral',
  'am7-haghpat-sanahin',
  'am7-amberd-fortress',
  'am7-khndzoresk-bridge',
  // Deep Expansion Step 7 — Myanmar
  'mm7-kuthodaw-pagoda',
  'mm7-mount-popa',
  'mm7-mrauk-u',
  'mm7-mingun-pahtodawgyi',
  // Deep Expansion Step 7 — Laos
  'la7-wat-phou',
  'la7-nong-khiaw',
  'la7-kong-lor-cave',
  'la7-patuxai-arch',
  // Deep Expansion Step 7 — Algeria
  'dz7-tipaza-ruins',
  'dz7-djemila-forum',
  'dz7-maqam-echahid',
  'dz7-timimoun-ksar',
  // Deep Expansion Step 7 — Tunisia
  'tn7-chott-el-djerid',
  'tn7-sousse-ribat',
  'tn7-ksar-ouled-soltane',
  'tn7-monastir-ribat',
  // Deep Expansion Step 8 — Guatemala
  'gt8-yaxha-pyramids',
  'gt8-pacaya-volcano',
  'gt8-quirigua-stelae',
  'gt8-el-mirador-la-danta',
  // Deep Expansion Step 8 — Panama
  'pa8-portobelo-forts',
  'pa8-coiba-island',
  'pa8-el-valle-de-anton',
  'pa8-darien-canopy',
  // Deep Expansion Step 8 — Dominican Republic
  'do8-bahia-de-las-aguilas',
  'do8-damajagua-waterfalls',
  'do8-pico-duarte',
  'do8-los-haitises-karst',
  // Deep Expansion Step 8 — Jamaica
  'jm8-ys-falls',
  'jm8-rose-hall-great-house',
  'jm8-luminous-lagoon',
  'jm8-floyds-pelican-bar',
  // Deep Expansion Step 8 — Uruguay
  'uy8-laguna-garzon-bridge',
  'uy8-punta-del-diablo-shacks',
  'uy8-fortaleza-santa-teresa',
  'uy8-fray-bentos-pier',
  // Deep Expansion Step 8 — Venezuela
  've8-el-avila-cable-car',
  've8-morrocoy-cayo-sombrero',
  've8-margarita-playa-el-agua',
  've8-angostura-bridge',
  // Deep Expansion Step 8 — Botswana
  'bw8-savuti-marsh-elephants',
  'bw8-kubu-island-baobab',
  'bw8-nxai-pan-baines-baobabs',
  'bw8-three-dikgosi-statues',
  // Deep Expansion Step 8 — Zimbabwe
  'zw8-gonarezhou-chilojo-cliffs',
  'zw8-chinhoyi-sleeping-pool',
  'zw8-khami-ruins',
  'zw8-chiremba-balancing-rocks',
  // Deep Expansion Step 8 — Zambia
  'zm8-liuwa-plain',
  'zm8-shiwa-ngandu',
  'zm8-bangweulu-shoebill',
  'zm8-sioma-ngonye-falls',
  // Deep Expansion Step 8 — Uganda
  'ug8-kibale-chimpanzees',
  'ug8-kidepo-narus-valley',
  'ug8-ziwa-rhino-sanctuary',
  'ug8-kampala-gaddafi-kasubi',
  // Deep Expansion Step 8 — Rwanda
  'rw8-kigali-peace-memorial',
  'rw8-musanze-lava-caves',
  'rw8-burera-ruhondo-lakes',
  'rw8-mount-karisimbi-volcano',
  // Deep Expansion Step 8 — Ghana
  'gh8-kumasi-manhyia-palace',
  'gh8-nzulezo-stilt-village',
  'gh8-lake-bosumtwi-crater',
  'gh8-kintampo-waterfalls',
  // Deep Expansion Step 8 — Senegal
  'sn8-cap-skirring',
  'sn8-niokolo-koba',
  'sn8-dakar-mamelles',
  'sn8-touba-mosque',
  // Deep Expansion Step 8 — Nigeria
  'ng8-abuja-mosque',
  'ng8-erin-ijesha',
  'ng8-sukur-cultural',
  'ng8-kano-walls',
  // Deep Expansion Step 8 — Iraq
  'iq8-mutanabbi-mustansiriya',
  'iq8-hatra-iwans',
  'iq8-najaf-imam-ali',
  'iq8-karbala-shrines',
  // Deep Expansion Step 8 — Kyrgyzstan
  'kg8-sulaiman-too',
  'kg8-jeti-oguz',
  'kg8-kel-suu',
  'kg8-lenin-peak-yurts',
  // Deep Expansion Step 9 — Singapore
  'sg9-artscience-museum',
  'sg9-clarke-quay-shophouses',
  'sg9-sultan-mosque',
  'sg9-henderson-waves',
  // Deep Expansion Step 9 — Qatar
  'qa9-al-zubarah-fort',
  'qa9-katara-amphitheatre',
  'qa9-zekreet-east-west',
  'qa9-aspire-torch-tower',
  // Deep Expansion Step 9 — Bhutan
  'bt9-trongsa-dzong',
  'bt9-punakha-suspension-bridge',
  'bt9-chele-la-pass',
  'bt9-thimphu-memorial-stupa',
  // Deep Expansion Step 9 — Maldives
  'mv9-south-ari-whale-shark',
  'mv9-hanifaru-bay-mantas',
  'mv9-hulhumale-mosque',
  'mv9-dhigurah-sandbank',
  // Deep Expansion Step 9 — Cyprus
  'cy9-tombs-of-the-kings',
  'cy9-hala-sultan-tekke',
  'cy9-akamas-blue-lagoon',
  'cy9-kyrenia-horseshoe-harbour',
  // Deep Expansion Step 9 — Malta
  'mt9-popeye-village-cove',
  'mt9-dingli-sunset-cliffs',
  'mt9-vittoriosa-fort-st-angelo',
  'mt9-mosta-rotunda-dome',
  // Deep Expansion Step 9 — Montenegro
  'me9-lovcen-njegos-mausoleum',
  'me9-biogradska-gora-lake',
  'me9-ulcinj-ada-bojana',
  'me9-durmitor-sedlo-pass',
  // Deep Expansion Step 9 — North Macedonia
  'mk9-ohrid-ancient-theatre',
  'mk9-kratovo-stone-bridges',
  'mk9-krusevo-makedonium',
  'mk9-tetovo-sarena-dzamija',
  // Deep Expansion Step 9 — Lebanon
  'lb9-baatara-gorge',
  'lb9-beiteddine-palace',
  'lb9-sidon-sea-castle',
  'lb9-anjar-umayyad-ruins',
  // Deep Expansion Step 9 — Syria
  'sy9-apamea-cardo',
  'sy9-saladin-citadel',
  'sy9-st-simeon-basilica',
  'sy9-azm-palace',
  // Deep Expansion Step 9 — Tajikistan
  'tj9-karakul-crater-lake',
  'tj9-penjikent-sarazm',
  'tj9-khujand-citadel-bazaar',
  'tj9-nurek-dam',
  // Deep Expansion Step 9 — Turkmenistan
  'tm9-turkmenbashi-ruhy-mosque',
  'tm9-dekhistan-minarets',
  'tm9-koytendag-dinosaur-plateau',
  'tm9-ashgabat-alem-wheel',
  // Deep Expansion Step 9 — Bangladesh
  'bd9-jatiya-sangsad',
  'bd9-ratargul-swamp',
  'bd9-saint-martins',
  'bd9-kantajew-temple',
  // Deep Expansion Step 9 — Papua New Guinea
  'pg9-parliament-haus',
  'pg9-mount-hagen',
  'pg9-tufi-fjords',
  'pg9-tari-valley',
  // Deep Expansion Step 9 — Sudan
  'sd9-musawwarat-sufra',
  'sd9-old-dongola',
  'sd9-nuri-pyramids',
  'sd9-jebel-marra',
  // Deep Expansion Step 9 — Libya
  'ly9-waw-an-namus',
  'ly9-apollonia-harbor',
  'ly9-qasr-al-haj',
  'ly9-nalut-kassar',
  // Deep Expansion Step 10 — Honduras
  'hn10-cristo-el-picacho',
  'hn10-comayagua-cathedral',
  'hn10-rio-platano-biosphere',
  'hn10-lake-yojoa',
  // Deep Expansion Step 10 — Nicaragua
  'ni10-apoyo-crater-lagoon',
  'ni10-isletas-de-granada',
  'ni10-el-castillo-rio-san-juan',
  'ni10-leon-viejo-ruins',
  // Deep Expansion Step 10 — El Salvador
  'sv10-izalco-volcano',
  'sv10-iglesia-el-rosario',
  'sv10-puerta-del-diablo',
  'sv10-conchagua-volcano-gulf',
  // Deep Expansion Step 10 — Belize
  'bz10-altun-ha-jade-temple',
  'bz10-atm-crystal-cave',
  'bz10-baron-bliss-lighthouse',
  'bz10-cockscomb-jaguar-basin',
  // Deep Expansion Step 10 — Paraguay
  'py10-panteon-heroes',
  'py10-jesus-tavarangue',
  'py10-caacupe-basilica',
  'py10-defensores-chaco',
  // Deep Expansion Step 10 — Guyana
  'gy10-stabroek-market',
  'gy10-fort-zeelandia',
  'gy10-kanuku-mountains',
  'gy10-georgetown-lighthouse',
  // Deep Expansion Step 10 — Bahamas
  'bs10-glass-window-bridge',
  'bs10-lucayan-gold-rock',
  'bs10-thunderball-grotto',
  'bs10-inagua-flamingos',
  // Deep Expansion Step 10 — Puerto Rico
  'pr10-parque-de-bombas',
  'pr10-cabo-rojo-lighthouse',
  'pr10-la-fortaleza',
  'pr10-tibes-ceremonial-center',
  // Deep Expansion Step 10 — Fiji
  'fj10-levuka-heritage-port',
  'fj10-cloud-9-floating-bar',
  'fj10-navala-thatched-village',
  'fj10-rainbow-reef-white-wall',
  // Deep Expansion Step 10 — French Polynesia
  'pf10-taputapuatea-marae',
  'pf10-point-venus-lighthouse',
  'pf10-hiva-oa-iipona-tikis',
  'pf10-rurutu-whale-limestone-caves',
  // Deep Expansion Step 10 — Seychelles
  'sc10-arulmigu-navasakti-temple',
  'sc10-morne-seychellois-mission',
  'sc10-st-pierre-granite-islet',
  'sc10-silhouette-mount-dauban',
  // Deep Expansion Step 10 — Mauritius
  'mu10-aapravasi-ghat-steps',
  'mu10-pieter-both-moka-peak',
  'mu10-blue-bay-marine-park',
  'mu10-rodrigues-trou-dargent',
  // Deep Expansion Step 10 — Greenland
  'gl10-uummannaq-heart-mountain',
  'gl10-eqi-calving-glacier',
  'gl10-brattahlid-viking-church',
  'gl10-daneborg-northeast-park',
  // Deep Expansion Step 10 — Antarctica
  'aq10-port-lockroy-post-office',
  'aq10-mount-vinson-massif',
  'aq10-halley-vi-station',
  'aq10-ulvetanna-wolf-tooth',
  // Deep Expansion Step 10 — Angola
  'ao10-mbanza-kongo-kulumbimbi',
  'ao10-agostinho-neto-memorial',
  'ao10-cristo-rei-lubango',
  'ao10-iona-desert-welwitschia',
  // Deep Expansion Step 10 — Mozambique
  'mz10-maputo-katembe-bridge',
  'mz10-mount-binga-chimanimani',
  'mz10-cahora-bassa-dam',
  'mz10-mount-namuli-tea-estates',
  // Deep Expansion Step 11 — Hong Kong
  'hk11-tsing-ma-bridge',
  'hk11-wong-tai-sin-temple',
  'hk11-high-island-hexagonal-columns',
  'hk11-chi-lin-nunnery-nan-lian',
  // Deep Expansion Step 11 — Macao
  'mo11-guia-fortress-lighthouse',
  'mo11-morpheus-city-of-dreams',
  'mo11-monte-fort-macao-museum',
  'mo11-st-dominics-church',
  // Deep Expansion Step 11 — Bahrain
  'bh11-bahrain-pearling-path',
  'bh11-dilmun-burial-mounds',
  'bh11-arad-fort',
  'bh11-bahrain-national-museum',
  // Deep Expansion Step 11 — Kuwait
  'kw11-jacc-cultural-centre',
  'kw11-scientific-center-salmiya',
  'kw11-red-palace-jahra',
  'kw11-green-island-kuwait',
  // Deep Expansion Step 11 — Luxembourg
  'lu11-notre-dame-cathedral',
  'lu11-philharmonie-kirchberg',
  'lu11-echternach-abbey',
  'lu11-clervaux-castle',
  // Deep Expansion Step 11 — Monaco
  'mc11-st-nicholas-cathedral',
  'mc11-japanese-garden',
  'mc11-hotel-de-paris',
  'mc11-stade-louis-ii',
  // Deep Expansion Step 11 — Faroe Islands
  'fo11-kirkjubour-magnus-cathedral',
  'fo11-gjogv-sea-gorge',
  'fo11-risin-og-kellingin',
  'fo11-kopakonan-seal-woman',
  // Deep Expansion Step 11 — Belarus
  'by11-red-church-minsk',
  'by11-gomel-rumyantsev-palace',
  'by11-grodno-kalozha-church',
  'by11-kamenets-white-tower',
  // Deep Expansion Step 11 — Mali
  'ml11-djinguereber-mosque',
  'ml11-bamako-bceao-tower',
  'ml11-gouina-falls-kayes',
  'ml11-sikasso-tata-wall',
  // Deep Expansion Step 11 — DR Congo
  'cd11-limete-exchange-tower',
  'cd11-matadi-suspension-bridge',
  'cd11-okapi-wildlife-ituri',
  'cd11-salonga-rainforest-basin',
  // Deep Expansion Step 11 — Cameroon
  'cm11-yaounde-reunification',
  'cm11-douala-new-bell-pagoda',
  'cm11-bafut-fon-palace',
  'cm11-lobeke-sangha-bai',
  // Deep Expansion Step 11 — Yemen
  'ye11-seiyun-sultan-palace',
  'ye11-tarim-al-muhdhar-minaret',
  'ye11-aden-cisterns-tawila',
  'ye11-great-dam-of-marib',
  // Deep Expansion Step 11 — Moldova
  'md11-tipova-rock-monastery',
  'md11-bender-fortress',
  'md11-castel-mimi-winery',
  'md11-curchi-monastery',
  // Deep Expansion Step 11 — Suriname
  'sr11-presidential-palace-square',
  'sr11-keizerstraat-mosque-synagogue',
  'sr11-blanche-marie-falls',
  'sr11-jodensavanne-ruins',
  // Deep Expansion Step 11 — Barbados
  'bb11-oistins-fish-fry',
  'bb11-morgan-lewis-windmill',
  'bb11-ragged-point-lighthouse',
  'bb11-garrison-savannah-george-washington',
  // Deep Expansion Step 11 — Saint Lucia
  'lc11-castries-cathedral-market',
  'lc11-tet-paul-nature-trail',
  'lc11-moules-a-chique-lighthouse',
  'lc11-anse-la-raye-village',
  // Deep Expansion Step 12 — Vatican City
  'va12-st-peters-baldachin',
  'va12-cortile-della-pigna',
  'va12-raphael-rooms',
  'va12-vatican-railway-station',
  // Deep Expansion Step 12 — Andorra
  'ad12-tristaina-sundial',
  'ad12-tibetan-bridge-canillo',
  'ad12-meritxell-sanctuary',
  'ad12-coma-pedrosa',
  // Deep Expansion Step 12 — San Marino
  'sm12-porta-san-francesco',
  'sm12-cava-dei-balestrieri',
  'sm12-castello-serravalle',
  'sm12-san-marino-stadium',
  // Deep Expansion Step 12 — Liechtenstein
  'li12-st-florin-cathedral',
  'li12-rotes-haus-vaduz',
  'li12-schaan-st-laurentius',
  'li12-grauspitz-peak',
  // Deep Expansion Step 12 — Mauritania
  'mr12-oualata-painted-ksar',
  'mr12-tichitt-stone-ksar',
  'mr12-nouakchott-saudi-mosque',
  'mr12-cap-blanc-lighthouse',
  // Deep Expansion Step 12 — Chad
  'td12-trou-au-natron',
  'td12-bichagara-sandstone-spires',
  'td12-ouara-sultanate-ruins',
  'td12-ndjamena-place-nation',
  // Deep Expansion Step 12 — Niger
  'ne12-yaama-mud-mosque',
  'ne12-djado-ghost-citadel',
  'ne12-niamey-national-museum',
  'ne12-termit-tin-toumma',
  // Deep Expansion Step 12 — Côte d’Ivoire
  'ci12-abidjan-la-pyramide',
  'ci12-abidjan-cocody-bridge',
  'ci12-comoe-national-park',
  'ci12-mount-nimba-reserve',
  // Deep Expansion Step 12 — Malawi
  'mw12-st-michaels-blantyre',
  'mw12-livingstonia-stone-house',
  'mw12-lilongwe-parliament',
  'mw12-mangochi-clock-tower',
  // Deep Expansion Step 12 — Lesotho
  'ls12-basotho-hat-maseru',
  'ls12-thabana-ntlenyana',
  'ls12-bokong-cliff-lodge',
  'ls12-morija-historic-church',
  // Deep Expansion Step 12 — Brunei
  'bn12-sultan-haji-omar-bridge',
  'bn12-royal-regalia-museum',
  'bn12-billionth-barrel-monument',
  'bn12-labi-iban-longhouse',
  // Deep Expansion Step 12 — Afghanistan
  'af12-darul-aman-palace',
  'af12-bagh-e-babur-gardens',
  'af12-ghazni-minarets',
  'af12-kandahar-durrani-mausoleum',
  // Deep Expansion Step 12 — Palau
  'pw12-ngerulmud-capitol',
  'pw12-koror-babeldaob-bridge',
  'pw12-airai-bai-men-house',
  'pw12-long-beach-omekang',
  // Deep Expansion Step 12 — Vanuatu
  'vu12-chief-roi-mata-domain',
  'vu12-ss-president-coolidge',
  'vu12-ambrym-twin-caldera',
  'vu12-mele-cascades-falls',
  // Deep Expansion Step 12 — Samoa
  'ws12-bahai-house-of-worship',
  'ws12-immaculate-conception-cathedral',
  'ws12-pulemelei-star-mound',
  'ws12-falealupo-canopy-walkway',
  // Deep Expansion Step 12 — Cabo Verde
  'cv12-praia-presidential-palace',
  'cv12-fontainhas-cliff-village',
  'cv12-buracona-blue-eye',
  'cv12-carbeirinho-striped-cliffs',
  // Deep Expansion Step 13 — Curaçao
  'cw13-queen-juliana-bridge',
  'cw13-mikve-israel-synagogue',
  'cw13-fort-amsterdam',
  'cw13-playa-piskado-westpunt',
  // Deep Expansion Step 13 — Aruba
  'aw13-fort-zoutman-willem-iii',
  'aw13-alto-vista-chapel',
  'aw13-bushiribana-gold-mill',
  'aw13-antilla-shipwreck-reef',
  // Deep Expansion Step 13 — Trinidad and Tobago
  'tt13-red-house-parliament',
  'tt13-temple-in-the-sea',
  'tt13-dattatreya-hanuman-murti',
  'tt13-tobago-main-ridge-argyle',
  // Deep Expansion Step 13 — Grenada
  'gd13-fort-george-grenada',
  'gd13-river-antoine-rum-distillery',
  'gd13-levera-sugar-loaf-island',
  'gd13-sandy-island-carriacou',
  // Deep Expansion Step 13 — Dominica
  'dm13-fort-shirley-cabrits',
  'dm13-kalinago-barana-aute',
  'dm13-middleham-falls',
  'dm13-indian-river-mangroves',
  // Deep Expansion Step 13 — Haiti
  'ht13-iron-market-pap',
  'ht13-neg-maron-monument',
  'ht13-gingerbread-pacot',
  'ht13-cap-haitien-cathedral',
  // Deep Expansion Step 13 — Antigua and Barbuda
  'ag13-bettys-hope-mills',
  'ag13-martello-tower-barbuda',
  'ag13-pillars-of-hercules',
  'ag13-greencastle-hill',
  // Deep Expansion Step 13 — St. Kitts and Nevis
  'kn13-mount-liamuiga',
  'kn13-st-kitts-scenic-railway',
  'kn13-bath-hotel-nevis',
  'kn13-old-treasury-museum',
  // Deep Expansion Step 13 — Bermuda
  'bm13-fort-st-catherine',
  'bm13-somerset-bridge',
  'bm13-hamilton-cathedral',
  'bm13-st-davids-lighthouse',
  // Deep Expansion Step 13 — Turks and Caicos
  'tc13-cockburn-town-front',
  'tc13-salt-cay-salinas',
  'tc13-flamingo-pond-overlook',
  'tc13-boiling-hole-south-caicos',
  // Deep Expansion Step 13 — Cayman Islands
  'ky13-cayman-brac-bluff',
  'ky13-camana-bay-tower',
  'ky13-east-end-blowholes',
  'ky13-queen-elizabeth-botanic',
  // Deep Expansion Step 13 — Falkland Islands
  'fk13-cape-pembroke-lighthouse',
  'fk13-lady-elizabeth-wreck',
  'fk13-sea-lion-island',
  'fk13-boddie-creek-bridge',
  // Deep Expansion Step 13 — St. Vincent and the Grenadines
  'vc13-fort-charlotte',
  'vc13-st-marys-cathedral',
  'vc13-union-island-happy-island',
  'vc13-fort-duvernette-rock',
  // Deep Expansion Step 13 — São Tomé and Príncipe
  'st13-lagoa-azul-lighthouse',
  'st13-cascata-sao-nicolau',
  'st13-roca-sundy-einstein',
  'st13-presidential-palace',
  // Deep Expansion Step 13 — Djibouti
  'dj13-abdulhamid-mosque',
  'dj13-tadjoura-white-town',
  'dj13-obock-ras-bir-lighthouse',
  'dj13-ali-sabieh-arrey-mountain',
  // Deep Expansion Step 13 — Micronesia
  'fm13-palikir-national-capitol',
  'fm13-yap-faluw-mens-house',
  'fm13-yap-manta-ray-channel',
  'fm13-kosrae-utwe-biosphere',
  // Deep Expansion Step 14 — Benin
  'bj14-porto-novo-mosque',
  'bj14-temple-of-pythons',
  'bj14-cotonou-cathedral',
  'bj14-agongointo-underground',
  // Deep Expansion Step 14 — Gabon
  'ga14-schweitzer-hospital',
  'ga14-poubara-vine-bridge',
  'ga14-libreville-bord-de-mer',
  'ga14-bateke-canyons',
  // Deep Expansion Step 14 — Republic of the Congo
  'cg14-pierre-savorgnan-mausoleum',
  'cg14-brazzaville-cable-bridge',
  'cg14-lesio-louna-gorillas',
  'cg14-pointe-noire-station',
  // Deep Expansion Step 14 — Equatorial Guinea
  'gq14-ciudad-de-la-paz',
  'gq14-mongomo-basilica',
  'gq14-moka-lago-biao',
  'gq14-annobon-volcano-lake',
  // Deep Expansion Step 14 — Guinea
  'gn14-palais-du-peuple',
  'gn14-voile-de-la-mariee',
  'gn14-ziama-vine-bridge',
  'gn14-stmary-cathedral',
  // Deep Expansion Step 14 — The Gambia
  'gm14-king-fahad-mosque',
  'gm14-kerr-batch-circles',
  'gm14-tanji-fishing-village',
  'gm14-senegambia-bridge',
  // Deep Expansion Step 14 — Liberia
  'lr14-cape-palmas-lighthouse',
  'lr14-centennial-pavilion',
  'lr14-skd-sports-complex',
  'lr14-mount-wuteve',
  // Deep Expansion Step 14 — Central African Republic
  'cf14-notre-dame-bangui',
  'cf14-tata-sultan-senoussi',
  'cf14-lobaye-rainforest',
  'cf14-kotto-falls',
  // Deep Expansion Step 14 — Eritrea
  'er14-st-joseph-cathedral',
  'er14-eritrean-steam-railway',
  'er14-debre-bizen-monastery',
  'er14-metera-obelisk',
  // Deep Expansion Step 14 — Burundi
  'bi14-livingstone-stanley-stone',
  'bi14-independence-hero-monument',
  'bi14-nyakazu-german-fault',
  'bi14-lake-rwihinda-bird-island',
  // Deep Expansion Step 14 — Comoros
  'km14-moroni-medina-harbor',
  'km14-domoni-old-sultanate',
  'km14-dzialandze-crater-lake',
  'km14-itsamia-turtle-beach',
  // Deep Expansion Step 14 — Palestine
  'ps14-tell-es-sultan-jericho',
  'ps14-nablus-al-manara-clock',
  'ps14-gaza-great-omari-mosque',
  'ps14-solomons-pools-artas',
  // Deep Expansion Step 14 — North Korea
  'kp14-may-day-stadium',
  'kp14-grand-peoples-study-house',
  'kp14-west-sea-barrage',
  'kp14-tomb-king-kongmin',
  // Deep Expansion Step 14 — Cook Islands
  'ck14-avarua-cicc-church',
  'ck14-avana-seven-canoes',
  'ck14-manihiki-pearl-atoll',
  'ck14-mangaia-te-rua-rere',
  // Deep Expansion Step 14 — New Caledonia
  'nc14-st-joseph-cathedral',
  'nc14-bourail-bonhomme',
  'nc14-lifou-jokin-cliffs',
  'nc14-cap-ndua-lighthouse',
  // Deep Expansion Step 14 — Åland Islands
  'ax14-market-reef-lighthouse',
  'ax14-salskar-lighthouse',
  'ax14-jomala-st-olafs-church',
  'ax14-lemstrom-canal-bridge',
  // Deep Expansion Step 15 — Burkina Faso
  'bf15-monument-des-martyrs',
  'bf15-cathedrale-ouagadougou',
  'bf15-bani-seven-mosques',
  'bf15-laongo-granite-sculptures',
  // Deep Expansion Step 15 — Sierra Leone
  'sl15-old-fourah-bay-college',
  'sl15-st-georges-cathedral',
  'sl15-kings-yard-gate',
  'sl15-tokeh-beach-peninsula',
  // Deep Expansion Step 15 — Togo
  'tg15-cathedrale-sacre-coeur-lome',
  'tg15-palais-de-lome',
  'tg15-chateau-vial-kpalime',
  'tg15-faille-daledjo',
  // Deep Expansion Step 15 — Guinea-Bissau
  'gw15-catedral-de-bissau',
  'gw15-palacio-presidencial-bissau',
  'gw15-pidjiguiti-memorial',
  'gw15-bubaque-island-harbor',
  // Deep Expansion Step 15 — eSwatini
  'sz15-ludzidzini-royal-village',
  'sz15-house-on-fire-malkerns',
  'sz15-king-sobhuza-memorial',
  'sz15-maguga-dam',
  // Deep Expansion Step 15 — Somalia
  'so15-fakhr-al-din-mosque',
  'so15-zeila-al-qiblatayn',
  'so15-taleh-silsilat-fort',
  'so15-iskushuban-waterfall',
  // Deep Expansion Step 15 — South Sudan
  'ss15-john-garang-mausoleum',
  'ss15-terekeka-mundari-camps',
  'ss15-kodok-shilluk-palace',
  'ss15-boya-hills-villages',
  // Deep Expansion Step 15 — Timor-Leste
  'tl15-palacio-do-governo',
  'tl15-lifau-oecusse-monument',
  'tl15-balibo-fort',
  'tl15-mount-matebian',
  // Deep Expansion Step 15 — Tonga
  'to15-free-church-centenary',
  'to15-mua-langi-tombs',
  'to15-eua-natural-bridge',
  'to15-mariners-cave-vavau',
  // Deep Expansion Step 15 — Solomon Islands
  'sb15-national-parliament-honiara',
  'sb15-guadalcanal-american-memorial',
  'sb15-langa-langa-lagoon',
  'sb15-bonegi-shipwreck-reef',
  // Deep Expansion Step 15 — Kiribati
  'ki15-ambo-parliament-maneaba',
  'ki15-bairiki-sacred-heart',
  'ki15-banaba-phosphate-ruins',
  'ki15-north-tarawa-abatao',
  // Deep Expansion Step 15 — Marshall Islands
  'mh15-majuro-capitol-building',
  'mh15-majuro-bridge',
  'mh15-kwajalein-ebeye-lagoon',
  'mh15-majuro-peace-park-memorial',
  // Deep Expansion Step 15 — Nauru
  'nr15-parliament-house',
  'nr15-airport-ring-crossing',
  'nr15-denigomodu-railway',
  'nr15-anabar-lagoon-perches',
  // Deep Expansion Step 15 — Isle of Man
  'im15-point-of-ayre-lighthouse',
  'im15-tt-grandstand-douglas',
  'im15-cregneash-folk-village',
  'im15-milners-tower-bradda',
  // Deep Expansion Step 15 — Jersey
  'je15-grosnez-castle',
  'je15-devils-hole-crater',
  'je15-central-market-st-helier',
  'je15-seymour-tower-reef',
  // Deep Expansion Step 15 — Guernsey
  'gg15-victoria-tower',
  'gg15-lihou-island-priory',
  'gg15-fort-clonque-alderney',
  'gg15-alderney-lighthouse-rail',
  // Deep Expansion Step 16 — U.S. Virgin Islands
  'vi16-fort-christian',
  'vi16-coral-world-tower',
  'vi16-skyride-paradise-point',
  'vi16-whim-plantation-windmill',
  // Deep Expansion Step 16 — British Virgin Islands
  'vg16-copper-mine-ruins',
  'vg16-willy-t-floating-schooner',
  'vg16-foxys-great-harbour',
  'vg16-loblolly-bay-conch-mounds',
  // Deep Expansion Step 16 — Sint Maarten
  'sx16-fort-willem-hilltop',
  'sx16-cupecoy-golden-cliffs',
  'sx16-simpson-bay-drawbridge',
  'sx16-watt-cruise-terminal',
  // Deep Expansion Step 16 — Saint Martin
  'mf16-baie-rouge-sea-arch',
  'mf16-marigot-waterfront-market',
  'mf16-border-obelisk-bellevue',
  'mf16-creole-rock-reef',
  // Deep Expansion Step 16 — Saint Barthélemy
  'bl16-fort-gustav-lighthouse',
  'bl16-swedish-clock-tower',
  'bl16-eden-rock-promontory',
  'bl16-grand-cul-de-sac-lagoon',
  // Deep Expansion Step 16 — Anguilla
  'ai16-fountain-cavern-petroglyphs',
  'ai16-anguilla-arch-west-end',
  'ai16-st-gerards-catholic-church',
  'ai16-maundays-bay-domes',
  // Deep Expansion Step 16 — Montserrat
  'ms16-brades-government-hq',
  'ms16-air-studios-ruins',
  'ms16-plymouth-war-memorial',
  'ms16-cultural-centre-little-bay',
  // Deep Expansion Step 16 — Saint Pierre and Miquelon
  'pm16-saint-pierre-cathedral',
  'pm16-fronton-zazpiak-bat',
  'pm16-cap-blanc-lighthouse',
  'pm16-transpacific-shipwreck',
  // Deep Expansion Step 16 — Guam
  'gu16-dulce-nombre-cathedral',
  'gu16-talaifak-spanish-bridge',
  'gu16-mount-lamlam-summit',
  'gu16-inarajan-natural-pools',
  // Deep Expansion Step 16 — Northern Mariana Islands
  'mp16-forbidden-island-saipan',
  'mp16-american-memorial-park',
  'mp16-wedding-cake-mountain',
  'mp16-pagan-island-volcano',
  // Deep Expansion Step 16 — American Samoa
  'as16-flowerpot-rock-fatu',
  'as16-rainmaker-mountain',
  'as16-olosega-bridge-sili',
  'as16-lata-mountain-tau',
  // Deep Expansion Step 16 — Niue
  'nu16-alofi-wharf-crane',
  'nu16-anapala-chasm-well',
  'nu16-vaikona-chasm-grotto',
  'nu16-hikulagi-sculpture-park',
  // Deep Expansion Step 16 — Norfolk Island
  'nf16-government-house',
  'nf16-phillip-island',
  'nf16-kingston-pier',
  'nf16-bloody-bridge',
  // Deep Expansion Step 16 — Wallis and Futuna
  'wf16-st-joseph-mua',
  'wf16-mount-lulu-fakahega',
  'wf16-leava-wharf-sigave',
  'wf16-tonga-toto-fort',
  // Deep Expansion Step 16 — Pitcairn Islands
  'pn16-ducie-atoll',
  'pn16-john-adams-grave',
  'pn16-henderson-north-beach',
  'pn16-ship-landing-point',
  // Deep Expansion Step 16 — Saint Helena
  'sh16-queen-marys-peak',
  'sh16-edinburgh-seven-seas',
  'sh16-green-mountain-ascension',
  'sh16-st-james-church',
  // Deep Expansion Step 16 — Western Sahara
  'eh16-laayoune-st-francis-cathedral',
  'eh16-sebkha-imlili-pools',
  'eh16-tifariti-rock-art',
  'eh16-lagouira-ghost-lighthouse',
  // Deep Expansion Step 16 — South Georgia and the South Sandwich Islands
  'gs16-stromness-whaling-station',
  'gs16-drygalski-fjord-glacier',
  'gs16-mount-michael-saunders',
  'gs16-zavodovski-island-penguins',
  // Deep Expansion Step 16 — British Indian Ocean Territory
  'io16-east-point-plantation-ruins',
  'io16-ile-boddam-salomon-ruins',
  'io16-moresby-island-channel',
  'io16-ile-lubine-egmont-lagoon',
  // Deep Expansion Step 16 — French Southern and Antarctic Lands
  'tf16-cook-ice-cap-kerguelen',
  'tf16-notre-dame-des-vents-chapel',
  'tf16-alfred-faure-station-crozet',
  'tf16-tromelin-island-heritage',
  // Deep Expansion Step 16 — Heard Island and McDonald Islands
  'hm16-anare-station-ruins',
  'hm16-corinthian-bay-black-sands',
  'hm16-vahsel-glacier-moraine',
  'hm16-flat-island-mcdonald-ridge',
]);

export const MonumentPinsOverlay: React.FC<MonumentPinsOverlayProps> = ({
  pins,
  selectedMonumentId,
  unlockedIds,
  hasLeftSidebar,
  hasRightSidebar,
  onSelectMonument,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [viewport, setViewport] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      setViewport((prev) => (prev.w === nextW && prev.h === nextH ? prev : { w: nextW, h: nextH }));
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  const layout = useMemo(() => {
    const visible = pins.filter((p) => p.visible);
    const winW = viewport.w;
    const winH = viewport.h;
    const isMobile = winW < 768;
    const leftBound = isMobile ? 10 : hasLeftSidebar ? 344 : 20;
    const rightBound = isMobile ? winW - 10 : hasRightSidebar ? winW - 376 : winW - 20;
    const topBound = isMobile ? 68 : 88;
    const bottomBound = isMobile
      ? winH - (hasLeftSidebar || hasRightSidebar ? 164 : 84)
      : winH - 92;

    if (!visible.length) {
      return {
        resolvedPins: [] as ResolvedPin[],
        leftBound,
        rightBound,
        topBound,
        bottomBound,
      };
    }

    const inBounds = visible.filter((p) =>
      isMobile
        ? p.x >= leftBound + 2 &&
          p.x <= rightBound - 2 &&
          p.y >= topBound + 2 &&
          p.y <= bottomBound - 2
        : p.x >= leftBound - 18 &&
          p.x <= rightBound + 18 &&
          p.y >= topBound - 12 &&
          p.y <= bottomBound + 14
    );

    if (!inBounds.length) {
      return {
        resolvedPins: [] as ResolvedPin[],
        leftBound,
        rightBound,
        topBound,
        bottomBound,
      };
    }

    // Smooth zoom-driven LOD factor: 1.0 when zoomed closely into a country, 0.0 at overview altitude
    const sortedDistances = inBounds.map((p) => p.distance).sort((a, b) => a - b);
    const medianDist = sortedDistances[Math.floor(sortedDistances.length / 2)];
    const zoomT = Math.max(0, Math.min(1, (9.6 - medianDist) / 5.2));
    const maxFullPills = isMobile
      ? zoomT >= 0.72
        ? 5
        : 4
      : Math.round(7 + zoomT * 7); // Desktop: 7 -> 14; Mobile: 4 (5 when zoomed very close)
    const maxOffsetPx = isMobile ? 24 + zoomT * 24 : 34 + zoomT * 34;

    // Deterministic priority order (independent of hover so hovering a beacon never shifts other pills)
    const prioritized = [...inBounds].sort((a, b) => {
      const score = (p: ProjectedPin) => {
        if (p.monumentId === selectedMonumentId) return -1000;
        const prio = PRIORITY_IDS.has(p.monumentId) ? -60 : 0;
        // Coarsened distance keeps near-side landmarks prioritized without frame-to-frame jitter
        return prio + Math.round(p.distance * 1.5);
      };
      const diff = score(a) - score(b);
      if (diff !== 0) return diff;
      return a.monumentId.localeCompare(b.monumentId);
    });

    const clamp = (val: number, min: number, max: number) =>
      min <= max ? Math.min(Math.max(val, min), max) : (min + max) * 0.5;

    const availW = Math.max(80, rightBound - leftBound);
    const estimateHalfW = (p: ProjectedPin) => {
      const maxW = isMobile
        ? Math.min(availW, p.monumentId === selectedMonumentId ? 168 : 132)
        : p.monumentId === selectedMonumentId
          ? 216
          : 152;
      const charW = isMobile ? 5.9 : 6.1;
      const chromeW = isMobile ? 25 : 28;
      return Math.min(maxW, Math.max(isMobile ? 56 : 62, Math.round(p.name.length * charW + chromeW))) * 0.5;
    };

    const placedFull: ResolvedPin[] = [];
    const results: ResolvedPin[] = [];

    for (const p of prioritized) {
      const isSelected = p.monumentId === selectedMonumentId;
      const halfW = estimateHalfW(p);
      // Lift full pills cleanly above their 3D miniature monument so they never sit on the model
      const pinZoomT = Math.max(0, Math.min(1, (10.2 - p.distance) / 6.2));
      const liftPx = Math.round(18 + pinZoomT * 10); // 18px far -> 28px close
      const baseY = p.y - liftPx;

      let bestSlot: { x: number; y: number; score: number; modelHits: number } | null = null;

      if (isSelected || placedFull.length < maxFullPills) {
        for (const [ox, oy] of CANDIDATE_OFFSETS) {
          if (!isSelected && Math.hypot(ox, oy) > maxOffsetPx) continue;

          const cx = clamp(p.x + ox, leftBound + halfW, rightBound - halfW);
          const cy = clamp(baseY + oy, topBound + PILL_HEIGHT, bottomBound);

          // Keep pill cleanly above its own 3D anchor whenever viewport space permits
          if (p.y >= topBound + PILL_HEIGHT + 14 && cy > p.y - 14) continue;

          const collidesPill = placedFull.some(
            (other) =>
              Math.abs(other.displayX - cx) < other.halfW + halfW + PILL_GAP_X &&
              Math.abs(other.displayY - cy) < PILL_HEIGHT + PILL_GAP_Y
          );
          if (collidesPill) continue;

          // Penalize positions whose pill body would cover another monument's 3D miniature
          let modelHits = 0;
          const modelPadX = 8 + zoomT * 4;
          const modelPadTop = 6 + zoomT * 5;
          for (const other of inBounds) {
            if (other.monumentId === p.monumentId) continue;
            if (
              other.x > cx - halfW - modelPadX &&
              other.x < cx + halfW + modelPadX &&
              other.y > cy - PILL_HEIGHT - modelPadTop &&
              other.y < cy + 12
            ) {
              modelHits++;
            }
          }

          const drift = Math.hypot(cx - p.x, cy - baseY);
          const score = modelHits * 120 + drift + Math.abs(ox) * 0.25;

          if (!bestSlot || score < bestSlot.score) {
            bestSlot = { x: cx, y: cy, score, modelHits };
          }
        }
      }

      // At overview zoom, prefer a clean glowing beacon dot over a pill that covers another 3D monument
      const acceptSlot =
        bestSlot !== null && (isSelected || bestSlot.modelHits === 0 || zoomT >= 0.42);

      if (acceptSlot && bestSlot) {
        const entry: ResolvedPin = {
          ...p,
          displayX: bestSlot.x,
          displayY: bestSlot.y,
          halfW,
          liftPx,
          mode: 'full',
        };
        placedFull.push(entry);
        results.push(entry);
      } else if (isSelected) {
        const entry: ResolvedPin = {
          ...p,
          displayX: clamp(p.x, leftBound + halfW, rightBound - halfW),
          displayY: clamp(baseY, topBound + PILL_HEIGHT, bottomBound),
          halfW,
          liftPx,
          mode: 'full',
        };
        placedFull.push(entry);
        results.push(entry);
      } else {
        results.push({
          ...p,
          displayX: p.x,
          displayY: p.y,
          halfW,
          liftPx,
          mode: 'dot',
        });
      }
    }

    // Gentle relaxation pass on full pills to relieve any residual crowding while staying above anchors
    for (let iter = 0; iter < 5; iter++) {
      for (let i = 0; i < placedFull.length; i++) {
        for (let j = i + 1; j < placedFull.length; j++) {
          const a = placedFull[i];
          const b = placedFull[j];
          const minDx = a.halfW + b.halfW + PILL_GAP_X;
          const minDy = PILL_HEIGHT + PILL_GAP_Y;
          const dx = b.displayX - a.displayX;
          const dy = b.displayY - a.displayY;
          if (Math.abs(dx) < minDx && Math.abs(dy) < minDy) {
            const pushY = (minDy - Math.abs(dy)) * 0.52 + 1;
            const signY = dy >= 0 ? 1 : -1;
            const maxYA = a.y >= topBound + PILL_HEIGHT + 14 ? a.y - 14 : bottomBound;
            const maxYB = b.y >= topBound + PILL_HEIGHT + 14 ? b.y - 14 : bottomBound;
            a.displayY = clamp(a.displayY - signY * pushY, topBound + PILL_HEIGHT, maxYA);
            b.displayY = clamp(b.displayY + signY * pushY, topBound + PILL_HEIGHT, maxYB);
            if (Math.abs(dx) < minDx * 0.55) {
              const signX = dx >= 0 ? 1 : -1;
              a.displayX = clamp(a.displayX - signX * 10, leftBound + a.halfW, rightBound - a.halfW);
              b.displayX = clamp(b.displayX + signX * 10, leftBound + b.halfW, rightBound - b.halfW);
            }
          }
        }
      }
    }

    // Final strict viewport clamp guarantee so no pill ever clips past screen edges
    for (const pill of placedFull) {
      pill.displayX = clamp(pill.displayX, leftBound + pill.halfW, rightBound - pill.halfW);
      pill.displayY = clamp(pill.displayY, topBound + PILL_HEIGHT, bottomBound);
    }

    return { resolvedPins: results, leftBound, rightBound, topBound, bottomBound };
  }, [pins, selectedMonumentId, hasLeftSidebar, hasRightSidebar, viewport]);

  const { resolvedPins, leftBound, rightBound, topBound } = layout;

  if (!resolvedPins.length) return null;

  const hoveredBeacon =
    hoveredId !== null
      ? resolvedPins.find((p) => p.mode === 'dot' && p.monumentId === hoveredId) ?? null
      : null;

  const hoveredTooltipPos = hoveredBeacon
    ? {
        x:
          leftBound + 92 <= rightBound - 92
            ? Math.min(Math.max(hoveredBeacon.x, leftBound + 92), rightBound - 92)
            : (leftBound + rightBound) * 0.5,
        y: Math.max(topBound + 26, hoveredBeacon.y - 22),
      }
    : null;

  return (
    <>
      <style>{OVERLAY_STYLES}</style>

      {/* Crisp thin vertical/leader stems + anchor pinpoint dots */}
      <svg
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 17,
        }}
      >
        {resolvedPins.map((pin) => {
          if (pin.mode !== 'full') return null;
          const isSelected = pin.monumentId === selectedMonumentId;
          const isHovered = pin.monumentId === hoveredId;
          const isUnlocked = unlockedIds.has(pin.monumentId);
          const isNature = pin.category === 'Nature & Beach';
          const isActive = isSelected || isHovered;

          const strokeColor = isSelected
            ? 'rgba(251, 191, 36, 0.92)'
            : isHovered
              ? 'rgba(186, 230, 253, 0.92)'
              : isUnlocked
                ? 'rgba(52, 211, 153, 0.62)'
                : isNature
                  ? 'rgba(45, 212, 191, 0.58)'
                  : 'rgba(125, 211, 252, 0.54)';

          const dotCore = isSelected
            ? '#fde047'
            : isHovered
              ? '#e0f2fe'
              : isUnlocked
                ? '#34d399'
                : isNature
                  ? '#2dd4bf'
                  : '#38bdf8';

          const dotHalo = isSelected
            ? 'rgba(251, 191, 36, 0.34)'
            : isHovered
              ? 'rgba(125, 211, 252, 0.36)'
              : isUnlocked
                ? 'rgba(52, 211, 153, 0.24)'
                : isNature
                  ? 'rgba(45, 212, 191, 0.24)'
                  : 'rgba(56, 189, 248, 0.24)';

          return (
            <g key={`stem-${pin.monumentId}`}>
              <line
                x1={pin.x}
                y1={pin.y}
                x2={pin.displayX}
                y2={isHovered ? pin.displayY - 2 : pin.displayY}
                stroke={strokeColor}
                strokeWidth={isActive ? 1.35 : 1.05}
                strokeLinecap="round"
              />
              <circle cx={pin.x} cy={pin.y} r={isActive ? 4.8 : 3.6} fill={dotHalo} />
              <circle
                cx={pin.x}
                cy={pin.y}
                r={isActive ? 2.15 : 1.65}
                fill={dotCore}
                stroke="rgba(4, 10, 24, 0.88)"
                strokeWidth={0.75}
              />
            </g>
          );
        })}

        {hoveredBeacon && hoveredTooltipPos && (
          <line
            x1={hoveredBeacon.x}
            y1={hoveredBeacon.y + (hoveredTooltipPos.y <= hoveredBeacon.y ? -5 : 5)}
            x2={hoveredTooltipPos.x}
            y2={hoveredTooltipPos.y}
            stroke={
              unlockedIds.has(hoveredBeacon.monumentId)
                ? 'rgba(251, 191, 36, 0.88)'
                : hoveredBeacon.category === 'Nature & Beach'
                  ? 'rgba(45, 212, 191, 0.88)'
                  : 'rgba(186, 230, 253, 0.88)'
            }
            strokeWidth={1.25}
            strokeLinecap="round"
          />
        )}
      </svg>

      {resolvedPins.map((pin) => {
        const isSelected = pin.monumentId === selectedMonumentId;
        const isUnlocked = unlockedIds.has(pin.monumentId);
        const isNature = pin.category === 'Nature & Beach';

        if (pin.mode === 'dot') {
          return (
            <button
              key={pin.monumentId}
              type="button"
              className={`mp-beacon ${isUnlocked ? 'mp-beacon--unlocked' : ''} ${
                isNature ? 'mp-beacon--nature' : ''
              }`}
              style={{
                left: `${pin.displayX}px`,
                top: `${pin.displayY}px`,
              }}
              aria-label={`${pin.name} in ${pin.region}`}
              onMouseEnter={() => setHoveredId(pin.monumentId)}
              onMouseLeave={() => setHoveredId((curr) => (curr === pin.monumentId ? null : curr))}
              onFocus={() => setHoveredId(pin.monumentId)}
              onBlur={() => setHoveredId((curr) => (curr === pin.monumentId ? null : curr))}
              onClick={(e) => {
                e.stopPropagation();
                onSelectMonument(pin.monumentId);
              }}
            >
              <span className="mp-beacon-ring" />
              <span className="mp-beacon-core" />
            </button>
          );
        }

        const pillClasses = [
          'mp-pill',
          isSelected ? 'mp-pill--selected' : '',
          !isSelected && isUnlocked ? 'mp-pill--unlocked' : '',
          !isSelected && !isUnlocked && isNature ? 'mp-pill--nature' : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <button
            key={pin.monumentId}
            type="button"
            className={pillClasses}
            style={{
              left: `${pin.displayX}px`,
              top: `${pin.displayY}px`,
              zIndex: isSelected ? 22 : hoveredId === pin.monumentId ? 24 : 18,
            }}
            onMouseEnter={() => setHoveredId(pin.monumentId)}
            onMouseLeave={() => setHoveredId((curr) => (curr === pin.monumentId ? null : curr))}
            onFocus={() => setHoveredId(pin.monumentId)}
            onBlur={() => setHoveredId((curr) => (curr === pin.monumentId ? null : curr))}
            onClick={(e) => {
              e.stopPropagation();
              onSelectMonument(pin.monumentId);
            }}
          >
            <span className="mp-pill-icon">
              {isUnlocked ? (
                <CheckCircle2 size={11} color={isSelected ? '#fef08a' : '#34d399'} />
              ) : isNature ? (
                <Palmtree size={11} color={isSelected ? '#fef08a' : '#2dd4bf'} />
              ) : (
                <Sparkles size={10} color={isSelected ? '#fde047' : '#38bdf8'} />
              )}
            </span>
            <span className="mp-pill-label">{pin.name}</span>
          </button>
        );
      })}

      {/* High-z-index smoothly expanding hover tooltip pill for diamond beacons */}
      {hoveredBeacon && hoveredTooltipPos && (() => {
        const isUnlocked = unlockedIds.has(hoveredBeacon.monumentId);
        const isNature = hoveredBeacon.category === 'Nature & Beach';
        const subLabel = hoveredBeacon.city || hoveredBeacon.region;
        return (
          <div
            className={`mp-hover-tooltip ${
              isUnlocked
                ? 'mp-hover-tooltip--unlocked'
                : isNature
                  ? 'mp-hover-tooltip--nature'
                  : ''
            }`}
            style={{
              left: `${hoveredTooltipPos.x}px`,
              top: `${hoveredTooltipPos.y}px`,
            }}
          >
            <span className="mp-pill-icon">
              {isUnlocked ? (
                <CheckCircle2 size={11} color="#fbbf24" />
              ) : isNature ? (
                <Palmtree size={11} color="#2dd4bf" />
              ) : (
                <Sparkles size={10} color="#38bdf8" />
              )}
            </span>
            <span>{hoveredBeacon.name}</span>
            {subLabel && subLabel !== hoveredBeacon.name && (
              <span className="mp-hover-sub">· {subLabel}</span>
            )}
          </div>
        );
      })()}
    </>
  );
};
