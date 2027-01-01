/**
 * Directory of app-specific privacy policies hosted on TinkerFern.
 * Used by the /privacy index, the /privacy/apps directory, the /apps page
 * and the shared app-policy layout.
 */
export interface AppPrivacyEntry {
  slug: string;
  path: string;
  /** Short product name shown in lists. */
  name: string;
  /** Platforms the policy applies to. */
  platforms: string;
  /** One-line product description. */
  tagline: string;
}

export const APP_PRIVACY_POLICIES: AppPrivacyEntry[] = [
  {
    slug: 'ahatrove',
    path: '/privacy/ahatrove',
    name: 'AhaTrove',
    platforms: 'Android, Windows',
    tagline: 'Local-first children’s discovery and reading library',
  },
  {
    slug: 'aquamonitor',
    path: '/privacy/aquamonitor',
    name: 'AquaMonitor',
    platforms: 'Android, Windows',
    tagline: 'Aquarium and pond records, care schedules and a local species wiki',
  },
  {
    slug: 'batchlume',
    path: '/privacy/batchlume',
    name: 'Batchlume',
    platforms: 'Windows',
    tagline: 'Local-first batch image studio',
  },
  {
    slug: 'bioterralab',
    path: '/privacy/bioterralab',
    name: 'BioTerraLab',
    platforms: 'Android, Windows',
    tagline: 'Local-first living ecosystem manager',
  },
  {
    slug: 'bodhipath',
    path: '/privacy/bodhipath',
    name: 'Bodhi Path (Pháp Tu 2.0)',
    platforms: 'Android, iOS',
    tagline: 'Vietnamese Buddhist practice, reading and reflection app',
  },
  {
    slug: 'brewery-logbook',
    path: '/privacy/brewery-logbook',
    name: 'Brewery Production Logbook',
    platforms: 'Windows, Android',
    tagline: 'Production and cellar logbook for small breweries',
  },
  {
    slug: 'civimorph',
    path: '/privacy/civimorph',
    name: 'Civimorph: Merge & Evolve',
    platforms: 'Android',
    tagline: 'Offline merge and civilization game',
  },
  {
    slug: 'depositproof',
    path: '/privacy/depositproof',
    name: 'DepositProof',
    platforms: 'Android, Windows',
    tagline: 'Rental evidence and deposit protection workspace',
  },
  {
    slug: 'firstaidnow',
    path: '/privacy/firstaidnow',
    name: 'FirstAid Now',
    platforms: 'Android, iOS',
    tagline: 'Offline first-aid guidance and emergency preparedness',
  },
  {
    slug: 'life-explorer',
    path: '/privacy/life-explorer',
    name: 'BioTerraLab Life Explorer',
    platforms: 'Android, iOS, Windows',
    tagline: 'Offline-first digital natural history museum',
  },
  {
    slug: 'movekit',
    path: '/privacy/movekit',
    name: 'MoveKit',
    platforms: 'Windows, Android',
    tagline: 'Moving inventory and box-label manager',
  },
  {
    slug: 'namerly',
    path: '/namerly-privacy-policy',
    name: 'Namerly',
    platforms: 'Windows',
    tagline: 'Safe batch file renamer',
  },
  {
    slug: 'reeflens',
    path: '/privacy/reeflens',
    name: 'ReefLens',
    platforms: 'Android',
    tagline: 'Reef photography, coral journal and growth tracking',
  },
  {
    slug: 'sdsstation',
    path: '/privacy/sdsstation',
    name: 'SDS Station',
    platforms: 'Windows, LAN browser portal',
    tagline: 'Offline chemical inventory and safety data sheet manager',
  },
  {
    slug: 'sheetneat',
    path: '/privacy/sheetneat',
    name: 'SheetNeat',
    platforms: 'Windows',
    tagline: 'Local-first CSV and Excel cleaner',
  },
  {
    slug: 'skillcheck',
    path: '/privacy/skillcheck',
    name: 'SkillCheck First Aid',
    platforms: 'Windows, Android',
    tagline: 'Independent first-aid skills assessment desk',
  },
];
