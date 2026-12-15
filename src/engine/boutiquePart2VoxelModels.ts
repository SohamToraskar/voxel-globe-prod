import type { VoxelBuilder } from './voxelModels';

// Custom handcrafted 3D voxel builders for Boutique Part 2 (49 models):
// Vatican City, North Macedonia, Faroe Islands, Honduras, Nicaragua, Bahrain, Kuwait
export function buildBoutiquePart2VoxelModel(modelType: string, b: VoxelBuilder): boolean {
  switch (modelType) {
    // ==========================================
    // VATICAN CITY (7)
    // ==========================================
    case 'stpetersbasilica': {
      // Elliptical travertine St. Peter's Square & Bernini colonnades
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6d3d1);
      b.box(0, 0.6, 2.8, 9.6, 0.16, 4.8, 0xe7e5e4);
      // Curved-style Bernini colonnade arms embracing the piazza
      for (const sx of [-4.8, 4.8]) {
        b.box(sx, 0.75, 2.4, 1.1, 1.8, 4.8, 0xf5f0e6);
        b.box(sx * 0.78, 0.75, 4.9, 2.4, 1.8, 0.9, 0xf5f0e6);
      }
      // Central piazza obelisk miniature
      b.box(0, 0.75, 2.8, 0.55, 2.6, 0.55, 0xc2410c);
      // Maderno baroque travertine facade & wide steps
      b.box(0, 0.6, -1.6, 9.2, 0.6, 5.4, 0xe7e0d3);
      b.box(0, 1.2, -2.0, 8.6, 3.6, 4.4, 0xf5efe6);
      // Facade columns & pediment
      for (const cx of [-3.4, -2.2, -1.0, 1.0, 2.2, 3.4]) {
        b.box(cx, 1.2, 0.35, 0.45, 3.4, 0.45, 0xe7dcc8);
      }
      b.box(0, 4.8, 0.1, 4.8, 0.9, 0.7, 0xfaf5eb);
      // Michelangelo's iconic ribbed dome on tall drum with lantern & cross!
      b.box(0, 4.8, -2.4, 4.6, 1.9, 4.6, 0xe7e0d3);
      b.box(0, 6.7, -2.4, 4.1, 1.6, 4.1, 0x94a3b8);
      b.box(0, 8.3, -2.4, 3.0, 1.2, 3.0, 0x64748b);
      b.box(0, 9.5, -2.4, 1.4, 1.1, 1.4, 0xf8fafc);
      b.box(0, 10.6, -2.4, 0.35, 1.1, 0.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Flanking minor domes
      b.box(-3.1, 4.8, -2.4, 1.6, 1.6, 1.6, 0x94a3b8);
      b.box(3.1, 4.8, -2.4, 1.6, 1.6, 1.6, 0x94a3b8);
      return true;
    }

    case 'sistinechapel': {
      // Renaissance terracotta brick chapel cut-away showing Michelangelo's glowing ceiling!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6cfc2);
      // Outer ochre-brick chapel walls with arched windows
      b.box(0, 0.6, -3.2, 10.2, 5.2, 0.9, 0xb45309); // altar wall (Last Judgment!)
      b.box(-4.8, 0.6, 0, 0.9, 5.2, 7.2, 0xc26d3a);
      b.box(4.8, 0.6, 0, 0.9, 5.2, 7.2, 0xc26d3a);
      // Cosmatesque marble inlaid floor
      b.box(0, 0.6, 0.2, 8.8, 0.25, 6.4, 0xf5f5f4);
      b.box(0, 0.85, 0.2, 5.2, 0.1, 3.8, 0x991b1b);
      b.box(0, 0.95, 0.2, 3.4, 0.08, 2.2, 0x15803d);
      // Last Judgment blue & gold altar fresco panel
      b.box(0, 1.2, -2.65, 7.6, 4.2, 0.2, 0x1d4ed8, { emissive: 0x2563eb, emissiveIntensity: 0.35 });
      b.box(0, 3.4, -2.52, 2.6, 1.8, 0.18, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Vaulted barrel ceiling with vibrant fresco panels (Creation of Adam centerpiece!)
      b.box(0, 5.8, 0, 10.4, 0.85, 7.6, 0x78350f);
      b.box(0, 6.65, 0, 9.2, 0.9, 6.8, 0x9a3412);
      // Illuminated golden fresco medallions under the vault
      for (const fz of [-1.8, 0.2, 2.2]) {
        b.box(0, 5.65, fz, 5.2, 0.25, 1.4, 0xfde68a, { emissive: 0xf59e0b, emissiveIntensity: 0.35 });
        b.box(-1.2, 5.58, fz, 1.1, 0.2, 0.9, 0x38bdf8);
        b.box(1.2, 5.58, fz, 1.1, 0.2, 0.9, 0xea580c);
      }
      // Famous papal conclave chimney on roof!
      b.box(3.4, 7.55, -1.8, 0.6, 1.6, 0.6, 0x57534e);
      b.box(3.4, 9.25, -1.8, 1.1, 0.9, 1.1, 0xf8fafc, { opacity: 0.85 }); // white smoke!
      return true;
    }

    case 'vaticanobelisk': {
      // Compass rose travertine pavement of St. Peter's Square
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x94a3b8);
      b.box(0, 0.6, 0, 9.2, 0.18, 9.2, 0xe7e5e4);
      // Radiating marble wind-rose spokes
      b.box(0, 0.72, 0, 8.6, 0.08, 0.6, 0xf8fafc);
      b.box(0, 0.72, 0, 0.6, 0.08, 8.6, 0xf8fafc);
      // Stepped baroque marble pedestal & four bronze crouching lions
      b.box(0, 0.8, 0, 4.4, 0.7, 4.4, 0xd6d3d1);
      b.box(0, 1.5, 0, 3.2, 2.0, 3.2, 0xe7e0d3);
      b.corners(1.15, 3.5, 0.7, 0.65, 0.7, 0x92400e); // bronze lions
      // Monolithic rose-red Egyptian granite obelisk shaft (25.5 m)
      b.box(0, 4.15, 0, 1.65, 2.6, 1.65, 0xb91c1c);
      b.box(0, 6.75, 0, 1.35, 2.6, 1.35, 0xc2410c);
      b.box(0, 9.35, 0, 1.05, 2.2, 1.05, 0xd97706);
      b.box(0, 11.55, 0, 0.7, 0.7, 0.7, 0xb45309); // pyramidion
      // Golden bronze cross & Papal star crowning the apex
      b.box(0, 12.25, 0, 0.25, 1.2, 0.25, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      b.box(0, 12.95, 0, 0.85, 0.22, 0.22, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Twin Bernini/Maderno fountains flanking the square
      for (const fx of [-4.4, 4.4]) {
        b.box(fx, 0.8, 0, 2.2, 0.5, 2.2, 0xd6d3d1);
        b.box(fx, 1.3, 0, 1.4, 0.9, 1.4, 0x38bdf8, { opacity: 0.8 });
      }
      return true;
    }

    case 'bramantestair': {
      // Vatican Museums double-helix bronze & travertine spiral staircase!
      b.box(0, 0, 0, 12.6, 0.6, 11.6, 0xd6d3d1);
      // Circular stone rotunda pit
      b.box(0, 0.6, 0, 9.8, 0.5, 9.8, 0xf5f0e6);
      // Coiling double-helix bronze & cream marble spiral steps ascending smoothly
      const turns = 26;
      for (let i = 0; i < turns; i++) {
        const ang = (i / turns) * Math.PI * 4;
        const r = 3.8 - i * 0.055;
        const y = 1.1 + i * 0.34;
        const sx = Math.cos(ang) * r;
        const sz = Math.sin(ang) * r;
        b.box(sx, y, sz, 1.5, 0.36, 1.5, 0xfaf5eb); // travertine tread
        b.box(sx * 0.8, y + 0.36, sz * 0.8, 0.55, 0.7, 0.55, 0x92400e); // sculpted bronze railing
        // Second intertwined helix opposite side
        const sx2 = -sx;
        const sz2 = -sz;
        b.box(sx2, y, sz2, 1.3, 0.34, 1.3, 0xe7dcc8);
        b.box(sx2 * 0.8, y + 0.34, sz2 * 0.8, 0.45, 0.65, 0.45, 0xb45309);
      }
      // Illuminated glass skylight oculus overhead!
      b.box(0, 10.4, 0, 5.6, 0.35, 5.6, 0xbae6fd, { emissive: 0x38bdf8, emissiveIntensity: 0.4, opacity: 0.78 });
      return true;
    }

    case 'vaticangardens': {
      // Manicured Italian Renaissance gardens occupying half of Vatican City!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x15803d);
      // Gravel parterre pathways framing Papal coat-of-arms topiary
      b.box(0, 0.6, 0, 11.4, 0.2, 10.2, 0xe7dcc8);
      for (const qx of [-3.0, 3.0]) {
        for (const qz of [-2.4, 2.4]) {
          b.box(qx, 0.8, qz, 4.2, 0.65, 3.4, 0x16a34a);
          b.box(qx, 1.45, qz, 2.4, 0.35, 1.8, 0xfacc15); // floral parterre blooms
        }
      }
      // Tall Tuscan umbrella pines & cypresses
      for (const [tx, tz] of [[-4.8, -3.8], [4.8, -3.8], [-4.8, 3.6], [4.8, 3.6]]) {
        b.box(tx, 0.8, tz, 0.5, 3.4, 0.5, 0x78350f);
        b.box(tx, 4.2, tz, 2.2, 1.1, 2.2, 0x14532d);
      }
      // Casina Pio IV Renaissance garden pavilion & Fountain of the Eagle
      b.box(0, 0.8, -3.0, 4.6, 2.6, 2.4, 0xfde68a);
      b.box(0, 3.4, -3.0, 4.9, 0.7, 2.7, 0xb45309);
      b.box(0, 0.8, 1.6, 2.4, 0.55, 2.4, 0xd6d3d1);
      b.box(0, 1.35, 1.6, 1.6, 0.9, 1.6, 0x38bdf8, { opacity: 0.82 });
      return true;
    }

    case 'passettogate': {
      // Elevated medieval escape corridor (Passetto di Borgo) linking to Castel Sant'Angelo & Tiber Bridge!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.2, 0x0284c7); // Tiber River
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0xa8a29e); // Stone embankment
      // Fortified Passetto wall corridor running in from Vatican
      b.box(-3.6, 0.65, -2.2, 5.6, 3.0, 1.5, 0xb45309);
      for (let ax = -5.6; ax <= -1.6; ax += 1.3) {
        b.box(ax, 0.65, -2.2, 0.65, 1.6, 1.6, 0x44403c); // arches
      }
      // Cylindrical brick Castel Sant'Angelo drum & golden Archangel statue!
      b.box(2.6, 0.65, -2.0, 5.0, 4.2, 5.0, 0xc26d3a);
      b.box(2.6, 4.85, -2.0, 3.6, 1.6, 3.6, 0xd97706);
      b.box(2.6, 6.45, -2.0, 0.6, 1.6, 0.6, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      // Angel-lined Ponte Sant'Angelo travertine bridge across the Tiber!
      b.box(2.6, 0.6, 2.8, 2.4, 1.1, 5.6, 0xf5f0e6);
      for (const bz of [1.2, 2.8, 4.4]) {
        b.box(1.5, 1.7, bz, 0.35, 0.9, 0.35, 0xf8fafc);
        b.box(3.7, 1.7, bz, 0.35, 0.9, 0.35, 0xf8fafc);
      }
      return true;
    }

    case 'swissguardportone': {
      // Monumental Bronze Door (Portone di Bronzo) of the Apostolic Palace guarded by Swiss Guards!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6d3d1);
      // Travertine colonnade portal wall
      b.box(0, 0.6, -1.6, 10.6, 6.4, 3.2, 0xf5efe6);
      // Giant dark-bronze panelled Portone doorway with papal gilded crests
      b.box(0, 0.8, 0.05, 4.2, 5.0, 0.5, 0x44403c);
      b.box(0, 2.8, 0.35, 3.4, 3.8, 0.16, 0x78350f);
      b.box(0, 5.8, 0.15, 5.2, 1.0, 0.8, 0xe7dcc8);
      // Papal golden coat-of-arms medallion above gate
      b.box(0, 6.3, 0.5, 1.4, 1.2, 0.3, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45 });
      // Twin Pontifical Swiss Guards in vibrant Renaissance blue-gold-red striped uniforms & red plumes!
      for (const gx of [-3.2, 3.2]) {
        b.box(gx, 0.6, 2.2, 0.9, 1.4, 0.8, 0x1d4ed8); // blue breeches
        b.box(gx, 2.0, 2.2, 1.0, 1.3, 0.85, 0xfacc15); // gold stripes
        b.box(gx, 2.3, 2.25, 0.35, 1.1, 0.88, 0xdc2626); // crimson stripe
        b.box(gx, 3.3, 2.2, 0.7, 0.7, 0.7, 0xfed7aa); // face
        b.box(gx, 4.0, 2.2, 0.85, 0.55, 0.85, 0x94a3b8); // steel morion helmet
        b.box(gx, 4.55, 2.2, 0.35, 0.7, 0.9, 0xdc2626); // bright red ostrich plume
        b.box(gx + (gx < 0 ? -0.75 : 0.75), 0.6, 2.2, 0.16, 4.8, 0.16, 0x94a3b8); // halberd!
      }
      return true;
    }

    // ==========================================
    // NORTH MACEDONIA (7)
    // ==========================================
    case 'ohridkaneo': {
      // Crystal-blue Lake Ohrid & dramatic limestone cliff topped by St. John at Kaneo!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7);
      b.box(0, 0.6, 2.2, 11.8, 0.16, 6.2, 0x38bdf8, { opacity: 0.74 });
      // Rocky golden-green cliff promontory jutting into the lake
      b.box(-0.6, 0.6, -1.8, 8.8, 2.8, 6.2, 0x78716c);
      b.box(-0.6, 3.4, -2.0, 7.6, 0.7, 5.4, 0x15803d);
      // Iconic 13th-century Byzantine brick Church of St. John at Kaneo!
      b.box(-0.4, 4.1, -1.8, 4.4, 2.4, 3.8, 0xd6cfc2);
      b.box(-0.4, 6.5, -1.8, 4.7, 0.6, 4.1, 0xb91c1c); // terracotta roof
      // Octagonal Byzantine cupola drum & pyramidal red-tile cap
      b.box(-0.4, 7.1, -1.8, 2.1, 2.2, 2.1, 0xc26d3a);
      b.box(-0.4, 9.3, -1.8, 2.4, 1.0, 2.4, 0x991b1b);
      b.box(-0.4, 10.3, -1.8, 0.22, 0.9, 0.22, 0xfacc15);
      // Wooden Ohrid rowboat gliding below on turquoise water
      b.box(2.6, 0.75, 3.2, 2.4, 0.45, 0.9, 0x92400e);
      return true;
    }

    case 'matkacanyon': {
      // Sheer vertical limestone canyon walls enclosing emerald Treska River & Vrelo Cave!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0d9488); // Deep emerald canyon water
      b.box(0, 0.6, 0, 4.2, 0.15, 11.2, 0x2dd4bf, { opacity: 0.75 });
      // Towering twin sheer rock cliffs flanking the emerald river channel
      for (const sx of [-4.4, 4.4]) {
        b.box(sx, 0.6, 0, 4.2, 5.8, 10.6, 0x78716c);
        b.box(sx * 1.04, 6.4, -0.6, 3.4, 2.6, 9.2, 0x57534e);
        b.box(sx * 1.04, 9.0, -0.6, 3.0, 0.65, 8.6, 0x16a34a); // green summit scrub
      }
      // Dark glowing Vrelo underwater cave portal on left cliff
      b.box(-2.4, 0.7, -1.6, 1.0, 2.2, 2.2, 0x0f172a);
      b.box(-2.3, 0.9, -1.6, 0.4, 1.2, 1.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.55 });
      // Bright yellow & orange kayaks paddling down the emerald gorge!
      b.box(-0.4, 0.78, 2.4, 0.6, 0.35, 2.1, 0xfacc15);
      b.box(0.8, 0.78, -0.6, 0.6, 0.35, 2.1, 0xf97316);
      return true;
    }

    case 'skopjebridge': {
      // Vardar River spanned by 15th-century Ottoman Stone Bridge leading up to Kale Fortress!
      b.box(0, 0, 1.8, 13.0, 0.55, 7.6, 0x0ea5e9); // Vardar River
      b.box(0, 0, -3.6, 13.0, 0.75, 4.2, 0x15803d); // Kale Fortress hill
      // Multi-arch limestone Ottoman Stone Bridge (Kamen Most)
      b.box(0, 2.2, 1.6, 11.6, 0.75, 2.2, 0xe7dcc8);
      for (const px of [-4.4, -2.2, 0, 2.2, 4.4]) {
        b.box(px, 0.55, 1.6, 0.95, 1.7, 2.3, 0xd6cfc2);
      }
      b.box(0, 2.95, 2.55, 11.6, 0.45, 0.25, 0xf5f0e6); // parapet
      b.box(0, 2.95, 0.65, 11.6, 0.45, 0.25, 0xf5f0e6);
      // Crenellated medieval Skopje Kale Fortress ramparts crowning the hilltop behind!
      b.box(0, 0.75, -3.6, 9.6, 2.6, 2.8, 0xd6d3d1);
      for (const tx of [-4.2, 0, 4.2]) {
        b.box(tx, 3.35, -3.6, 2.0, 2.8, 2.2, 0xc2b59b);
      }
      return true;
    }

    case 'samuilsfortress': {
      // Hilltop Tsar Samuil's Fortress crowning Ohrid with sweeping crenellated ramparts & 18 towers!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Ohrid lake rim
      b.box(0, 0.6, -0.4, 10.8, 2.2, 8.8, 0x15803d); // Forested Ohrid acropolis hill
      b.box(0, 2.8, -0.4, 8.8, 1.4, 6.8, 0x4d7c0f);
      // Warm cream-limestone fortress perimeter walls
      b.box(0, 4.2, -3.2, 7.8, 2.8, 0.9, 0xe7dcc8);
      b.box(0, 4.2, 2.4, 7.8, 2.8, 0.9, 0xe7dcc8);
      b.box(-3.6, 4.2, -0.4, 0.9, 2.8, 5.8, 0xe7dcc8);
      b.box(3.6, 4.2, -0.4, 0.9, 2.8, 5.8, 0xe7dcc8);
      // Four grand round-style corner towers & central keep
      b.corners(3.6, 4.2, 1.7, 4.4, 1.7, 0xd6cfc2);
      b.box(0, 4.2, -0.4, 2.6, 4.6, 2.6, 0xc2b59b);
      // North Macedonia crimson-and-gold sun flag flying high!
      b.box(0, 8.8, -0.4, 0.2, 2.0, 0.2, 0xe2e8f0);
      b.box(0.8, 9.8, -0.4, 1.5, 0.95, 0.14, 0xdc2626);
      b.box(0.8, 10.1, -0.4, 0.55, 0.45, 0.18, 0xfacc15);
      return true;
    }

    case 'svetinaum': {
      // Crystal emerald Crn Drim river springs & lakeside Sveti Naum Monastery with peacocks!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Crystal spring lagoon
      b.box(0, 0.6, 2.6, 10.4, 0.18, 4.6, 0x22d3ee, { opacity: 0.72 });
      // Lush green monastery peninsula
      b.box(0, 0.6, -1.8, 9.6, 1.4, 6.4, 0x16a34a);
      // Whitewashed stone cloister courtyard
      b.box(0, 2.0, -2.4, 7.4, 2.2, 4.2, 0xf8fafc);
      b.box(0, 4.2, -2.4, 7.7, 0.55, 4.5, 0xb91c1c);
      // Brick Byzantine church & twin tiled domes in center
      b.box(0, 2.0, -0.8, 3.4, 3.0, 3.0, 0xd97706);
      b.box(-0.7, 5.0, -0.8, 1.5, 1.9, 1.5, 0xb45309);
      b.box(0.9, 5.0, -0.8, 1.3, 1.5, 1.3, 0xb45309);
      // Colorful royal-blue peacocks strutting on the monastery lawn!
      b.box(-3.0, 2.0, 0.6, 0.85, 0.9, 0.5, 0x1d4ed8);
      b.box(-3.0, 2.3, 0.3, 1.2, 0.9, 0.25, 0x10b981);
      b.box(3.2, 2.0, 0.5, 0.85, 0.9, 0.5, 0x2563eb);
      return true;
    }

    case 'mavrovochurch': {
      // Surreal half-submerged 1850 St. Nicholas stone church rising out of alpine Lake Mavrovo!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7);
      b.box(0, 0.6, 0, 12.0, 0.2, 10.8, 0x38bdf8, { opacity: 0.72 });
      // Snow-dusted Bistra mountain shore edge in back
      b.box(0, 0.6, -4.4, 12.2, 2.6, 2.4, 0x475569);
      b.box(0, 3.2, -4.4, 10.8, 0.85, 1.8, 0xf8fafc);
      // Half-flooded grey-ochre stone church walls rising straight from the lake!
      b.box(0, 0.75, 0.6, 4.8, 2.6, 3.6, 0xa8a29e);
      b.box(0, 1.1, 2.42, 1.1, 1.6, 0.2, 0x0c4a6e); // flooded arched doorway!
      // Ruined open gabled roof & standing stone bell tower with arched window
      b.box(-1.6, 3.35, 0.6, 1.6, 3.4, 1.6, 0xd6d3d1);
      b.box(-1.6, 4.6, 0.6, 0.7, 1.2, 1.7, 0x1e293b);
      b.box(-1.6, 6.75, 0.6, 1.9, 0.9, 1.9, 0x991b1b);
      b.box(1.4, 3.35, 0.6, 1.4, 1.4, 3.2, 0x78716c); // crumbling apse gable
      return true;
    }

    case 'kokinoobservatory': {
      // 3,800-year-old Bronze Age Megalithic Observatory carved into volcanic andesite crags!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x65a30d);
      // Stepped dark-volcanic Tatićev Kamen mountain peak
      b.box(0, 0.65, -0.4, 10.4, 2.2, 8.6, 0x57534e);
      b.box(0, 2.85, -0.8, 8.0, 2.0, 6.2, 0x44403c);
      // Four carved stone astronomical thrones facing eastern horizon
      for (const tx of [-2.1, -0.7, 0.7, 2.1]) {
        b.box(tx, 4.85, 1.2, 0.95, 1.1, 0.95, 0x78716c);
      }
      // Three monumental notched megalithic solstice/equinox sightline pillars!
      b.box(-2.8, 4.85, -2.4, 1.6, 3.6, 1.2, 0x57534e);
      b.box(0, 4.85, -2.8, 1.8, 4.4, 1.2, 0x44403c);
      b.box(2.8, 4.85, -2.4, 1.6, 3.8, 1.2, 0x57534e);
      // Golden solstice sun alignment orb glowing right inside the central stone notch!
      b.box(0, 7.6, -2.8, 1.2, 1.2, 1.2, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 1.0 });
      return true;
    }

    // ==========================================
    // FAROE ISLANDS (7)
    // ==========================================
    case 'mulafossur': {
      // Dramatic black basalt sea cliff with Múlafossur waterfall plunging directly into North Atlantic!
      b.box(0, 0, 2.6, 13.0, 0.6, 6.4, 0x0369a1); // Stormy North Atlantic
      // Sheer stepped dark-basalt Vágar sea cliff with emerald velvet grass cap
      b.box(0, 0.6, -2.2, 12.2, 5.8, 6.4, 0x334155);
      b.box(0, 6.4, -2.2, 12.2, 0.8, 6.4, 0x16a34a);
      // Towering Árnafjall peak behind Gásadalur village
      b.box(-3.6, 7.2, -3.8, 5.2, 3.2, 3.2, 0x15803d);
      // Frothing white Múlafossur waterfall plunging straight off the green ledge into ocean spray!
      b.box(1.4, 6.8, -1.6, 1.3, 0.55, 4.6, 0x38bdf8);
      b.box(1.4, 0.7, 1.15, 1.4, 6.3, 0.85, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
      b.box(1.4, 0.6, 1.8, 3.2, 0.6, 2.2, 0xf8fafc, { opacity: 0.82 }); // churning sea foam!
      // Tiny iconic turf-roofed black Gásadalur cottages perched on the cliff top!
      b.box(-2.8, 7.2, -0.8, 2.2, 1.2, 1.6, 0x1e293b);
      b.box(-2.8, 8.4, -0.8, 2.4, 0.5, 1.8, 0x22c55e); // grass roof!
      return true;
    }

    case 'sorvagsvatn': {
      // Optical-illusion "Floating Lake" perched high above the Atlantic Ocean on Trælanípa cliff!
      b.box(0, 0, 3.4, 13.0, 0.6, 4.8, 0x075985); // Deep ocean far below
      // Dramatic diagonal black-basalt & mossy green cliff promontory
      b.box(0, 0.6, -1.4, 12.2, 4.8, 7.8, 0x334155);
      b.box(0, 5.4, -1.4, 12.2, 0.75, 7.8, 0x15803d);
      // Elevated crystal-blue Sørvágsvatn lake basin floating high atop the cliff!
      b.box(-0.8, 5.8, -1.6, 8.2, 0.55, 5.0, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.25 });
      b.box(-0.8, 6.3, -1.6, 7.2, 0.14, 4.2, 0x38bdf8, { opacity: 0.8 });
      // Steep green Trælanípa cliff headland on right framing the optical illusion
      b.box(4.4, 6.15, 0.2, 3.2, 2.8, 4.4, 0x166534);
      // Bøsdalafossur cascade spilling from the lake into the ocean on left
      b.box(-4.8, 0.65, 2.2, 1.0, 5.2, 0.7, 0xe0f2fe);
      return true;
    }

    case 'saksunturfhuts': {
      // Dramatic amphitheater valley of Saksun with black timber grass-roofed farmhouses & tidal lagoon!
      b.box(0, 0, 3.4, 13.0, 0.55, 4.8, 0x0284c7); // Tidal Pollurin lagoon & black sand
      b.box(0, 0.55, 2.2, 12.2, 0.35, 2.4, 0x334155); // Black volcanic beach
      // Steep green turf mountain slopes wrapping around the cove
      b.box(0, 0.6, -2.4, 12.4, 2.4, 6.8, 0x15803d);
      b.box(-4.0, 3.0, -3.8, 4.6, 3.8, 3.8, 0x166534);
      b.box(4.0, 3.0, -3.8, 4.6, 3.4, 3.8, 0x166534);
      // Silver waterfall thread tumbling down the amphitheater back wall
      b.box(-3.6, 1.2, -1.8, 0.5, 4.8, 0.4, 0xe0f2fe);
      // Three iconic black-tarred stone cottages with thick emerald grass roofs & white window trim!
      const huts: [number, number, number][] = [[-2.4, 3.0, -0.6], [0.4, 3.0, -1.2], [3.0, 3.0, -0.4]];
      for (const [hx, hy, hz] of huts) {
        b.box(hx, hy, hz, 2.4, 1.4, 1.8, 0x1e293b);
        b.box(hx, hy + 0.5, hz + 0.92, 0.55, 0.55, 0.1, 0xf8fafc); // white-framed window
        b.box(hx, hy + 1.4, hz, 2.6, 0.75, 2.0, 0x22c55e); // lush turf roof!
      }
      return true;
    }

    case 'kallurlighthouse': {
      // Razor-thin emerald knife-edge ridge of Kalsoy Island crowned by red-and-white Kallur Lighthouse!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0c4a6e); // Deep North Atlantic swells
      // Knife-edge volcanic basalt & velvet-green sea ridge
      b.box(0, 0.6, 0, 5.2, 3.4, 10.6, 0x334155);
      b.box(0, 4.0, 0, 4.0, 1.6, 9.6, 0x15803d);
      b.box(0, 5.6, -2.6, 3.6, 2.4, 4.2, 0x166534); // dramatic Borgarin cliff peak behind
      // Iconic white cylindrical lighthouse with bold crimson band & lantern beacon!
      b.box(0, 5.6, 2.0, 2.0, 2.2, 2.0, 0xf8fafc);
      b.box(0, 7.8, 2.0, 2.1, 0.9, 2.1, 0xdc2626); // red stripe
      b.box(0, 8.7, 2.0, 1.6, 0.9, 1.6, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.95 });
      b.box(0, 9.6, 2.0, 1.8, 0.55, 1.8, 0xb91c1c); // crimson dome cap
      return true;
    }

    case 'mykinespuffins': {
      // Emerald basalt sea cliffs of Mykines & Mykineshólmur footbridge lined with Atlantic Puffins!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1);
      // Twin sea-stack cliffs joined by dramatic white pedestrian gorge bridge!
      b.box(-3.4, 0.6, -0.4, 5.2, 4.2, 7.6, 0x334155);
      b.box(-3.4, 4.8, -0.4, 5.2, 0.7, 7.6, 0x16a34a);
      b.box(3.8, 0.6, -0.4, 4.6, 3.8, 6.8, 0x334155);
      b.box(3.8, 4.4, -0.4, 4.6, 0.7, 6.8, 0x16a34a);
      // Iconic suspended metal footbridge leaping across the ocean chasm!
      b.box(0.4, 4.6, -0.4, 3.4, 0.4, 1.1, 0xe2e8f0);
      // Three adorable oversized voxel Atlantic Puffins (black backs, white chests, bright orange beaks!)
      for (const [px, pz] of [[-4.0, 1.4], [-2.2, -1.6], [3.6, 1.0]]) {
        const py = px < 0 ? 5.5 : 5.1;
        b.box(px, py, pz, 0.9, 1.2, 0.9, 0x0f172a); // black body
        b.box(px, py + 0.1, pz + 0.35, 0.75, 0.9, 0.35, 0xf8fafc); // white belly
        b.box(px, py + 0.85, pz + 0.65, 0.45, 0.4, 0.55, 0xf97316); // bright orange beak!
      }
      return true;
    }

    case 'drangarnirarch': {
      // Monumental twin sea stacks & natural basalt archway (Drangarnir) rising beside Tindhólmur!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1);
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x38bdf8, { opacity: 0.68 });
      // Giant hollowed sea-arch pillar (Stóri Drangur) with dramatic open ocean window!
      b.box(-3.2, 0.6, 0.6, 2.2, 5.2, 2.8, 0x334155);
      b.box(1.4, 0.6, 0.6, 2.2, 5.2, 2.8, 0x334155);
      b.box(-0.9, 5.4, 0.6, 6.8, 1.8, 2.8, 0x475569);
      b.box(-0.9, 7.2, 0.6, 6.2, 0.65, 2.4, 0x16a34a); // green moss crown
      // Jagged five-peaked Tindhólmur islet silhouetted behind the arch!
      for (let i = 0; i < 4; i++) {
        b.box(2.4 + i * 1.1, 0.6, -3.4, 1.2, 3.2 + i * 1.4, 2.2, 0x1e293b);
        b.box(2.4 + i * 1.1, 3.8 + i * 1.4, -3.4, 1.1, 0.5, 2.0, 0x15803d);
      }
      // White-crested wave rolling through the arch
      b.box(-0.9, 0.7, 0.6, 2.8, 0.35, 3.6, 0xe0f2fe, { opacity: 0.8 });
      return true;
    }

    case 'torshavntinganes': {
      // Historic Tinganes peninsula of Tórshavn — crimson-red timber parliament houses with bright grass roofs!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Tórshavn harbour
      // Rocky harbour peninsula quay
      b.box(0, 0.6, -0.6, 9.6, 0.9, 8.2, 0x64748b);
      // Iconic cluster of red-ochre timber government buildings with living emerald turf roofs!
      const houses: [number, number, number, number][] = [
        [-2.8, -2.4, 3.2, 2.2], [1.4, -2.4, 3.6, 2.4],
        [-2.6, 1.0, 3.0, 2.0], [1.6, 1.0, 3.2, 2.2],
      ];
      for (const [hx, hz, hw, hd] of houses) {
        b.box(hx, 1.5, hz, hw, 1.8, hd, 0xb91c1c); // signature Tinganes crimson red
        b.box(hx, 2.2, hz + hd * 0.5 + 0.05, 0.55, 0.65, 0.1, 0xf8fafc); // white window
        b.box(hx, 3.3, hz, hw + 0.3, 0.75, hd + 0.3, 0x22c55e); // grass roof!
      }
      // Faroese sailboat moored beside the wooden pier
      b.box(4.8, 0.75, 2.6, 1.8, 0.5, 0.9, 0xf8fafc);
      b.box(4.8, 1.25, 2.6, 0.16, 2.6, 0.16, 0x78350f);
      b.box(4.8, 2.2, 2.6, 1.4, 1.5, 0.12, 0xfef2f2);
      return true;
    }

    // ==========================================
    // HONDURAS (7)
    // ==========================================
    case 'copanmaya': {
      // UNESCO Copán Maya Acropolis with the carved Hieroglyphic Stairway & ornate king stelae!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0x15803d); // Lush jungle valley plaza
      // Stepped limestone Maya Temple-Pyramid of the Hieroglyphic Stairway
      for (let i = 0; i < 5; i++) {
        b.box(0, 0.65 + i * 1.1, -1.6, 9.6 - i * 1.3, 1.1, 6.8 - i * 0.9, i % 2 === 0 ? 0xd6cfc2 : 0xc2b59b);
      }
      // Steep grand Hieroglyphic Staircase rising up the front face
      for (let s = 0; s < 6; s++) {
        b.box(0, 0.65 + s * 0.9, 2.6 - s * 0.5, 2.6, 0.9, 0.7, 0xe7dcc8);
      }
      // Temple summit sanctuary & emerald jungle canopy trees
      b.box(0, 6.15, -1.6, 3.2, 1.6, 2.4, 0xa8a29e);
      // Iconic sculpted Copán Maya Stelae standing in the Great Plaza with scarlet macaws!
      for (const sx of [-3.6, 3.6]) {
        b.box(sx, 0.65, 3.2, 1.1, 3.0, 1.1, 0x9ca3af);
        b.box(sx, 3.65, 3.2, 0.7, 0.6, 0.7, 0xef4444); // perched scarlet macaw!
      }
      return true;
    }

    case 'roatanreef': {
      // Mesoamerican Barrier Reef off Roatán — turquoise water, white-sand bay & vivid coral garden!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4); // Crystal Caribbean turquoise
      b.box(0, 0.6, 1.4, 12.0, 0.18, 8.2, 0x22d3ee, { opacity: 0.72 });
      // Powdery white West Bay beach curve & leaning coconut palms
      b.box(0, 0.6, -3.6, 12.2, 0.75, 3.8, 0xfef3c7);
      for (const px of [-4.2, -1.4, 3.8]) {
        b.box(px, 1.35, -3.8, 0.45, 3.2, 0.45, 0x92400e);
        b.box(px, 4.55, -3.8, 2.4, 0.75, 2.4, 0x16a34a);
      }
      // Vibrant underwater coral reef bommies (magenta, brain-coral gold, sea-fan orange)
      b.box(-3.2, 0.65, 2.2, 2.4, 1.2, 2.2, 0xf43f5e);
      b.box(0.4, 0.65, 3.0, 2.8, 1.4, 2.4, 0xf97316);
      b.box(3.6, 0.65, 1.8, 2.2, 1.1, 2.0, 0xa855f7);
      // White dive catamaran anchored above the reef wall!
      b.box(1.4, 0.85, -0.4, 3.0, 0.55, 1.4, 0xf8fafc);
      b.box(1.4, 1.4, -0.4, 0.16, 2.6, 0.16, 0xe2e8f0);
      return true;
    }

    case 'pulhapanzak': {
      // Thundering 43 m multi-tiered rainforest curtain waterfall of Río Lindo!
      b.box(0, 0, 3.4, 13.0, 0.6, 4.8, 0x0284c7); // Turquoise plunge lagoon
      // Lush moss-draped limestone waterfall cliff face
      b.box(0, 0.6, -2.0, 12.4, 5.4, 6.4, 0x44403c);
      b.box(0, 6.0, -2.0, 12.4, 0.85, 6.4, 0x15803d);
      // Wide dramatic triple curtain of foaming white-aqua water!
      for (const wx of [-3.4, 0, 3.4]) {
        b.box(wx, 0.7, 1.35, 2.4, 5.6, 0.75, 0xe0f2fe, { emissive: 0xbae6fd, emissiveIntensity: 0.35 });
        b.box(wx, 0.6, 2.1, 2.8, 0.55, 1.8, 0xf8fafc, { opacity: 0.85 });
      }
      // Towering rainforest trees framing the upper river rapids
      for (const tx of [-4.8, 4.8]) {
        b.box(tx, 6.85, -2.8, 0.6, 2.6, 0.6, 0x78350f);
        b.box(tx, 9.45, -2.8, 2.8, 1.4, 2.8, 0x16a34a);
      }
      return true;
    }

    case 'cayoscochinos': {
      // Twin emerald coral cays linked by a gleaming white sandbar in neon-turquoise sea!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4);
      b.box(0, 0.6, 0, 12.0, 0.16, 10.6, 0x67e8f9, { opacity: 0.68 });
      // Gleaming S-curve white sandbar connecting both cays!
      b.box(0, 0.65, 0, 5.6, 0.32, 1.8, 0xfef3c7);
      // Cayo Menor (left) & Chachahuate Garifuna stilt-hut island (right)
      b.box(-3.8, 0.65, -0.6, 4.0, 0.75, 4.6, 0xfde68a);
      b.box(-3.8, 1.4, -0.8, 2.8, 1.2, 3.2, 0x16a34a);
      b.box(3.8, 0.65, 0.4, 4.2, 0.7, 4.8, 0xfef3c7);
      // Colorful thatched Garifuna wooden fishing huts & palms!
      b.box(3.4, 1.35, 0.6, 1.6, 1.2, 1.4, 0x38bdf8);
      b.box(3.4, 2.55, 0.6, 1.9, 0.65, 1.7, 0xb45309);
      b.box(-4.0, 2.6, -0.8, 0.4, 2.6, 0.4, 0x78350f);
      b.box(-4.0, 5.2, -0.8, 2.2, 0.75, 2.2, 0x22c55e);
      return true;
    }

    case 'utilawhaleshark': {
      // Deep cobalt reef drop-off of Utila with a gentle spotted Whale Shark gliding past!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0369a1);
      b.box(0, 0.6, 0, 11.8, 0.18, 10.6, 0x0ea5e9, { opacity: 0.72 });
      // Underwater coral shelf on one side
      b.box(-4.2, 0.6, -2.4, 4.0, 1.4, 5.4, 0x0d9488);
      b.box(-3.8, 2.0, -2.0, 1.4, 1.0, 1.4, 0xf43f5e);
      // Iconic giant spotted Whale Shark voxel sculpture cruising through the blue!
      b.box(0.6, 3.2, 0.4, 6.4, 1.7, 2.2, 0x1e3a8a); // slate-blue torso
      b.box(0.6, 2.7, 0.4, 5.8, 0.6, 1.8, 0xf8fafc); // white underbelly
      b.box(4.2, 3.3, 0.4, 1.8, 1.3, 2.4, 0x1e40af); // wide blunt mouth head
      b.box(-3.4, 3.4, 0.4, 1.6, 2.4, 0.45, 0x1e3a8a); // tall crescent tail fin
      b.box(1.4, 3.1, 2.2, 1.6, 0.3, 1.6, 0x1d4ed8); // pectoral fins
      b.box(1.4, 3.1, -1.4, 1.6, 0.3, 1.6, 0x1d4ed8);
      // Signature white polka-dot spots across the whale shark's back!
      for (const sx of [-1.2, 0.2, 1.6, 3.0]) {
        b.box(sx, 4.92, 0.1, 0.35, 0.12, 0.35, 0xf8fafc);
        b.box(sx + 0.5, 4.92, 0.9, 0.35, 0.12, 0.35, 0xf8fafc);
      }
      return true;
    }

    case 'picobonito': {
      // Dramatic pyramid-shaped emerald peak of Pico Bonito wrapped in floating white cloud mist!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x166534);
      // Sparkling Cangrejal boulder rapids river at the foot
      b.box(0, 0.6, 3.8, 12.2, 0.25, 2.6, 0x0ea5e9);
      // Steep tiered emerald mountain pyramid of Pico Bonito (2,435 m)
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.6 + i * 1.45, -1.0, 10.6 - i * 1.5, 1.5, 7.6 - i * 1.0, i % 2 === 0 ? 0x15803d : 0x16a34a);
      }
      // Hanging wooden rainforest suspension bridge across the river
      b.box(0, 1.5, 3.8, 5.2, 0.25, 1.0, 0x92400e);
      // Floating translucent cloud-forest mist halo encircling the summit!
      b.box(-2.8, 6.8, -0.8, 4.2, 0.9, 2.4, 0xf8fafc, { opacity: 0.78 });
      b.box(2.6, 7.6, -1.4, 3.8, 0.85, 2.2, 0xf8fafc, { opacity: 0.75 });
      return true;
    }

    case 'omoafortress': {
      // 18th-century Spanish colonial coral-stone triangular fortress of San Fernando de Omoa!
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x0ea5e9); // Caribbean coast
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0x65a30d); // Coastal lawn
      // Massive curved coral-stone colonial fortress walls & vaulted casemates
      b.box(0, 0.65, -1.8, 9.2, 2.6, 5.4, 0xd6cfc2);
      b.box(0, 0.65, -1.8, 6.4, 2.7, 2.8, 0xa8a29e); // inner parade courtyard
      // Signature corner sentry bartizan watchtowers (garitas) & cannon ramparts!
      b.corners(4.2, 0.65, 1.6, 3.6, 1.6, 0xe7dcc8);
      for (const cx of [-2.4, 0, 2.4]) {
        b.box(cx, 3.25, 0.95, 0.5, 0.45, 1.3, 0x1e293b); // colonial black iron cannons!
      }
      // Arched grand stone entrance gateway facing the sea
      b.box(0, 0.65, 1.0, 2.2, 2.2, 0.5, 0x57534e);
      return true;
    }

    // ==========================================
    // NICARAGUA (7)
    // ==========================================
    case 'ometepevolcanoes': {
      // Hourglass volcanic island in Lake Nicaragua crowned by twin volcanoes Concepción & Maderas!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Giant freshwater Lake Nicaragua
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x38bdf8, { opacity: 0.72 });
      // Lush hourglass green island base & narrow sandy isthmus
      b.box(-3.2, 0.6, 0, 5.2, 0.8, 5.8, 0x16a34a);
      b.box(3.2, 0.6, 0, 4.8, 0.8, 5.4, 0x16a34a);
      b.box(0, 0.6, 0, 2.4, 0.55, 2.0, 0xfde68a); // Isthmus sandbar
      // Tall perfect-cone active Volcano Concepción (left, wreathed in white steam plume!)
      for (let i = 0; i < 6; i++) {
        b.box(-3.2, 1.4 + i * 1.15, 0, 4.6 - i * 0.68, 1.2, 4.6 - i * 0.68, i < 3 ? 0x15803d : 0x57534e);
      }
      b.box(-3.2, 8.6, 0, 1.6, 0.9, 1.6, 0xf8fafc, { opacity: 0.82 }); // summit cloud plume
      // Emerald cloud-forest Volcano Maderas (right, holding a turquoise crater lake!)
      for (let i = 0; i < 4; i++) {
        b.box(3.2, 1.4 + i * 1.1, 0, 4.2 - i * 0.72, 1.15, 4.2 - i * 0.72, 0x166534);
      }
      b.box(3.2, 5.85, 0, 1.2, 0.25, 1.2, 0x22d3ee); // crater lagoon!
      return true;
    }

    case 'granadacathedral': {
      // Iconic canary-yellow & crisp white-trimmed colonial Cathedral of Granada!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6d3d1); // Parque Central cobblestones
      // Sunny yellow neoclassical cathedral body
      b.box(0, 0.6, -1.0, 8.4, 4.2, 6.2, 0xfacc15);
      // Crisp white pilasters & triangular front pediment
      for (const cx of [-3.6, -1.8, 1.8, 3.6]) {
        b.box(cx, 0.6, 2.15, 0.45, 4.2, 0.35, 0xf8fafc);
      }
      b.box(0, 4.8, 2.0, 4.4, 1.0, 0.6, 0xf8fafc);
      // Twin yellow bell towers topped by gleaming crimson-red domes!
      for (const tx of [-3.2, 3.2]) {
        b.box(tx, 4.8, 1.4, 2.2, 2.8, 2.2, 0xfde047);
        b.box(tx, 7.6, 1.4, 2.0, 1.3, 2.0, 0xdc2626);
        b.box(tx, 8.9, 1.4, 0.25, 0.9, 0.25, 0xf8fafc);
      }
      // Central terracotta cupola behind
      b.box(0, 4.8, -1.6, 3.2, 2.2, 3.2, 0xea580c);
      // Colorful horse-drawn Granada carriage in the sunny plaza!
      b.box(-2.8, 0.6, 4.0, 2.2, 1.1, 1.1, 0x0284c7);
      return true;
    }

    case 'masayavolcano': {
      // Dramatic glowing Santiago Crater of Masaya Volcano — bubbling incandescent magma lake!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x1c1917); // Dark basalt lava fields
      // Steep blackened volcanic caldera rim
      b.box(0, 0.6, 0, 11.2, 2.6, 9.8, 0x292524);
      b.box(0, 3.2, -3.6, 9.6, 2.2, 2.2, 0x44403c);
      b.box(0, 3.2, 3.6, 9.6, 2.0, 2.2, 0x44403c);
      b.box(-4.2, 3.2, 0, 2.2, 2.2, 6.4, 0x44403c);
      b.box(4.2, 3.2, 0, 2.2, 2.2, 6.4, 0x44403c);
      // Blazing incandescent molten magma lake glowing deep inside the crater!
      b.box(0, 2.6, 0, 6.0, 0.7, 5.0, 0xea580c, { emissive: 0xf97316, emissiveIntensity: 1.0 });
      b.box(0, 3.3, 0, 3.4, 0.3, 2.8, 0xfde047, { emissive: 0xfacc15, emissiveIntensity: 1.2 });
      // Rising sulfur glow smoke plume & Bobadilla wooden cross on the rim!
      b.box(0, 5.2, -0.4, 2.6, 1.8, 2.2, 0xfb923c, { emissive: 0xea580c, emissiveIntensity: 0.45, opacity: 0.55 });
      b.box(3.8, 5.4, 3.4, 0.28, 1.8, 0.28, 0xd6cfc2);
      b.box(3.8, 6.6, 3.4, 1.0, 0.26, 0.26, 0xd6cfc2);
      return true;
    }

    case 'cerronegro': {
      // Jet-black volcanic cinder cone of Cerro Negro with neon-orange volcano boarders speeding down!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x65a30d); // Green Maribios plain
      // Stark charcoal-black volcanic ash cone (Central America's youngest volcano!)
      for (let i = 0; i < 6; i++) {
        b.box(0, 0.6 + i * 1.25, -0.8, 10.2 - i * 1.35, 1.3, 8.8 - i * 1.1, i % 2 === 0 ? 0x1e293b : 0x0f172a);
      }
      // Subtle yellow-orange sulfur fumarole streaks at the crater summit
      b.box(0, 8.1, -0.8, 2.4, 0.35, 2.2, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.5 });
      // Two bright neon-orange jumpsuit volcano boarders carving down the steep black ash slope!
      b.box(-1.0, 4.4, 1.8, 0.9, 0.3, 1.8, 0xf97316); // wooden sandboard
      b.box(-1.0, 4.7, 1.6, 0.7, 1.0, 0.7, 0xfacc15); // boarder in jumpsuit
      b.box(1.4, 2.2, 3.2, 0.9, 0.3, 1.8, 0xef4444);
      b.box(1.4, 2.5, 3.0, 0.7, 1.0, 0.7, 0x38bdf8);
      return true;
    }

    case 'littlecornisland': {
      // Car-free barefoot Caribbean paradise — white sand crescent, leaning palms & wooden reef bungalows!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4);
      b.box(0, 0.6, 0, 11.8, 0.16, 10.6, 0x67e8f9, { opacity: 0.7 });
      // Powdery cream beach island with lush green palm heart
      b.box(0, 0.6, -0.4, 8.8, 0.65, 7.6, 0xfef3c7);
      b.box(0, 1.25, -0.8, 6.2, 0.5, 5.2, 0x16a34a);
      // Iconic wooden thatched eco-bungalow & sunset hammock between leaning coconut palms!
      b.box(-1.8, 1.75, -1.0, 2.8, 1.5, 2.2, 0xb45309);
      b.box(-1.8, 3.25, -1.0, 3.2, 0.85, 2.6, 0xd97706);
      for (const [px, pz] of [[2.2, -1.4], [3.2, 1.4], [-3.4, 1.8]]) {
        b.box(px, 1.25, pz, 0.45, 3.6, 0.45, 0x78350f);
        b.box(px, 4.85, pz, 2.4, 0.8, 2.4, 0x22c55e);
      }
      // Wooden dive pier stretching into crystal turquoise water
      b.box(0, 0.85, 4.0, 1.4, 0.3, 3.2, 0x92400e);
      return true;
    }

    case 'sanjuandelsur': {
      // Sweeping horseshoe surf bay of San Juan del Sur watched over by towering Christ of the Mercy!
      b.box(0, 0, 2.2, 13.0, 0.6, 7.4, 0x0284c7); // Pacific horseshoe bay
      b.box(0, 0.6, 0.2, 12.2, 0.35, 2.6, 0xfde68a); // Golden surf beach curve
      // Dramatic emerald headland cliff rising on the northern bay flank
      b.box(0, 0.6, -3.0, 10.8, 3.2, 4.6, 0x15803d);
      b.box(0, 3.8, -3.0, 6.2, 1.4, 3.4, 0x166534);
      // Monumental white Cristo de la Misericordia statue with outstretched arms!
      b.box(0, 5.2, -3.0, 2.4, 1.2, 2.4, 0xd6d3d1); // pedestal
      b.box(0, 6.4, -3.0, 1.3, 3.6, 1.1, 0xf8fafc); // robed body
      b.box(0, 9.0, -3.0, 4.6, 0.65, 0.7, 0xf8fafc); // outstretched arms!
      b.box(0, 10.0, -3.0, 0.9, 0.9, 0.9, 0xf8fafc); // head
      // Colorful surfboards & sailboat in the sparkling bay below
      b.box(-3.2, 0.75, 3.4, 2.0, 0.5, 0.9, 0xf97316);
      b.box(3.4, 0.75, 2.8, 1.8, 0.45, 0.8, 0xf8fafc);
      return true;
    }

    case 'leoncathedral': {
      // UNESCO León Cathedral — dazzling snow-white walkable rooftop sea of baroque domes!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6d3d1);
      // Massive blinding-white earthquake-resistant baroque cathedral hall
      b.box(0, 0.6, -0.4, 10.2, 3.8, 7.6, 0xf8fafc);
      // Grand sculpted white front facade & twin low bell towers
      for (const tx of [-4.2, 4.2]) {
        b.box(tx, 4.4, 2.2, 2.2, 2.4, 2.2, 0xf1f5f9);
        b.box(tx, 6.8, 2.2, 1.8, 1.1, 1.8, 0xe2e8f0);
      }
      b.box(0, 4.4, 3.0, 5.6, 1.8, 0.7, 0xf8fafc);
      // Famous walkable white rooftop dotted with glowing white domes & sculpted balustrades!
      for (const dx of [-2.4, 0, 2.4]) {
        for (const dz of [-2.2, 0.2]) {
          b.box(dx, 4.4, dz, 1.8, 1.4, 1.8, 0xffffff);
          b.box(dx, 5.8, dz, 1.1, 0.7, 1.1, 0xe2e8f0);
        }
      }
      // Central grand white cupola crowning the skyline!
      b.box(0, 4.4, -1.0, 3.0, 2.6, 3.0, 0xffffff);
      b.box(0, 7.0, -1.0, 1.6, 1.0, 1.6, 0xfacc15);
      return true;
    }

    // ==========================================
    // BAHRAIN (7)
    // ==========================================
    case 'bahrainwtc': {
      // Futuristic twin sail-shaped 240 m glass towers joined by 3 skybridges spinning real wind turbines!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x0284c7); // Persian Gulf waterfront
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0x94a3b8); // Modern Manama podium
      b.box(0, 0.65, -1.4, 10.2, 1.2, 5.2, 0xe2e8f0);
      // Twin tapered silver-blue sail towers curving gracefully skyward!
      for (let i = 0; i < 8; i++) {
        const w = 2.6 - i * 0.24;
        const inset = i * 0.14;
        b.box(-3.0 + inset, 1.85 + i * 1.15, -1.4, w, 1.15, 2.4 - i * 0.15, i % 2 === 0 ? 0x38bdf8 : 0x0ea5e9, {
          emissive: 0x0284c7,
          emissiveIntensity: 0.22,
        });
        b.box(3.0 - inset, 1.85 + i * 1.15, -1.4, w, 1.15, 2.4 - i * 0.15, i % 2 === 0 ? 0x38bdf8 : 0x0ea5e9, {
          emissive: 0x0284c7,
          emissiveIntensity: 0.22,
        });
      }
      // Three skybridges & glowing white-blade Wind Turbines suspended between the twin sails!
      for (const ty of [4.2, 6.7, 9.2]) {
        b.box(0, ty, -1.4, 4.4, 0.3, 0.55, 0xe2e8f0);
        b.box(0, ty + 0.15, -1.1, 0.45, 1.8, 0.22, 0xf8fafc, { emissive: 0xbae6fd, emissiveIntensity: 0.55 });
        b.box(0, ty + 0.15, -1.1, 1.8, 0.45, 0.22, 0xf8fafc, { emissive: 0xbae6fd, emissiveIntensity: 0.55 });
      }
      return true;
    }

    case 'qalatalbahrain': {
      // UNESCO 4,000-year-old Dilmun Capital archaeological mound & golden limestone Portuguese Fort!
      b.box(0, 0, 3.8, 13.0, 0.55, 4.0, 0x0284c7); // Gulf shore
      b.box(0, 0, -1.8, 13.0, 0.65, 7.6, 0xd97706); // Archaeological tell mound
      b.box(0, 0.65, -1.8, 10.6, 1.4, 6.2, 0xb45309);
      // Warm sandstone 16th-century Qal'at al-Bahrain Fort walls & dry moat
      b.box(0, 2.05, -1.8, 8.2, 2.8, 5.2, 0xe7dcc8);
      b.box(0, 2.25, -1.8, 5.6, 2.7, 3.2, 0xd6cfc2); // inner courtyard
      // Monumental bastion corner towers overlooking date palm groves!
      b.corners(3.8, 2.05, 1.9, 3.8, 1.9, 0xd6cfc2);
      // Swaying Bahraini date palms framing the coastal fort
      for (const px of [-5.2, 5.2]) {
        b.box(px, 0.65, 1.4, 0.45, 2.8, 0.45, 0x78350f);
        b.box(px, 3.45, 1.4, 2.0, 0.75, 2.0, 0x16a34a);
      }
      return true;
    }

    case 'bahraintreeoflife': {
      // Legendary 400-year-old solitary lush green Prosopis cineraria tree thriving in waterless desert dunes!
      b.box(0, 0, 0, 13.0, 0.65, 11.8, 0xf59e0b); // Sun-baked Arabian desert sand
      // Gentle rippling ochre sand mound beneath the tree
      b.box(0, 0.65, 0, 8.8, 1.0, 7.8, 0xd97706);
      b.box(0, 1.65, 0, 5.4, 0.65, 4.8, 0xfbbf24);
      // Gnarled spreading desert acacia trunk & wide sheltering emerald canopy!
      b.box(0, 2.3, 0, 1.5, 2.8, 1.5, 0x78350f);
      b.box(-1.2, 4.2, 0.4, 2.0, 0.7, 0.7, 0x78350f);
      b.box(1.2, 4.3, -0.4, 2.0, 0.7, 0.7, 0x78350f);
      b.box(0, 5.0, 0, 7.6, 1.6, 6.8, 0x15803d);
      b.box(0, 6.6, 0, 5.8, 1.2, 5.2, 0x16a34a);
      b.box(0, 7.8, 0, 3.6, 0.8, 3.2, 0x22c55e);
      // Protective circular wooden desert viewing ring around the ancient roots
      b.box(0, 2.3, 2.6, 4.2, 0.45, 0.25, 0x92400e);
      b.box(0, 2.3, -2.6, 4.2, 0.45, 0.25, 0x92400e);
      return true;
    }

    case 'alfatehmosque': {
      // Al Fateh Grand Mosque — world's largest fiberglass dome crowning gleaming Italian marble halls!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xe7e5e4); // Marble plaza
      // Crisp cream-marble arched arcade & grand prayer hall
      b.box(0, 0.6, -0.4, 9.6, 3.4, 7.8, 0xf8fafc);
      for (const ax of [-3.4, -1.7, 0, 1.7, 3.4]) {
        b.box(ax, 0.8, 3.55, 1.0, 2.4, 0.25, 0x0f172a); // pointed Islamic arches
      }
      // Colossal iconic pearlescent-gold fiberglass main dome!
      b.box(0, 4.0, -0.4, 5.6, 1.4, 5.6, 0xe7dcc8);
      b.box(0, 5.4, -0.4, 4.8, 1.5, 4.8, 0xf5efe6);
      b.box(0, 6.9, -0.4, 3.4, 1.1, 3.4, 0xfef3c7);
      b.box(0, 8.0, -0.4, 0.35, 1.4, 0.35, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.7 });
      // Twin slender cream-and-gold minarets flanking the sanctuary
      for (const mx of [-4.6, 4.6]) {
        b.box(mx, 0.6, 3.4, 1.1, 7.4, 1.1, 0xf5f0e6);
        b.box(mx, 8.0, 3.4, 0.85, 1.2, 0.85, 0xfacc15);
      }
      return true;
    }

    case 'babalbahrain': {
      // Iconic arched Bab Al Bahrain gateway opening straight into the lively spiced Manama Souq!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6cfc2);
      // Warm cream Islamic-arch Bab Al Bahrain triumphal gate building
      b.box(-3.6, 0.6, 0, 3.6, 4.4, 3.4, 0xf5efe6);
      b.box(3.6, 0.6, 0, 3.6, 4.4, 3.4, 0xf5efe6);
      b.box(0, 3.6, 0, 4.4, 1.8, 3.4, 0xf5efe6); // central arched span!
      // Ornate Bahraini mashrabiya balconies & crenellated roof parapet
      b.box(0, 5.0, 0, 11.0, 0.75, 3.6, 0xe7dcc8);
      b.box(0, 5.75, 0, 3.2, 1.3, 2.2, 0xd97706); // crowning arch cupola
      // Vibrant colored spice, lantern & textile market stalls spilling into the souq lane!
      b.box(-3.6, 0.6, 3.4, 2.4, 1.6, 1.8, 0xdc2626);
      b.box(3.6, 0.6, 3.4, 2.4, 1.6, 1.8, 0x0284c7);
      b.box(0, 0.6, -3.4, 4.6, 0.25, 3.2, 0xfacc15); // golden lantern-lit souq avenue
      return true;
    }

    case 'bahrainf1circuit': {
      // Illuminated desert Formula 1 night-race circuit of Sakhir with iconic white Sakhir VIP Tower!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd97706); // Sakhir desert sands
      // Sweeping dark-asphalt Formula 1 start/finish straight & red-white apex kerbs!
      b.box(0, 0.6, 2.6, 12.2, 0.22, 3.2, 0x1e293b);
      b.box(0, 0.82, 4.1, 12.2, 0.1, 0.35, 0xdc2626); // red-white kerb
      b.box(0, 0.82, 1.1, 12.2, 0.1, 0.35, 0xf8fafc);
      // Iconic sculptural 8-story circular white Sakhir VIP Tower & glowing pit paddock!
      b.box(-3.0, 0.6, -2.4, 3.0, 6.2, 3.0, 0xf8fafc);
      b.box(-3.0, 6.8, -2.4, 3.4, 1.1, 3.4, 0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.6 });
      b.box(2.4, 0.6, -2.2, 5.4, 2.4, 3.2, 0xe2e8f0); // F1 grandstands
      // Twin blazing night-race floodlight gantries & two F1 race cars speeding down the straight!
      for (const lx of [-4.2, 4.2]) {
        b.box(lx, 0.8, 0.6, 0.3, 5.2, 0.3, 0x94a3b8);
        b.box(lx, 6.0, 0.8, 1.8, 0.45, 0.45, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 1.2 });
      }
      b.box(-1.6, 0.85, 2.4, 2.2, 0.55, 0.9, 0xdc2626); // Red F1 racer!
      b.box(2.2, 0.85, 3.0, 2.2, 0.55, 0.9, 0x06b6d4); // Teal F1 racer!
      return true;
    }

    case 'hawarislands': {
      // Crystal emerald-shallow Hawar Islands sanctuary with seagrass flats & gentle grazing Dugongs!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x06b6d4);
      b.box(0, 0.6, 0, 12.0, 0.16, 10.6, 0x67e8f9, { opacity: 0.72 });
      // Golden desert sandspit & overwater Arabian eco-cabanas
      b.box(-3.2, 0.6, -2.4, 5.6, 0.75, 4.6, 0xfde68a);
      b.box(-3.4, 1.35, -2.6, 2.6, 1.5, 2.2, 0xf8fafc);
      b.box(-3.4, 2.85, -2.6, 2.9, 0.65, 2.5, 0xb45309);
      // Underwater lush emerald seagrass beds & twin gentle Dugong marine mammals!
      b.box(2.4, 0.62, 1.8, 4.4, 0.3, 4.0, 0x15803d);
      b.box(1.8, 1.0, 1.4, 2.8, 1.0, 1.2, 0x94a3b8); // adult dugong
      b.box(3.3, 1.0, 1.4, 0.9, 0.35, 1.3, 0x64748b); // whale-like fluke tail
      b.box(2.4, 1.0, 3.0, 1.8, 0.7, 0.85, 0xcbd5e1); // baby dugong calf!
      // White osprey bird perched on coastal sandbar
      b.box(-1.2, 1.35, -0.6, 0.6, 0.9, 0.6, 0xf8fafc);
      return true;
    }

    // ==========================================
    // KUWAIT (7)
    // ==========================================
    case 'kuwaittowers': {
      // Kuwait's national icon — three sleek white spires impaling shimmering blue-emerald tiled spheres!
      b.box(0, 0, 2.8, 13.0, 0.55, 6.0, 0x0284c7); // Arabian Gulf promontory
      b.box(0, 0, -2.0, 13.0, 0.75, 6.2, 0xd6cfc2); // Waterfront promenade
      // Main 187 m Tower (two turquoise-blue geometric spheres!)
      b.box(-1.6, 0.75, -1.6, 1.3, 10.6, 1.3, 0xf8fafc);
      b.box(-1.6, 4.4, -1.6, 3.4, 2.6, 3.4, 0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.3 });
      b.box(-1.6, 7.6, -1.6, 2.3, 1.9, 2.3, 0x06b6d4, { emissive: 0x22d3ee, emissiveIntensity: 0.35 });
      b.box(-1.6, 11.35, -1.6, 0.35, 2.0, 0.35, 0xe2e8f0); // needle spire
      // Second 147 m Water-Reservoir Tower (single glowing blue-green sphere!)
      b.box(2.6, 0.75, -1.0, 1.1, 8.2, 1.1, 0xf8fafc);
      b.box(2.6, 4.8, -1.0, 2.8, 2.2, 2.8, 0x0d9488, { emissive: 0x14b8a6, emissiveIntensity: 0.3 });
      b.box(2.6, 8.95, -1.0, 0.3, 1.6, 0.3, 0xe2e8f0);
      // Third slender 113 m floodlight needle tower (no sphere)
      b.box(0.6, 0.75, -3.4, 0.7, 6.4, 0.7, 0xf1f5f9);
      b.box(0.6, 7.15, -3.4, 0.25, 1.4, 0.25, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 });
      return true;
    }

    case 'liberationtower': {
      // 372 m Kuwait Liberation Tower — soaring tiled-ceramic telecommunications spire with dual pods!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x94a3b8); // Kuwait City plaza
      b.box(0, 0.6, 0, 7.2, 1.4, 6.4, 0xe2e8f0); // Terraced base podium
      // Towering blue-ceramic & white reinforced concrete shaft
      b.box(0, 2.0, 0, 2.0, 4.4, 2.0, 0xf1f5f9);
      // Main revolving restaurant & observation pod clad in turquoise-silver glass
      b.box(0, 6.4, 0, 4.2, 1.9, 4.2, 0x0ea5e9, { emissive: 0x0284c7, emissiveIntensity: 0.35 });
      b.box(0, 7.2, 0, 4.4, 0.35, 4.4, 0xfacc15);
      // Upper telecom mast & secondary golden-ring communications pod
      b.box(0, 8.3, 0, 1.3, 2.4, 1.3, 0xe2e8f0);
      b.box(0, 10.7, 0, 2.4, 1.1, 2.4, 0x38bdf8);
      // Needle broadcast antenna with glowing beacon
      b.box(0, 11.8, 0, 0.4, 2.6, 0.4, 0xcbd5e1);
      b.box(0, 14.4, 0, 0.45, 0.45, 0.45, 0xef4444, { emissive: 0xdc2626, emissiveIntensity: 1.0 });
      return true;
    }

    case 'kuwaitgrandmosque': {
      // Grand Mosque of Kuwait — majestic Andalusian-Islamic sandstone sanctuary with soaring turquoise-gold dome!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xe7dcc8); // Sandstone courtyard plaza
      // Grand arched courtyard & main prayer hall
      b.box(0, 0.6, -0.8, 9.8, 3.6, 7.4, 0xf5efe6);
      for (const ax of [-3.6, -1.8, 0, 1.8, 3.6]) {
        b.box(ax, 0.8, 2.95, 1.1, 2.6, 0.25, 0x1e3a8a); // cobalt-tiled arches
      }
      // Signature 26 m gilded ribbed dome patterned with calligraphy!
      b.box(0, 4.2, -0.8, 5.2, 1.4, 5.2, 0xd6cfc2);
      b.box(0, 5.6, -0.8, 4.4, 1.6, 4.4, 0x0284c7);
      b.box(0, 7.2, -0.8, 3.0, 1.1, 3.0, 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.35 });
      b.box(0, 8.3, -0.8, 0.32, 1.3, 0.32, 0xfacc15);
      // Iconic 74 m square-shaft Andalusian minaret in northwest corner!
      b.box(-4.8, 0.6, 3.2, 1.6, 8.2, 1.6, 0xe7dcc8);
      b.box(-4.8, 8.8, 3.2, 1.9, 0.7, 1.9, 0x0ea5e9);
      b.box(-4.8, 9.5, 3.2, 1.1, 1.2, 1.1, 0xfacc15);
      return true;
    }

    case 'alhamratower': {
      // 413 m Al Hamra Tower — world's tallest carved twisting limestone-and-glass supertall skyscraper!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x475569); // Kuwait City skyline base
      b.box(0, 0.6, 0, 8.4, 1.1, 7.2, 0x94a3b8); // Luxury podium
      // Dramatic asymmetric twisting glass-and-limestone ribbon flaring smoothly as it ascends 10 tiers!
      for (let i = 0; i < 10; i++) {
        const y = 1.7 + i * 1.15;
        const shiftX = Math.sin(i * 0.35) * 0.85;
        const shiftZ = Math.cos(i * 0.35) * 0.55;
        const w = 3.8 - i * 0.14;
        // Carved limestone flare shell
        b.box(shiftX - 0.35, y, shiftZ - 0.3, w, 1.15, 2.8 - i * 0.1, 0xe7dcc8);
        // Sculpted deep-sapphire glowing curtain-wall glass core
        b.box(shiftX + 0.45, y, shiftZ + 0.35, w * 0.72, 1.15, 2.1 - i * 0.08, 0x0ea5e9, {
          emissive: 0x0284c7,
          emissiveIntensity: 0.35,
        });
      }
      // Soaring sculpted crown fin!
      b.box(0.6, 13.2, -0.4, 1.4, 1.4, 0.8, 0xf5f0e6);
      return true;
    }

    case 'souqmubarakiya': {
      // 200-year-old Souq Al-Mubarakiya — timber-beamed shade canopies, glowing lanterns & spice stalls!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0xd6cfc2); // Stone-paved souq walkway
      // Twin rows of traditional adobe-sandstone Kuwaiti merchant arcades
      for (const sx of [-4.2, 4.2]) {
        b.box(sx, 0.6, 0, 3.2, 3.6, 9.8, 0xe7dcc8);
        // Bright spice, Persian carpet, date & oud shopfronts
        b.box(sx * 0.65, 0.8, -2.6, 0.5, 1.8, 2.0, 0xdc2626);
        b.box(sx * 0.65, 0.8, 0.2, 0.5, 1.8, 2.0, 0xf59e0b);
        b.box(sx * 0.65, 0.8, 3.0, 0.5, 1.8, 2.0, 0x0284c7);
      }
      // Iconic wooden slatted overhead pergolas casting warm desert shade across the market!
      for (let gz = -4.0; gz <= 4.0; gz += 1.6) {
        b.box(0, 4.2, gz, 6.2, 0.32, 0.55, 0x78350f);
      }
      // Strings of warm glowing golden Arabic lanterns hanging down the central souq aisle!
      for (const lz of [-2.4, 0, 2.4]) {
        b.box(0, 3.3, lz, 0.55, 0.75, 0.55, 0xfde047, { emissive: 0xf59e0b, emissiveIntensity: 0.9 });
      }
      return true;
    }

    case 'sheikhjabercauseway': {
      // 48.5 km Sheikh Jaber Al-Ahmad Sea Causeway — sleek asymmetric white dhow-sail cable-stayed bridge!
      b.box(0, 0, 0, 13.0, 0.6, 11.8, 0x0284c7); // Shimmering Kuwait Bay
      b.box(0, 0.6, 0, 12.0, 0.16, 10.6, 0x38bdf8, { opacity: 0.72 });
      // Concrete bridge piers & long sweeping white highway deck spanning Kuwait Bay
      for (const px of [-4.6, -2.0, 2.0, 4.6]) {
        b.box(px, 0.6, 0, 0.7, 1.9, 1.6, 0xcbd5e1);
      }
      b.box(0, 2.4, 0, 12.6, 0.55, 2.2, 0x334155); // dual highway deck
      b.box(0, 2.95, 0, 12.6, 0.14, 0.24, 0xfacc15); // highway lights
      // Iconic 151 m tilted white Dhow-Sail Main Pylon & fan of glowing white stay cables!
      for (let i = 0; i < 6; i++) {
        b.box(-0.6 + i * 0.28, 0.6 + i * 1.6, 0, 0.85, 1.65, 1.2, 0xf8fafc);
      }
      // Crisp stay cables fanning diagonally down to the deck
      for (const cx of [-3.6, -2.2, 2.2, 3.8]) {
        b.box(cx * 0.55, 5.4, 0, Math.abs(cx) * 0.9, 0.14, 0.18, 0xe0f2fe);
      }
      // Artificial Bay Island visitor oasis beside the bridge
      b.box(4.2, 0.6, -3.6, 3.2, 0.7, 2.8, 0x16a34a);
      return true;
    }

    case 'failakaruins': {
      // Ancient Hellenistic Greek Fortress & Temple of Ikaros (Alexander the Great's Gulf outpost) on Failaka Island!
      b.box(0, 0, 3.6, 13.0, 0.55, 4.4, 0x06b6d4); // Turquoise Gulf bay
      b.box(0, 0, -2.0, 13.0, 0.65, 7.6, 0xd97706); // Golden desert island sands
      // Excavated limestone foundation podium of the 4th-century BCE Greek Temple of Artemis
      b.box(0, 0.65, -1.8, 8.8, 0.95, 5.6, 0xe7dcc8);
      // Iconic Ionic fluted limestone columns standing against the desert sky!
      for (const cx of [-3.2, -1.6, 0, 1.6, 3.2]) {
        b.box(cx, 1.6, 0.2, 0.65, cx === 0 ? 3.2 : 4.2, 0.65, 0xf5f0e6);
      }
      b.box(-2.4, 5.8, 0.2, 2.4, 0.65, 0.85, 0xe7dcc8); // broken Greek architrave!
      b.box(2.4, 5.8, 0.2, 2.4, 0.65, 0.85, 0xe7dcc8);
      // Bronze Age Dilmun sanctuary walls behind
      b.box(0, 1.6, -3.4, 6.8, 1.8, 1.4, 0xc2b59b);
      return true;
    }

    default:
      return false;
  }
}

if (import.meta.hot) {
  import.meta.hot.accept(() => {
    window.location.reload();
  });
}
