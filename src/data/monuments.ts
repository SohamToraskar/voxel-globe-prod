import { MonumentData } from '../types/globe';
import { INDIA_STATE_MONUMENTS } from './indiaMonuments';
import { TOP_FIVE_MONUMENTS } from './topFiveMonuments';
import { NEXT_FIVE_MONUMENTS } from './nextFiveMonuments';
import { TEN_MORE_MONUMENTS } from './tenMoreMonuments';
import { TEN_MORE_BATCH2_MONUMENTS } from './tenMoreBatch2Monuments';
import { TEN_MORE_BATCH3_MONUMENTS } from './tenMoreBatch3Monuments';
import { EUROPE_TWELVE_MONUMENTS } from './europeTwelveMonuments';
import { ASIA_MIDDLE_EAST_MONUMENTS } from './asiaMiddleEastMonuments';
import { AMERICAS_NINE_MONUMENTS } from './americasNineMonuments';
import { AFRICA_OCEANIA_MONUMENTS } from './africaOceaniaMonuments';
import { EXPAND_EUROPE_MONUMENTS } from './expandEuropeMonuments';
import { EXPAND_ASIA_ME_MONUMENTS } from './expandAsiaMeMonuments';
import { EXPAND_AMERICAS_MONUMENTS } from './expandAmericasMonuments';
import { EXPAND_AFRICA_OCEANIA_MONUMENTS } from './expandAfricaOceaniaMonuments';
import { CENTURY_PART1_MONUMENTS } from './centuryPart1Monuments';
import { CENTURY_PART2_MONUMENTS } from './centuryPart2Monuments';
import { GLOBAL_FRONTIER_PART1_MONUMENTS } from './globalFrontierPart1Monuments';
import { GLOBAL_FRONTIER_PART2_MONUMENTS } from './globalFrontierPart2Monuments';
import { BOUTIQUE_PART1_MONUMENTS } from './boutiquePart1Monuments';
import { BOUTIQUE_PART2_MONUMENTS } from './boutiquePart2Monuments';
import { WORLD_COMPLETE_PART1_MONUMENTS } from './worldCompletePart1Monuments';
import { WORLD_COMPLETE_PART2_MONUMENTS } from './worldCompletePart2Monuments';
import { WORLD_COMPLETE_PART3_MONUMENTS } from './worldCompletePart3Monuments';
import { EARTH_COMPLETE_PART1_MONUMENTS } from './earthCompletePart1Monuments';
import { EARTH_COMPLETE_PART2_MONUMENTS } from './earthCompletePart2Monuments';
import { EARTH_COMPLETE_PART3_MONUMENTS } from './earthCompletePart3Monuments';
import { EARTH_COMPLETE_PART4_MONUMENTS } from './earthCompletePart4Monuments';
import { EARTH_COMPLETE_PART5_MONUMENTS } from './earthCompletePart5Monuments';
import { FINAL_ATLAS_PART1_MONUMENTS } from './finalAtlasPart1Monuments';
import { FINAL_ATLAS_PART2_MONUMENTS } from './finalAtlasPart2Monuments';
import { FINAL_ATLAS_PART3_MONUMENTS } from './finalAtlasPart3Monuments';
import { DEEP_STEP1_USA_CHINA_MONUMENTS } from './deepStep1UsaChinaMonuments';
import { DEEP_STEP1_EU_JAPAN_MONUMENTS } from './deepStep1EuJapanMonuments';
import { DEEP_STEP2_EUROPE_MONUMENTS } from './deepStep2EuropeMonuments';
import { DEEP_STEP2_TR_MX_BR_MONUMENTS } from './deepStep2TrMxBrMonuments';
import { DEEP_STEP2_AU_CA_MONUMENTS } from './deepStep2AuCaMonuments';
import { DEEP_STEP3_RU_TH_MONUMENTS } from './deepStep3RuThMonuments';
import { DEEP_STEP3_ID_VN_KR_MONUMENTS } from './deepStep3IdVnKrMonuments';
import { DEEP_STEP3_EG_GR_ZA_MONUMENTS } from './deepStep3EgGrZaMonuments';
import { DEEP_STEP3_AR_PE_MONUMENTS } from './deepStep3ArPeMonuments';
import { DEEP_STEP4_NORDIC_ALPS_MONUMENTS } from './deepStep4NordicAlpsMonuments';
import { DEEP_STEP4_EURO_HEART_MONUMENTS } from './deepStep4EuroHeartMonuments';
import { DEEP_STEP4_MENA_AFRICA_MONUMENTS } from './deepStep4MenaAfricaMonuments';
import { DEEP_STEP4_NZ_SA_MONUMENTS } from './deepStep4NzSaMonuments';
import { DEEP_STEP5_MENA_SOUTH_ASIA_MONUMENTS } from './deepStep5MenaSouthAsiaMonuments';
import { DEEP_STEP5_SE_ASIA_MONUMENTS } from './deepStep5SeAsiaMonuments';
import { DEEP_STEP5_EUROPE_MONUMENTS } from './deepStep5EuropeMonuments';
import { DEEP_STEP5_AFRICA_MONUMENTS } from './deepStep5AfricaMonuments';
import { DEEP_STEP6_EUROPE_MONUMENTS } from './deepStep6EuropeMonuments';
import { DEEP_STEP6_AMERICAS_MONUMENTS } from './deepStep6AmericasMonuments';
import { DEEP_STEP6_SILK_ROAD_ASIA_MONUMENTS } from './deepStep6SilkRoadAsiaMonuments';
import { DEEP_STEP6_STEPPE_PERSIA_MONUMENTS } from './deepStep6SteppePersiaMonuments';
import { DEEP_STEP7_EAST_EU_MONUMENTS } from './deepStep7EastEuMonuments';
import { DEEP_STEP7_BALKANS_BALTICS_MONUMENTS } from './deepStep7BalkansBalticsMonuments';
import { DEEP_STEP7_BALTIC_CAUCASUS_MONUMENTS } from './deepStep7BalticCaucasusMonuments';
import { DEEP_STEP7_ASIA_MAGHREB_MONUMENTS } from './deepStep7AsiaMaghrebMonuments';
import { DEEP_STEP8_CARIB_CENTAM_MONUMENTS } from './deepStep8CaribCentAmMonuments';
import { DEEP_STEP8_SA_SOUTHAF_MONUMENTS } from './deepStep8SaSouthAfMonuments';
import { DEEP_STEP8_EAST_WEST_AF_MONUMENTS } from './deepStep8EastWestAfMonuments';
import { DEEP_STEP8_WESTAF_ASIA_MONUMENTS } from './deepStep8WestAfAsiaMonuments';
import { DEEP_STEP9_ASIA_GULF_MONUMENTS } from './deepStep9AsiaGulfMonuments';
import { DEEP_STEP9_MED_BALKANS_MONUMENTS } from './deepStep9MedBalkansMonuments';
import { DEEP_STEP9_LEVANT_STANS_MONUMENTS } from './deepStep9LevantStansMonuments';
import { DEEP_STEP9_ASIA_SAHARA_MONUMENTS } from './deepStep9AsiaSaharaMonuments';
import { DEEP_STEP10_CENTAM_MONUMENTS } from './deepStep10CentAmMonuments';
import { DEEP_STEP10_SA_CARIB_MONUMENTS } from './deepStep10SaCaribMonuments';
import { DEEP_STEP10_ISLANDS_MONUMENTS } from './deepStep10IslandsMonuments';
import { DEEP_STEP10_POLAR_AFRICA_MONUMENTS } from './deepStep10PolarAfricaMonuments';
import { DEEP_STEP11_ASIA_GULF_MONUMENTS } from './deepStep11AsiaGulfMonuments';
import { DEEP_STEP11_EU_NORDIC_MONUMENTS } from './deepStep11EuNordicMonuments';
import { DEEP_STEP11_AFRICA_ARABIA_MONUMENTS } from './deepStep11AfricaArabiaMonuments';
import { DEEP_STEP11_MOLDOVA_CARIB_MONUMENTS } from './deepStep11MoldovaCaribMonuments';
import { DEEP_STEP12_EURO_MICRO_MONUMENTS } from './deepStep12EuroMicroMonuments';
import { DEEP_STEP12_SAHARA_WEST_AF_MONUMENTS } from './deepStep12SaharaWestAfMonuments';
import { DEEP_STEP12_AF_ASIA_MONUMENTS } from './deepStep12AfAsiaMonuments';
import { DEEP_STEP12_ISLANDS_MONUMENTS } from './deepStep12IslandsMonuments';
import { DEEP_STEP13_SOUTH_CARIB_MONUMENTS } from './deepStep13SouthCaribMonuments';
import { DEEP_STEP13_ANTILLES_MONUMENTS } from './deepStep13AntillesMonuments';
import { DEEP_STEP13_ATLANTIC_ISLES_MONUMENTS } from './deepStep13AtlanticIslesMonuments';
import { DEEP_STEP13_AF_PACIFIC_MONUMENTS } from './deepStep13AfPacificMonuments';
import { DEEP_STEP14_GULF_GUINEA_MONUMENTS } from './deepStep14GulfGuineaMonuments';
import { DEEP_STEP14_WEST_CENTRAL_AF_MONUMENTS } from './deepStep14WestCentralAfMonuments';
import { DEEP_STEP14_EAST_AF_LEVANT_MONUMENTS } from './deepStep14EastAfLevantMonuments';
import { DEEP_STEP14_ASIA_PACIFIC_NORDIC_MONUMENTS } from './deepStep14AsiaPacificNordicMonuments';
import { DEEP_STEP15_WEST_AF_MONUMENTS } from './deepStep15WestAfMonuments';
import { DEEP_STEP15_AF_TIMOR_MONUMENTS } from './deepStep15AfTimorMonuments';
import { DEEP_STEP15_PACIFIC_MONUMENTS } from './deepStep15PacificMonuments';
import { DEEP_STEP15_NAURU_CROWN_MONUMENTS } from './deepStep15NauruCrownMonuments';
import { DEEP_STEP16_CARIB_A1_MONUMENTS } from './deepStep16CaribA1Monuments';
import { DEEP_STEP16_CARIB_A2_MONUMENTS } from './deepStep16CaribA2Monuments';
import { DEEP_STEP16_PACIFIC_A1_MONUMENTS } from './deepStep16PacificA1Monuments';
import { DEEP_STEP16_PACIFIC_ATL_MONUMENTS } from './deepStep16PacificAtlMonuments';
import { DEEP_STEP16_SUB_ANTARCTIC_MONUMENTS } from './deepStep16SubAntarcticMonuments';

const CORE_MONUMENTS: MonumentData[] = [
  // FRANCE
  {
    id: 'eiffel-tower',
    name: 'Eiffel Tower',
    countryId: '250',
    countryName: 'France',
    countryFlag: '🇫🇷',
    city: 'Paris',
    region: 'Île-de-France',
    lat: 48.8584,
    lon: 2.2945,
    yearBuilt: '1889',
    height: '330 m',
    architecturalStyle: 'Wrought-Iron Lattice',
    unesco: true,
    category: 'Tower',
    summary:
      'Constructed as the centerpiece entrance arch of the 1889 World’s Fair, Gustave Eiffel’s wrought-iron tower redefined modern structural engineering and became Paris’s eternal silhouette.',
    facts: [
      'Contains 18,038 individual iron parts joined by 2.5 million rivets.',
      'Grows up to 15 cm taller during hot summer days due to thermal expansion.',
      'Was the tallest human-made structure on Earth for 41 years.',
    ],
    audioTranscript:
      'Welcome to the Eiffel Tower in Paris, France. Rising three hundred and thirty meters above the Champ de Mars, this wrought-iron lattice icon was completed in eighteen eighty-nine by Gustave Eiffel for the World’s Fair. Look closely at its four curved stone piers and tiered observation decks—originally meant to stand for only twenty years, it was saved by its value as a radio transmission tower.',
    badgeName: 'Iron Lady Pioneer',
    badgeColor: '#f59e0b',
    modelType: 'eiffel',
    callouts: [
      { label: 'Broadcast Spire', detail: 'Reaches 330 m total height with antennas', offset: [0, 2.2, 0] },
      { label: 'Observation Decks', detail: 'Three public levels overlooking the Seine', offset: [0.5, 1.0, 0.5] },
      { label: 'Four Curved Piers', detail: 'Engineered to resist wind shear effortlessly', offset: [-0.7, 0.3, 0.7] },
    ],
  },
  {
    id: 'arc-de-triomphe',
    name: 'Arc de Triomphe',
    countryId: '250',
    countryName: 'France',
    countryFlag: '🇫🇷',
    city: 'Paris',
    region: 'Île-de-France',
    lat: 48.8738,
    lon: 2.295,
    yearBuilt: '1836',
    height: '50 m',
    architecturalStyle: 'Neoclassical Triumphal Arch',
    unesco: false,
    category: 'Bridge & Gate',
    summary:
      'Standing proudly at the center of Place Charles de Gaulle where twelve grand Parisian avenues converge, the Arc de Triomphe honors those who fought for France.',
    facts: [
      'Inspired by the ancient Roman Arch of Titus.',
      'Beneath its vault burns the Eternal Flame at the Tomb of the Unknown Soldier.',
    ],
    audioTranscript:
      'Here stands the Arc de Triomphe at the western end of the Champs-Élysées. Completed in eighteen thirty-six, this fifty-meter neoclassical arch anchors twelve radiating avenues and shelters the Eternal Flame honoring France’s fallen soldiers.',
    badgeName: 'Champs Explorer',
    badgeColor: '#38bdf8',
    modelType: 'arc',
    callouts: [
      { label: 'Attic Frieze', detail: '30 sculpted shields inscribed with historic victories', offset: [0, 1.4, 0.4] },
      { label: 'Central Vault', detail: 'Shelters the Eternal Flame lit every evening', offset: [0, 0.5, 0.6] },
    ],
  },
  {
    id: 'louvre-pyramid',
    name: 'Louvre Pyramid',
    countryId: '250',
    countryName: 'France',
    countryFlag: '🇫🇷',
    city: 'Paris',
    region: 'Île-de-France',
    lat: 48.8606,
    lon: 2.3376,
    yearBuilt: '1989',
    height: '21.6 m',
    architecturalStyle: 'High-Tech Modernism',
    unesco: true,
    category: 'Modern Icon',
    summary:
      'Designed by architect I. M. Pei in the Cour Napoléon of the historic Louvre Palace, this crystalline glass and steel pyramid welcomes millions into the world’s most visited museum.',
    facts: [
      'Built with 603 rhombus-shaped and 70 triangular glass panes.',
      'Shares the exact slope proportions of the Great Pyramid of Giza.',
    ],
    audioTranscript:
      'In the grand courtyard of the Louvre rises I. M. Pei’s luminous glass pyramid, inaugurated in nineteen eighty-nine. Its transparent geometry contrasts boldly with the Renaissance palace surrounding it while flooding the subterranean museum lobby with natural light.',
    badgeName: 'Glass Prism Curator',
    badgeColor: '#22d3ee',
    modelType: 'louvre',
    callouts: [
      { label: 'Crystalline Facets', detail: '673 precision-cut laminated glass panes', offset: [0.5, 0.9, 0.5] },
      { label: 'Reflecting Pools', detail: 'Mirror the pyramid and palace facades', offset: [-0.9, 0.15, 0.9] },
    ],
  },

  // INDIA
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    countryId: '356',
    countryName: 'India',
    countryFlag: '🇮🇳',
    city: 'Agra',
    region: 'Uttar Pradesh',
    lat: 27.1751,
    lon: 78.0421,
    yearBuilt: '1653',
    height: '73 m',
    architecturalStyle: 'Mughal Architecture',
    unesco: true,
    category: 'Palace & Temple',
    summary:
      'Commissioned by Emperor Shah Jahan on the southern bank of the Yamuna River, the ivory-white marble mausoleum is universally celebrated as a masterpiece of symmetry and devotion.',
    facts: [
      'Its four outer minarets lean slightly outward to protect the central dome during earthquakes.',
      'Inlaid with 28 types of precious and semi-precious stones using pietra dura craftsmanship.',
      'Shifts hue subtly from blush pink at dawn to luminous pearl under moonlight.',
    ],
    audioTranscript:
      'Welcome to the Taj Mahal in Agra, India. Completed in sixteen fifty-three under Mughal Emperor Shah Jahan, this ivory-white marble jewel blends Persian, Islamic, and Indian artistry. Notice its soaring onion dome flanked by four graceful minarets and reflected in a tranquil charbagh pool.',
    badgeName: 'Marble Crown',
    badgeColor: '#fbbf24',
    modelType: 'tajmahal',
    callouts: [
      { label: 'Central Onion Dome', detail: 'Crowned with a gilded lotus finial at 73 m', offset: [0, 1.85, 0] },
      { label: 'Four Corner Minarets', detail: 'Subtly tilted outward for seismic safety', offset: [1.0, 1.1, 1.0] },
      { label: 'Marble Plinth', detail: 'Elevated terrace framing the arched iwan', offset: [0, 0.3, 1.1] },
    ],
  },
  {
    id: 'india-gate',
    name: 'India Gate',
    countryId: '356',
    countryName: 'India',
    countryFlag: '🇮🇳',
    city: 'New Delhi',
    region: 'Delhi',
    lat: 28.6129,
    lon: 77.2295,
    yearBuilt: '1931',
    height: '42 m',
    architecturalStyle: 'Classical Triumphal Arch',
    unesco: false,
    category: 'Bridge & Gate',
    summary:
      'Designed by Sir Edwin Lutyens in warm Bharatpur sandstone, India Gate anchors New Delhi’s ceremonial Kartavya Path as a solemn national war memorial.',
    facts: [
      'Inscribed with the names of over 13,000 soldiers.',
      'Illuminated nightly in dramatic golden and tricolor lights.',
    ],
    audioTranscript:
      'Standing along New Delhi’s ceremonial avenue is India Gate, designed by Edwin Lutyens and completed in nineteen thirty-one. Crafted from golden-red sandstone, the forty-two meter triumphal arch honors tens of thousands of Indian soldiers.',
    badgeName: 'Delhi Sentinel',
    badgeColor: '#fb923c',
    modelType: 'indiagate',
    callouts: [
      { label: 'Sandstone Cornice', detail: 'Inscribed with INDIA in Roman lettering', offset: [0, 1.45, 0.4] },
      { label: 'Memorial Archway', detail: 'Spans 9.1 meters along Kartavya Path', offset: [0, 0.6, 0.5] },
    ],
  },
  {
    id: 'hawa-mahal',
    name: 'Hawa Mahal',
    countryId: '356',
    countryName: 'India',
    countryFlag: '🇮🇳',
    city: 'Jaipur',
    region: 'Rajasthan',
    lat: 26.9239,
    lon: 75.8267,
    yearBuilt: '1799',
    height: '15 m',
    architecturalStyle: 'Rajputana Honeycomb',
    unesco: false,
    category: 'Palace & Temple',
    summary:
      'Known as the Palace of Winds, this five-story pink sandstone facade in Jaipur features 953 delicately latticed jharokha windows designed to channel cool breezes.',
    facts: [
      'Built in the silhouette of Krishna’s crown.',
      'Uses the Venturi effect through hundreds of small windows to naturally cool the palace.',
    ],
    audioTranscript:
      'Behold Jaipur’s Hawa Mahal, the Palace of Winds, built in seventeen ninety-nine. Its terracotta-pink sandstone facade rises five stories in a honeycomb of nine hundred and fifty-three intricately carved windows that draw cool desert breezes inside.',
    badgeName: 'Pink City Artisan',
    badgeColor: '#f472b6',
    modelType: 'hawamahal',
    callouts: [
      { label: '953 Jharokhas', detail: 'Latticed balconies creating natural air-conditioning', offset: [0.5, 0.9, 0.5] },
      { label: 'Crown Pavilion', detail: 'Curved Bangaldar roofs crowning the top tier', offset: [0, 1.5, 0] },
    ],
  },

  // ITALY
  {
    id: 'colosseum',
    name: 'The Colosseum',
    countryId: '380',
    countryName: 'Italy',
    countryFlag: '🇮🇹',
    city: 'Rome',
    region: 'Lazio',
    lat: 41.8902,
    lon: 12.4922,
    yearBuilt: '80 AD',
    height: '48 m',
    architecturalStyle: 'Roman Imperial Amphitheatre',
    unesco: true,
    category: 'Ancient Wonder',
    summary:
      'The largest ancient amphitheatre ever constructed, Rome’s Flavian Amphitheatre hosted up to 50,000 spectators beneath ingenious retractable canvas awnings.',
    facts: [
      'Constructed from travertine limestone, volcanic tuff, and brick-faced concrete.',
      'Featured a two-level subterranean network called the hypogeum with trapdoors and elevators.',
    ],
    audioTranscript:
      'Welcome to the Colosseum in the heart of Rome. Inaugurated in eighty A.D. under Emperor Titus, this elliptical amphitheatre of travertine limestone held over fifty thousand spectators across four tiered arcades of Doric, Ionic, and Corinthian arches.',
    badgeName: 'Gladiator Historian',
    badgeColor: '#eab308',
    modelType: 'colosseum',
    callouts: [
      { label: 'Stepped Outer Ring', detail: 'Surviving north wall rises 48 m across 4 stories', offset: [0.8, 1.2, 0.4] },
      { label: 'Arena & Hypogeum', detail: 'Underground labyrinth of corridors and lifts', offset: [0, 0.35, 0] },
    ],
  },
  {
    id: 'leaning-tower-pisa',
    name: 'Leaning Tower of Pisa',
    countryId: '380',
    countryName: 'Italy',
    countryFlag: '🇮🇹',
    city: 'Pisa',
    region: 'Tuscany',
    lat: 43.723,
    lon: 10.3966,
    yearBuilt: '1372',
    height: '56.7 m',
    architecturalStyle: 'Romanesque Bell Tower',
    unesco: true,
    category: 'Tower',
    summary:
      'The freestanding white-marble campanile of Pisa Cathedral became world-famous for its unmistakable 4-degree tilt caused by soft subsoil beneath its foundation.',
    facts: [
      'Took nearly 200 years to finish due to wars and engineering pauses.',
      'Stabilization engineers reduced its lean by 45 cm in the 1990s to keep it standing for centuries.',
    ],
    audioTranscript:
      'Here in Tuscany stands the Leaning Tower of Pisa, completed in thirteen seventy-two after nearly two centuries of construction. Soft marshy soil beneath its southern side gave this marble bell tower its iconic four-degree tilt.',
    badgeName: 'Gravity Defier',
    badgeColor: '#a3e635',
    modelType: 'pisa',
    callouts: [
      { label: 'Belfry Chamber', detail: 'Houses seven musical bells tuned to a major scale', offset: [0.35, 1.9, 0] },
      { label: '4° Signature Tilt', detail: 'Stabilized with counterweights and soil extraction', offset: [0.6, 0.9, 0.4] },
    ],
  },

  // UNITED STATES
  {
    id: 'statue-of-liberty',
    name: 'Statue of Liberty',
    countryId: '840',
    countryName: 'United States',
    countryFlag: '🇺🇸',
    city: 'New York',
    region: 'New York',
    lat: 40.6892,
    lon: -74.0445,
    yearBuilt: '1886',
    height: '93 m',
    architecturalStyle: 'Neoclassical Copper Sculpture',
    unesco: true,
    category: 'Monument',
    summary:
      'A gift from France to the United States, Lady Liberty rises above New York Harbor in verdigris-patinated copper, lifting a golden torch as a beacon of freedom.',
    facts: [
      'Its internal iron skeleton was engineered by Gustave Eiffel before the Eiffel Tower.',
      'Originally gleaming reddish-brown copper before oxidizing to green over 20 years.',
    ],
    audioTranscript:
      'Rising over New York Harbor is the Statue of Liberty, dedicated in eighteen eighty-six. Designed by Frédéric Auguste Bartholdi with an iron frame by Gustave Eiffel, her oxidized green copper robes and gilded torch have welcomed millions across the Atlantic.',
    badgeName: 'Harbor Beacon',
    badgeColor: '#2dd4bf',
    modelType: 'liberty',
    callouts: [
      { label: 'Gilded Torch', detail: 'Coated in 24-karat gold leaf, rising 93 m above sea', offset: [0.3, 2.25, 0.2] },
      { label: 'Seven-Ray Crown', detail: 'Symbolizes the seven seas and continents', offset: [0, 1.65, 0.3] },
      { label: 'Star Pedestal', detail: 'Granite base resting atop historic Fort Wood', offset: [0, 0.4, 0.7] },
    ],
  },
  {
    id: 'golden-gate-bridge',
    name: 'Golden Gate Bridge',
    countryId: '840',
    countryName: 'United States',
    countryFlag: '🇺🇸',
    city: 'San Francisco',
    region: 'California',
    lat: 37.8199,
    lon: -122.4783,
    yearBuilt: '1937',
    height: '227 m',
    architecturalStyle: 'Art Deco Suspension Bridge',
    unesco: false,
    category: 'Bridge & Gate',
    summary:
      'Spanning the misty Golden Gate strait in vibrant International Orange, this Art Deco suspension marvel connects San Francisco to Marin County.',
    facts: [
      'Painted in custom International Orange for high visibility through Pacific fog.',
      'Its two main cables contain over 80,000 miles of steel wire.',
    ],
    audioTranscript:
      'Spanning the dramatic entrance to San Francisco Bay is the Golden Gate Bridge, opened in nineteen thirty-seven. Painted in bold International Orange to cut through coastal fog, its twin Art Deco steel towers rise two hundred twenty-seven meters above the Pacific tides.',
    badgeName: 'Pacific Span',
    badgeColor: '#f97316',
    modelType: 'goldengate',
    callouts: [
      { label: 'Art Deco Towers', detail: 'Stepped steel pylons towering 227 m above water', offset: [-0.7, 1.5, 0.3] },
      { label: 'Suspension Cables', detail: 'Sweeping catenary curves supporting the 1.28 km main span', offset: [0, 0.9, 0.4] },
    ],
  },
  {
    id: 'space-needle',
    name: 'Space Needle',
    countryId: '840',
    countryName: 'United States',
    countryFlag: '🇺🇸',
    city: 'Seattle',
    region: 'Washington',
    lat: 47.6205,
    lon: -122.3493,
    yearBuilt: '1962',
    height: '184 m',
    architecturalStyle: 'Googie Futurism',
    unesco: false,
    category: 'Tower',
    summary:
      'Built for the 1962 World’s Fair on the theme “Age of Space,” Seattle’s futuristic saucer-topped observation tower overlooks Puget Sound and Mount Rainier.',
    facts: [
      'Features the world’s first rotating glass floor in its observation deck.',
      'Engineered to withstand winds up to 320 km/h and major earthquakes.',
    ],
    audioTranscript:
      'Dominating Seattle’s skyline is the Space Needle, created for the nineteen sixty-two World’s Fair. Its hourglass steel tripod supports a futuristic flying-saucer observation deck with sweeping views of Mount Rainier and Puget Sound.',
    badgeName: 'Space Age Voyager',
    badgeColor: '#60a5fa',
    modelType: 'spaceneedle',
    callouts: [
      { label: 'Skyline Saucer', detail: 'Revolving glass deck at 159 m elevation', offset: [0.6, 1.55, 0.3] },
      { label: 'Tripod Core', detail: 'Slender curved steel legs anchored deep underground', offset: [0, 0.65, 0.4] },
    ],
  },

  // EGYPT
  {
    id: 'great-pyramid-giza',
    name: 'Great Pyramid of Giza',
    countryId: '818',
    countryName: 'Egypt',
    countryFlag: '🇪🇬',
    city: 'Giza',
    region: 'Cairo & Giza',
    lat: 29.9792,
    lon: 31.1342,
    yearBuilt: '2560 BC',
    height: '138.5 m',
    architecturalStyle: 'Ancient Egyptian Monumental',
    unesco: true,
    category: 'Ancient Wonder',
    summary:
      'The oldest of the Seven Wonders of the Ancient World and the only one still standing, Pharaoh Khufu’s limestone pyramid held the world’s height record for 3,800 years.',
    facts: [
      'Constructed from roughly 2.3 million limestone and granite blocks.',
      'Aligned to true north within three-sixtieths of a single degree.',
    ],
    audioTranscript:
      'You are viewing the Great Pyramid of Giza, built around twenty-five sixty B.C. for Pharaoh Khufu. Composed of over two million monumental limestone blocks, it is the oldest and sole surviving wonder of the ancient world.',
    badgeName: 'Pharaoh’s Architect',
    badgeColor: '#f59e0b',
    modelType: 'pyramid',
    callouts: [
      { label: 'Stepped Limestone Core', detail: 'Originally sheathed in gleaming white Tura limestone', offset: [0.5, 1.1, 0.5] },
      { label: 'Companion Pyramids', detail: 'Flanked by Khafre and Menkaure across the plateau', offset: [-0.9, 0.5, 0.8] },
    ],
  },
  {
    id: 'great-sphinx',
    name: 'Great Sphinx of Giza',
    countryId: '818',
    countryName: 'Egypt',
    countryFlag: '🇪🇬',
    city: 'Giza',
    region: 'Cairo & Giza',
    lat: 29.9753,
    lon: 31.1376,
    yearBuilt: '2500 BC',
    height: '20 m',
    architecturalStyle: 'Monolithic Limestone Sculpture',
    unesco: true,
    category: 'Ancient Wonder',
    summary:
      'Carved directly from a single ridge of Giza bedrock, this mythical guardian combines a recumbent lion’s body with the royal headdress of Pharaoh Khafre.',
    facts: [
      'Measures 73 meters from paw to tail.',
      'Faces directly due east toward the rising sun.',
    ],
    audioTranscript:
      'Guarding the Giza plateau sits the Great Sphinx, sculpted from a single mass of natural limestone bedrock over four thousand five hundred years ago. With the body of a crouching lion and the visage of a pharaoh, it gazes eternally toward the rising sun.',
    badgeName: 'Riddle Keeper',
    badgeColor: '#d97706',
    modelType: 'sphinx',
    callouts: [
      { label: 'Royal Nemes Crown', detail: 'Carved directly into living limestone bedrock', offset: [0.4, 1.15, 0.5] },
      { label: 'Guardian Paws', detail: 'Extend 15 meters forward framing the Dream Stele', offset: [0, 0.35, 1.1] },
    ],
  },

  // JAPAN
  {
    id: 'tokyo-tower',
    name: 'Tokyo Tower',
    countryId: '392',
    countryName: 'Japan',
    countryFlag: '🇯🇵',
    city: 'Tokyo',
    region: 'Tokyo',
    lat: 35.6586,
    lon: 139.7454,
    yearBuilt: '1958',
    height: '332.9 m',
    architecturalStyle: 'Lattice Communications Tower',
    unesco: false,
    category: 'Tower',
    summary:
      'A glowing symbol of Japan’s post-war rebirth, Tokyo Tower rises in crisp International Orange and white steel above Minato Ward.',
    facts: [
      'Inspired by the Eiffel Tower yet 3 meters taller and nearly half the weight.',
      'Repainted by hand every five years using 28,000 liters of paint.',
    ],
    audioTranscript:
      'Welcome to Tokyo Tower in Japan’s bustling capital. Completed in nineteen fifty-eight, its vibrant red-and-white lattice frame soars three hundred thirty-three meters skyward, illuminating the night skyline with seasonal light displays.',
    badgeName: 'Neon Skyline',
    badgeColor: '#ef4444',
    modelType: 'tokyotower',
    callouts: [
      { label: 'Aviation Colors', detail: 'Alternating red-orange and white steel tiers', offset: [0.3, 1.7, 0.3] },
      { label: 'Main Deck', detail: '360-degree panorama toward Mount Fuji', offset: [0.5, 0.95, 0.4] },
    ],
  },
  {
    id: 'fushimi-inari',
    name: 'Fushimi Inari Torii',
    countryId: '392',
    countryName: 'Japan',
    countryFlag: '🇯🇵',
    city: 'Kyoto',
    region: 'Kyoto',
    lat: 34.9671,
    lon: 135.7727,
    yearBuilt: '711 AD',
    height: '12 m',
    architecturalStyle: 'Traditional Shinto Architecture',
    unesco: false,
    category: 'Palace & Temple',
    summary:
      'Winding up wooded Mount Inari in Kyoto, thousands of vermilion torii gates create luminous tunnels dedicated to Inari, the Shinto spirit of prosperity.',
    facts: [
      'Over 10,000 vermilion gates line the 4-kilometer mountain trail.',
      'Vermilion pigment traditionally symbolizes protection against misfortune.',
    ],
    audioTranscript:
      'In the forested hills of Kyoto stands Fushimi Inari Taisha, founded in seven eleven A.D. Thousands of vibrant vermilion torii gates march up Mount Inari in cascading tunnels, each donated in gratitude for good fortune.',
    badgeName: 'Vermilion Path',
    badgeColor: '#f87171',
    modelType: 'torii',
    callouts: [
      { label: 'Curved Kasagi Lintel', detail: 'Distinctive upturned black-and-vermilion roof beam', offset: [0, 1.4, 0.3] },
      { label: 'Senbon Torii', detail: 'Successive gates forming a glowing mountain passage', offset: [0.6, 0.6, 0.7] },
    ],
  },

  // UNITED KINGDOM
  {
    id: 'big-ben',
    name: 'Big Ben (Elizabeth Tower)',
    countryId: '826',
    countryName: 'United Kingdom',
    countryFlag: '🇬🇧',
    city: 'London',
    region: 'England (South)',
    lat: 51.5007,
    lon: -0.1246,
    yearBuilt: '1859',
    height: '96 m',
    architecturalStyle: 'Gothic Revival',
    unesco: true,
    category: 'Tower',
    summary:
      'Rising at the north end of the Palace of Westminster beside the River Thames, Elizabeth Tower houses the world-famous Great Clock and 13.7-ton Great Bell, Big Ben.',
    facts: [
      'Each of the four gilded clock dials measures 7 meters in diameter.',
      'Timekeeping accuracy is fine-tuned by placing antique pennies on its pendulum.',
    ],
    audioTranscript:
      'Beside the River Thames rises Elizabeth Tower, lovingly known worldwide as Big Ben. Completed in eighteen fifty-nine in ornate Gothic Revival stonework, its four glowing clock faces and resonant Westminster chimes have marked British history for generations.',
    badgeName: 'Westminster Timekeeper',
    badgeColor: '#eab308',
    modelType: 'bigben',
    callouts: [
      { label: 'Gilded Spire', detail: 'Cast-iron Gothic roof rising to 96 meters', offset: [0, 2.0, 0] },
      { label: 'Four Opal Clock Dials', detail: '312 pieces of opal glass per illuminated face', offset: [0.45, 1.35, 0.45] },
    ],
  },
  {
    id: 'stonehenge',
    name: 'Stonehenge',
    countryId: '826',
    countryName: 'United Kingdom',
    countryFlag: '🇬🇧',
    city: 'Wiltshire',
    region: 'England (South)',
    lat: 51.1789,
    lon: -1.8262,
    yearBuilt: '2500 BC',
    height: '7 m',
    architecturalStyle: 'Neolithic Megalithic Ring',
    unesco: true,
    category: 'Ancient Wonder',
    summary:
      'A prehistoric ring of colossal sarsen standing stones and Welsh bluestones aligned precisely with the sunrise of the summer solstice on Salisbury Plain.',
    facts: [
      'Some sarsen stones weigh over 25 metric tons and were interlocked with mortise-and-tenon joints.',
      'Bluestones were transported over 225 km from the Preseli Hills in Wales.',
    ],
    audioTranscript:
      'Out on Salisbury Plain stands Stonehenge, erected nearly five thousand years ago. Its colossal ring of sarsen trilithons aligns seamlessly with the midsummer sunrise and midwinter sunset, enduring as one of humanity’s greatest prehistoric mysteries.',
    badgeName: 'Solstice Seeker',
    badgeColor: '#94a3b8',
    modelType: 'stonehenge',
    callouts: [
      { label: 'Sarsen Trilithons', detail: 'Pairs of upright megaliths capped by horizontal lintels', offset: [0.6, 0.9, 0.6] },
      { label: 'Solstice Axis', detail: 'Frames sunrise on the longest day of the year', offset: [0, 0.35, 0] },
    ],
  },

  // CHINA
  {
    id: 'great-wall',
    name: 'Great Wall of China',
    countryId: '156',
    countryName: 'China',
    countryFlag: '🇨🇳',
    city: 'Mutianyu / Beijing',
    region: 'Beijing & Hebei',
    lat: 40.4319,
    lon: 116.5704,
    yearBuilt: '1368–1644 (Ming)',
    height: '8 m (Towers 14 m)',
    architecturalStyle: 'Imperial Fortification',
    unesco: true,
    category: 'Ancient Wonder',
    summary:
      'Winding like a stone dragon across rugged mountain crests north of Beijing, the Great Wall’s battlements and beacon watchtowers span over 21,000 kilometers.',
    facts: [
      'Watchtowers communicated rapidly over vast distances using smoke and fire signals.',
      'Sticky rice mortar helped bind Ming-era granite and brick stones with extraordinary strength.',
    ],
    audioTranscript:
      'Tracing the mountain ridges north of Beijing is the Great Wall of China. Built and connected across dynasties over two millennia, its crenelated ramparts and stone watchtowers form the longest defensive monument ever engineered.',
    badgeName: 'Dragon Ridge Walker',
    badgeColor: '#10b981',
    modelType: 'greatwall',
    callouts: [
      { label: 'Beacon Watchtower', detail: 'Two-story fortress used for lookout and smoke signals', offset: [0, 1.3, 0] },
      { label: 'Stepped Ramparts', detail: 'Follows steep mountain contours with crenellations', offset: [0.9, 0.7, 0.4] },
    ],
  },
  {
    id: 'temple-of-heaven',
    name: 'Temple of Heaven',
    countryId: '156',
    countryName: 'China',
    countryFlag: '🇨🇳',
    city: 'Beijing',
    region: 'Beijing & Hebei',
    lat: 39.8822,
    lon: 116.4066,
    yearBuilt: '1420',
    height: '38 m',
    architecturalStyle: 'Ming Imperial Timber',
    unesco: true,
    category: 'Palace & Temple',
    summary:
      'Crowned by three tiers of deep cobalt-blue glazed roof tiles atop a triple white marble terrace, the Hall of Prayer for Good Harvests was crafted entirely without nails.',
    facts: [
      'Its circular shape symbolizes Heaven while its square outer walls symbolize Earth.',
      'Supported by 28 giant wooden columns representing seasons, months, and hours.',
    ],
    audioTranscript:
      'Here in southern Beijing stands the Temple of Heaven, built in fourteen twenty. Its triple-gabled blue roof symbolizes the sky above, resting on a circular white marble altar assembled entirely from interlocking timber without a single iron nail.',
    badgeName: 'Celestial Harmony',
    badgeColor: '#3b82f6',
    modelType: 'templeheaven',
    callouts: [
      { label: 'Triple Cobalt Roof', detail: 'Deep azure tiles crowned with a golden orb', offset: [0, 1.75, 0] },
      { label: 'Marble Altar Tiers', detail: 'Three concentric balustrades of carved white stone', offset: [0.8, 0.4, 0.8] },
    ],
  },

  // BRAZIL
  {
    id: 'christ-redeemer',
    name: 'Christ the Redeemer',
    countryId: '076',
    countryName: 'Brazil',
    countryFlag: '🇧🇷',
    city: 'Rio de Janeiro',
    region: 'Rio de Janeiro',
    lat: -22.9519,
    lon: -43.2105,
    yearBuilt: '1931',
    height: '38 m',
    architecturalStyle: 'Art Deco Soapstone Sculpture',
    unesco: false,
    category: 'Monument',
    summary:
      'Perched atop the 700-meter granite peak of Mount Corcovado, this Art Deco statue stretches 28 meters from fingertip to fingertip overlooking Rio de Janeiro and Guanabara Bay.',
    facts: [
      'Clad in six million tiny triangular soapstone tiles resistant to weather and lightning.',
      'Voted one of the New Seven Wonders of the World.',
    ],
    audioTranscript:
      'High above Rio de Janeiro on Mount Corcovado stands Christ the Redeemer, completed in nineteen thirty-one. Clad in millions of pale soapstone tiles, its outstretched Art Deco arms embrace the coastline and lush Tijuca rainforest below.',
    badgeName: 'Corcovado Vista',
    badgeColor: '#34d399',
    modelType: 'christ',
    callouts: [
      { label: '28 m Arm Span', detail: 'Reinforced concrete frame sheathed in soapstone mosaic', offset: [0.9, 1.45, 0.2] },
      { label: 'Corcovado Peak', detail: 'Granite summit overlooking Sugarloaf and Copacabana', offset: [0, 0.35, 0.6] },
    ],
  },

  // AUSTRALIA
  {
    id: 'sydney-opera-house',
    name: 'Sydney Opera House',
    countryId: '036',
    countryName: 'Australia',
    countryFlag: '🇦🇺',
    city: 'Sydney',
    region: 'New South Wales',
    lat: -33.8568,
    lon: 151.2153,
    yearBuilt: '1973',
    height: '65 m',
    architecturalStyle: 'Expressionist Modernism',
    unesco: true,
    category: 'Modern Icon',
    summary:
      'Jørn Utzon’s soaring white ceramic-tiled sails rise above Bennelong Point in Sydney Harbour, making it one of the most distinctive performing arts centers of the 20th century.',
    facts: [
      'Covered in over one million self-cleaning Swedish ceramic tiles.',
      'Every sail roof is carved from the geometry of a single imaginary sphere.',
    ],
    audioTranscript:
      'Anchored on Bennelong Point in Sydney Harbour is the Sydney Opera House, opened in nineteen seventy-three. Designed by Danish architect Jørn Utzon, its billowing white concrete shells gleam with over a million glazed tiles like tall ships catching the harbor breeze.',
    badgeName: 'Harbor Virtuoso',
    badgeColor: '#38bdf8',
    modelType: 'operahouse',
    callouts: [
      { label: 'Billowing Vault Shells', detail: 'Precast concrete ribs tiled in glossy white & cream', offset: [0.4, 1.25, 0.4] },
      { label: 'Harbour Podium', detail: 'Monumental granite steps meeting Sydney Cove', offset: [-0.8, 0.3, 0.8] },
    ],
  },

  // GREECE
  {
    id: 'parthenon',
    name: 'The Parthenon',
    countryId: '300',
    countryName: 'Greece',
    countryFlag: '🇬🇷',
    city: 'Athens',
    region: 'Attica',
    lat: 37.9715,
    lon: 23.7267,
    yearBuilt: '438 BC',
    height: '13.7 m',
    architecturalStyle: 'Classical Greek Doric',
    unesco: true,
    category: 'Ancient Wonder',
    summary:
      'Crowning the rocky Acropolis of Athens, the Pentelic marble temple dedicated to Athena embodies the pinnacle of classical Greek geometry and optical refinement.',
    facts: [
      'Contains almost no true straight lines—its stylobate and columns subtly curve to look optically perfect.',
      'Framed by 46 fluted outer Doric columns.',
    ],
    audioTranscript:
      'Crowning the Acropolis above Athens stands the Parthenon, completed in four thirty-eight B.C. Crafted from warm Pentelic marble in honor of Athena, its harmonious Doric colonnade uses subtle optical curves to appear impeccably straight to the human eye.',
    badgeName: 'Acropolis Scholar',
    badgeColor: '#60a5fa',
    modelType: 'parthenon',
    callouts: [
      { label: 'Triangular Pediment', detail: 'Crowned with classical marble frieze reliefs', offset: [0, 1.25, 0.7] },
      { label: 'Doric Colonnade', detail: '46 fluted marble columns with subtle entasis taper', offset: [0.85, 0.65, 0.6] },
    ],
  },

  // PERU
  {
    id: 'machu-picchu',
    name: 'Machu Picchu',
    countryId: '604',
    countryName: 'Peru',
    countryFlag: '🇵🇪',
    city: 'Cusco Region',
    region: 'Cusco',
    lat: -13.1631,
    lon: -72.545,
    yearBuilt: '1450 AD',
    height: '2,430 m elev.',
    architecturalStyle: 'Inca Ashlar Terracing',
    unesco: true,
    category: 'Ancient Wonder',
    summary:
      'High on an emerald Andean saddle above the Urubamba River sits this 15th-century Inca citadel of dry-stone temples, agricultural terraces, and astronomical shrines.',
    facts: [
      'Polished granite walls fit together so tightly without mortar that not even a knife blade slips between them.',
      'Stepped stone terraces prevent landslides and channel Andean rain.',
    ],
    audioTranscript:
      'Nestled high in Peru’s cloud forest lies Machu Picchu, built by the Inca Empire around fourteen fifty. Its dry-stone temples and stepped green terraces cling dramatically to an Andean ridge framed by the jagged peak of Huayna Picchu.',
    badgeName: 'Andean Citadel',
    badgeColor: '#22c55e',
    modelType: 'machupicchu',
    callouts: [
      { label: 'Huayna Picchu Peak', detail: 'Iconic emerald spire rising behind the citadel', offset: [-0.6, 1.45, -0.5] },
      { label: 'Inca Stone Terraces', detail: 'Multi-tiered agricultural steps with built-in drainage', offset: [0.6, 0.55, 0.7] },
    ],
  },

  // MEXICO
  {
    id: 'chichen-itza',
    name: 'Chichen Itza (El Castillo)',
    countryId: '484',
    countryName: 'Mexico',
    countryFlag: '🇲🇽',
    city: 'Yucatán',
    region: 'Yucatán',
    lat: 20.6843,
    lon: -88.5678,
    yearBuilt: '900 AD',
    height: '30 m',
    architecturalStyle: 'Maya Step Pyramid',
    unesco: true,
    category: 'Ancient Wonder',
    summary:
      'Also known as the Temple of Kukulcán, this nine-tiered Maya step pyramid acts as a monumental stone calendar aligned to equinox shadows.',
    facts: [
      'Four staircases of 91 steps plus the top temple platform total exactly 365 steps—one for each day of the year.',
      'During equinox sunsets, shadows cast a rippling feathered serpent down the northern balustrade.',
    ],
    audioTranscript:
      'Rising from the Yucatán jungle is El Castillo at Chichen Itza, built by the Maya civilization around nine hundred A.D. Its nine terraced levels and three hundred sixty-five total steps align with the sun so that every equinox casts the shadow of a descending serpent.',
    badgeName: 'Equinox Astronomer',
    badgeColor: '#84cc16',
    modelType: 'chichenitza',
    callouts: [
      { label: 'Kukulcán Sanctuary', detail: 'Summit temple crowning the 365th calendar step', offset: [0, 1.45, 0] },
      { label: 'Equinox Stairways', detail: 'Four steep staircases oriented to cardinal points', offset: [0.6, 0.7, 0.8] },
    ],
  },

  // GERMANY
  {
    id: 'brandenburg-gate',
    name: 'Brandenburg Gate',
    countryId: '276',
    countryName: 'Germany',
    countryFlag: '🇩🇪',
    city: 'Berlin',
    region: 'Berlin & Brandenburg',
    lat: 52.5163,
    lon: 13.3777,
    yearBuilt: '1791',
    height: '26 m',
    architecturalStyle: 'Neoclassical Propylaeum',
    unesco: false,
    category: 'Bridge & Gate',
    summary:
      'Berlin’s sandstone neoclassical monument, topped by the bronze Quadriga chariot of Victoria, evolved from a royal city gate into Europe’s celebrated emblem of unity.',
    facts: [
      'Inspired by the gateway to the Acropolis in Athens.',
      'Features twelve Doric columns creating five grand passageways.',
    ],
    audioTranscript:
      'At the heart of Berlin stands the Brandenburg Gate, completed in seventeen ninety-one. Crowned by a bronze four-horse chariot, its twelve sandstone Doric columns have witnessed centuries of history and today stand as an enduring symbol of unity and peace.',
    badgeName: 'Unity Archway',
    badgeColor: '#fbbf24',
    modelType: 'brandenburg',
    callouts: [
      { label: 'Bronze Quadriga', detail: 'Four-horse chariot sculpture driven by Victoria', offset: [0, 1.45, 0] },
      { label: 'Twelve Doric Columns', detail: 'Form five monumental classical passageways', offset: [0.8, 0.65, 0.4] },
    ],
  },

  // SPAIN
  {
    id: 'sagrada-familia',
    name: 'Sagrada Família',
    countryId: '724',
    countryName: 'Spain',
    countryFlag: '🇪🇸',
    city: 'Barcelona',
    region: 'Catalonia',
    lat: 41.4036,
    lon: 2.1744,
    yearBuilt: '1882–Present',
    height: '172.5 m',
    architecturalStyle: 'Catalan Modernisme',
    unesco: true,
    category: 'Palace & Temple',
    summary:
      'Antoni Gaudí’s extraordinary basilica fuses Gothic verticality with organic forms inspired by nature, soaring spires, and kaleidoscope stained glass.',
    facts: [
      'Has been under continuous craftsmanship for more than 140 years.',
      'Interior columns branch upward like a sunlit stone forest canopy.',
    ],
    audioTranscript:
      'Welcome to Barcelona’s Sagrada Família, the lifelong masterpiece of Catalan architect Antoni Gaudí begun in eighteen eighty-two. Its sculpted honeycomb spires and organic branching columns turn stone and stained glass into a living forest of light.',
    badgeName: 'Gaudí Dreamer',
    badgeColor: '#fb7185',
    modelType: 'sagrada',
    callouts: [
      { label: 'Pinnacle Spires', detail: 'Crowned with colorful Venetian mosaic finials', offset: [0.3, 2.0, 0.3] },
      { label: 'Nativity Facade', detail: 'Intricately carved organic stonework celebrating nature', offset: [0, 0.85, 0.7] },
    ],
  },

  // UAE
  {
    id: 'burj-khalifa',
    name: 'Burj Khalifa',
    countryId: '784',
    countryName: 'United Arab Emirates',
    countryFlag: '🇦🇪',
    city: 'Dubai',
    region: 'Dubai',
    lat: 25.1972,
    lon: 55.2744,
    yearBuilt: '2010',
    height: '828 m',
    architecturalStyle: 'Neo-Futurist Supertall',
    unesco: false,
    category: 'Modern Icon',
    summary:
      'Piercing the desert sky above Downtown Dubai at 828 meters, the world’s tallest skyscraper spirals skyward in stepped setbacks inspired by the desert spider lily.',
    facts: [
      'Contains 163 habitable floors and the world’s highest outdoor observation deck.',
      'Its Y-shaped footprint breaks up fierce high-altitude desert winds.',
    ],
    audioTranscript:
      'Soaring eight hundred twenty-eight meters into the Dubai sky is the Burj Khalifa, the tallest structure ever created by humanity. Inspired by the geometry of the Hymenocallis desert flower, its silver-glass tiers spiral cleanly into a needle-thin spire.',
    badgeName: 'Cloud Piercer',
    badgeColor: '#38bdf8',
    modelType: 'burj',
    callouts: [
      { label: '828 m Spire', detail: 'Visible from nearly 95 kilometers across the desert', offset: [0, 2.35, 0] },
      { label: 'Spiraling Setbacks', detail: '27 stepped tiers confuse wind vortices', offset: [0.45, 1.1, 0.45] },
    ],
  },

  // RUSSIA
  {
    id: 'st-basils',
    name: 'Saint Basil’s Cathedral',
    countryId: '643',
    countryName: 'Russia',
    countryFlag: '🇷🇺',
    city: 'Moscow',
    region: 'Moscow & Central',
    lat: 55.7525,
    lon: 37.6231,
    yearBuilt: '1561',
    height: '47.5 m',
    architecturalStyle: 'Russian Tent-Roof & Onion Domes',
    unesco: true,
    category: 'Palace & Temple',
    summary:
      'Rising like a multicolored flame at the southern end of Moscow’s Red Square, Saint Basil’s unites nine vibrant chapels topped by swirled, striped, and faceted onion domes.',
    facts: [
      'Originally painted white and gold; its iconic candy-bright colors were added in the 17th century.',
      'Shaped to evoke the silhouette of a rising bonfire flame.',
    ],
    audioTranscript:
      'At the edge of Moscow’s Red Square gleams Saint Basil’s Cathedral, completed in fifteen sixty-one. Its cluster of nine richly patterned onion domes bursts with turquoise, crimson, gold, and emerald geometry unlike any other landmark on Earth.',
    badgeName: 'Kaleidoscope Dome',
    badgeColor: '#a855f7',
    modelType: 'stbasil',
    callouts: [
      { label: 'Central Tent Spire', detail: 'Golden pinnacle rising 47.5 m above Red Square', offset: [0, 1.85, 0] },
      { label: 'Polychrome Onion Domes', detail: 'Swirled and striped domes crowning eight side chapels', offset: [0.75, 1.1, 0.6] },
    ],
  },

  // TURKEY
  {
    id: 'hagia-sophia',
    name: 'Hagia Sophia',
    countryId: '792',
    countryName: 'Turkey',
    countryFlag: '🇹🇷',
    city: 'Istanbul',
    region: 'Istanbul & Marmara',
    lat: 41.0086,
    lon: 28.9802,
    yearBuilt: '537 AD',
    height: '55.6 m',
    architecturalStyle: 'Byzantine & Ottoman',
    unesco: true,
    category: 'Palace & Temple',
    summary:
      'A breathtaking bridge between continents and millennia, Istanbul’s Hagia Sophia revolutionized architecture with its colossal pendentive dome floating on a ring of 40 windows.',
    facts: [
      'Its massive central dome spans over 31 meters in diameter.',
      'Flanked by four slender Ottoman minarets added in later centuries.',
    ],
    audioTranscript:
      'Straddling Europe and Asia in Istanbul stands Hagia Sophia, completed in five thirty-seven A.D. Its revolutionary central dome appears suspended from heaven on a crown of forty sunlit windows, flanked by four towering minarets.',
    badgeName: 'Bosphorus Bridge',
    badgeColor: '#f97316',
    modelType: 'hagiasophia',
    callouts: [
      { label: 'Pendentive Dome', detail: '31 m span ringed by 40 glowing clerestory windows', offset: [0, 1.5, 0] },
      { label: 'Four Slender Minarets', detail: 'Frame the terracotta Byzantine basilica silhouette', offset: [1.0, 1.35, 0.9] },
    ],
  },

  // CAMBODIA
  {
    id: 'angkor-wat',
    name: 'Angkor Wat',
    countryId: '116',
    countryName: 'Cambodia',
    countryFlag: '🇰🇭',
    city: 'Siem Reap',
    region: 'Siem Reap',
    lat: 13.4125,
    lon: 103.867,
    yearBuilt: '1150 AD',
    height: '65 m',
    architecturalStyle: 'Classical Khmer Temple-Mountain',
    unesco: true,
    category: 'Palace & Temple',
    summary:
      'Surrounded by a vast mirror-like moat in the Cambodian jungle, Angkor Wat is the largest religious monument in the world, crowned by five lotus-bud sandstone towers.',
    facts: [
      'Designed as a microcosm of Mount Meru, home of the gods in Hindu and Buddhist cosmology.',
      'Features nearly 800 meters of continuous narrative bas-relief carvings.',
    ],
    audioTranscript:
      'Emerging from the emerald jungles of Siem Reap is Angkor Wat, built in the twelfth century by the Khmer Empire. Its five lotus-bud sandstone towers mirror perfectly in the surrounding moat, representing the sacred peaks of Mount Meru.',
    badgeName: 'Lotus Temple',
    badgeColor: '#eab308',
    modelType: 'angkorwat',
    callouts: [
      { label: 'Five Lotus Prangs', detail: 'Quincunx tower arrangement symbolizing Mount Meru', offset: [0, 1.6, 0] },
      { label: 'Galleries & Moat', detail: 'Concentric sandstone courtyards ringed by water', offset: [0.9, 0.45, 0.9] },
    ],
  },

  // JORDAN
  {
    id: 'petra-treasury',
    name: 'Petra (Al-Khazneh)',
    countryId: '400',
    countryName: 'Jordan',
    countryFlag: '🇯🇴',
    city: 'Ma’an',
    region: 'Ma’an (Petra)',
    lat: 30.3285,
    lon: 35.4444,
    yearBuilt: '1st Century AD',
    height: '39.5 m',
    architecturalStyle: 'Nabataean Rock-Cut Classical',
    unesco: true,
    category: 'Ancient Wonder',
    summary:
      'Revealed dramatically at the end of the narrow Siq canyon, the Rose City’s Treasury was carved straight downward into glowing rose-red sandstone cliffs by the Nabataeans.',
    facts: [
      'Entirely sculpted top-to-bottom from living desert sandstone rock.',
      'Ingenious Nabataean conduits and cisterns sustained an oasis metropolis in the desert.',
    ],
    audioTranscript:
      'Emerging from Jordan’s winding Siq canyon is Al-Khazneh, the Treasury of Petra. Carved directly into rose-pink desert cliffs in the first century A.D. by the Nabataeans, its Hellenistic columns and central urn glow warmly in the desert light.',
    badgeName: 'Rose City Trailblazer',
    badgeColor: '#fb7185',
    modelType: 'petra',
    callouts: [
      { label: 'Rose-Red Cliff Facade', detail: 'Hand-carved top-to-bottom into living sandstone', offset: [0, 1.5, 0.5] },
      { label: 'Corinthian Portico', detail: 'Six monumental pillars framing the shadow doorway', offset: [0.6, 0.6, 0.6] },
    ],
  },

  // CANADA
  {
    id: 'cn-tower',
    name: 'CN Tower',
    countryId: '124',
    countryName: 'Canada',
    countryFlag: '🇨🇦',
    city: 'Toronto',
    region: 'Ontario',
    lat: 43.6426,
    lon: -79.3871,
    yearBuilt: '1976',
    height: '553.3 m',
    architecturalStyle: 'Modernist Concrete Spire',
    unesco: false,
    category: 'Tower',
    summary:
      'Rising cleanly beside Lake Ontario, Toronto’s iconic concrete communications and observation tower was the world’s tallest freestanding structure for 32 years.',
    facts: [
      'Home to EdgeWalk, the world’s highest hands-free full-circle walk on a ledge.',
      'Illuminated nightly by a programmable LED light show visible across the lake.',
    ],
    audioTranscript:
      'Towering above Toronto and Lake Ontario is the CN Tower, opened in nineteen seventy-six. Rising five hundred fifty-three meters with its signature ring-shaped SkyPod, it remains one of the defining marvels of modern engineering.',
    badgeName: 'Northern Spire',
    badgeColor: '#ef4444',
    modelType: 'cntower',
    callouts: [
      { label: 'SkyPod & Main Pod', detail: 'Observation deck with glass floor at 342 meters', offset: [0.45, 1.55, 0.3] },
      { label: 'Y-Shaped Shaft', detail: 'Poured continuously in concrete 24 hours a day', offset: [0, 0.7, 0.4] },
    ],
  },

  // SOUTH KOREA
  {
    id: 'n-seoul-tower',
    name: 'N Seoul Tower',
    countryId: '410',
    countryName: 'South Korea',
    countryFlag: '🇰🇷',
    city: 'Seoul',
    region: 'Seoul & Gyeonggi',
    lat: 37.5512,
    lon: 126.9882,
    yearBuilt: '1975',
    height: '236.7 m',
    architecturalStyle: 'Mid-Century Observation Tower',
    unesco: false,
    category: 'Tower',
    summary:
      'Crowning wooded Namsan Mountain in the very center of Seoul, this luminous observation spire glows in colors that signal air quality and celebrates Korean culture.',
    facts: [
      'Stands at 479.7 m above sea level atop Namsan Peak.',
      'Surrounded by terraces covered in tens of thousands of colorful Love Locks.',
    ],
    audioTranscript:
      'Perched atop forested Namsan Mountain is N Seoul Tower, opened in nineteen seventy-five. Serving as Seoul’s beloved skyline beacon, its lantern-like observation deck glows each night in shifting colors visible across the Han River.',
    badgeName: 'Namsan Star',
    badgeColor: '#818cf8',
    modelType: 'nseoul',
    callouts: [
      { label: 'Luminous Lantern Deck', detail: 'Color-coded LED lighting visible across Seoul', offset: [0.4, 1.45, 0.3] },
      { label: 'Namsan Mountain Base', detail: 'Forested peak linked by scenic cable car', offset: [0, 0.35, 0.6] },
    ],
  },
];

export const MONUMENTS: MonumentData[] = [
  ...CORE_MONUMENTS,
  ...INDIA_STATE_MONUMENTS,
  ...TOP_FIVE_MONUMENTS,
  ...NEXT_FIVE_MONUMENTS,
  ...TEN_MORE_MONUMENTS,
  ...TEN_MORE_BATCH2_MONUMENTS,
  ...TEN_MORE_BATCH3_MONUMENTS,
  ...EUROPE_TWELVE_MONUMENTS,
  ...ASIA_MIDDLE_EAST_MONUMENTS,
  ...AMERICAS_NINE_MONUMENTS,
  ...AFRICA_OCEANIA_MONUMENTS,
  ...EXPAND_EUROPE_MONUMENTS,
  ...EXPAND_ASIA_ME_MONUMENTS,
  ...EXPAND_AMERICAS_MONUMENTS,
  ...EXPAND_AFRICA_OCEANIA_MONUMENTS,
  ...CENTURY_PART1_MONUMENTS,
  ...CENTURY_PART2_MONUMENTS,
  ...GLOBAL_FRONTIER_PART1_MONUMENTS,
  ...GLOBAL_FRONTIER_PART2_MONUMENTS,
  ...BOUTIQUE_PART1_MONUMENTS,
  ...BOUTIQUE_PART2_MONUMENTS,
  ...WORLD_COMPLETE_PART1_MONUMENTS,
  ...WORLD_COMPLETE_PART2_MONUMENTS,
  ...WORLD_COMPLETE_PART3_MONUMENTS,
  ...EARTH_COMPLETE_PART1_MONUMENTS,
  ...EARTH_COMPLETE_PART2_MONUMENTS,
  ...EARTH_COMPLETE_PART3_MONUMENTS,
  ...EARTH_COMPLETE_PART4_MONUMENTS,
  ...EARTH_COMPLETE_PART5_MONUMENTS,
  ...FINAL_ATLAS_PART1_MONUMENTS,
  ...FINAL_ATLAS_PART2_MONUMENTS,
  ...FINAL_ATLAS_PART3_MONUMENTS,
  ...DEEP_STEP1_USA_CHINA_MONUMENTS,
  ...DEEP_STEP1_EU_JAPAN_MONUMENTS,
  ...DEEP_STEP2_EUROPE_MONUMENTS,
  ...DEEP_STEP2_TR_MX_BR_MONUMENTS,
  ...DEEP_STEP2_AU_CA_MONUMENTS,
  ...DEEP_STEP3_RU_TH_MONUMENTS,
  ...DEEP_STEP3_ID_VN_KR_MONUMENTS,
  ...DEEP_STEP3_EG_GR_ZA_MONUMENTS,
  ...DEEP_STEP3_AR_PE_MONUMENTS,
  ...DEEP_STEP4_NORDIC_ALPS_MONUMENTS,
  ...DEEP_STEP4_EURO_HEART_MONUMENTS,
  ...DEEP_STEP4_MENA_AFRICA_MONUMENTS,
  ...DEEP_STEP4_NZ_SA_MONUMENTS,
  ...DEEP_STEP5_MENA_SOUTH_ASIA_MONUMENTS,
  ...DEEP_STEP5_SE_ASIA_MONUMENTS,
  ...DEEP_STEP5_EUROPE_MONUMENTS,
  ...DEEP_STEP5_AFRICA_MONUMENTS,
  ...DEEP_STEP6_EUROPE_MONUMENTS,
  ...DEEP_STEP6_AMERICAS_MONUMENTS,
  ...DEEP_STEP6_SILK_ROAD_ASIA_MONUMENTS,
  ...DEEP_STEP6_STEPPE_PERSIA_MONUMENTS,
  ...DEEP_STEP7_EAST_EU_MONUMENTS,
  ...DEEP_STEP7_BALKANS_BALTICS_MONUMENTS,
  ...DEEP_STEP7_BALTIC_CAUCASUS_MONUMENTS,
  ...DEEP_STEP7_ASIA_MAGHREB_MONUMENTS,
  ...DEEP_STEP8_CARIB_CENTAM_MONUMENTS,
  ...DEEP_STEP8_SA_SOUTHAF_MONUMENTS,
  ...DEEP_STEP8_EAST_WEST_AF_MONUMENTS,
  ...DEEP_STEP8_WESTAF_ASIA_MONUMENTS,
  ...DEEP_STEP9_ASIA_GULF_MONUMENTS,
  ...DEEP_STEP9_MED_BALKANS_MONUMENTS,
  ...DEEP_STEP9_LEVANT_STANS_MONUMENTS,
  ...DEEP_STEP9_ASIA_SAHARA_MONUMENTS,
  ...DEEP_STEP10_CENTAM_MONUMENTS,
  ...DEEP_STEP10_SA_CARIB_MONUMENTS,
  ...DEEP_STEP10_ISLANDS_MONUMENTS,
  ...DEEP_STEP10_POLAR_AFRICA_MONUMENTS,
  ...DEEP_STEP11_ASIA_GULF_MONUMENTS,
  ...DEEP_STEP11_EU_NORDIC_MONUMENTS,
  ...DEEP_STEP11_AFRICA_ARABIA_MONUMENTS,
  ...DEEP_STEP11_MOLDOVA_CARIB_MONUMENTS,
  ...DEEP_STEP12_EURO_MICRO_MONUMENTS,
  ...DEEP_STEP12_SAHARA_WEST_AF_MONUMENTS,
  ...DEEP_STEP12_AF_ASIA_MONUMENTS,
  ...DEEP_STEP12_ISLANDS_MONUMENTS,
  ...DEEP_STEP13_SOUTH_CARIB_MONUMENTS,
  ...DEEP_STEP13_ANTILLES_MONUMENTS,
  ...DEEP_STEP13_ATLANTIC_ISLES_MONUMENTS,
  ...DEEP_STEP13_AF_PACIFIC_MONUMENTS,
  ...DEEP_STEP14_GULF_GUINEA_MONUMENTS,
  ...DEEP_STEP14_WEST_CENTRAL_AF_MONUMENTS,
  ...DEEP_STEP14_EAST_AF_LEVANT_MONUMENTS,
  ...DEEP_STEP14_ASIA_PACIFIC_NORDIC_MONUMENTS,
  ...DEEP_STEP15_WEST_AF_MONUMENTS,
  ...DEEP_STEP15_AF_TIMOR_MONUMENTS,
  ...DEEP_STEP15_PACIFIC_MONUMENTS,
  ...DEEP_STEP15_NAURU_CROWN_MONUMENTS,
  ...DEEP_STEP16_CARIB_A1_MONUMENTS,
  ...DEEP_STEP16_CARIB_A2_MONUMENTS,
  ...DEEP_STEP16_PACIFIC_A1_MONUMENTS,
  ...DEEP_STEP16_PACIFIC_ATL_MONUMENTS,
  ...DEEP_STEP16_SUB_ANTARCTIC_MONUMENTS,
];

export const MONUMENTS_BY_ID: Record<string, MonumentData> = Object.fromEntries(
  MONUMENTS.map((m) => [m.id, m])
);

export function getMonumentsForCountry(countryId: string): MonumentData[] {
  return MONUMENTS.filter((m) => m.countryId === countryId);
}
