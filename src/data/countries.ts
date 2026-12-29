export type Continent =
  | 'Africa'
  | 'Asia'
  | 'Europe'
  | 'North America'
  | 'South America'
  | 'Oceania';

export const CONTINENTS: Continent[] = [
  'Europe',
  'Asia',
  'Africa',
  'North America',
  'South America',
  'Oceania',
];

export interface CountryMeta {
  /** ISO 3166-1 numeric code (3-digit string matching world-atlas/countries-50m.json), or 'XKX' for Kosovo */
  id: string;
  /** ISO 3166-1 alpha-2 code for flag rendering */
  iso2: string;
  /** Canonical display name */
  name: string;
  /** Accepted aliases / common variants */
  aliases?: string[];
  /** Display capital city */
  capital: string;
  /** Accepted capital answers (including multi-capital states and alternate spellings) */
  capitalAliases?: string[];
  continent: Continent;
  subregion: string;
  /** Optional explicit focus center [lon, lat] for edge-case islands or archipelagos */
  focusCenter?: [number, number];
  /** True if missing geometry in 50m Natural Earth and needs synthetic island geometry */
  syntheticIsland?: { lon: number; lat: number; radiusDeg: number };
}

export function iso2ToFlag(iso2: string): string {
  if (!iso2 || iso2.length !== 2) return '🏳️';
  const base = 0x1f1e6;
  const a = iso2.toUpperCase().charCodeAt(0) - 65;
  const b = iso2.toUpperCase().charCodeAt(1) - 65;
  if (a < 0 || a > 25 || b < 0 || b > 25) return '🏳️';
  return String.fromCodePoint(base + a, base + b);
}

/**
 * 197 Sovereign States (193 UN Member States + Vatican City + Palestine + Taiwan + Kosovo)
 * Every entry is verified against world-atlas/countries-50m.json.
 */
export const COUNTRIES: CountryMeta[] = [
  // ===================== EUROPE (46) =====================
  {
    id: '008',
    iso2: 'AL',
    name: 'Albania',
    capital: 'Tirana',
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '020',
    iso2: 'AD',
    name: 'Andorra',
    capital: 'Andorra la Vella',
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '040',
    iso2: 'AT',
    name: 'Austria',
    capital: 'Vienna',
    capitalAliases: ['Wien'],
    continent: 'Europe',
    subregion: 'Central Europe',
  },
  {
    id: '112',
    iso2: 'BY',
    name: 'Belarus',
    capital: 'Minsk',
    continent: 'Europe',
    subregion: 'Eastern Europe',
  },
  {
    id: '056',
    iso2: 'BE',
    name: 'Belgium',
    capital: 'Brussels',
    capitalAliases: ['Bruxelles', 'Brussel'],
    continent: 'Europe',
    subregion: 'Western Europe',
  },
  {
    id: '070',
    iso2: 'BA',
    name: 'Bosnia and Herzegovina',
    aliases: ['Bosnia', 'Bosnia & Herzegovina', 'BiH', 'Bosnia and Herz'],
    capital: 'Sarajevo',
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '100',
    iso2: 'BG',
    name: 'Bulgaria',
    capital: 'Sofia',
    continent: 'Europe',
    subregion: 'Eastern Europe',
  },
  {
    id: '191',
    iso2: 'HR',
    name: 'Croatia',
    capital: 'Zagreb',
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '196',
    iso2: 'CY',
    name: 'Cyprus',
    capital: 'Nicosia',
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '203',
    iso2: 'CZ',
    name: 'Czechia',
    aliases: ['Czech Republic', 'Czech'],
    capital: 'Prague',
    capitalAliases: ['Praha'],
    continent: 'Europe',
    subregion: 'Central Europe',
  },
  {
    id: '208',
    iso2: 'DK',
    name: 'Denmark',
    capital: 'Copenhagen',
    capitalAliases: ['Kobenhavn', 'København'],
    continent: 'Europe',
    subregion: 'Northern Europe',
  },
  {
    id: '233',
    iso2: 'EE',
    name: 'Estonia',
    capital: 'Tallinn',
    continent: 'Europe',
    subregion: 'Northern Europe',
  },
  {
    id: '246',
    iso2: 'FI',
    name: 'Finland',
    capital: 'Helsinki',
    continent: 'Europe',
    subregion: 'Northern Europe',
  },
  {
    id: '250',
    iso2: 'FR',
    name: 'France',
    capital: 'Paris',
    continent: 'Europe',
    subregion: 'Western Europe',
    focusCenter: [2.2, 46.6],
  },
  {
    id: '276',
    iso2: 'DE',
    name: 'Germany',
    aliases: ['Deutschland'],
    capital: 'Berlin',
    continent: 'Europe',
    subregion: 'Western Europe',
  },
  {
    id: '300',
    iso2: 'GR',
    name: 'Greece',
    aliases: ['Hellas'],
    capital: 'Athens',
    capitalAliases: ['Athina'],
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '348',
    iso2: 'HU',
    name: 'Hungary',
    capital: 'Budapest',
    continent: 'Europe',
    subregion: 'Central Europe',
  },
  {
    id: '352',
    iso2: 'IS',
    name: 'Iceland',
    capital: 'Reykjavík',
    capitalAliases: ['Reykjavik'],
    continent: 'Europe',
    subregion: 'Northern Europe',
  },
  {
    id: '372',
    iso2: 'IE',
    name: 'Ireland',
    aliases: ['Republic of Ireland', 'Eire'],
    capital: 'Dublin',
    continent: 'Europe',
    subregion: 'Northern Europe',
  },
  {
    id: '380',
    iso2: 'IT',
    name: 'Italy',
    aliases: ['Italia'],
    capital: 'Rome',
    capitalAliases: ['Roma'],
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: 'XKX',
    iso2: 'XK',
    name: 'Kosovo',
    capital: 'Pristina',
    capitalAliases: ['Prishtina', 'Priština'],
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '428',
    iso2: 'LV',
    name: 'Latvia',
    capital: 'Riga',
    continent: 'Europe',
    subregion: 'Northern Europe',
  },
  {
    id: '438',
    iso2: 'LI',
    name: 'Liechtenstein',
    capital: 'Vaduz',
    continent: 'Europe',
    subregion: 'Western Europe',
  },
  {
    id: '440',
    iso2: 'LT',
    name: 'Lithuania',
    capital: 'Vilnius',
    continent: 'Europe',
    subregion: 'Northern Europe',
  },
  {
    id: '442',
    iso2: 'LU',
    name: 'Luxembourg',
    capital: 'Luxembourg',
    capitalAliases: ['Luxembourg City'],
    continent: 'Europe',
    subregion: 'Western Europe',
  },
  {
    id: '470',
    iso2: 'MT',
    name: 'Malta',
    capital: 'Valletta',
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '498',
    iso2: 'MD',
    name: 'Moldova',
    capital: 'Chișinău',
    capitalAliases: ['Chisinau', 'Kishinev'],
    continent: 'Europe',
    subregion: 'Eastern Europe',
  },
  {
    id: '492',
    iso2: 'MC',
    name: 'Monaco',
    capital: 'Monaco',
    capitalAliases: ['Monte Carlo', 'Monaco-Ville'],
    continent: 'Europe',
    subregion: 'Western Europe',
  },
  {
    id: '499',
    iso2: 'ME',
    name: 'Montenegro',
    capital: 'Podgorica',
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '528',
    iso2: 'NL',
    name: 'Netherlands',
    aliases: ['The Netherlands', 'Holland'],
    capital: 'Amsterdam',
    capitalAliases: ['The Hague'],
    continent: 'Europe',
    subregion: 'Western Europe',
  },
  {
    id: '807',
    iso2: 'MK',
    name: 'North Macedonia',
    aliases: ['Macedonia', 'FYROM'],
    capital: 'Skopje',
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '578',
    iso2: 'NO',
    name: 'Norway',
    capital: 'Oslo',
    continent: 'Europe',
    subregion: 'Northern Europe',
    focusCenter: [10.0, 62.0],
  },
  {
    id: '616',
    iso2: 'PL',
    name: 'Poland',
    capital: 'Warsaw',
    capitalAliases: ['Warszawa'],
    continent: 'Europe',
    subregion: 'Central Europe',
  },
  {
    id: '620',
    iso2: 'PT',
    name: 'Portugal',
    capital: 'Lisbon',
    capitalAliases: ['Lisboa'],
    continent: 'Europe',
    subregion: 'Southern Europe',
    focusCenter: [-8.0, 39.6],
  },
  {
    id: '642',
    iso2: 'RO',
    name: 'Romania',
    capital: 'Bucharest',
    capitalAliases: ['Bucuresti', 'București'],
    continent: 'Europe',
    subregion: 'Eastern Europe',
  },
  {
    id: '643',
    iso2: 'RU',
    name: 'Russia',
    aliases: ['Russian Federation'],
    capital: 'Moscow',
    capitalAliases: ['Moskva'],
    continent: 'Europe',
    subregion: 'Eastern Europe',
    focusCenter: [85.0, 62.0],
  },
  {
    id: '674',
    iso2: 'SM',
    name: 'San Marino',
    capital: 'San Marino',
    capitalAliases: ['City of San Marino'],
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '688',
    iso2: 'RS',
    name: 'Serbia',
    capital: 'Belgrade',
    capitalAliases: ['Beograd'],
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '703',
    iso2: 'SK',
    name: 'Slovakia',
    aliases: ['Slovak Republic'],
    capital: 'Bratislava',
    continent: 'Europe',
    subregion: 'Central Europe',
  },
  {
    id: '705',
    iso2: 'SI',
    name: 'Slovenia',
    capital: 'Ljubljana',
    continent: 'Europe',
    subregion: 'Southern Europe',
  },
  {
    id: '724',
    iso2: 'ES',
    name: 'Spain',
    aliases: ['Espana', 'España'],
    capital: 'Madrid',
    continent: 'Europe',
    subregion: 'Southern Europe',
    focusCenter: [-3.7, 40.2],
  },
  {
    id: '752',
    iso2: 'SE',
    name: 'Sweden',
    capital: 'Stockholm',
    continent: 'Europe',
    subregion: 'Northern Europe',
  },
  {
    id: '756',
    iso2: 'CH',
    name: 'Switzerland',
    capital: 'Bern',
    capitalAliases: ['Berne'],
    continent: 'Europe',
    subregion: 'Western Europe',
  },
  {
    id: '804',
    iso2: 'UA',
    name: 'Ukraine',
    capital: 'Kyiv',
    capitalAliases: ['Kiev'],
    continent: 'Europe',
    subregion: 'Eastern Europe',
  },
  {
    id: '826',
    iso2: 'GB',
    name: 'United Kingdom',
    aliases: ['UK', 'Britain', 'Great Britain', 'England'],
    capital: 'London',
    continent: 'Europe',
    subregion: 'Northern Europe',
  },
  {
    id: '336',
    iso2: 'VA',
    name: 'Vatican City',
    aliases: ['Vatican', 'Holy See'],
    capital: 'Vatican City',
    capitalAliases: ['Vatican'],
    continent: 'Europe',
    subregion: 'Southern Europe',
  },

  // ===================== ASIA (49) =====================
  {
    id: '004',
    iso2: 'AF',
    name: 'Afghanistan',
    capital: 'Kabul',
    continent: 'Asia',
    subregion: 'South Asia',
  },
  {
    id: '051',
    iso2: 'AM',
    name: 'Armenia',
    capital: 'Yerevan',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '031',
    iso2: 'AZ',
    name: 'Azerbaijan',
    capital: 'Baku',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '048',
    iso2: 'BH',
    name: 'Bahrain',
    capital: 'Manama',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '050',
    iso2: 'BD',
    name: 'Bangladesh',
    capital: 'Dhaka',
    capitalAliases: ['Dacca'],
    continent: 'Asia',
    subregion: 'South Asia',
  },
  {
    id: '064',
    iso2: 'BT',
    name: 'Bhutan',
    capital: 'Thimphu',
    continent: 'Asia',
    subregion: 'South Asia',
  },
  {
    id: '096',
    iso2: 'BN',
    name: 'Brunei',
    aliases: ['Brunei Darussalam'],
    capital: 'Bandar Seri Begawan',
    capitalAliases: ['BSB'],
    continent: 'Asia',
    subregion: 'Southeast Asia',
  },
  {
    id: '116',
    iso2: 'KH',
    name: 'Cambodia',
    capital: 'Phnom Penh',
    continent: 'Asia',
    subregion: 'Southeast Asia',
  },
  {
    id: '156',
    iso2: 'CN',
    name: 'China',
    aliases: ["People's Republic of China", 'PRC'],
    capital: 'Beijing',
    capitalAliases: ['Peking'],
    continent: 'Asia',
    subregion: 'East Asia',
  },
  {
    id: '268',
    iso2: 'GE',
    name: 'Georgia',
    capital: 'Tbilisi',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '356',
    iso2: 'IN',
    name: 'India',
    capital: 'New Delhi',
    capitalAliases: ['Delhi'],
    continent: 'Asia',
    subregion: 'South Asia',
  },
  {
    id: '360',
    iso2: 'ID',
    name: 'Indonesia',
    capital: 'Jakarta',
    capitalAliases: ['Nusantara'],
    continent: 'Asia',
    subregion: 'Southeast Asia',
    focusCenter: [114.0, -2.5],
  },
  {
    id: '364',
    iso2: 'IR',
    name: 'Iran',
    aliases: ['Islamic Republic of Iran', 'Persia'],
    capital: 'Tehran',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '368',
    iso2: 'IQ',
    name: 'Iraq',
    capital: 'Baghdad',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '376',
    iso2: 'IL',
    name: 'Israel',
    capital: 'Jerusalem',
    capitalAliases: ['Tel Aviv'],
    continent: 'Asia',
    subregion: 'Western Asia',
    focusCenter: [34.85, 31.05],
  },
  {
    id: '392',
    iso2: 'JP',
    name: 'Japan',
    aliases: ['Nippon', 'Nihon'],
    capital: 'Tokyo',
    continent: 'Asia',
    subregion: 'East Asia',
  },
  {
    id: '400',
    iso2: 'JO',
    name: 'Jordan',
    capital: 'Amman',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '398',
    iso2: 'KZ',
    name: 'Kazakhstan',
    capital: 'Astana',
    capitalAliases: ['Nur-Sultan', 'Nursultan'],
    continent: 'Asia',
    subregion: 'Central Asia',
  },
  {
    id: '414',
    iso2: 'KW',
    name: 'Kuwait',
    capital: 'Kuwait City',
    capitalAliases: ['Kuwait'],
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '417',
    iso2: 'KG',
    name: 'Kyrgyzstan',
    aliases: ['Kyrgyz Republic'],
    capital: 'Bishkek',
    continent: 'Asia',
    subregion: 'Central Asia',
  },
  {
    id: '418',
    iso2: 'LA',
    name: 'Laos',
    aliases: ["Lao People's Democratic Republic"],
    capital: 'Vientiane',
    continent: 'Asia',
    subregion: 'Southeast Asia',
  },
  {
    id: '422',
    iso2: 'LB',
    name: 'Lebanon',
    capital: 'Beirut',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '458',
    iso2: 'MY',
    name: 'Malaysia',
    capital: 'Kuala Lumpur',
    capitalAliases: ['Putrajaya', 'KL'],
    continent: 'Asia',
    subregion: 'Southeast Asia',
    focusCenter: [102.2, 4.2],
  },
  {
    id: '462',
    iso2: 'MV',
    name: 'Maldives',
    aliases: ['The Maldives'],
    capital: 'Malé',
    capitalAliases: ['Male'],
    continent: 'Asia',
    subregion: 'South Asia',
    focusCenter: [73.5, 4.17],
  },
  {
    id: '496',
    iso2: 'MN',
    name: 'Mongolia',
    capital: 'Ulaanbaatar',
    capitalAliases: ['Ulan Bator'],
    continent: 'Asia',
    subregion: 'East Asia',
  },
  {
    id: '104',
    iso2: 'MM',
    name: 'Myanmar',
    aliases: ['Burma'],
    capital: 'Naypyidaw',
    capitalAliases: ['Nay Pyi Taw', 'Naypyitaw'],
    continent: 'Asia',
    subregion: 'Southeast Asia',
  },
  {
    id: '524',
    iso2: 'NP',
    name: 'Nepal',
    capital: 'Kathmandu',
    continent: 'Asia',
    subregion: 'South Asia',
  },
  {
    id: '408',
    iso2: 'KP',
    name: 'North Korea',
    aliases: ['DPRK', "Democratic People's Republic of Korea"],
    capital: 'Pyongyang',
    continent: 'Asia',
    subregion: 'East Asia',
  },
  {
    id: '512',
    iso2: 'OM',
    name: 'Oman',
    capital: 'Muscat',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '586',
    iso2: 'PK',
    name: 'Pakistan',
    capital: 'Islamabad',
    continent: 'Asia',
    subregion: 'South Asia',
  },
  {
    id: '275',
    iso2: 'PS',
    name: 'Palestine',
    aliases: ['State of Palestine'],
    capital: 'Ramallah / East Jerusalem',
    capitalAliases: ['Ramallah', 'Jerusalem', 'East Jerusalem'],
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '608',
    iso2: 'PH',
    name: 'Philippines',
    aliases: ['The Philippines'],
    capital: 'Manila',
    continent: 'Asia',
    subregion: 'Southeast Asia',
  },
  {
    id: '634',
    iso2: 'QA',
    name: 'Qatar',
    capital: 'Doha',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '682',
    iso2: 'SA',
    name: 'Saudi Arabia',
    aliases: ['KSA'],
    capital: 'Riyadh',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '702',
    iso2: 'SG',
    name: 'Singapore',
    capital: 'Singapore',
    capitalAliases: ['Singapore City'],
    continent: 'Asia',
    subregion: 'Southeast Asia',
  },
  {
    id: '410',
    iso2: 'KR',
    name: 'South Korea',
    aliases: ['Republic of Korea', 'ROK', 'Korea'],
    capital: 'Seoul',
    continent: 'Asia',
    subregion: 'East Asia',
  },
  {
    id: '144',
    iso2: 'LK',
    name: 'Sri Lanka',
    aliases: ['Ceylon'],
    capital: 'Sri Jayawardenepura Kotte',
    capitalAliases: ['Colombo', 'Kotte', 'Jayawardenepura Kotte'],
    continent: 'Asia',
    subregion: 'South Asia',
  },
  {
    id: '760',
    iso2: 'SY',
    name: 'Syria',
    aliases: ['Syrian Arab Republic'],
    capital: 'Damascus',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '158',
    iso2: 'TW',
    name: 'Taiwan',
    aliases: ['Republic of China', 'ROC'],
    capital: 'Taipei',
    continent: 'Asia',
    subregion: 'East Asia',
  },
  {
    id: '762',
    iso2: 'TJ',
    name: 'Tajikistan',
    capital: 'Dushanbe',
    continent: 'Asia',
    subregion: 'Central Asia',
  },
  {
    id: '764',
    iso2: 'TH',
    name: 'Thailand',
    aliases: ['Siam'],
    capital: 'Bangkok',
    capitalAliases: ['Krung Thep'],
    continent: 'Asia',
    subregion: 'Southeast Asia',
  },
  {
    id: '626',
    iso2: 'TL',
    name: 'Timor-Leste',
    aliases: ['East Timor'],
    capital: 'Dili',
    continent: 'Asia',
    subregion: 'Southeast Asia',
  },
  {
    id: '792',
    iso2: 'TR',
    name: 'Türkiye',
    aliases: ['Turkey', 'Turkiye'],
    capital: 'Ankara',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '795',
    iso2: 'TM',
    name: 'Turkmenistan',
    capital: 'Ashgabat',
    continent: 'Asia',
    subregion: 'Central Asia',
  },
  {
    id: '784',
    iso2: 'AE',
    name: 'United Arab Emirates',
    aliases: ['UAE', 'Emirates'],
    capital: 'Abu Dhabi',
    continent: 'Asia',
    subregion: 'Western Asia',
  },
  {
    id: '860',
    iso2: 'UZ',
    name: 'Uzbekistan',
    capital: 'Tashkent',
    continent: 'Asia',
    subregion: 'Central Asia',
  },
  {
    id: '704',
    iso2: 'VN',
    name: 'Vietnam',
    aliases: ['Viet Nam'],
    capital: 'Hanoi',
    capitalAliases: ['Ha Noi'],
    continent: 'Asia',
    subregion: 'Southeast Asia',
    focusCenter: [108.2, 14.0],
  },
  {
    id: '887',
    iso2: 'YE',
    name: 'Yemen',
    capital: "Sana'a",
    capitalAliases: ['Sanaa', 'Sana', 'Aden'],
    continent: 'Asia',
    subregion: 'Western Asia',
  },

  // ===================== AFRICA (54) =====================
  {
    id: '012',
    iso2: 'DZ',
    name: 'Algeria',
    capital: 'Algiers',
    continent: 'Africa',
    subregion: 'North Africa',
  },
  {
    id: '024',
    iso2: 'AO',
    name: 'Angola',
    capital: 'Luanda',
    continent: 'Africa',
    subregion: 'Central Africa',
  },
  {
    id: '204',
    iso2: 'BJ',
    name: 'Benin',
    capital: 'Porto-Novo',
    capitalAliases: ['Porto Novo', 'Cotonou'],
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '072',
    iso2: 'BW',
    name: 'Botswana',
    capital: 'Gaborone',
    continent: 'Africa',
    subregion: 'Southern Africa',
  },
  {
    id: '854',
    iso2: 'BF',
    name: 'Burkina Faso',
    capital: 'Ouagadougou',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '108',
    iso2: 'BI',
    name: 'Burundi',
    capital: 'Gitega',
    capitalAliases: ['Bujumbura'],
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '132',
    iso2: 'CV',
    name: 'Cabo Verde',
    aliases: ['Cape Verde'],
    capital: 'Praia',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '120',
    iso2: 'CM',
    name: 'Cameroon',
    capital: 'Yaoundé',
    capitalAliases: ['Yaounde'],
    continent: 'Africa',
    subregion: 'Central Africa',
  },
  {
    id: '140',
    iso2: 'CF',
    name: 'Central African Republic',
    aliases: ['CAR', 'Central African Rep'],
    capital: 'Bangui',
    continent: 'Africa',
    subregion: 'Central Africa',
  },
  {
    id: '148',
    iso2: 'TD',
    name: 'Chad',
    capital: "N'Djamena",
    capitalAliases: ['Ndjamena', 'N Djamena'],
    continent: 'Africa',
    subregion: 'Central Africa',
  },
  {
    id: '174',
    iso2: 'KM',
    name: 'Comoros',
    aliases: ['The Comoros'],
    capital: 'Moroni',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '180',
    iso2: 'CD',
    name: 'Democratic Republic of the Congo',
    aliases: ['DR Congo', 'DRC', 'Congo-Kinshasa', 'Dem Rep Congo', 'Dem. Rep. Congo', 'Zaire'],
    capital: 'Kinshasa',
    continent: 'Africa',
    subregion: 'Central Africa',
  },
  {
    id: '178',
    iso2: 'CG',
    name: 'Republic of the Congo',
    aliases: ['Congo', 'Congo-Brazzaville', 'Congo Republic'],
    capital: 'Brazzaville',
    continent: 'Africa',
    subregion: 'Central Africa',
  },
  {
    id: '384',
    iso2: 'CI',
    name: "Côte d'Ivoire",
    aliases: ['Ivory Coast', "Cote d'Ivoire", 'Cote d Ivoire'],
    capital: 'Yamoussoukro',
    capitalAliases: ['Abidjan'],
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '262',
    iso2: 'DJ',
    name: 'Djibouti',
    capital: 'Djibouti',
    capitalAliases: ['Djibouti City'],
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '818',
    iso2: 'EG',
    name: 'Egypt',
    capital: 'Cairo',
    continent: 'Africa',
    subregion: 'North Africa',
  },
  {
    id: '226',
    iso2: 'GQ',
    name: 'Equatorial Guinea',
    aliases: ['Eq. Guinea', 'Eq Guinea'],
    capital: 'Malabo',
    capitalAliases: ['Ciudad de la Paz', 'Oyala'],
    continent: 'Africa',
    subregion: 'Central Africa',
  },
  {
    id: '232',
    iso2: 'ER',
    name: 'Eritrea',
    capital: 'Asmara',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '748',
    iso2: 'SZ',
    name: 'Eswatini',
    aliases: ['Swaziland', 'eSwatini'],
    capital: 'Mbabane',
    capitalAliases: ['Lobamba'],
    continent: 'Africa',
    subregion: 'Southern Africa',
  },
  {
    id: '231',
    iso2: 'ET',
    name: 'Ethiopia',
    capital: 'Addis Ababa',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '266',
    iso2: 'GA',
    name: 'Gabon',
    capital: 'Libreville',
    continent: 'Africa',
    subregion: 'Central Africa',
  },
  {
    id: '270',
    iso2: 'GM',
    name: 'Gambia',
    aliases: ['The Gambia'],
    capital: 'Banjul',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '288',
    iso2: 'GH',
    name: 'Ghana',
    capital: 'Accra',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '324',
    iso2: 'GN',
    name: 'Guinea',
    capital: 'Conakry',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '624',
    iso2: 'GW',
    name: 'Guinea-Bissau',
    aliases: ['Guinea Bissau'],
    capital: 'Bissau',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '404',
    iso2: 'KE',
    name: 'Kenya',
    capital: 'Nairobi',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '426',
    iso2: 'LS',
    name: 'Lesotho',
    capital: 'Maseru',
    continent: 'Africa',
    subregion: 'Southern Africa',
  },
  {
    id: '430',
    iso2: 'LR',
    name: 'Liberia',
    capital: 'Monrovia',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '434',
    iso2: 'LY',
    name: 'Libya',
    capital: 'Tripoli',
    continent: 'Africa',
    subregion: 'North Africa',
  },
  {
    id: '450',
    iso2: 'MG',
    name: 'Madagascar',
    capital: 'Antananarivo',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '454',
    iso2: 'MW',
    name: 'Malawi',
    capital: 'Lilongwe',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '466',
    iso2: 'ML',
    name: 'Mali',
    capital: 'Bamako',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '478',
    iso2: 'MR',
    name: 'Mauritania',
    capital: 'Nouakchott',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '480',
    iso2: 'MU',
    name: 'Mauritius',
    capital: 'Port Louis',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '504',
    iso2: 'MA',
    name: 'Morocco',
    capital: 'Rabat',
    continent: 'Africa',
    subregion: 'North Africa',
  },
  {
    id: '508',
    iso2: 'MZ',
    name: 'Mozambique',
    capital: 'Maputo',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '516',
    iso2: 'NA',
    name: 'Namibia',
    capital: 'Windhoek',
    continent: 'Africa',
    subregion: 'Southern Africa',
  },
  {
    id: '562',
    iso2: 'NE',
    name: 'Niger',
    capital: 'Niamey',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '566',
    iso2: 'NG',
    name: 'Nigeria',
    capital: 'Abuja',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '646',
    iso2: 'RW',
    name: 'Rwanda',
    capital: 'Kigali',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '678',
    iso2: 'ST',
    name: 'São Tomé and Príncipe',
    aliases: ['Sao Tome and Principe', 'Sao Tome', 'São Tomé'],
    capital: 'São Tomé',
    capitalAliases: ['Sao Tome'],
    continent: 'Africa',
    subregion: 'Central Africa',
  },
  {
    id: '686',
    iso2: 'SN',
    name: 'Senegal',
    capital: 'Dakar',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '690',
    iso2: 'SC',
    name: 'Seychelles',
    aliases: ['The Seychelles'],
    capital: 'Victoria',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '694',
    iso2: 'SL',
    name: 'Sierra Leone',
    capital: 'Freetown',
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '706',
    iso2: 'SO',
    name: 'Somalia',
    capital: 'Mogadishu',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '710',
    iso2: 'ZA',
    name: 'South Africa',
    aliases: ['RSA'],
    capital: 'Pretoria / Cape Town / Bloemfontein',
    capitalAliases: ['Pretoria', 'Cape Town', 'Bloemfontein'],
    continent: 'Africa',
    subregion: 'Southern Africa',
  },
  {
    id: '728',
    iso2: 'SS',
    name: 'South Sudan',
    aliases: ['S. Sudan'],
    capital: 'Juba',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '729',
    iso2: 'SD',
    name: 'Sudan',
    capital: 'Khartoum',
    continent: 'Africa',
    subregion: 'North Africa',
  },
  {
    id: '834',
    iso2: 'TZ',
    name: 'Tanzania',
    capital: 'Dodoma',
    capitalAliases: ['Dar es Salaam'],
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '768',
    iso2: 'TG',
    name: 'Togo',
    capital: 'Lomé',
    capitalAliases: ['Lome'],
    continent: 'Africa',
    subregion: 'West Africa',
  },
  {
    id: '788',
    iso2: 'TN',
    name: 'Tunisia',
    capital: 'Tunis',
    continent: 'Africa',
    subregion: 'North Africa',
  },
  {
    id: '800',
    iso2: 'UG',
    name: 'Uganda',
    capital: 'Kampala',
    continent: 'Africa',
    subregion: 'East Africa',
  },
  {
    id: '894',
    iso2: 'ZM',
    name: 'Zambia',
    capital: 'Lusaka',
    continent: 'Africa',
    subregion: 'Southern Africa',
  },
  {
    id: '716',
    iso2: 'ZW',
    name: 'Zimbabwe',
    capital: 'Harare',
    continent: 'Africa',
    subregion: 'Southern Africa',
  },

  // ===================== NORTH AMERICA (23) =====================
  {
    id: '028',
    iso2: 'AG',
    name: 'Antigua and Barbuda',
    aliases: ['Antigua & Barbuda', 'Antigua'],
    capital: "St. John's",
    capitalAliases: ['Saint Johns', "Saint John's", 'St Johns'],
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '044',
    iso2: 'BS',
    name: 'Bahamas',
    aliases: ['The Bahamas'],
    capital: 'Nassau',
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '052',
    iso2: 'BB',
    name: 'Barbados',
    capital: 'Bridgetown',
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '084',
    iso2: 'BZ',
    name: 'Belize',
    capital: 'Belmopan',
    continent: 'North America',
    subregion: 'Central America',
  },
  {
    id: '124',
    iso2: 'CA',
    name: 'Canada',
    capital: 'Ottawa',
    continent: 'North America',
    subregion: 'Northern America',
    focusCenter: [-96.0, 56.0],
  },
  {
    id: '188',
    iso2: 'CR',
    name: 'Costa Rica',
    capital: 'San José',
    capitalAliases: ['San Jose'],
    continent: 'North America',
    subregion: 'Central America',
  },
  {
    id: '192',
    iso2: 'CU',
    name: 'Cuba',
    capital: 'Havana',
    capitalAliases: ['La Habana'],
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '212',
    iso2: 'DM',
    name: 'Dominica',
    capital: 'Roseau',
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '214',
    iso2: 'DO',
    name: 'Dominican Republic',
    aliases: ['Dominican Rep', 'DR'],
    capital: 'Santo Domingo',
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '222',
    iso2: 'SV',
    name: 'El Salvador',
    capital: 'San Salvador',
    continent: 'North America',
    subregion: 'Central America',
  },
  {
    id: '308',
    iso2: 'GD',
    name: 'Grenada',
    capital: "St. George's",
    capitalAliases: ["Saint George's", 'Saint Georges', 'St Georges'],
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '320',
    iso2: 'GT',
    name: 'Guatemala',
    capital: 'Guatemala City',
    capitalAliases: ['Guatemala'],
    continent: 'North America',
    subregion: 'Central America',
  },
  {
    id: '332',
    iso2: 'HT',
    name: 'Haiti',
    capital: 'Port-au-Prince',
    capitalAliases: ['Port au Prince'],
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '340',
    iso2: 'HN',
    name: 'Honduras',
    capital: 'Tegucigalpa',
    continent: 'North America',
    subregion: 'Central America',
  },
  {
    id: '388',
    iso2: 'JM',
    name: 'Jamaica',
    capital: 'Kingston',
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '484',
    iso2: 'MX',
    name: 'Mexico',
    capital: 'Mexico City',
    capitalAliases: ['Ciudad de Mexico', 'CDMX'],
    continent: 'North America',
    subregion: 'Central America',
  },
  {
    id: '558',
    iso2: 'NI',
    name: 'Nicaragua',
    capital: 'Managua',
    continent: 'North America',
    subregion: 'Central America',
  },
  {
    id: '591',
    iso2: 'PA',
    name: 'Panama',
    capital: 'Panama City',
    capitalAliases: ['Panama'],
    continent: 'North America',
    subregion: 'Central America',
  },
  {
    id: '659',
    iso2: 'KN',
    name: 'Saint Kitts and Nevis',
    aliases: ['St. Kitts and Nevis', 'St Kitts and Nevis', 'Saint Kitts', 'St Kitts'],
    capital: 'Basseterre',
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '662',
    iso2: 'LC',
    name: 'Saint Lucia',
    aliases: ['St. Lucia', 'St Lucia'],
    capital: 'Castries',
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '670',
    iso2: 'VC',
    name: 'Saint Vincent and the Grenadines',
    aliases: [
      'St. Vincent and the Grenadines',
      'St Vincent and the Grenadines',
      'St. Vin. and Gren.',
      'Saint Vincent',
      'St Vincent',
    ],
    capital: 'Kingstown',
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '780',
    iso2: 'TT',
    name: 'Trinidad and Tobago',
    aliases: ['Trinidad & Tobago', 'Trinidad'],
    capital: 'Port of Spain',
    capitalAliases: ['Port-of-Spain'],
    continent: 'North America',
    subregion: 'Caribbean',
  },
  {
    id: '840',
    iso2: 'US',
    name: 'United States',
    aliases: ['USA', 'US', 'United States of America', 'U.S.', 'U.S.A.', 'America'],
    capital: 'Washington, D.C.',
    capitalAliases: ['Washington DC', 'Washington D.C.', 'Washington'],
    continent: 'North America',
    subregion: 'Northern America',
    focusCenter: [-98.5, 39.8],
  },

  // ===================== SOUTH AMERICA (12) =====================
  {
    id: '032',
    iso2: 'AR',
    name: 'Argentina',
    capital: 'Buenos Aires',
    continent: 'South America',
    subregion: 'South America',
  },
  {
    id: '068',
    iso2: 'BO',
    name: 'Bolivia',
    capital: 'Sucre / La Paz',
    capitalAliases: ['Sucre', 'La Paz'],
    continent: 'South America',
    subregion: 'South America',
  },
  {
    id: '076',
    iso2: 'BR',
    name: 'Brazil',
    aliases: ['Brasil'],
    capital: 'Brasília',
    capitalAliases: ['Brasilia'],
    continent: 'South America',
    subregion: 'South America',
  },
  {
    id: '152',
    iso2: 'CL',
    name: 'Chile',
    capital: 'Santiago',
    capitalAliases: ['Santiago de Chile'],
    continent: 'South America',
    subregion: 'South America',
    focusCenter: [-71.0, -35.5],
  },
  {
    id: '170',
    iso2: 'CO',
    name: 'Colombia',
    capital: 'Bogotá',
    capitalAliases: ['Bogota'],
    continent: 'South America',
    subregion: 'South America',
  },
  {
    id: '218',
    iso2: 'EC',
    name: 'Ecuador',
    capital: 'Quito',
    continent: 'South America',
    subregion: 'South America',
    focusCenter: [-78.4, -1.5],
  },
  {
    id: '328',
    iso2: 'GY',
    name: 'Guyana',
    capital: 'Georgetown',
    continent: 'South America',
    subregion: 'South America',
  },
  {
    id: '600',
    iso2: 'PY',
    name: 'Paraguay',
    capital: 'Asunción',
    capitalAliases: ['Asuncion'],
    continent: 'South America',
    subregion: 'South America',
  },
  {
    id: '604',
    iso2: 'PE',
    name: 'Peru',
    capital: 'Lima',
    continent: 'South America',
    subregion: 'South America',
  },
  {
    id: '740',
    iso2: 'SR',
    name: 'Suriname',
    capital: 'Paramaribo',
    continent: 'South America',
    subregion: 'South America',
  },
  {
    id: '858',
    iso2: 'UY',
    name: 'Uruguay',
    capital: 'Montevideo',
    continent: 'South America',
    subregion: 'South America',
  },
  {
    id: '862',
    iso2: 'VE',
    name: 'Venezuela',
    capital: 'Caracas',
    continent: 'South America',
    subregion: 'South America',
  },

  // ===================== OCEANIA (14) =====================
  {
    id: '036',
    iso2: 'AU',
    name: 'Australia',
    capital: 'Canberra',
    continent: 'Oceania',
    subregion: 'Australia and New Zealand',
    focusCenter: [134.0, -25.5],
  },
  {
    id: '242',
    iso2: 'FJ',
    name: 'Fiji',
    capital: 'Suva',
    continent: 'Oceania',
    subregion: 'Melanesia',
    focusCenter: [178.0, -17.8],
  },
  {
    id: '296',
    iso2: 'KI',
    name: 'Kiribati',
    capital: 'Tarawa',
    capitalAliases: ['South Tarawa'],
    continent: 'Oceania',
    subregion: 'Micronesia',
    focusCenter: [173.0, 1.4],
  },
  {
    id: '584',
    iso2: 'MH',
    name: 'Marshall Islands',
    aliases: ['Marshall Is.', 'Marshall Is'],
    capital: 'Majuro',
    continent: 'Oceania',
    subregion: 'Micronesia',
    focusCenter: [171.2, 7.1],
  },
  {
    id: '583',
    iso2: 'FM',
    name: 'Micronesia',
    aliases: ['Federated States of Micronesia', 'FSM'],
    capital: 'Palikir',
    continent: 'Oceania',
    subregion: 'Micronesia',
    focusCenter: [158.2, 6.9],
  },
  {
    id: '520',
    iso2: 'NR',
    name: 'Nauru',
    capital: 'Yaren',
    capitalAliases: ['Yaren District'],
    continent: 'Oceania',
    subregion: 'Micronesia',
  },
  {
    id: '554',
    iso2: 'NZ',
    name: 'New Zealand',
    aliases: ['Aotearoa'],
    capital: 'Wellington',
    continent: 'Oceania',
    subregion: 'Australia and New Zealand',
    focusCenter: [172.5, -41.5],
  },
  {
    id: '585',
    iso2: 'PW',
    name: 'Palau',
    capital: 'Ngerulmud',
    capitalAliases: ['Melekeok', 'Koror'],
    continent: 'Oceania',
    subregion: 'Micronesia',
  },
  {
    id: '598',
    iso2: 'PG',
    name: 'Papua New Guinea',
    aliases: ['PNG'],
    capital: 'Port Moresby',
    continent: 'Oceania',
    subregion: 'Melanesia',
  },
  {
    id: '882',
    iso2: 'WS',
    name: 'Samoa',
    aliases: ['Western Samoa'],
    capital: 'Apia',
    continent: 'Oceania',
    subregion: 'Polynesia',
  },
  {
    id: '090',
    iso2: 'SB',
    name: 'Solomon Islands',
    aliases: ['Solomon Is.', 'Solomon Is', 'Solomons'],
    capital: 'Honiara',
    continent: 'Oceania',
    subregion: 'Melanesia',
  },
  {
    id: '776',
    iso2: 'TO',
    name: 'Tonga',
    capital: "Nuku'alofa",
    capitalAliases: ['Nukualofa', 'Nuku alofa'],
    continent: 'Oceania',
    subregion: 'Polynesia',
  },
  {
    id: '798',
    iso2: 'TV',
    name: 'Tuvalu',
    capital: 'Funafuti',
    continent: 'Oceania',
    subregion: 'Polynesia',
    focusCenter: [179.194, -8.516],
    syntheticIsland: { lon: 179.194, lat: -8.516, radiusDeg: 0.25 },
  },
  {
    id: '548',
    iso2: 'VU',
    name: 'Vanuatu',
    capital: 'Port Vila',
    capitalAliases: ['Vila'],
    continent: 'Oceania',
    subregion: 'Melanesia',
  },
];

export const COUNTRY_BY_ID: Record<string, CountryMeta> = Object.fromEntries(
  COUNTRIES.map((c) => [c.id, c]),
);

/** Normalize text for forgiving geography matching (accents, punctuation, case, leading "the") */
export function normalizeGeoText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/['’`.,\-–—/()]/g, ' ')
    .replace(/&/g, ' and ')
    .replace(/\bst\b/g, 'saint')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^the\s+/, '');
}

/** Damerau-Levenshtein distance for gentle typo forgiveness on long names */
function editDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 3;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

function getCountryAcceptedStrings(c: CountryMeta): string[] {
  const raw = [c.name, ...(c.aliases ?? [])];
  const out = new Set<string>();
  for (const s of raw) {
    const n = normalizeGeoText(s);
    if (n) out.add(n);
  }
  return [...out];
}

function getCapitalAcceptedStrings(c: CountryMeta): string[] {
  const raw = [c.capital, ...(c.capitalAliases ?? [])];
  // Also split slash-separated display capitals like "Sucre / La Paz"
  const expanded: string[] = [];
  for (const r of raw) {
    expanded.push(r);
    if (r.includes('/')) {
      r.split('/').forEach((part) => expanded.push(part.trim()));
    }
  }
  const out = new Set<string>();
  for (const s of expanded) {
    const n = normalizeGeoText(s);
    if (n) out.add(n);
  }
  return [...out];
}

/** Precomputed accepted normalized strings per country ID (zero per-keystroke allocations) */
const ACCEPTED_STRINGS_BY_ID = new Map<string, string[]>();
const EXACT_COUNTRY_LOOKUP = new Map<string, CountryMeta[]>();
const CAPITAL_STRINGS_BY_ID = new Map<string, string[]>();
const EXACT_CAPITAL_LOOKUP = new Map<string, CountryMeta[]>();
for (const c of COUNTRIES) {
  const accepted = getCountryAcceptedStrings(c);
  ACCEPTED_STRINGS_BY_ID.set(c.id, accepted);
  for (const key of accepted) {
    const list = EXACT_COUNTRY_LOOKUP.get(key) ?? [];
    if (!list.includes(c)) list.push(c);
    EXACT_COUNTRY_LOOKUP.set(key, list);
  }

  const capAccepted = getCapitalAcceptedStrings(c);
  CAPITAL_STRINGS_BY_ID.set(c.id, capAccepted);
  for (const key of capAccepted) {
    const list = EXACT_CAPITAL_LOOKUP.get(key) ?? [];
    if (!list.includes(c)) list.push(c);
    EXACT_CAPITAL_LOOKUP.set(key, list);
  }
}

function maxFuzzyDistance(cand: string): number {
  return cand.length >= 11 ? 2 : cand.length >= 6 ? 1 : 0;
}

function bestFuzzyDistanceForCandidates(norm: string, candidates: string[]): number {
  let bestDist = Infinity;
  for (let i = 0; i < candidates.length; i++) {
    const cand = candidates[i];
    const maxDist = maxFuzzyDistance(cand);
    if (maxDist === 0) continue;
    const d = editDistance(norm, cand);
    if (d <= maxDist && d < bestDist) {
      bestDist = d;
    }
  }
  return bestDist;
}

function hasCloserOtherCandidate(
  norm: string,
  targetId: string,
  targetDist: number,
  exactLookup: Map<string, CountryMeta[]>,
  stringsById: Map<string, string[]>,
): boolean {
  // O(1) exact-match check against any different sovereign country
  const exactHits = exactLookup.get(norm);
  if (exactHits) {
    for (let i = 0; i < exactHits.length; i++) {
      if (exactHits[i].id !== targetId) return true;
    }
  }
  // Strictly closer fuzzy match is only possible when targetDist > 1
  if (targetDist <= 1) return false;
  for (let i = 0; i < COUNTRIES.length; i++) {
    const other = COUNTRIES[i];
    if (other.id === targetId) continue;
    const otherCands = stringsById.get(other.id);
    if (!otherCands) continue;
    for (let j = 0; j < otherCands.length; j++) {
      if (editDistance(norm, otherCands[j]) < targetDist) {
        return true;
      }
    }
  }
  return false;
}

/** Exact match only — ideal for instant keystroke recognition in "Name All Countries" */
export function matchCountryExact(
  input: string,
  pool: CountryMeta[] = COUNTRIES,
  excludeIds?: Set<string>,
): CountryMeta | null {
  const norm = normalizeGeoText(input);
  if (!norm) return null;
  const hits = EXACT_COUNTRY_LOOKUP.get(norm);
  if (!hits) return null;
  const isFullWorld = pool === COUNTRIES;
  for (let i = 0; i < hits.length; i++) {
    const hit = hits[i];
    if (excludeIds && excludeIds.has(hit.id)) continue;
    if (isFullWorld || pool.some((p) => p.id === hit.id)) {
      return hit;
    }
  }
  return null;
}

/**
 * Returns true if `input` is a strict prefix of any *other* unfound country name/alias in `pool`.
 * Prevents instant auto-match from clearing the input mid-word (e.g. typing "Niger" on the way to
 * "Nigeria", "Guinea" on the way to "Guinea-Bissau", or "Dominica" -> "Dominican Republic").
 */
export function isPrefixOfAnotherUnfoundCountry(
  input: string,
  matchedCountryId: string,
  pool: CountryMeta[] = COUNTRIES,
  excludeIds?: Set<string>,
): boolean {
  const norm = normalizeGeoText(input);
  if (!norm) return false;
  for (let i = 0; i < pool.length; i++) {
    const c = pool[i];
    if (c.id === matchedCountryId) continue;
    if (excludeIds && excludeIds.has(c.id)) continue;
    const accepted = ACCEPTED_STRINGS_BY_ID.get(c.id) ?? getCountryAcceptedStrings(c);
    for (let j = 0; j < accepted.length; j++) {
      const cand = accepted[j];
      if (cand.length > norm.length && cand.startsWith(norm)) {
        return true;
      }
    }
  }
  return false;
}

/** Forgiving match on submit (Enter) for Identify mode */
export function isCountryMatch(input: string, target: CountryMeta): boolean {
  const norm = normalizeGeoText(input);
  if (!norm) return false;
  const candidates = ACCEPTED_STRINGS_BY_ID.get(target.id) ?? getCountryAcceptedStrings(target);
  for (let i = 0; i < candidates.length; i++) {
    if (norm === candidates[i]) return true;
  }
  const targetDist = bestFuzzyDistanceForCandidates(norm, candidates);
  if (targetDist === Infinity) return false;
  if (
    hasCloserOtherCandidate(
      norm,
      target.id,
      targetDist,
      EXACT_COUNTRY_LOOKUP,
      ACCEPTED_STRINGS_BY_ID,
    )
  ) {
    return false;
  }
  return true;
}

/** Forgiving match on submit for Capitals mode */
export function isCapitalMatch(input: string, target: CountryMeta): boolean {
  const norm = normalizeGeoText(input);
  if (!norm) return false;
  const candidates = CAPITAL_STRINGS_BY_ID.get(target.id) ?? getCapitalAcceptedStrings(target);
  for (let i = 0; i < candidates.length; i++) {
    if (norm === candidates[i]) return true;
  }
  const targetDist = bestFuzzyDistanceForCandidates(norm, candidates);
  if (targetDist === Infinity) return false;
  if (
    hasCloserOtherCandidate(
      norm,
      target.id,
      targetDist,
      EXACT_CAPITAL_LOOKUP,
      CAPITAL_STRINGS_BY_ID,
    )
  ) {
    return false;
  }
  return true;
}

/** Find country match with gentle typo tolerance from a pool (used on Enter in Blitz mode) */
export function matchCountryFuzzy(input: string, pool: CountryMeta[]): CountryMeta | null {
  const exact = matchCountryExact(input, pool);
  if (exact) return exact;
  const norm = normalizeGeoText(input);
  if (norm.length < 5) return null;
  // Never fuzzy-match onto another country when input is already an exact name/alias of some country
  if (EXACT_COUNTRY_LOOKUP.has(norm)) return null;

  let best: CountryMeta | null = null;
  let bestDist = Infinity;
  let ambiguous = false;
  for (let i = 0; i < pool.length; i++) {
    const c = pool[i];
    const candidates = ACCEPTED_STRINGS_BY_ID.get(c.id) ?? getCountryAcceptedStrings(c);
    const d = bestFuzzyDistanceForCandidates(norm, candidates);
    if (d < bestDist) {
      bestDist = d;
      best = c;
      ambiguous = false;
    } else if (d === bestDist && d < Infinity && best && c.id !== best.id) {
      ambiguous = true;
    }
  }
  if (!best || ambiguous) return null;

  // Reject if a different sovereign country is strictly closer
  if (
    hasCloserOtherCandidate(
      norm,
      best.id,
      bestDist,
      EXACT_COUNTRY_LOOKUP,
      ACCEPTED_STRINGS_BY_ID,
    )
  ) {
    return null;
  }

  // Avoid prematurely awarding e.g. Dominica when user typed "dominican" (prefix of Dominican Republic)
  if (isPrefixOfAnotherUnfoundCountry(norm, best.id, pool)) {
    return null;
  }

  return best;
}

export interface TerritoryInfo {
  id: string;
  iso2?: string;
  name: string;
  note: string;
  capital?: string;
  continent: string;
  subregion: string;
  parentCountryId?: string;
  parentLabel?: string;
  wikiTitle?: string;
}

/** Rich metadata for notable non-sovereign territories rendered on the globe */
export const TERRITORY_INFO_BY_ID: Record<string, TerritoryInfo> = {
  '254': {
    id: '254',
    iso2: 'GF',
    name: 'French Guiana',
    note: 'French Guiana (French territory)',
    capital: 'Cayenne',
    continent: 'South America',
    subregion: 'South America',
    parentCountryId: '250',
    parentLabel: 'French territory',
    wikiTitle: 'French_Guiana',
  },
  '304': {
    id: '304',
    iso2: 'GL',
    name: 'Greenland',
    note: 'Greenland (autonomous territory of Denmark)',
    capital: 'Nuuk',
    continent: 'North America',
    subregion: 'Northern America',
    parentCountryId: '208',
    parentLabel: 'Autonomous territory of Denmark',
    wikiTitle: 'Greenland',
  },
  '010': {
    id: '010',
    iso2: 'AQ',
    name: 'Antarctica',
    note: 'Antarctica (continent)',
    continent: 'Antarctica',
    subregion: 'Antarctica',
    parentLabel: 'Continent',
    wikiTitle: 'Antarctica',
  },
  '630': {
    id: '630',
    iso2: 'PR',
    name: 'Puerto Rico',
    note: 'Puerto Rico (U.S. territory)',
    capital: 'San Juan',
    continent: 'North America',
    subregion: 'Caribbean',
    parentCountryId: '840',
    parentLabel: 'U.S. territory',
    wikiTitle: 'Puerto_Rico',
  },
  '238': {
    id: '238',
    iso2: 'FK',
    name: 'Falkland Islands',
    note: 'Falkland Islands (British Overseas Territory)',
    capital: 'Stanley',
    continent: 'South America',
    subregion: 'South America',
    parentCountryId: '826',
    parentLabel: 'British Overseas Territory',
    wikiTitle: 'Falkland_Islands',
  },
  '732': {
    id: '732',
    iso2: 'EH',
    name: 'Western Sahara',
    note: 'Western Sahara (disputed territory)',
    capital: 'Laayoune',
    continent: 'Africa',
    subregion: 'North Africa',
    parentLabel: 'Disputed territory',
    wikiTitle: 'Western_Sahara',
  },
  '540': {
    id: '540',
    iso2: 'NC',
    name: 'New Caledonia',
    note: 'New Caledonia (French territory)',
    capital: 'Nouméa',
    continent: 'Oceania',
    subregion: 'Melanesia',
    parentCountryId: '250',
    parentLabel: 'French territory',
    wikiTitle: 'New_Caledonia',
  },
  '258': {
    id: '258',
    iso2: 'PF',
    name: 'French Polynesia',
    note: 'French Polynesia (French territory)',
    capital: 'Papeete',
    continent: 'Oceania',
    subregion: 'Polynesia',
    parentCountryId: '250',
    parentLabel: 'French territory',
    wikiTitle: 'French_Polynesia',
  },
  '344': {
    id: '344',
    iso2: 'HK',
    name: 'Hong Kong',
    note: 'Hong Kong (Special Administrative Region of China)',
    continent: 'Asia',
    subregion: 'East Asia',
    parentCountryId: '156',
    parentLabel: 'SAR of China',
    wikiTitle: 'Hong_Kong',
  },
  '446': {
    id: '446',
    iso2: 'MO',
    name: 'Macao',
    note: 'Macao (Special Administrative Region of China)',
    continent: 'Asia',
    subregion: 'East Asia',
    parentCountryId: '156',
    parentLabel: 'SAR of China',
    wikiTitle: 'Macau',
  },
  '234': {
    id: '234',
    iso2: 'FO',
    name: 'Faroe Islands',
    note: 'Faroe Islands (autonomous territory of Denmark)',
    capital: 'Tórshavn',
    continent: 'Europe',
    subregion: 'Northern Europe',
    parentCountryId: '208',
    parentLabel: 'Autonomous territory of Denmark',
    wikiTitle: 'Faroe_Islands',
  },
  '060': {
    id: '060',
    iso2: 'BM',
    name: 'Bermuda',
    note: 'Bermuda (British Overseas Territory)',
    capital: 'Hamilton',
    continent: 'North America',
    subregion: 'Northern America',
    parentCountryId: '826',
    parentLabel: 'British Overseas Territory',
    wikiTitle: 'Bermuda',
  },
  '136': {
    id: '136',
    iso2: 'KY',
    name: 'Cayman Islands',
    note: 'Cayman Islands (British Overseas Territory)',
    capital: 'George Town',
    continent: 'North America',
    subregion: 'Caribbean',
    parentCountryId: '826',
    parentLabel: 'British Overseas Territory',
    wikiTitle: 'Cayman_Islands',
  },
  '316': {
    id: '316',
    iso2: 'GU',
    name: 'Guam',
    note: 'Guam (U.S. territory)',
    capital: 'Hagåtña',
    continent: 'Oceania',
    subregion: 'Micronesia',
    parentCountryId: '840',
    parentLabel: 'U.S. territory',
    wikiTitle: 'Guam',
  },
  '533': {
    id: '533',
    iso2: 'AW',
    name: 'Aruba',
    note: 'Aruba (constituent country of the Netherlands)',
    capital: 'Oranjestad',
    continent: 'North America',
    subregion: 'Caribbean',
    parentCountryId: '528',
    parentLabel: 'Constituent country of the Netherlands',
    wikiTitle: 'Aruba',
  },
  '531': {
    id: '531',
    iso2: 'CW',
    name: 'Curaçao',
    note: 'Curaçao (constituent country of the Netherlands)',
    capital: 'Willemstad',
    continent: 'North America',
    subregion: 'Caribbean',
    parentCountryId: '528',
    parentLabel: 'Constituent country of the Netherlands',
    wikiTitle: 'Cura%C3%A7ao',
  },
};

export const TERRITORY_NOTES: Record<string, string> = Object.fromEntries(
  Object.values(TERRITORY_INFO_BY_ID).map((t) => [t.id, t.note]),
);
