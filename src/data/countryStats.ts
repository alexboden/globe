export interface StaticCountryStats {
  population?: number;
  areaKm2?: number;
  languages?: string[];
  currencies?: string[];
  demonym?: string;
  landlocked?: boolean;
}

/**
 * Bundled stats for all 213 countries & territories in countries.ts.
 * Population: World Bank SP.POP.TOTL (2025) + official/UN 2025 figures for non-WB entries.
 * Area, languages, currencies, demonyms, landlocked: mledoze/countries.
 */
export const COUNTRY_STATS_BY_ISO2: Record<string, StaticCountryStats> = {
  "AD": {
    "population": 82904,
    "areaKm2": 468,
    "languages": [
      "Catalan"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Andorran",
    "landlocked": true
  },
  "AE": {
    "population": 11513149,
    "areaKm2": 83600,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "United Arab Emirates dirham (د.إ)"
    ],
    "demonym": "Emirati",
    "landlocked": false
  },
  "AF": {
    "population": 43844111,
    "areaKm2": 652230,
    "languages": [
      "Dari",
      "Pashto",
      "Turkmen"
    ],
    "currencies": [
      "Afghan afghani (؋)"
    ],
    "demonym": "Afghan",
    "landlocked": true
  },
  "AG": {
    "population": 94209,
    "areaKm2": 442,
    "languages": [
      "English"
    ],
    "currencies": [
      "Eastern Caribbean dollar ($)"
    ],
    "demonym": "Antiguan, Barbudan",
    "landlocked": false
  },
  "AL": {
    "population": 2349580,
    "areaKm2": 28748,
    "languages": [
      "Albanian"
    ],
    "currencies": [
      "Albanian lek (L)"
    ],
    "demonym": "Albanian",
    "landlocked": false
  },
  "AM": {
    "population": 3086700,
    "areaKm2": 29743,
    "languages": [
      "Armenian"
    ],
    "currencies": [
      "Armenian dram (֏)"
    ],
    "demonym": "Armenian",
    "landlocked": true
  },
  "AO": {
    "population": 39040039,
    "areaKm2": 1246700,
    "languages": [
      "Portuguese"
    ],
    "currencies": [
      "Angolan kwanza (Kz)"
    ],
    "demonym": "Angolan",
    "landlocked": false
  },
  "AQ": {
    "areaKm2": 14000000,
    "demonym": "Antarctican",
    "landlocked": false
  },
  "AR": {
    "population": 45851378,
    "areaKm2": 2780400,
    "languages": [
      "Guaraní",
      "Spanish"
    ],
    "currencies": [
      "Argentine peso ($)"
    ],
    "demonym": "Argentine",
    "landlocked": false
  },
  "AT": {
    "population": 9208163,
    "areaKm2": 83871,
    "languages": [
      "Austro-Bavarian German"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Austrian",
    "landlocked": true
  },
  "AU": {
    "population": 27614411,
    "areaKm2": 7692024,
    "languages": [
      "English"
    ],
    "currencies": [
      "Australian dollar ($)"
    ],
    "demonym": "Australian",
    "landlocked": false
  },
  "AW": {
    "population": 108785,
    "areaKm2": 180,
    "languages": [
      "Dutch",
      "Papiamento"
    ],
    "currencies": [
      "Aruban florin (ƒ)"
    ],
    "demonym": "Aruban",
    "landlocked": false
  },
  "AZ": {
    "population": 10246996,
    "areaKm2": 86600,
    "languages": [
      "Azerbaijani",
      "Russian"
    ],
    "currencies": [
      "Azerbaijani manat (₼)"
    ],
    "demonym": "Azerbaijani",
    "landlocked": true
  },
  "BA": {
    "population": 3140095,
    "areaKm2": 51209,
    "languages": [
      "Bosnian",
      "Croatian",
      "Serbian"
    ],
    "currencies": [
      "Bosnia and Herzegovina convertible mark (KM)"
    ],
    "demonym": "Bosnian, Herzegovinian",
    "landlocked": false
  },
  "BB": {
    "population": 282623,
    "areaKm2": 430,
    "languages": [
      "English"
    ],
    "currencies": [
      "Barbadian dollar ($)"
    ],
    "demonym": "Barbadian",
    "landlocked": false
  },
  "BD": {
    "population": 175686899,
    "areaKm2": 147570,
    "languages": [
      "Bengali"
    ],
    "currencies": [
      "Bangladeshi taka (৳)"
    ],
    "demonym": "Bangladeshi",
    "landlocked": false
  },
  "BE": {
    "population": 11941781,
    "areaKm2": 30528,
    "languages": [
      "German",
      "French",
      "Dutch"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Belgian",
    "landlocked": false
  },
  "BF": {
    "population": 24074580,
    "areaKm2": 272967,
    "languages": [
      "French"
    ],
    "currencies": [
      "West African CFA franc (Fr)"
    ],
    "demonym": "Burkinabe",
    "landlocked": true
  },
  "BG": {
    "population": 6433302,
    "areaKm2": 110879,
    "languages": [
      "Bulgarian"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Bulgarian",
    "landlocked": false
  },
  "BH": {
    "population": 1600366,
    "areaKm2": 765,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Bahraini dinar (.د.ب)"
    ],
    "demonym": "Bahraini",
    "landlocked": false
  },
  "BI": {
    "population": 14390003,
    "areaKm2": 27834,
    "languages": [
      "French",
      "Kirundi"
    ],
    "currencies": [
      "Burundian franc (Fr)"
    ],
    "demonym": "Burundian",
    "landlocked": true
  },
  "BJ": {
    "population": 14814460,
    "areaKm2": 112622,
    "languages": [
      "French"
    ],
    "currencies": [
      "West African CFA franc (Fr)"
    ],
    "demonym": "Beninese",
    "landlocked": false
  },
  "BM": {
    "population": 64555,
    "areaKm2": 54,
    "languages": [
      "English"
    ],
    "currencies": [
      "Bermudian dollar ($)"
    ],
    "demonym": "Bermudian",
    "landlocked": false
  },
  "BN": {
    "population": 466330,
    "areaKm2": 5765,
    "languages": [
      "Malay"
    ],
    "currencies": [
      "Brunei dollar ($)",
      "Singapore dollar ($)"
    ],
    "demonym": "Bruneian",
    "landlocked": false
  },
  "BO": {
    "population": 12581843,
    "areaKm2": 1098581,
    "languages": [
      "Aymara",
      "Guaraní",
      "Quechua"
    ],
    "currencies": [
      "Bolivian boliviano (Bs.)"
    ],
    "demonym": "Bolivian",
    "landlocked": true
  },
  "BR": {
    "population": 212812405,
    "areaKm2": 8515767,
    "languages": [
      "Portuguese"
    ],
    "currencies": [
      "Brazilian real (R$)"
    ],
    "demonym": "Brazilian",
    "landlocked": false
  },
  "BS": {
    "population": 403033,
    "areaKm2": 13943,
    "languages": [
      "English"
    ],
    "currencies": [
      "Bahamian dollar ($)",
      "United States dollar ($)"
    ],
    "demonym": "Bahamian",
    "landlocked": false
  },
  "BT": {
    "population": 796682,
    "areaKm2": 38394,
    "languages": [
      "Dzongkha"
    ],
    "currencies": [
      "Bhutanese ngultrum (Nu.)",
      "Indian rupee (₹)"
    ],
    "demonym": "Bhutanese",
    "landlocked": true
  },
  "BW": {
    "population": 2562122,
    "areaKm2": 582000,
    "languages": [
      "English",
      "Tswana"
    ],
    "currencies": [
      "Botswana pula (P)"
    ],
    "demonym": "Motswana",
    "landlocked": true
  },
  "BY": {
    "population": 9085991,
    "areaKm2": 207600,
    "languages": [
      "Belarusian",
      "Russian"
    ],
    "currencies": [
      "Belarusian ruble (Br)"
    ],
    "demonym": "Belarusian",
    "landlocked": true
  },
  "BZ": {
    "population": 422924,
    "areaKm2": 22966,
    "languages": [
      "Belizean Creole",
      "English",
      "Spanish"
    ],
    "currencies": [
      "Belize dollar ($)"
    ],
    "demonym": "Belizean",
    "landlocked": false
  },
  "CA": {
    "population": 41651653,
    "areaKm2": 9984670,
    "languages": [
      "English",
      "French"
    ],
    "currencies": [
      "Canadian dollar ($)"
    ],
    "demonym": "Canadian",
    "landlocked": false
  },
  "CD": {
    "population": 112832473,
    "areaKm2": 2344858,
    "languages": [
      "French",
      "Kikongo",
      "Lingala"
    ],
    "currencies": [
      "Congolese franc (FC)"
    ],
    "demonym": "Congolese",
    "landlocked": false
  },
  "CF": {
    "population": 5513282,
    "areaKm2": 622984,
    "languages": [
      "French",
      "Sango"
    ],
    "currencies": [
      "Central African CFA franc (Fr)"
    ],
    "demonym": "Central African",
    "landlocked": true
  },
  "CG": {
    "population": 6484437,
    "areaKm2": 342000,
    "languages": [
      "French",
      "Kikongo",
      "Lingala"
    ],
    "currencies": [
      "Central African CFA franc (Fr)"
    ],
    "demonym": "Congolese",
    "landlocked": false
  },
  "CH": {
    "population": 9092436,
    "areaKm2": 41284,
    "languages": [
      "French",
      "Swiss German",
      "Italian"
    ],
    "currencies": [
      "Swiss franc (Fr.)"
    ],
    "demonym": "Swiss",
    "landlocked": true
  },
  "CI": {
    "population": 32711547,
    "areaKm2": 322463,
    "languages": [
      "French"
    ],
    "currencies": [
      "West African CFA franc (Fr)"
    ],
    "demonym": "Ivorian",
    "landlocked": false
  },
  "CL": {
    "population": 19859921,
    "areaKm2": 756102,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Chilean peso ($)"
    ],
    "demonym": "Chilean",
    "landlocked": false
  },
  "CM": {
    "population": 29879337,
    "areaKm2": 475442,
    "languages": [
      "English",
      "French"
    ],
    "currencies": [
      "Central African CFA franc (Fr)"
    ],
    "demonym": "Cameroonian",
    "landlocked": false
  },
  "CN": {
    "population": 1406585000,
    "areaKm2": 9706961,
    "languages": [
      "Chinese"
    ],
    "currencies": [
      "Chinese yuan (¥)"
    ],
    "demonym": "Chinese",
    "landlocked": false
  },
  "CO": {
    "population": 53425635,
    "areaKm2": 1141748,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Colombian peso ($)"
    ],
    "demonym": "Colombian",
    "landlocked": false
  },
  "CR": {
    "population": 5152950,
    "areaKm2": 51100,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Costa Rican colón (₡)"
    ],
    "demonym": "Costa Rican",
    "landlocked": false
  },
  "CU": {
    "population": 10937203,
    "areaKm2": 109884,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Cuban peso ($)"
    ],
    "demonym": "Cuban",
    "landlocked": false
  },
  "CV": {
    "population": 527326,
    "areaKm2": 4033,
    "languages": [
      "Portuguese"
    ],
    "currencies": [
      "Cape Verdean escudo (Esc)"
    ],
    "demonym": "Cape Verdian",
    "landlocked": false
  },
  "CW": {
    "population": 156263,
    "areaKm2": 444,
    "languages": [
      "English",
      "Dutch",
      "Papiamento"
    ],
    "currencies": [
      "Caribbean guilder (Cg)"
    ],
    "demonym": "Curaçaoan",
    "landlocked": false
  },
  "CY": {
    "population": 1370754,
    "areaKm2": 9251,
    "languages": [
      "Greek",
      "Turkish"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Cypriot",
    "landlocked": false
  },
  "CZ": {
    "population": 10886878,
    "areaKm2": 78865,
    "languages": [
      "Czech",
      "Slovak"
    ],
    "currencies": [
      "Czech koruna (Kč)"
    ],
    "demonym": "Czech",
    "landlocked": true
  },
  "DE": {
    "population": 83491249,
    "areaKm2": 357114,
    "languages": [
      "German"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "German",
    "landlocked": false
  },
  "DJ": {
    "population": 1184076,
    "areaKm2": 23200,
    "languages": [
      "Arabic",
      "French"
    ],
    "currencies": [
      "Djiboutian franc (Fr)"
    ],
    "demonym": "Djibouti",
    "landlocked": false
  },
  "DK": {
    "population": 6009169,
    "areaKm2": 43094,
    "languages": [
      "Danish"
    ],
    "currencies": [
      "Danish krone (kr)"
    ],
    "demonym": "Danish",
    "landlocked": false
  },
  "DM": {
    "population": 65871,
    "areaKm2": 751,
    "languages": [
      "English"
    ],
    "currencies": [
      "Eastern Caribbean dollar ($)"
    ],
    "demonym": "Dominican",
    "landlocked": false
  },
  "DO": {
    "population": 11520487,
    "areaKm2": 48671,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Dominican peso ($)"
    ],
    "demonym": "Dominican",
    "landlocked": false
  },
  "DZ": {
    "population": 47435312,
    "areaKm2": 2381741,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Algerian dinar (د.ج)"
    ],
    "demonym": "Algerian",
    "landlocked": false
  },
  "EC": {
    "population": 18289896,
    "areaKm2": 276841,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "United States dollar ($)"
    ],
    "demonym": "Ecuadorean",
    "landlocked": false
  },
  "EE": {
    "population": 1366475,
    "areaKm2": 45227,
    "languages": [
      "Estonian"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Estonian",
    "landlocked": false
  },
  "EG": {
    "population": 118365995,
    "areaKm2": 1002450,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Egyptian pound (£)"
    ],
    "demonym": "Egyptian",
    "landlocked": false
  },
  "EH": {
    "population": 600904,
    "areaKm2": 266000,
    "languages": [
      "Berber",
      "Hassaniya",
      "Spanish"
    ],
    "currencies": [
      "Algerian dinar (دج)",
      "Moroccan dirham (DH)"
    ],
    "demonym": "Sahrawi",
    "landlocked": false
  },
  "ER": {
    "population": 3607003,
    "areaKm2": 117600,
    "languages": [
      "Arabic",
      "English",
      "Tigrinya"
    ],
    "currencies": [
      "Eritrean nakfa (Nfk)"
    ],
    "demonym": "Eritrean",
    "landlocked": false
  },
  "ES": {
    "population": 49355143,
    "areaKm2": 505992,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Spanish",
    "landlocked": false
  },
  "ET": {
    "population": 135472051,
    "areaKm2": 1104300,
    "languages": [
      "Amharic"
    ],
    "currencies": [
      "Ethiopian birr (Br)"
    ],
    "demonym": "Ethiopian",
    "landlocked": true
  },
  "FI": {
    "population": 5646436,
    "areaKm2": 338424,
    "languages": [
      "Finnish",
      "Swedish"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Finnish",
    "landlocked": false
  },
  "FJ": {
    "population": 933154,
    "areaKm2": 18272,
    "languages": [
      "English",
      "Fijian",
      "Fiji Hindi"
    ],
    "currencies": [
      "Fijian dollar ($)"
    ],
    "demonym": "Fijian",
    "landlocked": false
  },
  "FK": {
    "population": 3469,
    "areaKm2": 12173,
    "languages": [
      "English"
    ],
    "currencies": [
      "Falkland Islands pound (£)"
    ],
    "demonym": "Falkland Islander",
    "landlocked": false
  },
  "FM": {
    "population": 113683,
    "areaKm2": 702,
    "languages": [
      "English"
    ],
    "currencies": [
      "United States dollar ($)"
    ],
    "demonym": "Micronesian",
    "landlocked": false
  },
  "FO": {
    "population": 54900,
    "areaKm2": 1393,
    "languages": [
      "Danish",
      "Faroese"
    ],
    "currencies": [
      "Danish krone (kr)",
      "Faroese króna (kr)"
    ],
    "demonym": "Faroese",
    "landlocked": false
  },
  "FR": {
    "population": 68720337,
    "areaKm2": 551695,
    "languages": [
      "French"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "French",
    "landlocked": false
  },
  "GA": {
    "population": 2593130,
    "areaKm2": 267668,
    "languages": [
      "French"
    ],
    "currencies": [
      "Central African CFA franc (Fr)"
    ],
    "demonym": "Gabonese",
    "landlocked": false
  },
  "GB": {
    "population": 69487000,
    "areaKm2": 242900,
    "languages": [
      "English"
    ],
    "currencies": [
      "British pound (£)"
    ],
    "demonym": "British",
    "landlocked": false
  },
  "GD": {
    "population": 117303,
    "areaKm2": 344,
    "languages": [
      "English"
    ],
    "currencies": [
      "Eastern Caribbean dollar ($)"
    ],
    "demonym": "Grenadian",
    "landlocked": false
  },
  "GE": {
    "population": 3935766,
    "areaKm2": 69700,
    "languages": [
      "Georgian"
    ],
    "currencies": [
      "lari (₾)"
    ],
    "demonym": "Georgian",
    "landlocked": false
  },
  "GF": {
    "population": 297455,
    "areaKm2": 83534,
    "languages": [
      "French"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Guianan",
    "landlocked": false
  },
  "GH": {
    "population": 35064272,
    "areaKm2": 238533,
    "languages": [
      "English"
    ],
    "currencies": [
      "Ghanaian cedi (₵)"
    ],
    "demonym": "Ghanaian",
    "landlocked": false
  },
  "GL": {
    "population": 56831,
    "areaKm2": 2166086,
    "languages": [
      "Greenlandic"
    ],
    "currencies": [
      "krone (kr.)"
    ],
    "demonym": "Greenlandic",
    "landlocked": false
  },
  "GM": {
    "population": 2822093,
    "areaKm2": 10689,
    "languages": [
      "English"
    ],
    "currencies": [
      "dalasi (D)"
    ],
    "demonym": "Gambian",
    "landlocked": false
  },
  "GN": {
    "population": 15099727,
    "areaKm2": 245857,
    "languages": [
      "French"
    ],
    "currencies": [
      "Guinean franc (Fr)"
    ],
    "demonym": "Guinean",
    "landlocked": false
  },
  "GQ": {
    "population": 1938431,
    "areaKm2": 28051,
    "languages": [
      "French",
      "Portuguese",
      "Spanish"
    ],
    "currencies": [
      "Central African CFA franc (Fr)"
    ],
    "demonym": "Equatorial Guinean",
    "landlocked": false
  },
  "GR": {
    "population": 10413962,
    "areaKm2": 131990,
    "languages": [
      "Greek"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Greek",
    "landlocked": false
  },
  "GT": {
    "population": 18687881,
    "areaKm2": 108889,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Guatemalan quetzal (Q)"
    ],
    "demonym": "Guatemalan",
    "landlocked": false
  },
  "GU": {
    "population": 168999,
    "areaKm2": 549,
    "languages": [
      "Chamorro",
      "English",
      "Spanish"
    ],
    "currencies": [
      "United States dollar ($)"
    ],
    "demonym": "Guamanian",
    "landlocked": false
  },
  "GW": {
    "population": 2249515,
    "areaKm2": 36125,
    "languages": [
      "Portuguese",
      "Upper Guinea Creole"
    ],
    "currencies": [
      "West African CFA franc (Fr)"
    ],
    "demonym": "Guinea-Bissauan",
    "landlocked": false
  },
  "GY": {
    "population": 835986,
    "areaKm2": 214969,
    "languages": [
      "English"
    ],
    "currencies": [
      "Guyanese dollar ($)"
    ],
    "demonym": "Guyanese",
    "landlocked": false
  },
  "HK": {
    "population": 7498900,
    "areaKm2": 1104,
    "languages": [
      "English",
      "Chinese"
    ],
    "currencies": [
      "Hong Kong dollar ($)"
    ],
    "demonym": "Hong Konger",
    "landlocked": false
  },
  "HN": {
    "population": 11005850,
    "areaKm2": 112492,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Honduran lempira (L)"
    ],
    "demonym": "Honduran",
    "landlocked": false
  },
  "HR": {
    "population": 3876200,
    "areaKm2": 56594,
    "languages": [
      "Croatian"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Croatian",
    "landlocked": false
  },
  "HT": {
    "population": 11906095,
    "areaKm2": 27750,
    "languages": [
      "French",
      "Haitian Creole"
    ],
    "currencies": [
      "Haitian gourde (G)"
    ],
    "demonym": "Haitian",
    "landlocked": false
  },
  "HU": {
    "population": 9514251,
    "areaKm2": 93028,
    "languages": [
      "Hungarian"
    ],
    "currencies": [
      "Hungarian forint (Ft)"
    ],
    "demonym": "Hungarian",
    "landlocked": true
  },
  "ID": {
    "population": 285721236,
    "areaKm2": 1904569,
    "languages": [
      "Indonesian"
    ],
    "currencies": [
      "Indonesian rupiah (Rp)"
    ],
    "demonym": "Indonesian",
    "landlocked": false
  },
  "IE": {
    "population": 5484367,
    "areaKm2": 70273,
    "languages": [
      "English",
      "Irish"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Irish",
    "landlocked": false
  },
  "IL": {
    "population": 10122800,
    "areaKm2": 20770,
    "languages": [
      "Arabic",
      "Hebrew"
    ],
    "currencies": [
      "Israeli new shekel (₪)"
    ],
    "demonym": "Israeli",
    "landlocked": false
  },
  "IN": {
    "population": 1463865525,
    "areaKm2": 3287590,
    "languages": [
      "English",
      "Hindi",
      "Tamil"
    ],
    "currencies": [
      "Indian rupee (₹)"
    ],
    "demonym": "Indian",
    "landlocked": false
  },
  "IQ": {
    "population": 47020774,
    "areaKm2": 438317,
    "languages": [
      "Arabic",
      "Aramaic",
      "Sorani"
    ],
    "currencies": [
      "Iraqi dinar (ع.د)"
    ],
    "demonym": "Iraqi",
    "landlocked": false
  },
  "IR": {
    "population": 92417681,
    "areaKm2": 1648195,
    "languages": [
      "Persian (Farsi)"
    ],
    "currencies": [
      "Iranian rial (﷼)"
    ],
    "demonym": "Iranian",
    "landlocked": false
  },
  "IS": {
    "population": 392404,
    "areaKm2": 103000,
    "languages": [
      "Icelandic"
    ],
    "currencies": [
      "Icelandic króna (kr)"
    ],
    "demonym": "Icelander",
    "landlocked": false
  },
  "IT": {
    "population": 58915656,
    "areaKm2": 301336,
    "languages": [
      "Italian"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Italian",
    "landlocked": false
  },
  "JM": {
    "population": 2837077,
    "areaKm2": 10991,
    "languages": [
      "English",
      "Jamaican Patois"
    ],
    "currencies": [
      "Jamaican dollar ($)"
    ],
    "demonym": "Jamaican",
    "landlocked": false
  },
  "JO": {
    "population": 11520684,
    "areaKm2": 89342,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Jordanian dinar (د.ا)"
    ],
    "demonym": "Jordanian",
    "landlocked": false
  },
  "JP": {
    "population": 123366734,
    "areaKm2": 377930,
    "languages": [
      "Japanese"
    ],
    "currencies": [
      "Japanese yen (¥)"
    ],
    "demonym": "Japanese",
    "landlocked": false
  },
  "KE": {
    "population": 57532493,
    "areaKm2": 580367,
    "languages": [
      "English",
      "Swahili"
    ],
    "currencies": [
      "Kenyan shilling (Sh)"
    ],
    "demonym": "Kenyan",
    "landlocked": false
  },
  "KG": {
    "population": 7343064,
    "areaKm2": 199951,
    "languages": [
      "Kyrgyz",
      "Russian"
    ],
    "currencies": [
      "Kyrgyzstani som (с)"
    ],
    "demonym": "Kirghiz",
    "landlocked": true
  },
  "KH": {
    "population": 17847982,
    "areaKm2": 181035,
    "languages": [
      "Khmer"
    ],
    "currencies": [
      "Cambodian riel (៛)",
      "United States dollar ($)"
    ],
    "demonym": "Cambodian",
    "landlocked": false
  },
  "KI": {
    "population": 136488,
    "areaKm2": 811,
    "languages": [
      "English",
      "Gilbertese"
    ],
    "currencies": [
      "Australian dollar ($)",
      "Kiribati dollar ($)"
    ],
    "demonym": "I-Kiribati",
    "landlocked": false
  },
  "KM": {
    "population": 882847,
    "areaKm2": 1862,
    "languages": [
      "Arabic",
      "French",
      "Comorian"
    ],
    "currencies": [
      "Comorian franc (Fr)"
    ],
    "demonym": "Comoran",
    "landlocked": false
  },
  "KN": {
    "population": 46922,
    "areaKm2": 261,
    "languages": [
      "English"
    ],
    "currencies": [
      "Eastern Caribbean dollar ($)"
    ],
    "demonym": "Kittitian or Nevisian",
    "landlocked": false
  },
  "KP": {
    "population": 26571036,
    "areaKm2": 120538,
    "languages": [
      "Korean"
    ],
    "currencies": [
      "North Korean won (₩)"
    ],
    "demonym": "North Korean",
    "landlocked": false
  },
  "KR": {
    "population": 51684564,
    "areaKm2": 100210,
    "languages": [
      "Korean"
    ],
    "currencies": [
      "South Korean won (₩)"
    ],
    "demonym": "South Korean",
    "landlocked": false
  },
  "KW": {
    "population": 4865298,
    "areaKm2": 17818,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Kuwaiti dinar (د.ك)"
    ],
    "demonym": "Kuwaiti",
    "landlocked": false
  },
  "KY": {
    "population": 75844,
    "areaKm2": 264,
    "languages": [
      "English"
    ],
    "currencies": [
      "Cayman Islands dollar ($)"
    ],
    "demonym": "Caymanian",
    "landlocked": false
  },
  "KZ": {
    "population": 20843754,
    "areaKm2": 2724900,
    "languages": [
      "Kazakh",
      "Russian"
    ],
    "currencies": [
      "Kazakhstani tenge (₸)"
    ],
    "demonym": "Kazakhstani",
    "landlocked": true
  },
  "LA": {
    "population": 7873046,
    "areaKm2": 236800,
    "languages": [
      "Lao"
    ],
    "currencies": [
      "Lao kip (₭)"
    ],
    "demonym": "Laotian",
    "landlocked": true
  },
  "LB": {
    "population": 5849421,
    "areaKm2": 10452,
    "languages": [
      "Arabic",
      "French"
    ],
    "currencies": [
      "Lebanese pound (ل.ل)"
    ],
    "demonym": "Lebanese",
    "landlocked": false
  },
  "LC": {
    "population": 180149,
    "areaKm2": 616,
    "languages": [
      "English"
    ],
    "currencies": [
      "Eastern Caribbean dollar ($)"
    ],
    "demonym": "Saint Lucian",
    "landlocked": false
  },
  "LI": {
    "population": 41024,
    "areaKm2": 160,
    "languages": [
      "German"
    ],
    "currencies": [
      "Swiss franc (Fr)"
    ],
    "demonym": "Liechtensteiner",
    "landlocked": true
  },
  "LK": {
    "population": 21756000,
    "areaKm2": 65610,
    "languages": [
      "Sinhala",
      "Tamil"
    ],
    "currencies": [
      "Sri Lankan rupee (Rs රු)"
    ],
    "demonym": "Sri Lankan",
    "landlocked": false
  },
  "LR": {
    "population": 5731206,
    "areaKm2": 111369,
    "languages": [
      "English"
    ],
    "currencies": [
      "Liberian dollar ($)"
    ],
    "demonym": "Liberian",
    "landlocked": false
  },
  "LS": {
    "population": 2363325,
    "areaKm2": 30355,
    "languages": [
      "English",
      "Sotho"
    ],
    "currencies": [
      "Lesotho loti (L)",
      "South African rand (R)"
    ],
    "demonym": "Mosotho",
    "landlocked": true
  },
  "LT": {
    "population": 2888774,
    "areaKm2": 65300,
    "languages": [
      "Lithuanian"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Lithuanian",
    "landlocked": false
  },
  "LU": {
    "population": 686970,
    "areaKm2": 2586,
    "languages": [
      "German",
      "French",
      "Luxembourgish"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Luxembourger",
    "landlocked": true
  },
  "LV": {
    "population": 1847785,
    "areaKm2": 64559,
    "languages": [
      "Latvian"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Latvian",
    "landlocked": false
  },
  "LY": {
    "population": 7458555,
    "areaKm2": 1759540,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Libyan dinar (ل.د)"
    ],
    "demonym": "Libyan",
    "landlocked": false
  },
  "MA": {
    "population": 38430770,
    "areaKm2": 446550,
    "languages": [
      "Arabic",
      "Berber"
    ],
    "currencies": [
      "Moroccan dirham (د.م.)"
    ],
    "demonym": "Moroccan",
    "landlocked": false
  },
  "MC": {
    "population": 38341,
    "areaKm2": 2.02,
    "languages": [
      "French"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Monegasque",
    "landlocked": false
  },
  "MD": {
    "population": 2360527,
    "areaKm2": 33846,
    "languages": [
      "Moldavian"
    ],
    "currencies": [
      "Moldovan leu (L)"
    ],
    "demonym": "Moldovan",
    "landlocked": true
  },
  "ME": {
    "population": 623129,
    "areaKm2": 13812,
    "languages": [
      "Montenegrin"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Montenegrin",
    "landlocked": false
  },
  "MG": {
    "population": 32740678,
    "areaKm2": 587041,
    "languages": [
      "French",
      "Malagasy"
    ],
    "currencies": [
      "Malagasy ariary (Ar)"
    ],
    "demonym": "Malagasy",
    "landlocked": false
  },
  "MH": {
    "population": 36282,
    "areaKm2": 181,
    "languages": [
      "English",
      "Marshallese"
    ],
    "currencies": [
      "United States dollar ($)"
    ],
    "demonym": "Marshallese",
    "landlocked": false
  },
  "MK": {
    "population": 1820909,
    "areaKm2": 25713,
    "languages": [
      "Macedonian"
    ],
    "currencies": [
      "denar (den)"
    ],
    "demonym": "Macedonian",
    "landlocked": true
  },
  "ML": {
    "population": 25198821,
    "areaKm2": 1240192,
    "languages": [
      "French"
    ],
    "currencies": [
      "West African CFA franc (Fr)"
    ],
    "demonym": "Malian",
    "landlocked": true
  },
  "MM": {
    "population": 54850648,
    "areaKm2": 676578,
    "languages": [
      "Burmese"
    ],
    "currencies": [
      "Burmese kyat (Ks)"
    ],
    "demonym": "Burmese",
    "landlocked": false
  },
  "MN": {
    "population": 3568978,
    "areaKm2": 1564110,
    "languages": [
      "Mongolian"
    ],
    "currencies": [
      "Mongolian tögrög (₮)"
    ],
    "demonym": "Mongolian",
    "landlocked": true
  },
  "MO": {
    "population": 685900,
    "areaKm2": 30,
    "languages": [
      "Portuguese",
      "Chinese"
    ],
    "currencies": [
      "Macanese pataca (P)"
    ],
    "demonym": "Macanese",
    "landlocked": false
  },
  "MR": {
    "population": 5315065,
    "areaKm2": 1030700,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Mauritanian ouguiya (UM)"
    ],
    "demonym": "Mauritanian",
    "landlocked": false
  },
  "MT": {
    "population": 579704,
    "areaKm2": 316,
    "languages": [
      "English",
      "Maltese"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Maltese",
    "landlocked": false
  },
  "MU": {
    "population": 1243741,
    "areaKm2": 2040,
    "languages": [
      "English",
      "French",
      "Mauritian Creole"
    ],
    "currencies": [
      "Mauritian rupee (₨)"
    ],
    "demonym": "Mauritian",
    "landlocked": false
  },
  "MV": {
    "population": 529676,
    "areaKm2": 300,
    "languages": [
      "Maldivian"
    ],
    "currencies": [
      "Maldivian rufiyaa (.ރ)"
    ],
    "demonym": "Maldivan",
    "landlocked": false
  },
  "MW": {
    "population": 22216120,
    "areaKm2": 118484,
    "languages": [
      "English",
      "Chewa"
    ],
    "currencies": [
      "Malawian kwacha (MK)"
    ],
    "demonym": "Malawian",
    "landlocked": true
  },
  "MX": {
    "population": 131946900,
    "areaKm2": 1964375,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Mexican peso ($)"
    ],
    "demonym": "Mexican",
    "landlocked": false
  },
  "MY": {
    "population": 35977838,
    "areaKm2": 330803,
    "languages": [
      "English",
      "Malay"
    ],
    "currencies": [
      "Malaysian ringgit (RM)"
    ],
    "demonym": "Malaysian",
    "landlocked": false
  },
  "MZ": {
    "population": 35631653,
    "areaKm2": 801590,
    "languages": [
      "Portuguese"
    ],
    "currencies": [
      "Mozambican metical (MT)"
    ],
    "demonym": "Mozambican",
    "landlocked": false
  },
  "NA": {
    "population": 3092816,
    "areaKm2": 825615,
    "languages": [
      "Afrikaans",
      "German",
      "English"
    ],
    "currencies": [
      "Namibian dollar ($)",
      "South African rand (R)"
    ],
    "demonym": "Namibian",
    "landlocked": false
  },
  "NC": {
    "population": 295333,
    "areaKm2": 18575,
    "languages": [
      "French"
    ],
    "currencies": [
      "CFP franc (₣)"
    ],
    "demonym": "New Caledonian",
    "landlocked": false
  },
  "NE": {
    "population": 27917831,
    "areaKm2": 1267000,
    "languages": [
      "French"
    ],
    "currencies": [
      "West African CFA franc (Fr)"
    ],
    "demonym": "Nigerien",
    "landlocked": true
  },
  "NG": {
    "population": 237527782,
    "areaKm2": 923768,
    "languages": [
      "English"
    ],
    "currencies": [
      "Nigerian naira (₦)"
    ],
    "demonym": "Nigerian",
    "landlocked": false
  },
  "NI": {
    "population": 7007502,
    "areaKm2": 130373,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Nicaraguan córdoba (C$)"
    ],
    "demonym": "Nicaraguan",
    "landlocked": false
  },
  "NL": {
    "population": 18087633,
    "areaKm2": 41850,
    "languages": [
      "Dutch"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Dutch",
    "landlocked": false
  },
  "NO": {
    "population": 5610870,
    "areaKm2": 323802,
    "languages": [
      "Norwegian Nynorsk",
      "Norwegian Bokmål",
      "Sami"
    ],
    "currencies": [
      "Norwegian krone (kr)"
    ],
    "demonym": "Norwegian",
    "landlocked": false
  },
  "NP": {
    "population": 29618118,
    "areaKm2": 147181,
    "languages": [
      "Nepali"
    ],
    "currencies": [
      "Nepalese rupee (₨)"
    ],
    "demonym": "Nepalese",
    "landlocked": true
  },
  "NR": {
    "population": 12025,
    "areaKm2": 21,
    "languages": [
      "English",
      "Nauru"
    ],
    "currencies": [
      "Australian dollar ($)"
    ],
    "demonym": "Nauruan",
    "landlocked": false
  },
  "NZ": {
    "population": 5324700,
    "areaKm2": 270467,
    "languages": [
      "English",
      "Māori",
      "New Zealand Sign Language"
    ],
    "currencies": [
      "New Zealand dollar ($)"
    ],
    "demonym": "New Zealander",
    "landlocked": false
  },
  "OM": {
    "population": 5494691,
    "areaKm2": 309500,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Omani rial (ر.ع.)"
    ],
    "demonym": "Omani",
    "landlocked": false
  },
  "PA": {
    "population": 4571189,
    "areaKm2": 75417,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Panamanian balboa (B/.)",
      "United States dollar ($)"
    ],
    "demonym": "Panamanian",
    "landlocked": false
  },
  "PE": {
    "population": 34576665,
    "areaKm2": 1285216,
    "languages": [
      "Aymara",
      "Quechua",
      "Spanish"
    ],
    "currencies": [
      "Peruvian sol (S/.)"
    ],
    "demonym": "Peruvian",
    "landlocked": false
  },
  "PF": {
    "population": 282465,
    "areaKm2": 4167,
    "languages": [
      "French"
    ],
    "currencies": [
      "CFP franc (₣)"
    ],
    "demonym": "French Polynesian",
    "landlocked": false
  },
  "PG": {
    "population": 10762817,
    "areaKm2": 462840,
    "languages": [
      "English",
      "Hiri Motu",
      "Tok Pisin"
    ],
    "currencies": [
      "Papua New Guinean kina (K)"
    ],
    "demonym": "Papua New Guinean",
    "landlocked": false
  },
  "PH": {
    "population": 116786962,
    "areaKm2": 342353,
    "languages": [
      "English",
      "Filipino"
    ],
    "currencies": [
      "Philippine peso (₱)"
    ],
    "demonym": "Filipino",
    "landlocked": false
  },
  "PK": {
    "population": 255219554,
    "areaKm2": 881912,
    "languages": [
      "English",
      "Urdu"
    ],
    "currencies": [
      "Pakistani rupee (₨)"
    ],
    "demonym": "Pakistani",
    "landlocked": false
  },
  "PL": {
    "population": 36435861,
    "areaKm2": 312679,
    "languages": [
      "Polish"
    ],
    "currencies": [
      "Polish złoty (zł)"
    ],
    "demonym": "Polish",
    "landlocked": false
  },
  "PR": {
    "population": 3184835,
    "areaKm2": 8870,
    "languages": [
      "English",
      "Spanish"
    ],
    "currencies": [
      "United States dollar ($)"
    ],
    "demonym": "Puerto Rican",
    "landlocked": false
  },
  "PS": {
    "population": 5413596,
    "areaKm2": 6220,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Egyptian pound (E£)",
      "Israeli new shekel (₪)"
    ],
    "demonym": "Palestinian",
    "landlocked": false
  },
  "PT": {
    "population": 10804871,
    "areaKm2": 92090,
    "languages": [
      "Portuguese"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Portuguese",
    "landlocked": false
  },
  "PW": {
    "population": 17663,
    "areaKm2": 459,
    "languages": [
      "English",
      "Palauan"
    ],
    "currencies": [
      "United States dollar ($)"
    ],
    "demonym": "Palauan",
    "landlocked": false
  },
  "PY": {
    "population": 7013078,
    "areaKm2": 406752,
    "languages": [
      "Guaraní",
      "Spanish"
    ],
    "currencies": [
      "Paraguayan guaraní (₲)"
    ],
    "demonym": "Paraguayan",
    "landlocked": true
  },
  "QA": {
    "population": 2972215,
    "areaKm2": 11586,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Qatari riyal (ر.ق)"
    ],
    "demonym": "Qatari",
    "landlocked": false
  },
  "RO": {
    "population": 19020271,
    "areaKm2": 238391,
    "languages": [
      "Romanian"
    ],
    "currencies": [
      "Romanian leu (lei)"
    ],
    "demonym": "Romanian",
    "landlocked": false
  },
  "RS": {
    "population": 6549143,
    "areaKm2": 88361,
    "languages": [
      "Serbian"
    ],
    "currencies": [
      "Serbian dinar (дин.)"
    ],
    "demonym": "Serbian",
    "landlocked": true
  },
  "RU": {
    "population": 143513328,
    "areaKm2": 17098242,
    "languages": [
      "Russian"
    ],
    "currencies": [
      "Russian ruble (₽)"
    ],
    "demonym": "Russian",
    "landlocked": false
  },
  "RW": {
    "population": 14569341,
    "areaKm2": 26338,
    "languages": [
      "English",
      "French",
      "Kinyarwanda"
    ],
    "currencies": [
      "Rwandan franc (Fr)"
    ],
    "demonym": "Rwandan",
    "landlocked": true
  },
  "SA": {
    "population": 36973555,
    "areaKm2": 2149690,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Saudi riyal (ر.س)"
    ],
    "demonym": "Saudi Arabian",
    "landlocked": false
  },
  "SB": {
    "population": 838645,
    "areaKm2": 28896,
    "languages": [
      "English"
    ],
    "currencies": [
      "Solomon Islands dollar ($)"
    ],
    "demonym": "Solomon Islander",
    "landlocked": false
  },
  "SC": {
    "population": 122730,
    "areaKm2": 452,
    "languages": [
      "Seychellois Creole",
      "English",
      "French"
    ],
    "currencies": [
      "Seychellois rupee (₨)"
    ],
    "demonym": "Seychellois",
    "landlocked": false
  },
  "SD": {
    "population": 51662147,
    "areaKm2": 1886068,
    "languages": [
      "Arabic",
      "English"
    ],
    "currencies": [
      "Sudanese pound (PT)"
    ],
    "demonym": "Sudanese",
    "landlocked": false
  },
  "SE": {
    "population": 10596620,
    "areaKm2": 450295,
    "languages": [
      "Swedish"
    ],
    "currencies": [
      "Swedish krona (kr)"
    ],
    "demonym": "Swedish",
    "landlocked": false
  },
  "SG": {
    "population": 6111175,
    "areaKm2": 710,
    "languages": [
      "English",
      "Malay",
      "Tamil"
    ],
    "currencies": [
      "Singapore dollar ($)"
    ],
    "demonym": "Singaporean",
    "landlocked": false
  },
  "SI": {
    "population": 2130986,
    "areaKm2": 20273,
    "languages": [
      "Slovene"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Slovene",
    "landlocked": false
  },
  "SK": {
    "population": 5413813,
    "areaKm2": 49037,
    "languages": [
      "Slovak"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Slovak",
    "landlocked": true
  },
  "SL": {
    "population": 8819794,
    "areaKm2": 71740,
    "languages": [
      "English"
    ],
    "currencies": [
      "Sierra Leonean leone (Le)"
    ],
    "demonym": "Sierra Leonean",
    "landlocked": false
  },
  "SM": {
    "population": 34109,
    "areaKm2": 61,
    "languages": [
      "Italian"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Sammarinese",
    "landlocked": true
  },
  "SN": {
    "population": 18931966,
    "areaKm2": 196722,
    "languages": [
      "French"
    ],
    "currencies": [
      "West African CFA franc (Fr)"
    ],
    "demonym": "Senegalese",
    "landlocked": false
  },
  "SO": {
    "population": 19654739,
    "areaKm2": 637657,
    "languages": [
      "Arabic",
      "Somali"
    ],
    "currencies": [
      "Somali shilling (Sh)"
    ],
    "demonym": "Somali",
    "landlocked": false
  },
  "SR": {
    "population": 639850,
    "areaKm2": 163820,
    "languages": [
      "Dutch"
    ],
    "currencies": [
      "Surinamese dollar ($)"
    ],
    "demonym": "Surinamer",
    "landlocked": false
  },
  "SS": {
    "population": 12188788,
    "areaKm2": 619745,
    "languages": [
      "English"
    ],
    "currencies": [
      "South Sudanese pound (£)"
    ],
    "demonym": "South Sudanese",
    "landlocked": true
  },
  "ST": {
    "population": 240254,
    "areaKm2": 964,
    "languages": [
      "Portuguese"
    ],
    "currencies": [
      "São Tomé and Príncipe dobra (Db)"
    ],
    "demonym": "Sao Tomean",
    "landlocked": false
  },
  "SV": {
    "population": 6365503,
    "areaKm2": 21041,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "United States dollar ($)"
    ],
    "demonym": "Salvadoran",
    "landlocked": false
  },
  "SY": {
    "population": 25620427,
    "areaKm2": 185180,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Syrian pound (£)"
    ],
    "demonym": "Syrian",
    "landlocked": false
  },
  "SZ": {
    "population": 1256174,
    "areaKm2": 17364,
    "languages": [
      "English",
      "Swazi"
    ],
    "currencies": [
      "Swazi lilangeni (L)",
      "South African rand (R)"
    ],
    "demonym": "Swazi",
    "landlocked": true
  },
  "TD": {
    "population": 21003705,
    "areaKm2": 1284000,
    "languages": [
      "Arabic",
      "French"
    ],
    "currencies": [
      "Central African CFA franc (Fr)"
    ],
    "demonym": "Chadian",
    "landlocked": true
  },
  "TG": {
    "population": 8591626,
    "areaKm2": 56785,
    "languages": [
      "French"
    ],
    "currencies": [
      "West African CFA franc (Fr)"
    ],
    "demonym": "Togolese",
    "landlocked": false
  },
  "TH": {
    "population": 71619863,
    "areaKm2": 513120,
    "languages": [
      "Thai"
    ],
    "currencies": [
      "Thai baht (฿)"
    ],
    "demonym": "Thai",
    "landlocked": false
  },
  "TJ": {
    "population": 10786734,
    "areaKm2": 143100,
    "languages": [
      "Russian",
      "Tajik"
    ],
    "currencies": [
      "Tajikistani somoni (ЅМ)"
    ],
    "demonym": "Tadzhik",
    "landlocked": true
  },
  "TL": {
    "population": 1418517,
    "areaKm2": 14874,
    "languages": [
      "Portuguese",
      "Tetum"
    ],
    "currencies": [
      "United States dollar ($)"
    ],
    "demonym": "East Timorese",
    "landlocked": false
  },
  "TM": {
    "population": 7618847,
    "areaKm2": 488100,
    "languages": [
      "Russian",
      "Turkmen"
    ],
    "currencies": [
      "Turkmenistan manat (m)"
    ],
    "demonym": "Turkmen",
    "landlocked": true
  },
  "TN": {
    "population": 12348573,
    "areaKm2": 163610,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Tunisian dinar (د.ت)"
    ],
    "demonym": "Tunisian",
    "landlocked": false
  },
  "TO": {
    "population": 103742,
    "areaKm2": 747,
    "languages": [
      "English",
      "Tongan"
    ],
    "currencies": [
      "Tongan paʻanga (T$)"
    ],
    "demonym": "Tongan",
    "landlocked": false
  },
  "TR": {
    "population": 85878556,
    "areaKm2": 783562,
    "languages": [
      "Turkish"
    ],
    "currencies": [
      "Turkish lira (₺)"
    ],
    "demonym": "Turkish",
    "landlocked": false
  },
  "TT": {
    "population": 1367764,
    "areaKm2": 5130,
    "languages": [
      "English"
    ],
    "currencies": [
      "Trinidad and Tobago dollar ($)"
    ],
    "demonym": "Trinidadian",
    "landlocked": false
  },
  "TV": {
    "population": 9492,
    "areaKm2": 26,
    "languages": [
      "English",
      "Tuvaluan"
    ],
    "currencies": [
      "Australian dollar ($)",
      "Tuvaluan dollar ($)"
    ],
    "demonym": "Tuvaluan",
    "landlocked": false
  },
  "TW": {
    "population": 23300000,
    "areaKm2": 36193,
    "languages": [
      "Chinese"
    ],
    "currencies": [
      "New Taiwan dollar ($)"
    ],
    "demonym": "Taiwanese",
    "landlocked": false
  },
  "TZ": {
    "population": 70545865,
    "areaKm2": 945087,
    "languages": [
      "English",
      "Swahili"
    ],
    "currencies": [
      "Tanzanian shilling (Sh)"
    ],
    "demonym": "Tanzanian",
    "landlocked": false
  },
  "UA": {
    "population": 38980376,
    "areaKm2": 603500,
    "languages": [
      "Ukrainian"
    ],
    "currencies": [
      "Ukrainian hryvnia (₴)"
    ],
    "demonym": "Ukrainian",
    "landlocked": false
  },
  "UG": {
    "population": 51384894,
    "areaKm2": 241550,
    "languages": [
      "English",
      "Swahili"
    ],
    "currencies": [
      "Ugandan shilling (Sh)"
    ],
    "demonym": "Ugandan",
    "landlocked": true
  },
  "US": {
    "population": 341784857,
    "areaKm2": 9372610,
    "languages": [
      "English"
    ],
    "currencies": [
      "United States dollar ($)"
    ],
    "demonym": "American",
    "landlocked": false
  },
  "UY": {
    "population": 3384688,
    "areaKm2": 181034,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Uruguayan peso ($)"
    ],
    "demonym": "Uruguayan",
    "landlocked": false
  },
  "UZ": {
    "population": 37053428,
    "areaKm2": 447400,
    "languages": [
      "Russian",
      "Uzbek"
    ],
    "currencies": [
      "Uzbekistani soʻm (so'm)"
    ],
    "demonym": "Uzbekistani",
    "landlocked": true
  },
  "VA": {
    "population": 882,
    "areaKm2": 0.44,
    "languages": [
      "Italian",
      "Latin"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Vatican",
    "landlocked": true
  },
  "VC": {
    "population": 99924,
    "areaKm2": 389,
    "languages": [
      "English"
    ],
    "currencies": [
      "Eastern Caribbean dollar ($)"
    ],
    "demonym": "Saint Vincentian",
    "landlocked": false
  },
  "VE": {
    "population": 28516896,
    "areaKm2": 916445,
    "languages": [
      "Spanish"
    ],
    "currencies": [
      "Venezuelan bolívar soberano (Bs.S.)"
    ],
    "demonym": "Venezuelan",
    "landlocked": false
  },
  "VN": {
    "population": 101598527,
    "areaKm2": 331212,
    "languages": [
      "Vietnamese"
    ],
    "currencies": [
      "Vietnamese đồng (₫)"
    ],
    "demonym": "Vietnamese",
    "landlocked": false
  },
  "VU": {
    "population": 335169,
    "areaKm2": 12189,
    "languages": [
      "Bislama",
      "English",
      "French"
    ],
    "currencies": [
      "Vanuatu vatu (Vt)"
    ],
    "demonym": "Ni-Vanuatu",
    "landlocked": false
  },
  "WS": {
    "population": 219306,
    "areaKm2": 2842,
    "languages": [
      "English",
      "Samoan"
    ],
    "currencies": [
      "Samoan tālā (T)"
    ],
    "demonym": "Samoan",
    "landlocked": false
  },
  "XK": {
    "population": 1576876,
    "areaKm2": 10908,
    "languages": [
      "Albanian",
      "Serbian"
    ],
    "currencies": [
      "Euro (€)"
    ],
    "demonym": "Kosovar",
    "landlocked": true
  },
  "YE": {
    "population": 41773878,
    "areaKm2": 527968,
    "languages": [
      "Arabic"
    ],
    "currencies": [
      "Yemeni rial (﷼)"
    ],
    "demonym": "Yemeni",
    "landlocked": false
  },
  "ZA": {
    "population": 64747319,
    "areaKm2": 1221037,
    "languages": [
      "Afrikaans",
      "English",
      "Southern Ndebele"
    ],
    "currencies": [
      "South African rand (R)"
    ],
    "demonym": "South African",
    "landlocked": false
  },
  "ZM": {
    "population": 21913874,
    "areaKm2": 752612,
    "languages": [
      "English"
    ],
    "currencies": [
      "Zambian kwacha (ZK)"
    ],
    "demonym": "Zambian",
    "landlocked": true
  },
  "ZW": {
    "population": 16950795,
    "areaKm2": 390757,
    "languages": [
      "Chibarwe",
      "English",
      "Kalanga"
    ],
    "currencies": [
      "Botswana pula (P)",
      "Chinese yuan (¥)"
    ],
    "demonym": "Zimbabwean",
    "landlocked": true
  }
};
