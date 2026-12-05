export type SculptureCategory =
  | 'all'
  | 'ivri-oil'
  | 'wood-bronze'
  | 'ritual-performance';

export type PlateVariant =
  | 'ivri-series'
  | 'african-scholar'
  | 'child-king'
  | 'litany-delta'
  | 'be-my-guest'
  | 'giant-strides'
  | 'on-my-honour'
  | 'burden-reward';

export interface SculptureWork {
  id: string;
  accession: string;
  title: string;
  year: string;
  category: Exclude<SculptureCategory, 'all'>;
  categoryLabel: string;
  medium: string;
  dimensions: string;
  provenance: string;
  plateVariant: PlateVariant;
  poeticCouplet: string;
  curatorialNote: string;
  formalAnalysis: string;
}

export interface IbiekaDomain {
  id: string;
  title: string;
  subtitle: string;
  countLabel: string;
  description: string;
  glyphs: {
    id: string;
    name: string;
    meaning: string;
    element: string;
  }[];
}

export interface TributeEntry {
  id: string;
  author: string;
  role: string;
  date: string;
  message: string;
}

export const PORTRAIT_IMAGE_PATH = `${import.meta.env.BASE_URL}assets/aistudio/Professor_Nelson_Edewor_a3097e48.jpeg`;

export const BIRTH_DATE_DISPLAY = 'December 5 · Year Unknown';
export const CELEBRATION_DATE_DISPLAY = 'December 5, 2026';
export const AGE_RIDDLE_LABEL = 'Age ? · Kept in Bronze';

export const BIRTHDAY_POEM_CANTOS: {
  numeral: string;
  title: string;
  lines: string[];
}[] = [
  {
    numeral: 'I',
    title: 'Of Erawha-Owhe & The First Chisel',
    lines: [
      'Before the bronze knew fire, before the teak yielded its grain,',
      'December fifth parted the morning mist of Erawha-Owhe,',
      'And placed a questioning light inside the house of Bishop Edewor.',
      'Hands shaped not merely to pray, nor merely to carve,',
      'But to stand at the threshold where timber remembers the forest',
      'And memory refuses to kneel before silence.',
    ],
  },
  {
    numeral: 'II',
    title: 'The Recontextualised Ivri',
    lines: [
      'Out of Urhobo and Isoko shrines you summoned the ancient Ivri—',
      'No longer resting solely in quiet ancestral timber,',
      'You welded its defiant brow to steel pipe, valve, and barrel,',
      'Giving form to a Niger Delta both blessed and bruised by oil.',
      'Where creeks burned black and patience grew weary,',
      'Your mortar and cowries became witnesses that cannot be bribed.',
    ],
  },
  {
    numeral: 'III',
    title: 'Where God and Mortals Meet',
    lines: [
      'From Abraka’s studios to the halls of SOAS in London,',
      'You taught that Bezalel’s spirit still breathes through dust and bronze;',
      'And on the fifth of February, in the 119th Inaugural hour,',
      'You stood as Canon, scholar, and prophet of the visual word—',
      'Naming the wound of a nation soiled in crude,',
      'While lifting art as sanctuary, liturgy, and truth.',
    ],
  },
  {
    numeral: 'IV',
    title: 'From Carved Wood to Living Code',
    lines: [
      'And still the sculptor’s compass widened beyond the foundry:',
      'As Chairman of NTM Technologies, you carved a different monument—',
      'Not in teak or terracotta, yet faithful to the African Scholar.',
      'Inside Solaa’s luminous halls, knowledge finds disciplined companions,',
      'Guarded by verified truth and code-enforced integrity,',
      'So future thinkers climb higher than the tallest palm.',
    ],
  },
  {
    numeral: 'V',
    title: 'The Riddle of the Undated Master',
    lines: [
      'Today the calendar returns to the fifth day of December,',
      'Yet ask the foundry for his age and the bronze falls silent—',
      'Count not by mortal numbers, count the rings in seasoned teak,',
      'Count every Ivri guardian, every line of living code.',
      'May your chisel stay fearless, your pulpit luminous, your joy unbound:',
      'Professor Uyoyou Nelson Edewor—timeless as the morning that answers your name.',
    ],
  },
];

export const MONOGRAPH_PROSE_SECTIONS: {
  heading: string;
  body: string;
}[] = [
  {
    heading: 'Origins & Sacred Craft',
    body: 'Born on a fifth day of December in Erawha-Owhe, Isoko North Local Government Area of Delta State into the family of the late Bishop J.F.K. Edewor—in a year the sculptor leaves as an unsolved riddle to the timber—Uyoyou Nelson Oghenefejiro Edewor grew up where liturgical cadence met indigenous Niger Delta artistry. As both an ordained Reverend Canon and a Professor of Sculpture and Art History at Delta State University (DELSU), Abraka, his life’s work dissolves any false divide between spiritual vocation and material inquiry.',
  },
  {
    heading: 'Nelson’s Niger Delta Formalism',
    body: 'In contemporary Nigerian art history, Prof. Edewor is celebrated as the architect of a neo-traditional sculptural idiom that recontextualizes the indigenous Urhobo and Isoko Ivri (symbol of personal resolve, aggression, and social control). By fusing organic wood, mortar, cowries, and bronze with industrial petroleum cylinders, steel valves, and climbing fibers, his forms articulate environmental protest, regional resilience, and socio-political memory.',
  },
  {
    heading: 'Scholarship & The 119th Inaugural Lecture',
    body: 'A former Postdoctoral Associate Fellow at SOAS, University of London, Prof. Edewor has authored seminal studies on Yoruba woodcarving lineages (including Lamidi Olonade Fakeye), public sculpture standards, and Ibie’ka—his 100-sign ideographic grammar. On February 5, 2026, he delivered DELSU’s 119th Inaugural Lecture, “Where God and Mortals Meet: Nelson Edewor’s Odyssey of Recontextualised Ivri Corpus in a Nation Soiled by Oil.”',
  },
  {
    heading: 'Chairman of NTM Technologies Limited',
    body: 'Extending his lifelong dedication to African scholarship into software architecture, Prof. Edewor serves as Chairman of NTM Technologies Limited in Abraka, the company behind Solaa (solaa.app)—Scholar Organization, Learning Assistance, and Automation. Solaa coordinates a virtual research department of specialized AI colleagues grounded in verified DOIs, retracted-paper screening, and code-level academic governance.',
  },
];

export const SCULPTURAL_WORKS: SculptureWork[] = [
  {
    id: 'giant-strides',
    accession: 'CAT. 2010.01',
    title: 'Giant Strides',
    year: '2010',
    category: 'wood-bronze',
    categoryLabel: 'Monumental Wood & Fiber',
    medium: 'Carved wood, aluminum plates, pigments & palm-tapper fiber',
    dimensions: '307 cm height',
    provenance: 'Studio Monograph Archive, Abraka',
    plateVariant: 'giant-strides',
    poeticCouplet:
      'Bound with the tapper’s rope, the timber refuses gravity and claims the canopy.',
    curatorialNote:
      'Rising over three meters, Giant Strides weaves traditional palm-wine tapper climbing fibers around carved timber and riveted aluminum plates—honoring indigenous ingenuity and self-reliance amid systemic adversity.',
    formalAnalysis:
      'Vertical tension dominates the silhouette: ribbed aluminum bands intersect organic wood grain, recalling both protective armor and the deliberate ascent of the Niger Delta artisan.',
  },
  {
    id: 'african-scholar',
    accession: 'CAT. 2001.04',
    title: 'African Scholar',
    year: '2001',
    category: 'wood-bronze',
    categoryLabel: 'Monumental Wood & Mixed Media',
    medium: 'Carved hardwood & mixed media',
    dimensions: '242 cm height',
    provenance: 'Delta State University Fine Arts Collection',
    plateVariant: 'african-scholar',
    poeticCouplet:
      'A spine of teak holding libraries that no fire or forgetfulness can erase.',
    curatorialNote:
      'Conceived at the dawn of the twenty-first century, African Scholar stands as a prophetic precursor to Edewor’s later digital stewardship—personifying intellectual endurance and cultural rootedness.',
    formalAnalysis:
      'Broad geometric shoulders support a serene, crowned cranial axis incised with ancestral scarification rhythms, balancing monumental weight with contemplative poise.',
  },
  {
    id: 'child-must-be-king',
    accession: 'CAT. 2004.07',
    title: 'The Child Must Be King',
    year: '2004',
    category: 'ritual-performance',
    categoryLabel: 'Ritual Shrine Installation',
    medium: 'Mixed-media assemblage, wood, fabric & ritual emblems',
    dimensions: '320 cm height',
    provenance: 'Contemporary Nigerian Installation Archive',
    plateVariant: 'child-king',
    poeticCouplet:
      'Around the altar of tomorrow, the unspoken future demands its crown.',
    curatorialNote:
      'A towering shrine-like installation operating on deep semiotic and prophetic registers, juxtaposing sacred regalia with stark commentary on Nigeria’s socio-political stewardship of its next generation.',
    formalAnalysis:
      'Concentric altar tiers draw the viewer inward toward an elevated central sovereign motif, framed by ritual verticality and disciplined symmetry.',
  },
  {
    id: 'ivri-series',
    accession: 'CAT. 1997.02',
    title: 'Ivri Sculptures Series',
    year: '1997–1999',
    category: 'ivri-oil',
    categoryLabel: 'Ivri & Oil Formalism',
    medium: 'Wood, mortar & cylindrical petroleum drums',
    dimensions: 'Variable monumental scale',
    provenance: 'Foundational Niger Delta Formalism Series',
    plateVariant: 'ivri-series',
    poeticCouplet:
      'The guardian’s jaw meets the steel drum; ancient resolve answers modern extraction.',
    curatorialNote:
      'The foundational genesis of Nelson’s Niger Delta Formalism. Here, the traditional Urhobo/Isoko Ivri image of protection and defiance is engulfed by industrial oil barrels, indicting corporate-state exploitation.',
    formalAnalysis:
      'Angular robot-like joints and cylindrical pipeline torsos transform ritual guardian posture into an enduring industrial indictment.',
  },
  {
    id: 'litany-niger-delta',
    accession: 'CAT. 2008.03',
    title: 'Litany for the Niger Delta',
    year: '2008',
    category: 'ritual-performance',
    categoryLabel: 'Performance & Ground Sculpture',
    medium: 'Interactive ground installation, earth, metal & found oil relics',
    dimensions: 'Site-responsive floor expanse',
    provenance: 'Niger Delta Ecological Protest Exhibition',
    plateVariant: 'litany-delta',
    poeticCouplet:
      'Every furrow in the soil reads like a psalm written beneath flaring skies.',
    curatorialNote:
      'Created during peak ecological and civic turbulence in the Niger Delta, this participatory ground liturgy invites viewers to walk alongside the scarred topography of an oil-bearing homeland.',
    formalAnalysis:
      'Radial ground conduits converge on a fractured central basin, evoking pipeline networks slicing across deltaic waterways.',
  },
  {
    id: 'on-my-honour',
    accession: 'CAT. 2011.09',
    title: 'On My Honour',
    year: '2011',
    category: 'wood-bronze',
    categoryLabel: 'Cast Bronze',
    medium: 'Lost-wax cast bronze',
    dimensions: '54 cm height',
    provenance: 'Artist’s Private Collection',
    plateVariant: 'on-my-honour',
    poeticCouplet:
      'Molten covenant cooled into bronze: a pledge that outlasts the applause.',
    curatorialNote:
      'Intimate in scale yet immense in moral gravity, On My Honour distills Edewor’s formal vocabulary into noble bronze—meditating on oath, public accountability, and personal integrity.',
    formalAnalysis:
      'Crisp faceted planes catch warm raking light, uniting ceremonial crest geometry with minimalist bronze mass.',
  },
  {
    id: 'be-my-guest',
    accession: 'CAT. 2008.05',
    title: 'Be My Guest',
    year: '2008',
    category: 'wood-bronze',
    categoryLabel: 'Carved Teak',
    medium: 'Hand-carved seasoned teak wood',
    dimensions: '92 cm height',
    provenance: 'DELSU Studio Monograph Archive',
    plateVariant: 'be-my-guest',
    poeticCouplet:
      'Hospitality carved into heartwood—an open threshold that remembers its own strength.',
    curatorialNote:
      'Executed in dense teak, Be My Guest interrogates the irony of generosity and resource hosting, questioning who truly sits at the table of abundance.',
    formalAnalysis:
      'Deep negative spaces carved straight through the teak trunk establish rhythmic light portals across a poised, welcoming posture.',
  },
  {
    id: 'burden-is-our-reward',
    accession: 'CAT. 2006.11',
    title: 'Burden Is Our Reward',
    year: '2006',
    category: 'ivri-oil',
    categoryLabel: 'Ivri & Oil Formalism',
    medium: 'Cast mortar (sand-cement aggregate) & steel bands',
    dimensions: 'Monumental volumetric mass',
    provenance: 'Niger Delta Formalism Monograph',
    plateVariant: 'burden-reward',
    poeticCouplet:
      'Shoulders bowed beneath barrels of plenty, yet knees unbroken against the stone.',
    curatorialNote:
      'A stark volumetric sculpture depicting a crouching figure crushed beneath heavy petroleum cylinders—giving visceral weight to the paradox of wealth beneath impoverished feet.',
    formalAnalysis:
      'Compressed downward vectors pit raw, granular mortar anatomy against the unforgiving geometry of stacked industrial drums.',
  },
];

export const IBIEKA_DOMAINS: IbiekaDomain[] = [
  {
    id: 'human-society',
    title: 'Human Society',
    subtitle: 'Lineage, Covenant & Scholarly Stewardship',
    countLabel: 'Ideographic Register I',
    description:
      'Within Prof. Edewor’s 100-sign Ibie’ka visual grammar, human society glyphs encode communal oath, elder counsel, dignity in labour, and the moral covenant of leadership.',
    glyphs: [
      {
        id: 'scholar-pillar',
        name: 'The Upright Pillar',
        meaning: 'Steadfast academic conscience and generational transmission of wisdom.',
        element: 'Axis & Crown',
      },
      {
        id: 'covenant-knot',
        name: 'The Woven Covenant',
        meaning: 'Mutual responsibility binding artisan, scholar, and community.',
        element: 'Interlocked Arcs',
      },
      {
        id: 'sanctuary-gate',
        name: 'Where Mortals Meet',
        meaning: 'The sacred threshold between divine inspiration and human craft.',
        element: 'Split Arch',
      },
    ],
  },
  {
    id: 'physical-environment',
    title: 'Physical Environment',
    subtitle: 'Mangrove Creeks, Teak & Living Waters',
    countLabel: 'Ideographic Register II',
    description:
      'Rooted in Isoko and Urhobo ecology, these symbols register the pulse of rivers, palm canopies, fertile silt, and the fragile equilibrium of the Niger Delta biosphere.',
    glyphs: [
      {
        id: 'delta-tributary',
        name: 'Forked Estuary',
        meaning: 'The branching rivers carrying memory, sustenance, and seasonal tide.',
        element: 'Triple Current',
      },
      {
        id: 'palm-ascent',
        name: 'Tapper’s Spiral',
        meaning: 'Local resourcefulness rising cleanly above flooded ground.',
        element: 'Helical Rope',
      },
      {
        id: 'heartwood-ring',
        name: 'Seasoned Heartwood',
        meaning: 'Unnumbered Decembers inscribed inside resilient timber—a riddle only the forest knows.',
        element: 'Concentric Grain',
      },
    ],
  },
  {
    id: 'oil-politics',
    title: 'Oil Politics & Resistance',
    subtitle: 'Valves, Flaring Skies & Recontextualised Ivri',
    countLabel: 'Ideographic Register III',
    description:
      'Transforming industrial hardware into visual indictment, this register translates pipelines, crude drums, and gas flares into stark ideograms of justice and ecological restitution.',
    glyphs: [
      {
        id: 'barrel-weight',
        name: 'Pressed Cylinder',
        meaning: 'The paradox of extracted wealth pressing down upon host communities.',
        element: 'Drum & Yoke',
      },
      {
        id: 'flare-torch',
        name: 'Unending Flare',
        meaning: 'Nocturnal fire lighting skies while villages await clean air and dawn.',
        element: 'Vertical Flame',
      },
      {
        id: 'ivri-shield',
        name: 'Armoured Ivri',
        meaning: 'Ancestral resolve forged anew to speak truth without fear.',
        element: 'Twin Horns',
      },
    ],
  },
];

export const INITIAL_TRIBUTES: TributeEntry[] = [
  {
    id: 'tribute-solaa',
    author: 'The Solaa Team',
    role: 'NTM Technologies Limited · Abraka, Delta State',
    date: 'December 5, 2026',
    message:
      'To our Chairman: just as you taught timber, mortar, and bronze to speak fearless truth in Abraka, you taught our code to honour academic integrity. Happy Birthday, Prof.—however many Decembers the foundry keeps hidden, your vision anchors every line of Solaa.',
  },
];
