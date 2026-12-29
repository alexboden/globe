/**
 * Geographic [longitude, latitude] coordinates for all 197 sovereign state capitals
 * plus notable territories, used to plot accurate capital pins on the 3D globe.
 */
export const CAPITAL_COORDS_BY_ID: Record<string, [number, number]> = {
  // Europe (46)
  '008': [19.8187, 41.3275], // Tirana, Albania
  '020': [1.5218, 42.5063], // Andorra la Vella, Andorra
  '040': [16.3738, 48.2082], // Vienna, Austria
  '112': [27.5615, 53.9006], // Minsk, Belarus
  '056': [4.3517, 50.8503], // Brussels, Belgium
  '070': [18.4131, 43.8563], // Sarajevo, Bosnia and Herzegovina
  '100': [23.3219, 42.6977], // Sofia, Bulgaria
  '191': [15.9819, 45.815], // Zagreb, Croatia
  '196': [33.3823, 35.1856], // Nicosia, Cyprus
  '203': [14.4378, 50.0755], // Prague, Czechia
  '208': [12.5683, 55.6761], // Copenhagen, Denmark
  '233': [24.7536, 59.437], // Tallinn, Estonia
  '246': [24.9384, 60.1699], // Helsinki, Finland
  '250': [2.3522, 48.8566], // Paris, France
  '276': [13.405, 52.52], // Berlin, Germany
  '300': [23.7275, 37.9838], // Athens, Greece
  '348': [19.0402, 47.4979], // Budapest, Hungary
  '352': [-21.9426, 64.1466], // Reykjavík, Iceland
  '372': [-6.2603, 53.3498], // Dublin, Ireland
  '380': [12.4964, 41.9028], // Rome, Italy
  XKX: [21.1655, 42.6629], // Pristina, Kosovo
  '428': [24.1052, 56.9496], // Riga, Latvia
  '438': [9.5215, 47.141], // Vaduz, Liechtenstein
  '440': [25.2797, 54.6872], // Vilnius, Lithuania
  '442': [6.1319, 49.6116], // Luxembourg, Luxembourg
  '470': [14.5146, 35.8989], // Valletta, Malta
  '498': [28.8638, 47.0105], // Chișinău, Moldova
  '492': [7.4246, 43.7384], // Monaco, Monaco
  '499': [19.2594, 42.4304], // Podgorica, Montenegro
  '528': [4.9041, 52.3676], // Amsterdam, Netherlands
  '807': [21.4254, 41.9981], // Skopje, North Macedonia
  '578': [10.7522, 59.9139], // Oslo, Norway
  '616': [21.0122, 52.2297], // Warsaw, Poland
  '620': [-9.1393, 38.7223], // Lisbon, Portugal
  '642': [26.1025, 44.4268], // Bucharest, Romania
  '643': [37.6173, 55.7558], // Moscow, Russia
  '674': [12.4578, 43.9424], // San Marino, San Marino
  '688': [20.4489, 44.7866], // Belgrade, Serbia
  '703': [17.1077, 48.1486], // Bratislava, Slovakia
  '705': [14.5058, 46.0569], // Ljubljana, Slovenia
  '724': [-3.7038, 40.4168], // Madrid, Spain
  '752': [18.0686, 59.3293], // Stockholm, Sweden
  '756': [7.4474, 46.948], // Bern, Switzerland
  '804': [30.5234, 50.4501], // Kyiv, Ukraine
  '826': [-0.1276, 51.5072], // London, United Kingdom
  '336': [12.4534, 41.9029], // Vatican City, Vatican City

  // Asia (49)
  '004': [69.2075, 34.5553], // Kabul, Afghanistan
  '051': [44.5152, 40.1872], // Yerevan, Armenia
  '031': [49.8671, 40.4093], // Baku, Azerbaijan
  '048': [50.586, 26.2285], // Manama, Bahrain
  '050': [90.4125, 23.8103], // Dhaka, Bangladesh
  '064': [89.6393, 27.4728], // Thimphu, Bhutan
  '096': [114.948, 4.9031], // Bandar Seri Begawan, Brunei
  '116': [104.9282, 11.5564], // Phnom Penh, Cambodia
  '156': [116.4074, 39.9042], // Beijing, China
  '268': [44.8271, 41.7151], // Tbilisi, Georgia
  '356': [77.209, 28.6139], // New Delhi, India
  '360': [106.8456, -6.2088], // Jakarta, Indonesia
  '364': [51.389, 35.6892], // Tehran, Iran
  '368': [44.3661, 33.3152], // Baghdad, Iraq
  '376': [35.2137, 31.7683], // Jerusalem, Israel
  '392': [139.6917, 35.6895], // Tokyo, Japan
  '400': [35.9106, 31.9539], // Amman, Jordan
  '398': [71.4491, 51.1694], // Astana, Kazakhstan
  '414': [47.9774, 29.3759], // Kuwait City, Kuwait
  '417': [74.5698, 42.8746], // Bishkek, Kyrgyzstan
  '418': [102.6331, 17.9757], // Vientiane, Laos
  '422': [35.5018, 33.8938], // Beirut, Lebanon
  '458': [101.6869, 3.139], // Kuala Lumpur, Malaysia
  '462': [73.5093, 4.1755], // Malé, Maldives
  '496': [106.9057, 47.8864], // Ulaanbaatar, Mongolia
  '104': [96.0785, 19.7633], // Naypyidaw, Myanmar
  '524': [85.324, 27.7172], // Kathmandu, Nepal
  '408': [125.7625, 39.0392], // Pyongyang, North Korea
  '512': [58.4059, 23.588], // Muscat, Oman
  '586': [73.0479, 33.6844], // Islamabad, Pakistan
  '275': [35.2034, 31.9038], // Ramallah, Palestine
  '608': [120.9842, 14.5995], // Manila, Philippines
  '634': [51.531, 25.2854], // Doha, Qatar
  '682': [46.6753, 24.7136], // Riyadh, Saudi Arabia
  '702': [103.8198, 1.3521], // Singapore, Singapore
  '410': [126.978, 37.5665], // Seoul, South Korea
  '144': [79.9187, 6.8941], // Sri Jayawardenepura Kotte, Sri Lanka
  '760': [36.2765, 33.5138], // Damascus, Syria
  '158': [121.5654, 25.033], // Taipei, Taiwan
  '762': [68.787, 38.5598], // Dushanbe, Tajikistan
  '764': [100.5018, 13.7563], // Bangkok, Thailand
  '626': [125.5736, -8.5569], // Dili, Timor-Leste
  '792': [32.8597, 39.9334], // Ankara, Türkiye
  '795': [58.3261, 37.9601], // Ashgabat, Turkmenistan
  '784': [54.3773, 24.4539], // Abu Dhabi, UAE
  '860': [69.2401, 41.2995], // Tashkent, Uzbekistan
  '704': [105.8342, 21.0278], // Hanoi, Vietnam
  '887': [44.2066, 15.3694], // Sana'a, Yemen

  // Africa (54)
  '012': [3.0588, 36.7538], // Algiers, Algeria
  '024': [13.2343, -8.8383], // Luanda, Angola
  '204': [2.6289, 6.4969], // Porto-Novo, Benin
  '072': [25.9231, -24.6282], // Gaborone, Botswana
  '854': [-1.5197, 12.3714], // Ouagadougou, Burkina Faso
  '108': [29.9246, -3.4264], // Gitega, Burundi
  '132': [-23.5133, 14.933], // Praia, Cabo Verde
  '120': [11.5021, 3.848], // Yaoundé, Cameroon
  '140': [18.5582, 4.3947], // Bangui, Central African Republic
  '148': [15.0557, 12.1348], // N'Djamena, Chad
  '174': [43.2551, -11.7172], // Moroni, Comoros
  '180': [15.2663, -4.4419], // Kinshasa, DR Congo
  '178': [15.2429, -4.2634], // Brazzaville, Republic of the Congo
  '384': [-5.2767, 6.8276], // Yamoussoukro, Côte d'Ivoire
  '262': [43.1456, 11.5721], // Djibouti, Djibouti
  '818': [31.2357, 30.0444], // Cairo, Egypt
  '226': [8.7371, 3.7504], // Malabo, Equatorial Guinea
  '232': [38.9251, 15.3229], // Asmara, Eritrea
  '748': [31.1367, -26.3054], // Mbabane, Eswatini
  '231': [38.7578, 9.0054], // Addis Ababa, Ethiopia
  '266': [9.4673, 0.4162], // Libreville, Gabon
  '270': [-16.579, 13.4549], // Banjul, Gambia
  '288': [-0.187, 5.6037], // Accra, Ghana
  '324': [-13.6773, 9.5092], // Conakry, Guinea
  '624': [-15.5977, 11.8636], // Bissau, Guinea-Bissau
  '404': [36.8219, -1.2921], // Nairobi, Kenya
  '426': [27.4833, -29.3167], // Maseru, Lesotho
  '430': [-10.7969, 6.3156], // Monrovia, Liberia
  '434': [13.1913, 32.8872], // Tripoli, Libya
  '450': [47.5079, -18.8792], // Antananarivo, Madagascar
  '454': [33.7741, -13.9626], // Lilongwe, Malawi
  '466': [-8.0029, 12.6392], // Bamako, Mali
  '478': [-15.9582, 18.0735], // Nouakchott, Mauritania
  '480': [57.5012, -20.1609], // Port Louis, Mauritius
  '504': [-6.8498, 34.0209], // Rabat, Morocco
  '508': [32.5732, -25.9692], // Maputo, Mozambique
  '516': [17.0658, -22.5609], // Windhoek, Namibia
  '562': [2.1254, 13.5116], // Niamey, Niger
  '566': [7.4951, 9.0579], // Abuja, Nigeria
  '646': [30.0619, -1.9441], // Kigali, Rwanda
  '678': [6.7273, 0.3365], // São Tomé, São Tomé and Príncipe
  '686': [-17.4677, 14.7167], // Dakar, Senegal
  '690': [55.4513, -4.6191], // Victoria, Seychelles
  '694': [-13.2317, 8.4657], // Freetown, Sierra Leone
  '706': [45.3182, 2.0469], // Mogadishu, Somalia
  '710': [28.2293, -25.7479], // Pretoria, South Africa
  '728': [31.5825, 4.8594], // Juba, South Sudan
  '729': [32.5599, 15.5007], // Khartoum, Sudan
  '834': [35.7516, -6.163], // Dodoma, Tanzania
  '768': [1.2255, 6.1319], // Lomé, Togo
  '788': [10.1815, 36.8065], // Tunis, Tunisia
  '800': [32.5825, 0.3476], // Kampala, Uganda
  '894': [28.3228, -15.3875], // Lusaka, Zambia
  '716': [31.0522, -17.8252], // Harare, Zimbabwe

  // North America (23)
  '028': [-61.8456, 17.1274], // St. John's, Antigua and Barbuda
  '044': [-77.3554, 25.0343], // Nassau, Bahamas
  '052': [-59.6132, 13.0969], // Bridgetown, Barbados
  '084': [-88.7667, 17.251], // Belmopan, Belize
  '124': [-75.6972, 45.4215], // Ottawa, Canada
  '188': [-84.0907, 9.9281], // San José, Costa Rica
  '192': [-82.3666, 23.1136], // Havana, Cuba
  '212': [-61.387, 15.3092], // Roseau, Dominica
  '214': [-69.9312, 18.4861], // Santo Domingo, Dominican Republic
  '222': [-89.2182, 13.6929], // San Salvador, El Salvador
  '308': [-61.7486, 12.0561], // St. George's, Grenada
  '320': [-90.5069, 14.6349], // Guatemala City, Guatemala
  '332': [-72.3074, 18.5944], // Port-au-Prince, Haiti
  '340': [-87.2068, 14.0723], // Tegucigalpa, Honduras
  '388': [-76.7936, 17.9712], // Kingston, Jamaica
  '484': [-99.1332, 19.4326], // Mexico City, Mexico
  '558': [-86.2362, 12.115], // Managua, Nicaragua
  '591': [-79.5199, 8.9824], // Panama City, Panama
  '659': [-62.7177, 17.3026], // Basseterre, Saint Kitts and Nevis
  '662': [-60.9875, 14.0101], // Castries, Saint Lucia
  '670': [-61.2248, 13.1587], // Kingstown, Saint Vincent and the Grenadines
  '780': [-61.5189, 10.6596], // Port of Spain, Trinidad and Tobago
  '840': [-77.0369, 38.9072], // Washington, D.C., United States

  // South America (12)
  '032': [-58.3816, -34.6037], // Buenos Aires, Argentina
  '068': [-68.1193, -16.4897], // La Paz / Sucre, Bolivia
  '076': [-47.8825, -15.7942], // Brasília, Brazil
  '152': [-70.6693, -33.4489], // Santiago, Chile
  '170': [-74.0721, 4.711], // Bogotá, Colombia
  '218': [-78.4678, -0.1807], // Quito, Ecuador
  '328': [-58.1553, 6.8013], // Georgetown, Guyana
  '600': [-57.5759, -25.2637], // Asunción, Paraguay
  '604': [-77.0428, -12.0464], // Lima, Peru
  '740': [-55.2038, 5.852], // Paramaribo, Suriname
  '858': [-56.1645, -34.9011], // Montevideo, Uruguay
  '862': [-66.9036, 10.4806], // Caracas, Venezuela

  // Oceania (14)
  '036': [149.13, -35.2809], // Canberra, Australia
  '242': [178.4419, -18.1416], // Suva, Fiji
  '296': [173.0176, 1.3291], // Tarawa, Kiribati
  '584': [171.3725, 7.0897], // Majuro, Marshall Islands
  '583': [158.161, 6.9248], // Palikir, Micronesia
  '520': [166.9209, -0.5477], // Yaren, Nauru
  '554': [174.7762, -41.2865], // Wellington, New Zealand
  '585': [134.6243, 7.5004], // Ngerulmud, Palau
  '598': [147.1803, -9.4438], // Port Moresby, Papua New Guinea
  '882': [-171.7514, -13.8507], // Apia, Samoa
  '090': [159.9729, -9.4456], // Honiara, Solomon Islands
  '776': [-175.2049, -21.1393], // Nuku'alofa, Tonga
  '798': [179.1942, -8.5211], // Funafuti, Tuvalu
  '548': [168.3273, -17.7333], // Port Vila, Vanuatu

  // Notable territories
  terr_254: [-52.3333, 4.9224], // Cayenne, French Guiana
  terr_304: [-51.7216, 64.1814], // Nuuk, Greenland
  terr_630: [-66.1057, 18.4655], // San Juan, Puerto Rico
  terr_238: [-57.857, -51.692], // Stanley, Falkland Islands
  terr_540: [166.4572, -22.2758], // Nouméa, New Caledonia
  terr_258: [-149.5585, -17.5516], // Papeete, French Polynesia
  terr_234: [-6.7716, 62.0079], // Tórshavn, Faroe Islands
  terr_060: [-64.783, 32.2949], // Hamilton, Bermuda
  terr_136: [-81.3674, 19.2869], // George Town, Cayman Islands
  terr_316: [144.7489, 13.4757], // Hagåtña, Guam
  terr_533: [-70.0358, 12.5092], // Oranjestad, Aruba
  terr_531: [-68.9335, 12.1224], // Willemstad, Curaçao
};

export function getCapitalCoord(key: string): [number, number] | null {
  return CAPITAL_COORDS_BY_ID[key] ?? null;
}
