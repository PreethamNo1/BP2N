export interface VerifiedMedia {
  url: string;
  credit: string;
  license: string;
  licenseUrl: string;
  commonsPage: string;
}

/**
 * Verified freely licensed photos from Wikimedia Commons with exact author & license.
 * Destinations without an entry here render the branded "Photo coming soon" placeholder.
 */
export const VERIFIED_COMMONS_IMAGES: Record<string, VerifiedMedia> = {
  malpe: {
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Malpe_beach_2.jpg?width=800',
    credit: 'KshitizBathwal',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Malpe_beach_2.jpg'
  },
  stMarys: {
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/St._Mary's_Island,_Udupi.jpg?width=800",
    credit: 'Shravan Kamath94',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    commonsPage: "https://commons.wikimedia.org/wiki/File:St._Mary's_Island,_Udupi.jpg"
  },
  krishnaMatha: {
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Udupi_Sri_Krishna_Matha_Temple.jpg?width=800',
    credit: 'Ashok Prabhakaran',
    license: 'CC BY-SA 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Udupi_Sri_Krishna_Matha_Temple.jpg'
  },
  kaup: {
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kaup_beach,_Udupi,_Karnataka_01.jpg?width=800',
    credit: 'Subhashish Panigrahi (Psubhashish)',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Kaup_beach,_Udupi,_Karnataka_01.jpg'
  },
  kaupAlt: {
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kaup_beach,_Udupi,_Karnataka_16.jpg?width=800',
    credit: 'Subhashish Panigrahi (Psubhashish)',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Kaup_beach,_Udupi,_Karnataka_16.jpg'
  },
  malpeBridge: {
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Floating_bridge,_Malpe_beach.jpg?width=800',
    credit: 'Nativeplants garden',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Floating_bridge,_Malpe_beach.jpg'
  },
  hampi: {
    url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Stone_chariot,_Hampi.jpg?width=800',
    credit: 'Ankit Darsi',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    commonsPage: 'https://commons.wikimedia.org/wiki/File:Stone_chariot,_Hampi.jpg'
  }
};
