export type FactCategory =
  | 'geography'
  | 'history'
  | 'culture'
  | 'nature'
  | 'science'
  | 'records'
  | 'quirky';

export interface CountryFact {
  category: FactCategory;
  text: string;
}

/**
 * 10 curated interesting facts for each of the 197 sovereign countries in countries.ts
 * (1,970 facts total), keyed by uppercase ISO 3166-1 alpha-2 code.
 */
export const COUNTRY_FACTS_BY_ISO2: Record<string, readonly CountryFact[]> = {
  "AD": [
    {
      "category": "quirky",
      "text": "Andorra is the world's only co-principality with two foreign heads of state: the Bishop of Urgell in Spain and the President of France."
    },
    {
      "category": "records",
      "text": "At roughly 1,023 meters above sea level, Andorra la Vella is the highest capital city in Europe."
    },
    {
      "category": "culture",
      "text": "Andorra is the only sovereign state in the world where Catalan is the sole official language."
    },
    {
      "category": "geography",
      "text": "Tucked high in the eastern Pyrenees between France and Spain, Andorra has no commercial airport and no railway stations, making mountain roads the main way in."
    },
    {
      "category": "history",
      "text": "Andorra's parliament, the Consell General, traces its origins to 1419 as the Council of the Land, making it one of Europe's oldest parliamentary bodies."
    },
    {
      "category": "history",
      "text": "The country's unique co-principality dates back to the 1278 Paréage treaty, which resolved a feudal power dispute between the Count of Foix and the Bishop of Urgell."
    },
    {
      "category": "nature",
      "text": "Roughly a tenth of Andorra's territory forms the Madriu-Perafita-Claror Valley, a UNESCO-listed glacial landscape preserved without paved roads and dotted with alpine lakes."
    },
    {
      "category": "quirky",
      "text": "Although Andorra is not a member of the European Union, it uses the euro as its official currency and mints its own Andorran euro coins."
    },
    {
      "category": "quirky",
      "text": "Andorra has no standing army; its defense has historically been guaranteed by treaties with France and Spain, while a tiny ceremonial corps fires official salutes."
    },
    {
      "category": "science",
      "text": "Andorra's thermal springs in Escaldes-Engordany emerge naturally at around 70 degrees Celsius from deep beneath the Pyrenees, supplying geothermal heat and the iconic Caldea spa."
    }
  ],
  "AE": [
    {
      "category": "records",
      "text": "Dubai's Burj Khalifa stands 828 meters tall, making it the tallest structure ever built and more than twice the height of the Empire State Building."
    },
    {
      "category": "geography",
      "text": "The UAE contains the tiny village of Nahwa, a rare second-order enclave—an Emirati territory completely surrounded by an Omani enclave, which is itself surrounded by the UAE."
    },
    {
      "category": "science",
      "text": "In 2021, the UAE's Hope Probe entered Martian orbit, making the Emirates the first Arab nation and fifth entity worldwide to reach Mars."
    },
    {
      "category": "culture",
      "text": "Before oil was discovered in 1958, pearl diving in the shallow Persian Gulf formed the backbone of the region's economy and inspired centuries of maritime songs."
    },
    {
      "category": "geography",
      "text": "The UAE has no permanent rivers, instead relying heavily on seawater desalination plants and underground aquifers to supply fresh water to its desert cities."
    },
    {
      "category": "nature",
      "text": "The Empty Quarter spills into southern Abu Dhabi with towering orange dunes like Tel Moreeb in Liwa, whose steep 50-degree slipface rises roughly 100 meters above the desert floor."
    },
    {
      "category": "history",
      "text": "The country formed in December 1971 when six Gulf emirates united as a federation, with a seventh, Ras Al Khaimah, joining two months later in February 1972."
    },
    {
      "category": "quirky",
      "text": "In 2016, the UAE appointed its first Minister of State for Happiness and Wellbeing, tasked with aligning government policy around citizen satisfaction and quality of life."
    },
    {
      "category": "science",
      "text": "Abu Dhabi's Masdar City was designed as a low-carbon urban hub, using shaded narrow streets and a modern wind tower inspired by traditional Gulf architecture for natural cooling."
    },
    {
      "category": "culture",
      "text": "Traditional camel racing in the UAE uses lightweight, remote-controlled robot jockeys dressed in colorful silks, introduced in the early 2000s to replace child jockeys."
    }
  ],
  "AF": [
    {
      "category": "history",
      "text": "For over 6,000 years, the Sar-e-Sang mines in northeastern Afghanistan have been the world's primary source of lapis lazuli, prized from ancient Egypt to Renaissance Europe."
    },
    {
      "category": "geography",
      "text": "Afghanistan's narrow Wakhan Corridor is a 19th-century geopolitical buffer strip stretching east to touch China, separating Tajikistan from Pakistan by as little as 15 kilometers."
    },
    {
      "category": "culture",
      "text": "Buzkashi, Afghanistan's traditional national sport, is a fierce horseback game in which riders compete to carry a headless goat or calf carcass into a scoring circle."
    },
    {
      "category": "nature",
      "text": "Band-e-Amir, Afghanistan's first national park, features six vivid cobalt-blue lakes held back by natural travertine mineral dams high in the Hindu Kush mountains."
    },
    {
      "category": "records",
      "text": "Built around 1190 in a remote valley, the 65-meter-tall Minaret of Jam is the world's second-tallest surviving brick minaret, covered in intricate Kufic calligraphy."
    },
    {
      "category": "history",
      "text": "Standing at the crossroads of the ancient Silk Road, Afghanistan's Bamiyan Valley was a thriving center of Gandharan Buddhist art and monastic caves for centuries."
    },
    {
      "category": "science",
      "text": "Historians credit ancient eastern Persia and western Afghanistan's Sistan region with inventing the earliest known vertical-axis windmills over a thousand years ago."
    },
    {
      "category": "culture",
      "text": "The rubab, a short-necked lute carved from mulberry wood and famed as the \"lion of instruments,\" is celebrated as Afghanistan's national musical instrument."
    },
    {
      "category": "nature",
      "text": "Afghanistan's towering Hindu Kush and Pamir mountains—crowned by 7,492-meter Noshaq, the country's highest peak—harbor elusive high-altitude wildlife including snow leopards and Marco Polo sheep."
    },
    {
      "category": "quirky",
      "text": "Afghanistan sits on the unusual UTC+4:30 time zone, one of only a handful of countries worldwide offset by a half-hour rather than a full hour."
    }
  ],
  "AG": [
    {
      "category": "quirky",
      "text": "Antigua proudly markets itself as having \"365 beaches—one for every day of the year,\" lining the island's deeply indented 87-kilometer coastline with white-sand coves."
    },
    {
      "category": "nature",
      "text": "Barbuda is home to the Frigate Bird Sanctuary in Codrington Lagoon, one of the largest nesting colonies of magnificent frigatebirds in the Western Hemisphere."
    },
    {
      "category": "records",
      "text": "Nelson's Dockyard at English Harbour in Antigua is the world's only continuously working Georgian-era naval dockyard, built in the 18th century to shelter British Royal Navy ships from hurricanes."
    },
    {
      "category": "geography",
      "text": "Antigua's highest peak—a 402-meter volcanic remnant—was renamed Mount Obama in 2009 to honor U.S. President Barack Obama, before reverting to its historic name, Boggy Peak, in 2016."
    },
    {
      "category": "geography",
      "text": "Unlike Antigua's rolling volcanic hills, sister island Barbuda is a remarkably flat coral-limestone island whose highest point in the Highlands reaches about 44 meters above sea level."
    },
    {
      "category": "nature",
      "text": "Barbuda's western shoreline features miles of powdery pink-sand beaches tinted by countless tiny pink bivalve and mollusk shells that wash ashore and settle over the white coral sand."
    },
    {
      "category": "culture",
      "text": "Antigua and Barbuda has produced some of cricket's greatest legends—including Sir Viv Richards, Curtly Ambrose, and Andy Roberts—and celebrates cricket as a cornerstone of national identity."
    },
    {
      "category": "history",
      "text": "In 1834, Antigua became the only British Caribbean island colony to abolish slavery immediately without imposing a multi-year \"apprenticeship\" period on formerly enslaved people."
    },
    {
      "category": "quirky",
      "text": "The country also includes Redonda, a tiny uninhabited volcanic rock 56 kilometers southwest of Antigua that inspired a whimsical literary \"Kingdom of Redonda\" with self-proclaimed kings."
    },
    {
      "category": "science",
      "text": "Starting in the late 1960s, tracking facilities on Antigua—first NASA's Dow Hill station for Apollo, and later the U.S. Air Force's Antigua Air Station—relayed vital telemetry for lunar missions and Space Shuttle launches."
    }
  ],
  "AL": [
    {
      "category": "culture",
      "text": "Albanians call their country Shqipëria, widely linked to the Albanian word for eagle, and the national flag displays a black double-headed eagle on crimson."
    },
    {
      "category": "history",
      "text": "During Communist rule under Enver Hoxha, Albania built roughly 173,000 concrete bunkers across its hills, beaches, and cities to prepare for an invasion that never came."
    },
    {
      "category": "history",
      "text": "Albania is the only Nazi-occupied European country whose Jewish population was larger after World War II than before it, protected under the traditional hospitality code of Besa."
    },
    {
      "category": "geography",
      "text": "The Vjosa River, flowing from Greece through southern Albania to the Adriatic Sea, became Europe's first Wild River National Park in 2023."
    },
    {
      "category": "nature",
      "text": "Albania shares Lake Ohrid with North Macedonia, one of Europe's oldest and deepest tectonic lakes, home to hundreds of endemic species found nowhere else on Earth."
    },
    {
      "category": "quirky",
      "text": "In Albania, nodding your head vertically traditionally means \"no,\" while shaking your head from side to side means \"yes\"—the opposite of most of Western Europe."
    },
    {
      "category": "culture",
      "text": "The Albanian language forms its own independent branch of the Indo-European language family, with no close living relatives among neighboring Slavic, Greek, or Romance tongues."
    },
    {
      "category": "geography",
      "text": "The UNESCO-listed Ottoman town of Berat is nicknamed the \"City of a Thousand Windows\" for its tiers of whitewashed hillside houses stacked beneath a hilltop castle."
    },
    {
      "category": "records",
      "text": "In 1967, Communist Albania outlawed organized religion and declared itself the world's first atheist state, later enshrining state atheism in its 1976 constitution until worship resumed in 1990."
    },
    {
      "category": "science",
      "text": "Albania generates nearly all of its domestic electricity from hydropower, making it one of the highest-percentage renewable electricity producers in Europe."
    }
  ],
  "AM": [
    {
      "category": "history",
      "text": "Traditionally dated to 301 CE—though many modern historians place it around 314 CE—the Kingdom of Armenia became the first state in history to adopt Christianity as its official national religion."
    },
    {
      "category": "records",
      "text": "Excavations in Armenia's Areni-1 cave uncovered the world's oldest known leather shoe (about 5,500 years old) and earliest known wine-making facility (over 6,000 years old)."
    },
    {
      "category": "culture",
      "text": "Invented around 405 CE by scholar Mesrop Mashtots, the unique Armenian alphabet originally contained 36 letters and remains in everyday use more than 1,600 years later."
    },
    {
      "category": "records",
      "text": "Opened in 2010 to reach the medieval Tatev Monastery, the 5.7-kilometer Wings of Tatev holds the Guinness World Record as the longest reversible aerial tramway."
    },
    {
      "category": "culture",
      "text": "Chess is a mandatory subject in Armenian public schools, a nationwide passion that has helped the small nation win multiple Chess Olympiad gold medals."
    },
    {
      "category": "geography",
      "text": "Lake Sevan, perched roughly 1,900 meters above sea level, is one of Eurasia's largest high-altitude freshwater lakes and covers nearly five percent of Armenia."
    },
    {
      "category": "quirky",
      "text": "Mount Ararat appears at the center of Armenia's coat of arms and dominates Yerevan's skyline, even though the twin-peaked volcano actually lies across the border in Turkey."
    },
    {
      "category": "culture",
      "text": "Armenia's capital, Yerevan, is nicknamed the \"Pink City\" because many of its buildings are constructed from rose-tinted volcanic tuff stone quarried locally."
    },
    {
      "category": "science",
      "text": "Founded in 1946 by astrophysicist Viktor Ambartsumian on Mount Aragats, Armenia's Byurakan Observatory made pioneering discoveries of stellar associations and active galaxies."
    },
    {
      "category": "nature",
      "text": "Armenia's mountainous terrain hosts over 3,500 plant species, including wild relatives of wheat and apricots—the fruit whose scientific name, Prunus armeniaca, honors the country."
    }
  ],
  "AO": [
    {
      "category": "geography",
      "text": "Angola's oil-rich Cabinda province is an exclave completely separated from the rest of the country by a narrow coastal strip of the Democratic Republic of the Congo."
    },
    {
      "category": "nature",
      "text": "The giant sable antelope, famous for its sweeping scimitar-shaped horns, is endemic to central Angola and was feared extinct until camera traps rediscovered it in 2005."
    },
    {
      "category": "nature",
      "text": "In 1859, botanist Friedrich Welwitsch discovered Welwitschia mirabilis in southern Angola—a bizarre desert plant with just two endlessly growing leaves that can live over a thousand years."
    },
    {
      "category": "culture",
      "text": "Kuduro, an energetic electronic dance and music genre blending Angolan rhythms with house and techno, erupted in Luanda's neighborhoods in the 1990s before spreading across the Lusophone world."
    },
    {
      "category": "history",
      "text": "The 17th-century warrior queen Nzinga Mbande of Ndongo and Matamba fiercely resisted Portuguese colonization for decades through military strategy and shrewd diplomacy, becoming a lasting national icon."
    },
    {
      "category": "geography",
      "text": "Kalandula Falls on the Lucala River drops roughly 105 meters across a 400-meter-wide horseshoe cliff, making it one of Africa's largest waterfalls by volume."
    },
    {
      "category": "culture",
      "text": "Kizomba, a smooth partner dance and musical style born in Angola in the late 1970s and 1980s, grew out of traditional semba rhythms infused with Caribbean zouk influences."
    },
    {
      "category": "quirky",
      "text": "Angola's national flag replaces the classic hammer and sickle with a machete crossed over a half-gear and star, symbolizing the unity of agricultural workers and industrial laborers."
    },
    {
      "category": "science",
      "text": "In 2005, paleontologists uncovered fossils of Angolatitan adamastor along Angola's coast—a towering plant-eating sauropod that became the first dinosaur species ever identified in the country."
    },
    {
      "category": "history",
      "text": "In 2017, the historic city of Mbanza-Kongo became Angola's first UNESCO World Heritage Site, honoring the former political and spiritual capital of the powerful Kingdom of Kongo."
    }
  ],
  "AR": [
    {
      "category": "records",
      "text": "Mount Aconcagua in the Argentine Andes rises 6,961 meters (22,838 feet) above sea level, making it the highest peak in the Americas and the highest mountain outside Asia."
    },
    {
      "category": "geography",
      "text": "Laguna del Carbón in Patagonia's Santa Cruz Province lies 105 meters (344 feet) below sea level, the lowest exposed land point in both the Western and Southern Hemispheres."
    },
    {
      "category": "science",
      "text": "Argentina is one of Earth's richest dinosaur fossil regions, where paleontologists unearthed giant titanosaurs like Argentinosaurus and Patagotitan—among the largest land animals ever known."
    },
    {
      "category": "history",
      "text": "Argentina's name derives from the Latin word \"argentum\" (silver), inspired by early European explorers' legends of a mythical silver mountain inland along the Río de la Plata."
    },
    {
      "category": "culture",
      "text": "Tango emerged in the late 19th century in the working-class port neighborhoods of Buenos Aires and Montevideo, blending African, Indigenous, and European musical roots."
    },
    {
      "category": "nature",
      "text": "Straddling the border with Brazil, Iguazú Falls comprises roughly 275 individual cascades spanning nearly 2.7 kilometers, forming the world's largest waterfall system."
    },
    {
      "category": "quirky",
      "text": "Beginning in 1865, Welsh settlers colonized Patagonia's Chubut Province, founding Rawson and later towns like Gaiman and Trelew where a Patagonian Welsh dialect is still spoken."
    },
    {
      "category": "science",
      "text": "In 1892, Argentine police official Juan Vucetich solved the world's first criminal case using fingerprint identification, pioneering a classification system adopted globally."
    },
    {
      "category": "nature",
      "text": "Patagonia's Perito Moreno Glacier long crept across Lake Argentino to form giant ice dams that shattered under water pressure, though rapid retreat since 2019 has halted those cycles."
    },
    {
      "category": "history",
      "text": "In 1917, Argentine cartoonist Quirino Cristiani released El Apóstol, widely recognized as the world's first feature-length animated film, though all prints were later lost to fire."
    }
  ],
  "AT": [
    {
      "category": "records",
      "text": "Founded in 1752 as an imperial menagerie by Emperor Francis I, Vienna's Tiergarten Schönbrunn is the world's oldest continuously operating zoo."
    },
    {
      "category": "geography",
      "text": "Roughly 62 percent of Austria is covered by the Alps, earning it the nickname \"Alpine Republic\" and peaking at the 3,798-meter Grossglockner."
    },
    {
      "category": "culture",
      "text": "Vienna served as the creative home of Mozart, Beethoven, Haydn, Schubert, and Johann Strauss, cementing Austria's legacy as a capital of Western classical music."
    },
    {
      "category": "history",
      "text": "Austria's red-white-red flag is one of the world's oldest national banner designs, dating back to the 13th-century Babenberg dukes of Austria."
    },
    {
      "category": "records",
      "text": "Opened in 1854 across rugged Alpine passes, Austria's Semmering Railway was the world's first true standard-gauge mountain railway, pioneering viaduct and tunnel engineering."
    },
    {
      "category": "nature",
      "text": "Hidden inside the Tennengebirge mountains near Werfen, Eisriesenwelt extends over 42 kilometers and is the largest known ice cave system on Earth."
    },
    {
      "category": "science",
      "text": "Austrian-born actress Hedy Lamarr co-invented a frequency-hopping radio guidance system during World War II whose principles later helped inspire modern Wi-Fi and Bluetooth."
    },
    {
      "category": "culture",
      "text": "Vienna's Spanish Riding School has preserved classical Renaissance horsemanship with white Lipizzan stallions for over 450 years, earning UNESCO Intangible Cultural Heritage recognition."
    },
    {
      "category": "quirky",
      "text": "In 1978, Austrians voted in a national referendum to ban nuclear power—after the Zwentendorf Nuclear Power Plant had already been fully built, leaving it permanently unused."
    },
    {
      "category": "history",
      "text": "Austria's alpine Hallstatt salt mines have been worked for roughly 7,000 years and lent their name to Europe's Early Iron Age Hallstatt culture."
    }
  ],
  "AU": [
    {
      "category": "records",
      "text": "The Great Barrier Reef off Queensland stretches more than 2,300 kilometers and encompasses roughly 2,900 individual reefs, forming the world's largest coral reef system."
    },
    {
      "category": "geography",
      "text": "Australia is Earth's flattest and driest inhabited continent, with its highest mainland peak, Mount Kosciuszko, rising just 2,228 meters above sea level."
    },
    {
      "category": "geography",
      "text": "Canberra was founded in 1913 as a purpose-built compromise capital—opening as the seat of Parliament in 1927—after rivals Sydney and Melbourne could not agree on which should lead the nation."
    },
    {
      "category": "nature",
      "text": "Isolated by oceans for tens of millions of years, Australia is home to native mammals—including kangaroos, koalas, and egg-laying platypuses—of which over 80 percent exist nowhere else."
    },
    {
      "category": "nature",
      "text": "Lake Hillier on Western Australia's Middle Island became famous for its bubblegum-pink brine colored by salt-loving microbes, though heavy 2022 rains diluted its salinity and faded the hue."
    },
    {
      "category": "history",
      "text": "Aboriginal peoples have inhabited the Australian continent for at least 65,000 years, sustaining one of the oldest continuous living cultural heritages on Earth—and the oldest outside Africa."
    },
    {
      "category": "science",
      "text": "In the 1990s, radio astronomers at Australia's national science agency, CSIRO, developed signal-processing technology that became a foundational patent behind modern Wi-Fi."
    },
    {
      "category": "records",
      "text": "Stretching roughly 5,600 kilometers across southeastern Australia, the Dingo Fence began as 1880s rabbit-proof barriers before being repurposed in the 20th century to protect sheep from dingoes."
    },
    {
      "category": "culture",
      "text": "The Sydney Opera House's iconic white sail-like shells are clad in more than one million Swedish ceramic tiles arranged to shimmer in sunlight and self-clean in rain."
    },
    {
      "category": "quirky",
      "text": "Federal voting has been compulsory in Australia since 1924, turning election days into festive community outings complete with fundraising \"democracy sausage\" barbecues at polling stations."
    }
  ],
  "AZ": [
    {
      "category": "records",
      "text": "Azerbaijan holds more mud volcanoes than any other country on Earth—over 300 of them—accounting for roughly a third of the planet's entire known total."
    },
    {
      "category": "nature",
      "text": "On the Absheron Peninsula near Baku, Yanar Dag (\"Burning Mountain\") is a hillside where natural gas seeping through porous sandstone has burned continuously for decades."
    },
    {
      "category": "history",
      "text": "In 1846, an oil well drilled at Bibi-Heybat near Baku became one of the world's earliest mechanically drilled oil wells, sparking the 19th-century Caspian oil boom."
    },
    {
      "category": "records",
      "text": "At 28 meters below sea level, Azerbaijan's capital, Baku, is the lowest-lying national capital city in the world, hugging the shore of the Caspian Sea."
    },
    {
      "category": "history",
      "text": "The Gobustan Rock Art Cultural Landscape preserves more than 6,000 prehistoric petroglyphs depicting ancient hunters, reed boats, and wildlife dating back up to 40,000 years."
    },
    {
      "category": "geography",
      "text": "Azerbaijan's Nakhchivan Autonomous Republic is a landlocked exclave separated from mainland Azerbaijan by Armenia, sharing borders with Turkey, Iran, and Armenia."
    },
    {
      "category": "culture",
      "text": "Traditional Azerbaijani carpets are woven with distinct regional patterns and natural dyes, earning recognition on UNESCO's Intangible Cultural Heritage list in 2010."
    },
    {
      "category": "science",
      "text": "Built in 1949 atop sunken ships and steel trestles in the Caspian Sea, Neft Daşları (\"Oil Rocks\") was the world's first offshore oil-drilling platform town."
    },
    {
      "category": "quirky",
      "text": "In the spa town of Naftalan, visitors bathe in a thick, non-flammable grade of local crude oil used in traditional skin and joint therapies for centuries."
    },
    {
      "category": "history",
      "text": "Formed in 1918, the Azerbaijan Democratic Republic was the first secular democratic republic in the Muslim-majority world and granted women voting rights before many Western nations."
    }
  ],
  "BA": [
    {
      "category": "geography",
      "text": "Despite bordering the Adriatic Sea, Bosnia and Herzegovina has only about 20 kilometers of coastline around the town of Neum—one of the shortest coastlines in the world."
    },
    {
      "category": "history",
      "text": "On June 28, 1914, Archduke Franz Ferdinand of Austria-Hungary was assassinated near Sarajevo's Latin Bridge, setting off the chain of events that sparked World War I."
    },
    {
      "category": "nature",
      "text": "Sutjeska National Park protects Perućica, one of Europe's last primeval forests, where ancient beech and spruce trees surround the 75-meter Skakavac Waterfall."
    },
    {
      "category": "nature",
      "text": "Herzegovina's UNESCO-listed Vjetrenica Cave is famed for strong cool winds rushing from its entrance and hosts rare subterranean wildlife, including the blind olm salamander."
    },
    {
      "category": "culture",
      "text": "Mostar's iconic Stari Most (\"Old Bridge\"), originally built by the Ottomans in 1566, hosts an annual diving competition from its 24-meter stone arch into the Neretva River."
    },
    {
      "category": "quirky",
      "text": "Bosnia and Herzegovina is led by a three-member rotating presidency representing Bosniaks, Croats, and Serbs, with the chairmanship shifting between them every eight months."
    },
    {
      "category": "history",
      "text": "Tens of thousands of medieval limestone tombstones called stećci dot the country's hillsides, carved with knights, spirals, and celestial motifs and protected by UNESCO."
    },
    {
      "category": "records",
      "text": "In 1984, Sarajevo became the first city in a socialist country to host the Winter Olympic Games, showcasing the surrounding Dinaric Alps to a global audience."
    },
    {
      "category": "culture",
      "text": "Traditional Bosnian coffee is brewed slowly in a long-handled copper pot called a džezva and served unfiltered alongside sugar cubes or sweet rahat lokum."
    },
    {
      "category": "science",
      "text": "Sarajevo-born chemist Vladimir Prelog won the 1975 Nobel Prize in Chemistry for pioneering stereochemistry—mapping how three-dimensional molecular shapes govern chemical reactions."
    }
  ],
  "BB": [
    {
      "category": "geography",
      "text": "Unlike its volcanic Caribbean neighbors, Barbados is mostly uplifted coral limestone resting atop a tectonic ridge where two crustal plates collide."
    },
    {
      "category": "history",
      "text": "Established in 1639, the Parliament of Barbados is the third-oldest parliamentary legislature in the Commonwealth, after only the United Kingdom and Bermuda."
    },
    {
      "category": "records",
      "text": "Legally documented on a 1703 property deed, Barbados's Mount Gay Rum is recognized as the world's oldest continuously operating commercial rum distillery."
    },
    {
      "category": "nature",
      "text": "Barbados is the birthplace of the grapefruit, a natural hybrid of sweet orange and pomelo first documented on the island in 1750 as the \"forbidden fruit.\""
    },
    {
      "category": "quirky",
      "text": "Barbados—then a fellow British colony—was the only place outside the present-day United States George Washington ever visited, spending nearly two months there in 1751 with his half-brother Lawrence."
    },
    {
      "category": "history",
      "text": "In November 2021, Barbados ended nearly four centuries of British royal ties by becoming a parliamentary republic, swearing in Dame Sandra Mason as its first president."
    },
    {
      "category": "culture",
      "text": "Barbados's national dish is cou-cou and flying fish—a savory cornmeal-and-okra pudding paired with a fish so iconic it appears on Barbadian one-dollar coins."
    },
    {
      "category": "nature",
      "text": "Beneath central Barbados lies Harrison's Cave, an active crystallized limestone cavern filled with underground streams, waterfalls, and stalactites explored by electric tram."
    },
    {
      "category": "quirky",
      "text": "The broken trident head on Barbados's national flag symbolizes its break from colonial rule, while its three tips represent government of, for, and by the people."
    },
    {
      "category": "science",
      "text": "In the 1960s, Barbados hosted Project HARP's main launch site, where engineers fired a modified 16-inch naval cannon skyward to shoot upper-atmosphere research probes up to 140 kilometers high."
    }
  ],
  "BD": [
    {
      "category": "geography",
      "text": "Bangladesh sits largely on the Ganges-Brahmaputra-Meghna Delta, the largest river delta on Earth, crisscrossed by hundreds of rivers and waterways."
    },
    {
      "category": "nature",
      "text": "The Sundarbans, shared with India, is the world's largest contiguous mangrove forest and a vital sanctuary for the endangered Royal Bengal tiger."
    },
    {
      "category": "records",
      "text": "Cox's Bazar along the Bay of Bengal boasts one of the world's longest unbroken natural sandy beaches, stretching roughly 120 kilometers."
    },
    {
      "category": "history",
      "text": "International Mother Language Day, observed worldwide every February 21, commemorates the 1952 Bengali Language Movement protests in Dhaka."
    },
    {
      "category": "culture",
      "text": "Dhaka's vibrant, hand-painted cycle rickshaws are so iconic that UNESCO inscribed the city's rickshaw art as Intangible Cultural Heritage in 2023."
    },
    {
      "category": "quirky",
      "text": "Until a 2015 border swap with India, Bangladesh's frontier held the world's only third-order enclave: a patch of India inside Bangladesh inside India inside Bangladesh."
    },
    {
      "category": "culture",
      "text": "The traditional Bengali calendar divides the year into six distinct seasons rather than four, adding monsoon (Barsha) and late autumn (Hemanta)."
    },
    {
      "category": "science",
      "text": "Bangladeshi-American structural engineer Fazlur Rahman Khan invented the tubular skyscraper design, revolutionizing modern supertall buildings like Chicago's Willis Tower."
    },
    {
      "category": "culture",
      "text": "Kabaddi, a fast-paced team contact sport played without equipment where raiders chant continuously on a single breath, is Bangladesh's national game."
    },
    {
      "category": "history",
      "text": "Historic Dhaka weavers crafted cotton muslin so astonishingly sheer it was nicknamed 'woven wind' and prized by royal courts across Eurasia."
    }
  ],
  "BE": [
    {
      "category": "geography",
      "text": "The Belgian municipality of Baarle-Hertog includes 22 separate enclaves tangled inside the Netherlands, with international borders cutting straight through streets, houses, and cafés."
    },
    {
      "category": "science",
      "text": "Belgian priest and physicist Georges Lemaître independently proposed an expanding universe in 1927 and introduced the \"primeval atom\" in 1931, laying the foundation for the Big Bang theory."
    },
    {
      "category": "science",
      "text": "Flemish cartographer Gerardus Mercator, born in present-day Belgium in 1512, created the 1569 map projection that transformed ocean navigation and still underpins many web maps."
    },
    {
      "category": "culture",
      "text": "Belgian instrument maker Adolphe Sax invented the saxophone in Brussels in the 1840s, pairing a brass horn body with a single-reed woodwind mouthpiece."
    },
    {
      "category": "culture",
      "text": "Belgium boasts over 1,500 distinct beer varieties, and its centuries-old brewing culture was inscribed on UNESCO's Intangible Cultural Heritage list in 2016."
    },
    {
      "category": "history",
      "text": "In 1815, Napoleon Bonaparte suffered his final military defeat at the Battle of Waterloo, fought just south of Brussels and ending more than two decades of war."
    },
    {
      "category": "quirky",
      "text": "Brussels's famous Manneken Pis—a 61-centimeter bronze statue of a urinating boy—owns a wardrobe of more than 1,000 ceremonial costumes kept in a dedicated museum."
    },
    {
      "category": "records",
      "text": "Belgium's Coast Tram (Kusttram) runs 67 kilometers along the entire North Sea shore from the French to the Dutch border, making it the world's longest tram line."
    },
    {
      "category": "quirky",
      "text": "Between June 2010 and December 2011, Belgium spent 541 days without forming a new full-powered federal government after elections, one of the longest stretches of peacetime caretaker rule in modern democracy."
    },
    {
      "category": "nature",
      "text": "The Sonian Forest on the edge of Brussels preserves towering ancient beech stands that form part of a UNESCO-listed transnational European primeval beech forest network."
    }
  ],
  "BF": [
    {
      "category": "quirky",
      "text": "In 1984, leader Thomas Sankara renamed the country from Upper Volta to Burkina Faso, blending the Mooré and Dioula languages to mean \"Land of Upright People.\""
    },
    {
      "category": "records",
      "text": "Every two years, Ouagadougou hosts FESPACO, the Pan-African Film and Television Festival—founded in 1969, it is the largest cinema festival on the African continent."
    },
    {
      "category": "culture",
      "text": "In the southern village of Tiébélé, Kassena women decorate windowless earthen Royal Court houses with bold geometric murals painted in natural red clay, white chalk, and black mud."
    },
    {
      "category": "history",
      "text": "The ancient Ruins of Loropeni—massive, mortarless stone walls up to six meters high—are at least 1,000 years old and once guarded the medieval trans-Saharan gold trade."
    },
    {
      "category": "history",
      "text": "Burkina Faso's Ancient Ferrous Metallurgy Sites preserve iron-smelting furnaces dating back to the 8th century BCE, among the oldest evidence of iron production in West Africa."
    },
    {
      "category": "science",
      "text": "Burkinabe farmer Yacouba Sawadogo revived traditional zai planting pits to trap scarce rainwater in hardened Sahel soil, regreening degraded land across West Africa and earning the Right Livelihood Award."
    },
    {
      "category": "science",
      "text": "Architect Diébédo Francis Kéré, born in the village of Gando, became the first African winner of the Pritzker Architecture Prize in 2022 for climate-smart buildings crafted from local clay."
    },
    {
      "category": "nature",
      "text": "In the village of Bazoule near Ouagadougou, residents have peacefully coexisted for generations with dozens of sacred West African crocodiles in a local pond, revered as ancestral spirits."
    },
    {
      "category": "geography",
      "text": "The Sindou Peaks in southwestern Burkina Faso form an otherworldly jagged ridge of sandstone pinnacles sculpted over millions of years by wind and seasonal rain."
    },
    {
      "category": "culture",
      "text": "The balafon—a wooden xylophone fitted with gourd resonators—is a cornerstone of Burkinabe music, and its cultural traditions are recognized by UNESCO as Intangible Cultural Heritage."
    }
  ],
  "BG": [
    {
      "category": "records",
      "text": "Archaeologists at Bulgaria's Varna Necropolis uncovered the world's oldest worked gold treasure, crafted over 6,000 years ago by a Copper Age civilization along the Black Sea."
    },
    {
      "category": "history",
      "text": "The Cyrillic alphabet—now used by over 250 million people—was developed in the First Bulgarian Empire in the late 9th century by disciples of Saints Cyril and Methodius."
    },
    {
      "category": "culture",
      "text": "Bulgaria's Rose Valley near Kazanlak supplies a major share of the world's rose oil, distilled from millions of Damask roses hand-picked at dawn each spring."
    },
    {
      "category": "quirky",
      "text": "In Bulgaria, traditional head gestures reverse the usual Western norm: nodding vertically means \"no,\" while shaking your head from side to side means \"yes.\""
    },
    {
      "category": "history",
      "text": "Tracing its origins to the First Bulgarian Empire founded in 681 CE south of the Danube, Bulgaria is one of the few European countries whose name has endured across more than 1,300 years of history."
    },
    {
      "category": "science",
      "text": "The bacterium Lactobacillus delbrueckii subsp. bulgaricus, essential to traditional yogurt fermentation, was first identified in 1905 by Bulgarian physician Stamen Grigorov."
    },
    {
      "category": "geography",
      "text": "Central Bulgaria's Balkan Mountains gave their name to the entire Balkan Peninsula, while Mount Musala in the Rila Range is the peninsula's highest peak at 2,925 meters."
    },
    {
      "category": "culture",
      "text": "Traditional Bulgarian nestinarstvo fire-dancers walk barefoot across glowing embers while carrying sacred icons, an ancient Strandzha Mountain ritual recognized by UNESCO."
    },
    {
      "category": "nature",
      "text": "Bulgaria's UNESCO-listed Srebarna Nature Reserve is a freshwater Danube lake that serves as a vital breeding sanctuary for the globally Near Threatened Dalmatian pelican, which is critically endangered in Bulgaria."
    },
    {
      "category": "science",
      "text": "In 1977, the traditional Bulgarian folk song \"Izlel ye Delyo Haydutin,\" sung by Valya Balkanska, was sent into interstellar space aboard NASA's Voyager Golden Record."
    }
  ],
  "BH": [
    {
      "category": "history",
      "text": "Ancient Bahrain was the heart of the Dilmun civilization, a thriving Bronze Age maritime trading hub linking Mesopotamia and the Indus Valley more than 4,000 years ago."
    },
    {
      "category": "nature",
      "text": "Standing alone in Bahrain's arid desert, the roughly 400-year-old \"Tree of Life\" is a solitary mesquite tree that thrives with no obvious surface water source nearby."
    },
    {
      "category": "history",
      "text": "For millennia before oil was discovered, Bahrain was renowned for its natural saltwater pearls, harvested by free-divers along oyster beds now recognized as a UNESCO Pearling Path."
    },
    {
      "category": "records",
      "text": "In 1932, Bahrain became the first place on the Arabian Peninsula's side of the Persian Gulf where crude oil was discovered in commercial quantities."
    },
    {
      "category": "geography",
      "text": "Bahrain is an archipelago of more than 30 natural and artificial islands in the Persian Gulf, linked to mainland Saudi Arabia by the 25-kilometer King Fahd Causeway."
    },
    {
      "category": "culture",
      "text": "In 2004, the Bahrain International Circuit hosted the Middle East's very first Formula One Grand Prix, later switching to a floodlit desert night race."
    },
    {
      "category": "science",
      "text": "Completed in 2008 in Manama, the sail-shaped Bahrain World Trade Center was the first skyscraper in the world to integrate large-scale wind turbines directly into its design."
    },
    {
      "category": "history",
      "text": "Bahrain's Dilmun Burial Mounds comprise thousands of ancient funerary tumuli built around 2050 to 1750 BCE, forming one of the largest prehistoric cemeteries in the world."
    },
    {
      "category": "quirky",
      "text": "The name \"Bahrain\" derives from the Arabic for \"two seas,\" traditionally referencing the island's freshwater aquifers bubbling up beneath the surrounding salty Persian Gulf waters."
    },
    {
      "category": "geography",
      "text": "At 134 meters above sea level, Jabal al-Dukhan (\"Mountain of Smoke\") is Bahrain's highest point, named for the hazy desert mist that frequently shrouds its limestone summit."
    }
  ],
  "BI": [
    {
      "category": "records",
      "text": "Burundi borders Lake Tanganyika, the world's longest freshwater lake and second-deepest after Lake Baikal, holding roughly one-sixth of all liquid fresh water on Earth's surface."
    },
    {
      "category": "geography",
      "text": "Near Rutovu in southern Burundi, a hillside spring marked by a small stone pyramid is celebrated as the southernmost headwater source of the Nile River, over 6,600 kilometers from the sea."
    },
    {
      "category": "geography",
      "text": "Burundi straddles the Congo-Nile Divide, meaning rainwater on its western slopes flows toward the Atlantic Ocean while rain just meters east journeys north to the Mediterranean Sea."
    },
    {
      "category": "culture",
      "text": "Burundi's Royal Drummers perform athletic dances while beating massive hollowed-out ingoma drums carved from cordia trees, a centuries-old tradition inscribed by UNESCO as Intangible Cultural Heritage."
    },
    {
      "category": "quirky",
      "text": "In 2019, Burundi officially shifted its political capital from lakeshore Bujumbura to centrally located Gitega while keeping Bujumbura as the nation's designated economic capital."
    },
    {
      "category": "culture",
      "text": "Unlike most sub-Saharan African nations with dozens of tongues, almost everyone in Burundi speaks Kirundi natively, giving the country remarkable linguistic unity."
    },
    {
      "category": "nature",
      "text": "Kibira National Park protects a misty montane rainforest along the northern highlands, providing a vital sanctuary for chimpanzees, black-and-white colobus monkeys, and over 200 bird species."
    },
    {
      "category": "history",
      "text": "Before European colonization, Burundi flourished for centuries as the independent Kingdom of Urundi, ruled by a monarch called the Mwami whose authority centered on royal courts in Gitega."
    },
    {
      "category": "history",
      "text": "Along Lake Tanganyika's shore near Mugere stands a boulder monument marking where explorers David Livingstone and Henry Morton Stanley camped in November 1871 while investigating the lake."
    },
    {
      "category": "culture",
      "text": "Traditional Burundian hospitality often revolves around urwarwa, a fermented banana beer sipped communally from a single large vessel through long reed straws to celebrate friendship and unity."
    }
  ],
  "BJ": [
    {
      "category": "culture",
      "text": "Benin is the birthplace of Vodun (widely known as Voodoo), an officially recognized religion celebrated every January 10 during a vibrant national festival centered in Ouidah."
    },
    {
      "category": "history",
      "text": "From the 17th to 19th centuries, the Kingdom of Dahomey fielded the Agojie, a legendary all-female military regiment famed across West Africa for its discipline and battle prowess."
    },
    {
      "category": "geography",
      "text": "Benin stretches roughly 700 kilometers inland from a short 121-kilometer Atlantic coastline, widening across its northern savannas into a distinctive keyhole shape between Togo and Nigeria."
    },
    {
      "category": "quirky",
      "text": "Benin splits its national roles between two cities: Porto-Novo is the official constitutional capital, while coastal Cotonou serves as the larger economic hub and seat of government."
    },
    {
      "category": "history",
      "text": "Until 1975, the country was called Dahomey before renaming itself after the Bight of Benin—named for the historic Benin Empire located in neighboring Nigeria."
    },
    {
      "category": "nature",
      "text": "Pendjari National Park in northern Benin is part of the vast W-Arly-Pendjari complex, providing one of West Africa's last major strongholds for endangered West African lions and cheetahs."
    },
    {
      "category": "history",
      "text": "The Royal Palaces of Abomey, a UNESCO World Heritage Site, feature earthen bas-relief sculptures that served as visual chronicles recording the victories and emblems of twelve Dahomey kings."
    },
    {
      "category": "culture",
      "text": "On the coast of Ouidah stands the Door of No Return, a monumental memorial arch marking the former departure point where hundreds of thousands of enslaved Africans were forced onto ships."
    },
    {
      "category": "science",
      "text": "In northern Benin's Atakora Mountains, the Batammariba people build two-story earthen tower-houses called tata somba, cleverly combining defensible living quarters, indoor granaries, and natural thermal insulation."
    },
    {
      "category": "records",
      "text": "Lake Nokoue's stilt town of Ganvie is widely recognized as Africa's largest lake village, founded centuries ago by the Tofinu people and navigated entirely by wooden dugout canoes."
    }
  ],
  "BN": [
    {
      "category": "geography",
      "text": "Brunei is physically split into two non-contiguous territories on the island of Borneo, separated by a narrow strip of Malaysian Sarawak and Brunei Bay."
    },
    {
      "category": "records",
      "text": "Istana Nurul Iman, the Sultan of Brunei's official residence, holds the Guinness World Record as the largest residential palace on Earth, boasting 1,788 rooms."
    },
    {
      "category": "culture",
      "text": "Kampong Ayer in Bandar Seri Begawan is a centuries-old stilt neighborhood built over the Brunei River, complete with schools, mosques, and fire stations on wooden walkways."
    },
    {
      "category": "quirky",
      "text": "Brunei levies no personal income tax on its residents, funding free healthcare and education largely through offshore oil and natural gas revenues."
    },
    {
      "category": "nature",
      "text": "More than 70 percent of Brunei remains draped in tropical rainforest, including pristine jungle in Ulu Temburong National Park reached primarily by river longboat."
    },
    {
      "category": "history",
      "text": "Brunei's ruling House of Bolkiah is one of the world's oldest continuously reigning dynasties, tracing its royal lineage back more than six centuries."
    },
    {
      "category": "quirky",
      "text": "Under a 1967 Currency Interchangeability Agreement, Brunei dollars and Singapore dollars remain pegged at equal value and are accepted as customary tender in both nations."
    },
    {
      "category": "history",
      "text": "At its 16th-century golden-age peak under Sultan Bolkiah, the Bruneian Empire controlled much of coastal Borneo and parts of the southern Philippines."
    },
    {
      "category": "culture",
      "text": "Brunei's full official name, Negara Brunei Darussalam, incorporates the Arabic title 'Darussalam,' which translates to 'Abode of Peace.'"
    },
    {
      "category": "science",
      "text": "Opened in 2020, the 30-kilometer Sultan Haji Omar Ali Saifuddien Bridge is Southeast Asia's longest over-water bridge, spanning Brunei Bay to unite the country's two halves."
    }
  ],
  "BO": [
    {
      "category": "quirky",
      "text": "Bolivia has two capitals: Sucre is the constitutional and judicial capital, while La Paz serves as the seat of the executive and legislative branches."
    },
    {
      "category": "records",
      "text": "Salar de Uyuni is the world's largest salt flat at over 10,000 square kilometers; after rainfall, a thin sheet of water turns it into a giant sky mirror."
    },
    {
      "category": "geography",
      "text": "Perched roughly 3,650 meters (11,975 feet) above sea level, La Paz is the highest administrative capital in the world, surrounded by snowcapped Andean peaks."
    },
    {
      "category": "quirky",
      "text": "Although Bolivia lost its Pacific coastline to Chile in the War of the Pacific (1879–1884), it still maintains an active navy patrolling Lake Titicaca and rivers."
    },
    {
      "category": "geography",
      "text": "Shared with Peru at 3,812 meters above sea level, Lake Titicaca is the world's highest lake navigable by large commercial vessels."
    },
    {
      "category": "history",
      "text": "Flourishing around 500–900 CE near Lake Titicaca, the pre-Inca city of Tiwanaku stunned archaeologists with monumental carvings like the Gate of the Sun, hewn from a single stone block."
    },
    {
      "category": "culture",
      "text": "Bolivia's constitution recognizes 37 official languages—Spanish alongside 36 Indigenous tongues including Quechua, Aymara, and Guaraní—more than any other country on Earth."
    },
    {
      "category": "science",
      "text": "Instead of digging subways through its steep Andean canyon, La Paz and neighboring El Alto operate Mi Teleférico, the world's longest and highest urban cable-car transit network."
    },
    {
      "category": "nature",
      "text": "Stretching from glacier-capped Andean peaks down into the Amazon Basin, Bolivia's Madidi National Park is one of the most biologically diverse protected areas on Earth."
    },
    {
      "category": "history",
      "text": "From the 16th to 18th centuries, silver mined from Potosí's Cerro Rico funded much of the Spanish Empire and briefly made Potosí one of the world's largest cities."
    }
  ],
  "BR": [
    {
      "category": "geography",
      "text": "Brazil is by far South America's largest country, sharing land borders with every nation on the continent except Chile and Ecuador."
    },
    {
      "category": "nature",
      "text": "Roughly 60 percent of the Amazon rainforest lies within Brazil, making the country home to Earth's greatest diversity of plant and freshwater fish species."
    },
    {
      "category": "culture",
      "text": "Brazil is the only Portuguese-speaking nation in the Americas, a legacy of the 1494 Treaty of Tordesillas dividing Atlantic claims between Portugal and Spain."
    },
    {
      "category": "culture",
      "text": "Planned by Lúcio Costa and shaped by architect Oscar Niemeyer, the modernist capital Brasília was built in just 41 months and laid out like an airplane."
    },
    {
      "category": "records",
      "text": "The Amazon River discharges more water than the next seven largest rivers combined, pouring roughly one-fifth of all river water entering Earth's oceans."
    },
    {
      "category": "geography",
      "text": "Near Manaus, the dark Rio Negro and sandy-colored Solimões River run side by side for roughly six kilometers without mixing—a striking phenomenon called the Meeting of Waters."
    },
    {
      "category": "nature",
      "text": "Brazil's Pantanal is the world's largest tropical wetland, seasonally flooding into a vast haven for jaguars, giant river otters, hyacinth macaws, and caimans."
    },
    {
      "category": "science",
      "text": "Since launching its ProÁlcool program in 1975, Brazil has pioneered sugarcane ethanol fuel, creating a vehicle fleet dominated by flex-fuel cars running on ethanol or gasoline."
    },
    {
      "category": "quirky",
      "text": "Roughly 35 kilometers off São Paulo's coast lies Ilha da Queimada Grande—Snake Island—where public entry is banned to protect the critically endangered, venomous golden lancehead viper."
    },
    {
      "category": "history",
      "text": "From 1808 to 1821, Rio de Janeiro served as capital of the Portuguese Empire after the royal court fled Napoleon—the only European imperial capital ever relocated to the Americas."
    }
  ],
  "BS": [
    {
      "category": "geography",
      "text": "The Bahamas is an archipelago of more than 700 islands and over 2,000 tiny cays scattered across shallow turquoise carbonate banks, though only about 30 islands are permanently inhabited."
    },
    {
      "category": "records",
      "text": "Dean's Blue Hole on Long Island plunges 202 meters straight down beneath a sheltered bay, making it one of the world's deepest known marine blue holes."
    },
    {
      "category": "records",
      "text": "The Andros Barrier Reef runs roughly 225 kilometers along eastern Andros Island at the edge of the deep Tongue of the Ocean trench, forming one of the largest barrier reefs in the Western Hemisphere."
    },
    {
      "category": "history",
      "text": "On October 12, 1492, Christopher Columbus made his first landfall in the Americas on a Bahamian island—widely believed to be San Salvador, called Guanahaní by the indigenous Lucayan people."
    },
    {
      "category": "history",
      "text": "In the early 1700s, Nassau became the unruly headquarters of the \"Republic of Pirates,\" sheltering infamous captains such as Blackbeard, Calico Jack, and Anne Bonny until Britain restored order in 1718."
    },
    {
      "category": "nature",
      "text": "Big Major Cay in the Exuma Cays is uninhabited by humans except for a famous colony of feral swimming pigs that paddle out to greet arriving boats."
    },
    {
      "category": "culture",
      "text": "Every Boxing Day and New Year's Day, Bahamians celebrate Junkanoo, an electrifying pre-dawn street parade featuring towering crepe-paper costumes, goatskin drums, brass horns, and cowbells."
    },
    {
      "category": "geography",
      "text": "The Bahamas has one of the lowest highest points of any country on Earth: Mount Alvernia on Cat Island rises just 63 meters above sea level."
    },
    {
      "category": "science",
      "text": "The Exuma Cays in the Bahamas are among the few places on Earth where living marine stromatolites—layered microbial reefs resembling Earth's earliest 3.5-billion-year-old fossils—still actively grow."
    },
    {
      "category": "quirky",
      "text": "Though popular folk etymology links \"Bahamas\" to the Spanish baja mar (\"shallow sea\"), linguists trace the name to the indigenous Lucayan word Bahama, which originally referred to Grand Bahama Island."
    }
  ],
  "BT": [
    {
      "category": "quirky",
      "text": "Bhutan's capital, Thimphu, is one of the few national capitals without a single traffic light; white-gloved police direct drivers at busy intersections instead."
    },
    {
      "category": "records",
      "text": "Rising to 7,570 meters, Gangkhar Puensum is Earth's highest unclimbed mountain; out of spiritual respect, Bhutan banned climbs above 6,000 meters in 1994 and all mountaineering in 2003."
    },
    {
      "category": "culture",
      "text": "In the 1970s, Bhutan pioneered Gross National Happiness as a governing philosophy, measuring citizens' well-being, culture, and ecological health alongside economic output."
    },
    {
      "category": "nature",
      "text": "Bhutan's constitution mandates that at least 60 percent of the nation remain forested for all time, helping make it one of Earth's few carbon-negative countries."
    },
    {
      "category": "culture",
      "text": "Bhutanese call their homeland Druk Yul, meaning 'Land of the Thunder Dragon,' and its flag depicts a white dragon clutching jewels of prosperity."
    },
    {
      "category": "history",
      "text": "Paro Taktsang, the famed Tiger's Nest monastery, clings to a sheer Himalayan cliff over 3,000 meters above sea level where Guru Rinpoche is said to have meditated."
    },
    {
      "category": "culture",
      "text": "Archery is Bhutan's national sport, celebrated with lively village tournaments where players aim at distant targets over 140 meters away amid singing and playful heckling."
    },
    {
      "category": "geography",
      "text": "Paro International Airport sits in a deep Himalayan valley ringed by 5,500-meter peaks, making its manual visual landing so tricky that only a few dozen pilots are certified for it."
    },
    {
      "category": "quirky",
      "text": "Bhutan was one of the last countries on Earth to allow television and the internet, finally introducing both in 1999 to mark the king's Silver Jubilee."
    },
    {
      "category": "science",
      "text": "Bhutan generates virtually all of its electricity from run-of-the-river hydropower plants fed by glacial Himalayan rivers, exporting surplus clean energy to neighboring India."
    }
  ],
  "BW": [
    {
      "category": "geography",
      "text": "The Okavango River never reaches the sea; instead, it empties into the Kalahari Basin to form the Okavango Delta, one of the world's largest inland river deltas."
    },
    {
      "category": "records",
      "text": "Botswana holds the largest elephant population of any country on Earth, with over 130,000 African savanna elephants roaming freely across Chobe National Park and the northern wilderness."
    },
    {
      "category": "nature",
      "text": "Each dry winter, floodwaters from rains in distant Angola slowly arrive in the Okavango Delta, transforming arid grasslands into a lush maze of channels just when wildlife needs water most."
    },
    {
      "category": "geography",
      "text": "The Makgadikgadi Pans in northeastern Botswana form one of the largest networks of salt flats on Earth, left behind by a colossal prehistoric lake that dried up millennia ago."
    },
    {
      "category": "history",
      "text": "Tsodilo Hills in the Kalahari Desert preserves more than 4,500 ancient rock paintings spanning millennia, earning the sacred quartzite outcrops the nickname \"Louvre of the Desert.\""
    },
    {
      "category": "science",
      "text": "In 2024, miners at Botswana's Karowe mine unearthed a 2,492-carat rough diamond—the largest gem-quality diamond found in over a century and second only to the 1905 Cullinan."
    },
    {
      "category": "quirky",
      "text": "Botswana's currency, the pula, literally means \"rain\" in Setswana—a tribute to the preciousness of rainfall in an arid nation, where \"pula!\" is also used as a celebratory toast."
    },
    {
      "category": "history",
      "text": "At independence in 1966, Botswana had barely 12 kilometers of paved road, yet careful management of its diamond wealth transformed it into one of Africa's most stable, upper-middle-income democracies."
    },
    {
      "category": "culture",
      "text": "Botswana has a thriving subculture of leather-clad heavy metal fans known as Marok, who fuse classic rock aesthetics with cowboy hats and boots inspired by local cattle-ranching heritage."
    },
    {
      "category": "nature",
      "text": "Nearly 40 percent of Botswana's land area is dedicated to national parks, game reserves, and wildlife management areas—one of the highest proportions of protected land in the world."
    }
  ],
  "BY": [
    {
      "category": "nature",
      "text": "Straddling the border with Poland, Belarus's Białowieża Forest is one of Europe's last primeval lowland forests and a vital stronghold for wild European bison."
    },
    {
      "category": "geography",
      "text": "Belarus is one of Europe's flattest countries: its highest point, Dzyarzhynskaya Hill, rises just 345 meters above sea level."
    },
    {
      "category": "nature",
      "text": "Roughly 40 percent of Belarus is blanketed by dense forest, while its southern Polesia region contains some of Europe's largest intact marshes and wetlands."
    },
    {
      "category": "history",
      "text": "In December 1991, the leaders of Russia, Ukraine, and Belarus signed the Belavezha Accords at a Belarusian forest lodge, declaring the Soviet Union dissolved and launching the Commonwealth of Independent States."
    },
    {
      "category": "culture",
      "text": "The vertical red-and-white band on Belarus's flag reproduces a traditional woven rushnyk textile pattern created by peasant weaver Matrona Markevich in 1917."
    },
    {
      "category": "geography",
      "text": "Belarus is nicknamed the \"Land of Blue Eyes\" for its more than 10,000 glacial lakes, the largest of which is Lake Narach in the northwest."
    },
    {
      "category": "records",
      "text": "Belarusian manufacturer BelAZ builds the BelAZ 75710, the world's largest ultra-class haul truck, capable of carrying an astonishing 450 metric tons in a single load."
    },
    {
      "category": "history",
      "text": "The UNESCO-listed Mir and Nesvizh castle complexes showcase centuries of noble Radziwiłł family architecture blending Gothic, Renaissance, and Baroque design."
    },
    {
      "category": "quirky",
      "text": "Minsk's National Library of Belarus is built in the rare geometric shape of a 23-story rhombicuboctahedron, glowing at night like a giant faceted diamond."
    },
    {
      "category": "science",
      "text": "Vitebsk-born physicist Zhores Alferov won the 2000 Nobel Prize in Physics for developing semiconductor heterostructures that power modern fiber optics, LEDs, and smartphones."
    }
  ],
  "BZ": [
    {
      "category": "records",
      "text": "Stretching about 300 kilometers, the Belize Barrier Reef is the largest section of the Mesoamerican Reef—the largest barrier reef system in the Northern Hemisphere and one of the largest on Earth."
    },
    {
      "category": "geography",
      "text": "Off Belize's coast yawns the Great Blue Hole, a circular marine sinkhole over 300 meters wide and 124 meters deep that formed as a dry limestone cave during the last Ice Age."
    },
    {
      "category": "culture",
      "text": "Belize is the only country in Central America where English is the official language, a lasting legacy of its colonial era as British Honduras."
    },
    {
      "category": "geography",
      "text": "After Hurricane Hattie devastated coastal Belize City in 1961, the government built a brand-new planned capital inland at Belmopan, inaugurated in 1970."
    },
    {
      "category": "nature",
      "text": "In 1986, Belize established the Cockscomb Basin Wildlife Sanctuary, the world's first protected nature reserve created specifically to safeguard jaguars."
    },
    {
      "category": "history",
      "text": "Hidden in Belize's Chiquibul Forest, the ancient Maya metropolis of Caracol housed over 100,000 residents at its peak and defeated its rival superpower Tikal in 562 CE."
    },
    {
      "category": "quirky",
      "text": "Belize's national flag is the only sovereign nation's flag to depict humans as a primary design element, showing two woodcutters holding an axe and a paddle."
    },
    {
      "category": "history",
      "text": "Deep inside Belize's Actun Tunichil Muknal cave, reached by swimming through an underground river, lie ancient Maya ritual pottery and calcified human skeletons."
    },
    {
      "category": "culture",
      "text": "Belize's coastal Garifuna people descend from shipwrecked West Africans and Island Caribs, preserving a distinct language and drumming heritage recognized by UNESCO."
    },
    {
      "category": "science",
      "text": "Airborne lidar scans over Belize's wetlands uncovered vast networks of ancient Maya hand-dug canals and raised farm fields that once sustained dense rainforest cities."
    }
  ],
  "CA": [
    {
      "category": "records",
      "text": "Canada boasts the longest coastline of any country on Earth—over 202,000 kilometers—largely because its Arctic Archipelago contains more than 36,000 islands."
    },
    {
      "category": "geography",
      "text": "More than half of all natural lakes on Earth lie in Canada, including over 879,000 lakes larger than 10 hectares carved by ancient glaciers."
    },
    {
      "category": "quirky",
      "text": "In 2022, Canada and Denmark peacefully ended the 49-year \"Whisky War\" by splitting barren Hans Island in two, giving Canada a land border with the Kingdom of Denmark."
    },
    {
      "category": "geography",
      "text": "Spanning roughly 5,500 kilometers from coast to coast, Canada crosses six primary time zones—including Newfoundland Time, offset by an unusual 30 minutes."
    },
    {
      "category": "nature",
      "text": "The Bay of Fundy between New Brunswick and Nova Scotia experiences the highest tidal range on Earth, with water levels surging up to 16 meters twice daily."
    },
    {
      "category": "science",
      "text": "In 1921, University of Toronto researchers Frederick Banting and Charles Best isolated insulin, transforming diabetes from a fatal diagnosis into a manageable condition."
    },
    {
      "category": "science",
      "text": "With Alouette 1 in 1962, Canada became the third nation to design and build its own satellite—and later created the iconic Canadarm robotics for NASA and the International Space Station."
    },
    {
      "category": "history",
      "text": "L'Anse aux Meadows in Newfoundland preserves the only authenticated Norse settlement in North America outside Greenland, where Vikings felled timber around 1021 CE—nearly five centuries before Columbus."
    },
    {
      "category": "culture",
      "text": "Canada dominates global maple syrup production, with Quebec alone generating roughly 70 percent of the world's supply and maintaining a vast strategic maple syrup reserve."
    },
    {
      "category": "quirky",
      "text": "Canada Post assigns Santa Claus his own official postal code—H0H 0H0—and volunteers answer more than a million children's letters addressed to the North Pole each year."
    }
  ],
  "CD": [
    {
      "category": "records",
      "text": "The Congo River is the deepest river on Earth, plunging past 220 meters in its lower gorge—deep enough to submerge a 70-story skyscraper."
    },
    {
      "category": "geography",
      "text": "The Congo River is the only major river in the world to cross the Equator twice, arching north through dense rainforest before turning south to the Atlantic."
    },
    {
      "category": "quirky",
      "text": "Despite being Africa's second-largest country by land area, the Democratic Republic of the Congo has an Atlantic coastline only about 37 kilometers long."
    },
    {
      "category": "nature",
      "text": "The country is the sole wild home of the bonobo, one of humanity's two closest living relatives, found exclusively south of the Congo River."
    },
    {
      "category": "nature",
      "text": "The elusive okapi—a rainforest relative of the giraffe with zebra-like striped legs—lives in the wild only in the Democratic Republic of the Congo."
    },
    {
      "category": "records",
      "text": "Established in 1925, Virunga National Park is Africa's oldest national park and shelters endangered mountain gorillas alongside two active volcanoes, Nyiragongo and Nyamuragira."
    },
    {
      "category": "history",
      "text": "Unearthed near Lake Edward, the roughly 20,000-year-old Ishango bone bears systematic carved tally marks and is considered one of humanity's oldest known mathematical artifacts."
    },
    {
      "category": "history",
      "text": "In 1974, Kinshasa hosted the legendary \"Rumble in the Jungle\" heavyweight boxing championship, where Muhammad Ali knocked out George Foreman before a roaring stadium crowd."
    },
    {
      "category": "science",
      "text": "The country holds the world's largest reserves of cobalt, an essential metal powering rechargeable lithium-ion batteries in smartphones and electric vehicles."
    },
    {
      "category": "culture",
      "text": "Congolese rumba—an infectious genre blending traditional Central African rhythms with Afro-Cuban music—was inscribed on UNESCO's Intangible Cultural Heritage list in 2021."
    }
  ],
  "CF": [
    {
      "category": "geography",
      "text": "True to its name, the Central African Republic is completely landlocked near the geographical heart of the African continent, bordered by six countries."
    },
    {
      "category": "geography",
      "text": "The country straddles the continental watershed between the Congo River basin to the south and the Lake Chad basin to the north."
    },
    {
      "category": "science",
      "text": "The country sits atop the Bangui Magnetic Anomaly, one of Earth's largest and strongest crustal magnetic anomalies, possibly linked to an ancient meteorite impact."
    },
    {
      "category": "nature",
      "text": "Dzanga Bai, a mineral-rich forest clearing in Dzanga-Sangha Reserve, attracts dozens—and sometimes over a hundred—African forest elephants at a single time."
    },
    {
      "category": "nature",
      "text": "Its southwestern rainforest forms part of the Sangha Trinational UNESCO World Heritage Site, a transboundary wildlife sanctuary shared with Cameroon and the Republic of the Congo."
    },
    {
      "category": "history",
      "text": "Near the western town of Bouar stand dozens of prehistoric granite megaliths called tazunu, ancient standing-stone monuments erected thousands of years ago."
    },
    {
      "category": "history",
      "text": "In 1976, dictator Jean-Bédel Bokassa proclaimed the country the \"Central African Empire\" and staged a lavish Napoleon-inspired coronation before being overthrown in 1979."
    },
    {
      "category": "culture",
      "text": "The polyphonic vocal music of the Aka forest peoples—weaving complex, improvised four-part melodies often accompanied by drums, bows, and hand-clapping—is UNESCO Intangible Cultural Heritage."
    },
    {
      "category": "culture",
      "text": "Unlike many former French colonies, a local creole language called Sango serves as a nationwide lingua franca and shares official status with French."
    },
    {
      "category": "quirky",
      "text": "Its distinctive five-color flag—four horizontal stripes bisected by a central vertical red bar—deliberately blends France's blue-white-red tricolor with the Pan-African red, yellow, and green."
    }
  ],
  "CG": [
    {
      "category": "records",
      "text": "Facing each other across the Congo River, Brazzaville and Kinshasa are the world's two closest national capitals (excluding Rome and Vatican City)."
    },
    {
      "category": "quirky",
      "text": "Because two neighboring countries share the name \"Congo,\" diplomats and locals widely call this nation \"Congo-Brazzaville\" to distinguish it from the Democratic Republic of the Congo."
    },
    {
      "category": "geography",
      "text": "More than half of the Republic of the Congo's entire population lives in just two cities: the river capital Brazzaville and the Atlantic port of Pointe-Noire."
    },
    {
      "category": "geography",
      "text": "Straddling the Equator in its northern regions, the Republic of the Congo is carpeted by dense tropical rainforest across roughly two-thirds of its land area."
    },
    {
      "category": "science",
      "text": "The country shares the Cuvette Centrale, Earth's largest tropical peatland complex, whose swampy forests lock away an estimated 30 billion metric tons of carbon."
    },
    {
      "category": "nature",
      "text": "Nouabalé-Ndoki National Park preserves remote northern rainforest so untouched that some chimpanzees showed curiosity rather than fear when researchers first encountered them."
    },
    {
      "category": "nature",
      "text": "Founded in 1935, Odzala-Kokoua National Park is one of Africa's oldest protected reserves and harbors one of the densest populations of western lowland gorillas on Earth."
    },
    {
      "category": "history",
      "text": "During World War II, Brazzaville served as the capital of Free France from 1940 to 1943 after French Equatorial Africa rallied to General Charles de Gaulle."
    },
    {
      "category": "history",
      "text": "Long before colonial rule, the coastal Kingdom of Loango flourished here from the 16th century as a wealthy state renowned for its raffia textiles and copper work."
    },
    {
      "category": "culture",
      "text": "Brazzaville is a vibrant birthplace of La Sape, a celebrated fashion subculture whose dapper members—called sapeurs—treat colorful high-fashion tailoring as an art form."
    }
  ],
  "CH": [
    {
      "category": "quirky",
      "text": "Switzerland is one of only two sovereign nations—alongside Vatican City—whose national flag is a perfect square rather than a rectangle."
    },
    {
      "category": "geography",
      "text": "Switzerland has no de jure official capital; Bern is legally designated only as the \"federal city\" where parliament and the federal government sit."
    },
    {
      "category": "records",
      "text": "Opened in 2016 beneath the Swiss Alps, the 57-kilometer Gotthard Base Tunnel is the world's longest and deepest railway tunnel."
    },
    {
      "category": "science",
      "text": "CERN, located near Geneva on the Swiss-French border, houses the Large Hadron Collider and is where Tim Berners-Lee invented the World Wide Web in 1989."
    },
    {
      "category": "culture",
      "text": "Switzerland recognizes four national languages—German, French, Italian, and Romansh—with Romansh spoken primarily in the southeastern mountain canton of Graubünden."
    },
    {
      "category": "quirky",
      "text": "Swiss civil defense laws require enough fallout shelter capacity for the entire population, leaving the country dotted with hundreds of thousands of underground bunkers."
    },
    {
      "category": "history",
      "text": "Switzerland's permanent armed neutrality was formally recognized by European powers at the Congress of Vienna in 1815, and the country stayed out of both World Wars."
    },
    {
      "category": "nature",
      "text": "The Aletsch Glacier in the Swiss Alps is the largest glacier in the Alps, stretching over 20 kilometers through a UNESCO World Heritage mountain landscape."
    },
    {
      "category": "geography",
      "text": "Lake Geneva is the largest lake in the Alps, fed by the Rhône River and shared along its crescent shoreline by Switzerland and France."
    },
    {
      "category": "science",
      "text": "Swiss electrical engineer George de Mestral invented Velcro in the 1940s after examining under a microscope how burdock burrs hooked onto his dog's fur."
    }
  ],
  "CI": [
    {
      "category": "records",
      "text": "Côte d'Ivoire is the world's largest producer and exporter of cocoa beans, supplying roughly 40 percent of the raw chocolate consumed across the globe."
    },
    {
      "category": "records",
      "text": "Modeled on St. Peter's Basilica in Rome, the Basilica of Our Lady of Peace in Yamoussoukro is recognized as the world's largest church by exterior area."
    },
    {
      "category": "quirky",
      "text": "In October 1985, the government officially requested that the country's French name, \"Côte d'Ivoire,\" be used untranslated worldwide instead of \"Ivory Coast,\" taking effect at the UN in 1986."
    },
    {
      "category": "quirky",
      "text": "Côte d'Ivoire's orange, white, and green tricolor reverses the colors of Ireland's flag—though with shorter 2:3 proportions rather than Ireland's 1:2—occasionally sparking diplomatic mix-ups."
    },
    {
      "category": "geography",
      "text": "Although inland Yamoussoukro became the official political capital in 1983, coastal Abidjan remains the economic powerhouse and seat of most ministries and embassies."
    },
    {
      "category": "nature",
      "text": "Taï National Park protects one of the last major expanses of primary rainforest in West Africa and is a vital sanctuary for endangered pygmy hippopotamuses."
    },
    {
      "category": "science",
      "text": "Wild chimpanzees in Taï National Park famously use stone and wooden hammers on root anvils to crack hard nuts, passing the skill down across generations."
    },
    {
      "category": "history",
      "text": "Grand-Bassam, Côte d'Ivoire's first colonial capital from 1893 to 1900, is a UNESCO World Heritage Site prized for its breezy, wide-veranda historic buildings."
    },
    {
      "category": "culture",
      "text": "Northern Côte d'Ivoire's centuries-old Sudanese-style mud-brick mosques—a UNESCO World Heritage Site—feature protruding timber beams that double as permanent scaffolding for annual replastering."
    },
    {
      "category": "culture",
      "text": "Zaouli, a dazzlingly fast mask dance of the Guro people in which dancers' feet blur while their torsos remain steady, is listed as UNESCO Intangible Cultural Heritage."
    }
  ],
  "CL": [
    {
      "category": "geography",
      "text": "Stretching roughly 4,270 kilometers north to south while averaging only about 175 kilometers wide, Chile is one of Earth's longest north-south nations and by far the narrowest for its length."
    },
    {
      "category": "records",
      "text": "Northern Chile's Atacama Desert is the driest non-polar desert on Earth, with some weather stations having gone decades without recording measurable rainfall."
    },
    {
      "category": "science",
      "text": "Thanks to the Atacama Desert's dry, high-altitude, cloudless skies, Chile hosts world-leading astronomical observatories including ALMA and the Very Large Telescope."
    },
    {
      "category": "records",
      "text": "In 1960, southern Chile's Valdivia earthquake reached magnitude 9.5—the strongest earthquake ever recorded by seismographs, sending destructive tsunami waves across the Pacific to Japan."
    },
    {
      "category": "history",
      "text": "Lying more than 3,500 kilometers west of mainland Chile in Polynesia, Rapa Nui (Easter Island) holds nearly 1,000 monumental volcanic-stone moai statues carved by its Indigenous people."
    },
    {
      "category": "nature",
      "text": "Sitting along the Pacific Ring of Fire, Chile has more than 2,000 volcanoes—including Ojos del Salado, the highest active volcano on Earth at 6,893 meters."
    },
    {
      "category": "history",
      "text": "The Chinchorro people of northern Chile began artificially mummifying their dead around 5000 BCE—roughly two millennia before the earliest mummies of ancient Egypt."
    },
    {
      "category": "culture",
      "text": "Chile has produced two Nobel laureates in Literature: poets Gabriela Mistral (1945), the first Latin American winner, and Pablo Neruda (1971), celebrated for his odes."
    },
    {
      "category": "quirky",
      "text": "Founded in 1984 on King George Island, Chile's Villa Las Estrellas is one of Antarctica's only civilian settlements, featuring a post office, clinic, gymnasium, and until 2018 a school."
    },
    {
      "category": "geography",
      "text": "Near Chile's southern tip, Cape Horn marks the storied meeting zone of the Atlantic and Pacific oceans, long dreaded by sailors for fierce gales and towering seas."
    }
  ],
  "CM": [
    {
      "category": "geography",
      "text": "Often nicknamed \"Africa in Miniature,\" Cameroon packs tropical beaches, rainforests, volcanic peaks, savannas, and Sahelian semi-desert into a single nation."
    },
    {
      "category": "records",
      "text": "Debundscha, a coastal village at the foot of Mount Cameroon, averages over 10,000 millimeters of rain a year, making it one of Africa's wettest places and the rainiest spot on the African mainland."
    },
    {
      "category": "nature",
      "text": "Mount Cameroon, an active stratovolcano rising over 4,000 meters above sea level, is the highest peak in West Africa and the tallest volcano along the Cameroon Volcanic Line."
    },
    {
      "category": "records",
      "text": "Cameroon and neighboring Equatorial Guinea are the only wild habitats of the Goliath frog, the world's largest living frog, which can weigh over three kilograms."
    },
    {
      "category": "history",
      "text": "In 1472, Portuguese explorers saw swarms of ghost shrimp in the Wouri River and named it \"Rio dos Camarões\" (River of Prawns), giving Cameroon its name."
    },
    {
      "category": "history",
      "text": "Around 1896, King Ibrahim Njoya of the Bamum Kingdom invented an original indigenous writing system—the Bamum script—that evolved from pictographs into a syllabary."
    },
    {
      "category": "culture",
      "text": "More than 250 local languages are spoken in Cameroon alongside official French and English, making it one of the most linguistically diverse countries on Earth."
    },
    {
      "category": "culture",
      "text": "At the 1990 FIFA World Cup, Cameroon's national team, the Indomitable Lions, became the first African nation ever to reach the tournament's quarterfinals."
    },
    {
      "category": "science",
      "text": "After volcanic Lake Nyos released a deadly cloud of dissolved carbon dioxide in a rare 1986 limnic eruption, engineers installed vertical degassing pipes to vent it safely."
    },
    {
      "category": "quirky",
      "text": "Every year, runners race straight up and down an active 4,000-meter volcano during the Mount Cameroon Race of Hope, one of the toughest mountain runs on Earth."
    }
  ],
  "CN": [
    {
      "category": "quirky",
      "text": "Despite stretching roughly 5,000 kilometers east to west across five geographical time zones, all of China officially observes a single clock: Beijing Time (UTC+8)."
    },
    {
      "category": "science",
      "text": "Ancient China pioneered the 'Four Great Inventions'—papermaking, printing, gunpowder, and the magnetic compass—which reshaped global communication, navigation, and history."
    },
    {
      "category": "records",
      "text": "China operates the world's largest high-speed rail network, with tens of thousands of kilometers of track accounting for over two-thirds of the global total."
    },
    {
      "category": "nature",
      "text": "The dawn redwood, a conifer thought extinct for millions of years from fossil records, was rediscovered growing alive in central China in the 1940s."
    },
    {
      "category": "geography",
      "text": "China shares land borders with 14 sovereign nations—tied with Russia for the most in the world—spanning from the Himalayas to the Gobi Desert."
    },
    {
      "category": "history",
      "text": "Unearthed accidentally by farmers digging a well in 1974, the Terracotta Army near Xi'an includes over 8,000 life-sized clay soldiers, each sculpted with unique facial features."
    },
    {
      "category": "science",
      "text": "In 2019, China's Chang'e-4 mission achieved the first soft landing in history on the far side of the Moon, using a relay satellite to communicate with Earth."
    },
    {
      "category": "culture",
      "text": "Chinese characters form the oldest continuously used writing system on Earth, evolving over more than 3,000 years from Shang dynasty oracle bone inscriptions."
    },
    {
      "category": "records",
      "text": "Nestled inside a natural karst sinkhole in Guizhou province, the Five-hundred-meter Aperture Spherical Telescope (FAST) is the world's largest filled-aperture radio telescope."
    },
    {
      "category": "quirky",
      "text": "Almost all giant pandas living in zoos worldwide are on loan from China under 'panda diplomacy,' and any cubs born abroad remain Chinese property."
    }
  ],
  "CO": [
    {
      "category": "geography",
      "text": "Colombia is the only South American country with coastlines along both the Pacific Ocean and the Caribbean Sea."
    },
    {
      "category": "records",
      "text": "Colombia hosts more bird species—over 1,900—than any other nation on Earth, accounting for nearly one-fifth of all known bird species worldwide."
    },
    {
      "category": "nature",
      "text": "Between July and November, Colombia's Caño Cristales glows red, pink, yellow, and green thanks to the endemic aquatic plant Macarenia clavigera (Rhyncholacis clavigera) amid crystal-clear blue waters."
    },
    {
      "category": "nature",
      "text": "Colombia's national tree, the Quindío wax palm of the Andean Cocora Valley, is the tallest palm species on Earth, soaring up to 60 meters high."
    },
    {
      "category": "history",
      "text": "The legend of El Dorado began with the Muisca people near Bogotá, whose newly crowned ruler coated himself in gold dust and cast offerings into Lake Guatavita."
    },
    {
      "category": "history",
      "text": "Hidden deep in the Sierra Nevada de Santa Marta jungle, the Tairona city of Ciudad Perdida was founded around 800 CE—roughly 650 years older than Machu Picchu."
    },
    {
      "category": "culture",
      "text": "Colombia's national sport is tejo, rooted in an Indigenous Muisca game: players toss metal discs at a clay board ringed with tiny gunpowder-filled packets that explode with a loud bang on impact."
    },
    {
      "category": "culture",
      "text": "Colombian author Gabriel García Márquez, born in Aracataca, brought magical realism to global acclaim with One Hundred Years of Solitude and won the 1982 Nobel Prize in Literature."
    },
    {
      "category": "science",
      "text": "In 1958, Colombian engineer Jorge Reynolds Pombo helped build one of the world's earliest external cardiac pacemakers, initially weighing about 45 kilograms and powered by a car battery."
    },
    {
      "category": "quirky",
      "text": "In Zipaquirá, Colombia, the famed Salt Cathedral is a vast underground Roman Catholic church—not an official bishop's cathedral—carved roughly 180 meters deep inside the tunnels of a salt mine."
    }
  ],
  "CR": [
    {
      "category": "history",
      "text": "After a brief 1948 civil war, Costa Rica permanently abolished its standing military and redirected defense funds into public education, healthcare, and conservation."
    },
    {
      "category": "nature",
      "text": "Covering just 0.03 percent of Earth's land area, Costa Rica packs rainforests, cloud forests, and reefs that shelter roughly 5 percent of the world's known biodiversity."
    },
    {
      "category": "science",
      "text": "In most years, Costa Rica generates over 95 percent—and often more than 98 percent—of its electricity from renewables, combining hydropower, volcanic geothermal steam, wind, and solar energy."
    },
    {
      "category": "nature",
      "text": "Through pioneering payments for ecosystem services, Costa Rica reversed rapid deforestation and doubled its forest cover from about 25 percent in the 1980s to over half the nation."
    },
    {
      "category": "culture",
      "text": "Costa Rica's Nicoya Peninsula was named one of the world's five original \"Blue Zones,\" long studied for a traditional lifestyle associated with residents reaching age 90 and 100 at unusually high rates."
    },
    {
      "category": "history",
      "text": "Hundreds of prehistoric stone spheres—some over two meters wide and weighing 15 tons—were carved with remarkable precision by pre-Columbian artisans in Costa Rica's Diquís Delta."
    },
    {
      "category": "geography",
      "text": "Straddling the Pacific Ring of Fire, Costa Rica hosts dozens of volcanic cones including Poás, whose summit cradles one of the world's largest acidic crater lakes."
    },
    {
      "category": "quirky",
      "text": "Traditional street addresses are rare in Costa Rica, so locals give directions using landmarks and distances—such as \"200 meters north of the old fig tree\"—even for mail delivery."
    },
    {
      "category": "culture",
      "text": "The phrase \"Pura Vida,\" literally \"pure life,\" serves as Costa Rica's unofficial motto, used daily to mean hello, goodbye, thank you, and \"everything is wonderful.\""
    },
    {
      "category": "records",
      "text": "Roughly a quarter of Costa Rica's land area is safeguarded within national parks and wildlife reserves, one of the highest proportions of protected territory on Earth."
    }
  ],
  "CU": [
    {
      "category": "records",
      "text": "Cuba is the sole home of the bee hummingbird, the smallest bird on Earth—measuring barely five to six centimeters long and weighing less than a U.S. penny."
    },
    {
      "category": "nature",
      "text": "Southern Cuba's Zapata Swamp is the largest wetland in the Caribbean and the main wild refuge of the critically endangered Cuban crocodile, famous for leaping to snatch prey."
    },
    {
      "category": "science",
      "text": "In 1881, Cuban physician Carlos Finlay correctly proposed that mosquitoes transmit yellow fever, a breakthrough that eventually enabled global control of the deadly disease."
    },
    {
      "category": "records",
      "text": "In 1980, Cuban cosmonaut Arnaldo Tamayo Méndez flew aboard Soyuz 38, becoming both the first Latin American and the first person of African descent to travel to space."
    },
    {
      "category": "culture",
      "text": "Decades of trade restrictions turned Cuba's roads into a rolling museum of 1950s American classic cars, kept running for generations by inventive local mechanics."
    },
    {
      "category": "history",
      "text": "Old Havana's Castillo de la Real Fuerza, completed in 1577 to guard Spanish treasure fleets, is one of the oldest surviving stone forts in the Americas."
    },
    {
      "category": "geography",
      "text": "Cuba is by far the largest island in the Caribbean, encompassing nearly half of the West Indies' land area alongside more than 4,000 surrounding islets and cays."
    },
    {
      "category": "culture",
      "text": "Despite its modest size, Cuba is a musical powerhouse that birthed or shaped globally influential genres including son cubano, mambo, cha-cha-chá, and Afro-Cuban jazz."
    },
    {
      "category": "quirky",
      "text": "For 26 years until January 2021, Cuba ran a dual-currency system in which two distinct pesos circulated side by side—with one valued at 24 times the other in consumer exchanges."
    },
    {
      "category": "science",
      "text": "Cuba maintains one of the highest doctor-to-population ratios in the world, and its state biotechnology sector developed CIMAvax-EGF, a pioneering therapeutic lung cancer vaccine."
    }
  ],
  "CV": [
    {
      "category": "geography",
      "text": "Cabo Verde is an Atlantic archipelago of ten main volcanic islands split into the northern Barlavento (windward) and southern Sotavento (leeward) groups."
    },
    {
      "category": "records",
      "text": "Founded by Portuguese settlers in 1462, Cidade Velha on Santiago Island was the first European colonial city built in the tropics and is now a UNESCO World Heritage Site."
    },
    {
      "category": "history",
      "text": "Completely uninhabited before Portuguese navigators arrived around 1460, the islands quickly became a pivotal mid-Atlantic crossroads for ocean voyages and trade."
    },
    {
      "category": "nature",
      "text": "Pico do Fogo, an active stratovolcano rising 2,829 meters, is Cabo Verde's highest peak, and local villagers grow wine grapes and coffee inside its volcanic caldera."
    },
    {
      "category": "nature",
      "text": "Cabo Verde's sandy beaches—especially on Boa Vista—host one of the largest nesting populations of loggerhead sea turtles anywhere in the world."
    },
    {
      "category": "culture",
      "text": "Morna, the soulful music popularized globally by \"Barefoot Diva\" Cesária Évora, is a UNESCO Intangible Cultural Heritage tradition capturing the bittersweet longing called sodade."
    },
    {
      "category": "culture",
      "text": "Most Cabo Verdeans speak Kabuverdianu, one of the oldest living Portuguese-based creole languages on Earth, alongside official Portuguese."
    },
    {
      "category": "science",
      "text": "Many of the Atlantic's strongest hurricanes—known as Cape Verde hurricanes—form near the archipelago as tropical waves roll off West Africa over warm ocean waters."
    },
    {
      "category": "quirky",
      "text": "Although its name means \"Green Cape,\" Cabo Verde has an arid climate and was actually named after the lush Cap-Vert peninsula on mainland Senegal."
    },
    {
      "category": "quirky",
      "text": "In 2013, the government formally asked the United Nations to use its Portuguese name, \"Cabo Verde,\" in all official languages rather than translating it as \"Cape Verde.\""
    }
  ],
  "CY": [
    {
      "category": "records",
      "text": "Nicosia is Europe's last divided capital, first split by a ceasefire Green Line in 1963 and separated since 1974 by a UN-patrolled buffer zone dividing the Republic of Cyprus from the island's north."
    },
    {
      "category": "quirky",
      "text": "Cyprus is one of the only countries in the world whose national flag displays a map of its own territory, rendered in copper-orange above two olive branches."
    },
    {
      "category": "history",
      "text": "The island's name is closely linked to copper—from the Latin cuprum—because ancient Cyprus was the Mediterranean's premier source of copper ore during the Bronze Age."
    },
    {
      "category": "records",
      "text": "Produced in the Troodos foothills for millennia, Cyprus's sweet Commandaria is the world's oldest named wine still in production, famously praised by Richard the Lionheart in 1191."
    },
    {
      "category": "history",
      "text": "Excavations at Shillourokambos on Cyprus uncovered a 9,500-year-old human grave containing a deliberately buried cat, the earliest known archaeological evidence of human-cat companionship."
    },
    {
      "category": "geography",
      "text": "Cyprus contains two British Sovereign Base Areas—Akrotiri and Dhekelia—retained by the United Kingdom after Cypriot independence in 1960 and covering about three percent of the island."
    },
    {
      "category": "nature",
      "text": "Cyprus's rugged Troodos Mountains shelter the Cyprus mouflon, an endemic wild sheep with sweeping curved horns that serves as the island's national animal."
    },
    {
      "category": "culture",
      "text": "In Greek mythology, Aphrodite—the goddess of love and beauty—rose from the sea foam off Cyprus's southwestern coast near the sea stack known as Petra tou Romiou."
    },
    {
      "category": "science",
      "text": "The Troodos Mountains expose one of the world's best-preserved ophiolites—a massive slice of ancient oceanic crust thrust onto dry land by colliding tectonic plates."
    },
    {
      "category": "culture",
      "text": "Halloumi, Cyprus's iconic brined cheese made from sheep and goat milk, has an unusually high melting point that lets it be grilled or fried without losing its shape."
    }
  ],
  "CZ": [
    {
      "category": "culture",
      "text": "The word \"robot\" entered global languages from Czechia, coined by artist Josef Čapek and popularized in his brother Karel Čapek's 1920 play \"R.U.R.\" from a word for forced labor."
    },
    {
      "category": "records",
      "text": "Installed on Prague's Old Town Hall in 1410, the Prague Astronomical Clock (Orloj) is the world's oldest astronomical clock still in operation, tracking solar, lunar, and zodiac cycles."
    },
    {
      "category": "records",
      "text": "Covering roughly 70,000 square meters above the Vltava River, Prague Castle is recognized by Guinness World Records as the largest ancient castle complex in the world."
    },
    {
      "category": "science",
      "text": "Soft contact lenses were invented by Czech chemist Otto Wichterle, who famously built his first lens-casting machine in 1961 using a children's construction kit and a bicycle dynamo."
    },
    {
      "category": "science",
      "text": "Working in a monastery garden in Brno, now in Czechia, friar Gregor Mendel bred thousands of pea plants in the 1850s and 1860s to establish the laws of modern genetics."
    },
    {
      "category": "history",
      "text": "The world's first pale lager—Pilsner—was brewed in 1842 in the Bohemian city of Plzeň, transforming global beer-making with its clear golden hue and crisp hop aroma."
    },
    {
      "category": "history",
      "text": "Founded in 1348 by King Charles IV, Charles University in Prague is the oldest university in Central Europe and one of the continent's oldest continuously operating universities."
    },
    {
      "category": "quirky",
      "text": "In Sedlec near Kutná Hora, an underground Catholic ossuary is famously decorated with chandeliers, garlands, and coats of arms crafted from tens of thousands of human bones."
    },
    {
      "category": "geography",
      "text": "Although Czechia is completely landlocked, it inherited Czechoslovakia's 99-year lease on Hamburg's Moldauhafen docks—secured under the 1919 Treaty of Versailles and running from 1929 until 2028."
    },
    {
      "category": "nature",
      "text": "Bohemian Switzerland National Park in northern Czechia shelters Pravčická Brána, Europe's largest natural sandstone arch, spanning 26.5 meters wide and rising 16 meters high."
    }
  ],
  "DE": [
    {
      "category": "geography",
      "text": "Sitting at the crossroads of Europe, Germany shares land borders with nine different countries—from Denmark on the North Sea to Switzerland in the Alps."
    },
    {
      "category": "history",
      "text": "In the mid-15th century, German inventor Johannes Gutenberg pioneered Europe's mechanical movable-type printing press, perfecting his workshop in Mainz by 1450 and sparking a global literacy revolution."
    },
    {
      "category": "culture",
      "text": "Germany is home to more than 20,000 castles, palaces, and medieval fortresses—including Bavaria's fairy-tale Neuschwanstein Castle, which inspired the castle at Disneyland."
    },
    {
      "category": "culture",
      "text": "The Reinheitsgebot, issued in Bavaria in 1516, originally restricted beer ingredients to just water, barley, and hops (before yeast was understood), making it one of history's oldest food purity laws."
    },
    {
      "category": "science",
      "text": "In 1886, Karl Benz patented the Benz Patent-Motorwagen in Mannheim, widely recognized as the world's first practical gasoline-powered automobile."
    },
    {
      "category": "science",
      "text": "In 1895, German physicist Wilhelm Conrad Röntgen accidentally discovered X-rays in Würzburg and later received the very first Nobel Prize in Physics in 1901."
    },
    {
      "category": "records",
      "text": "Cologne Cathedral took more than six centuries to complete—construction began in 1248, paused in the 1500s, and finally finished in 1880, briefly making it the world's tallest building."
    },
    {
      "category": "nature",
      "text": "The Wadden Sea along Germany's North Sea coast, shared with the Netherlands and Denmark, forms the world's largest unbroken system of intertidal sand and mud flats."
    },
    {
      "category": "quirky",
      "text": "Germany's famous Autobahn network has no general federal speed limit on roughly 70 percent of its length, though an advisory speed of 130 km/h applies."
    },
    {
      "category": "quirky",
      "text": "In the town of Wuppertal, commuters have ridden an upside-down suspended monorail—the Schwebebahn—swinging above the Wupper River since 1901."
    }
  ],
  "DJ": [
    {
      "category": "records",
      "text": "Lake Assal, lying 155 meters below sea level in Djibouti's Afar Triangle, is Africa's lowest land point and one of the saltiest bodies of water on Earth."
    },
    {
      "category": "science",
      "text": "Djibouti sits atop the Afar Triple Junction, where three tectonic plates are slowly tearing apart to form a brand-new ocean basin over millions of years."
    },
    {
      "category": "geography",
      "text": "The country overlooks the Bab el-Mandeb (\"Gate of Tears\"), a narrow strategic strait linking the Red Sea and Gulf of Aden that carries massive global shipping traffic."
    },
    {
      "category": "geography",
      "text": "Lake Abbe, straddling the Ethiopian border, is an otherworldly salt lake studded with hundreds of limestone chimneys—some up to 50 meters tall—venting volcanic steam."
    },
    {
      "category": "quirky",
      "text": "Thanks to its vital Red Sea location, tiny Djibouti simultaneously hosts military bases from multiple major powers, including the United States, China, France, and Japan."
    },
    {
      "category": "quirky",
      "text": "Backed by a strict currency board since 1949, the Djiboutian franc has held the exact same fixed peg to the U.S. dollar—177.721 francs per dollar—since 1973, giving it unusual regional stability."
    },
    {
      "category": "nature",
      "text": "Each winter, plankton-rich waters in Djibouti's Gulf of Tadjoura attract dozens of migrating juvenile whale sharks, making it one of the world's top spots to see them."
    },
    {
      "category": "nature",
      "text": "Day Forest National Park in the Goda Mountains preserves a misty relict juniper forest above the desert and is the primary refuge of the endemic Djibouti spurfowl."
    },
    {
      "category": "history",
      "text": "Before winning independence in 1977 as France's last mainland African colony, Djibouti was known as French Somaliland and later the French Territory of the Afars and the Issas."
    },
    {
      "category": "culture",
      "text": "Djiboutian cuisine fuses Afar, Somali, Yemeni, and French traditions, pairing spiced lamb-and-rice dishes like skudahkaris with freshly baked baguettes and cardamom tea."
    }
  ],
  "DK": [
    {
      "category": "records",
      "text": "Denmark's red-and-white Dannebrog holds the Guinness World Record as the oldest continuously used state flag, with medieval origins dating back to at least the 14th century."
    },
    {
      "category": "geography",
      "text": "The Kingdom of Denmark includes Greenland and the Faroe Islands, giving it a tiny land border with Canada across Hans Island in the Arctic."
    },
    {
      "category": "geography",
      "text": "Mainland Denmark is remarkably flat—its highest natural point, Møllehøj, stands just 170.86 meters above sea level, shorter than many modern skyscrapers."
    },
    {
      "category": "culture",
      "text": "In 1932, carpenter Ole Kirk Christiansen founded his Billund toy workshop, adopting the name LEGO in 1934 from the Danish words \"leg godt,\" meaning \"play well.\""
    },
    {
      "category": "history",
      "text": "Tracing its origins to 1583 just north of Copenhagen, Dyrehavsbakken (\"Bakken\") is the world's oldest operating amusement park—predating Tivoli Gardens by centuries, despite a royal closure from 1670 to 1756."
    },
    {
      "category": "science",
      "text": "Danish physicist Niels Bohr won the 1922 Nobel Prize in Physics for his foundational model of atomic structure, and element 107, bohrium, is named in his honor."
    },
    {
      "category": "nature",
      "text": "The Danish Wadden Sea, a UNESCO World Heritage site, hosts an autumn spectacle called \"Sort Sol\" (Black Sun), when hundreds of thousands of migrating starlings darken the sky."
    },
    {
      "category": "science",
      "text": "Completed in 2000, the Øresund link connects Copenhagen to Malmö, Sweden via a cable-stayed bridge, an artificial island named Peberholm, and an underwater tunnel."
    },
    {
      "category": "quirky",
      "text": "Because of a longstanding Danish tradition, unmarried people turning 25 are often playfully doused in cinnamon by friends—and those still single at 30 face pepper instead."
    },
    {
      "category": "culture",
      "text": "Copenhagen is one of the world's premier cycling capitals, featuring hundreds of kilometers of dedicated bike lanes and elevated bridges built specifically for two-wheeled commuters."
    }
  ],
  "DM": [
    {
      "category": "quirky",
      "text": "Dominica's national flag is one of only a tiny handful of sovereign flags featuring purple, displayed on the chest feathers of its native Sisserou parrot."
    },
    {
      "category": "records",
      "text": "Hidden in Morne Trois Pitons National Park, Dominica's Boiling Lake is the world's second-largest hot spring—a flooded volcanic fumarole churning with scalding gray-blue water."
    },
    {
      "category": "nature",
      "text": "Because a resident population of sperm whales lives year-round off its steep coast, Dominica announced the world's first dedicated sperm whale marine reserve in 2023 and enacted it into law in 2025."
    },
    {
      "category": "geography",
      "text": "Although Dominica is only about 47 kilometers long, it packs nine active volcanoes—one of the highest concentrations of volcanic centers per square kilometer on Earth."
    },
    {
      "category": "science",
      "text": "At Champagne Reef on Dominica's southwest coast, underwater volcanic hydrothermal vents release steady streams of warm gas bubbles, making snorkelers feel immersed in sparkling wine."
    },
    {
      "category": "history",
      "text": "Dominica's eastern coast contains the Kalinago Territory, established in 1903 and still home to the largest surviving community of Indigenous Island Caribs in the Caribbean."
    },
    {
      "category": "history",
      "text": "Christopher Columbus sighted the rugged island on Sunday, November 3, 1493, naming it Dominica after the Latin word for Sunday, Dies Dominica."
    },
    {
      "category": "culture",
      "text": "While English is Dominica's official language, most islanders speak Kwéyòl—an Antillean French Creole reflecting centuries of alternating French and British rule."
    },
    {
      "category": "nature",
      "text": "UNESCO-listed Morne Trois Pitons National Park shelters both the critically endangered Sisserou parrot and the Jaco parrot, two vibrant species found nowhere else on Earth."
    },
    {
      "category": "records",
      "text": "Winding 184 kilometers across mountains and rainforests, the Waitukubuli National Trail is the Caribbean's longest hiking trail, bearing the Kalinago name meaning \"Tall is her body.\""
    }
  ],
  "DO": [
    {
      "category": "records",
      "text": "Founded in 1496, Santo Domingo is the oldest continuously inhabited European-founded city in the Americas, housing the New World's first cathedral, university, and stone hospital."
    },
    {
      "category": "geography",
      "text": "The Dominican Republic holds both the Caribbean's highest peak, 3,098-meter Pico Duarte, and its lowest point, hypersaline Lake Enriquillo at roughly 45 meters below sea level."
    },
    {
      "category": "quirky",
      "text": "The Dominican Republic's national flag is the only sovereign flag on Earth that depicts a Bible, shown open to the Gospel of John inside its coat of arms."
    },
    {
      "category": "nature",
      "text": "The Dominican Republic is the sole source on Earth of larimar, a rare sky-blue variety of the mineral pectolite formed by ancient volcanic activity near Barahona."
    },
    {
      "category": "science",
      "text": "Prized by paleontologists for its clarity and preserved prehistoric insects, fossilized resin from Dominican amber mines became the real-world backdrop for the mosquito-in-amber mine in Jurassic Park."
    },
    {
      "category": "culture",
      "text": "Baseball is a national passion, and the Dominican Republic has produced more Major League Baseball players than any other country outside the United States."
    },
    {
      "category": "culture",
      "text": "Both merengue and bachata originated in the Dominican Republic, and both music and dance traditions have been inscribed on UNESCO's Intangible Cultural Heritage list."
    },
    {
      "category": "nature",
      "text": "Every winter from January to March, thousands of North Atlantic humpback whales migrate to Samaná Bay and Silver Bank to mate and calve in warm Dominican waters."
    },
    {
      "category": "geography",
      "text": "The Dominican Republic occupies the eastern two-thirds of Hispaniola, the largest divided island in the Caribbean and the only one wholly split between two independent Caribbean states."
    },
    {
      "category": "history",
      "text": "Unlike most Latin American nations that broke away from Spain, the Dominican Republic celebrates Independence Day on February 27, 1844, marking its separation from neighboring Haiti."
    }
  ],
  "DZ": [
    {
      "category": "records",
      "text": "Covering nearly 2.38 million square kilometers, Algeria became Africa's largest country by area in 2011 after South Sudan's independence split Sudan in two."
    },
    {
      "category": "geography",
      "text": "More than four-fifths of Algeria lies within the Sahara Desert, yet its northern Atlas Mountains receive enough winter snowfall to support ski resorts near the Mediterranean coast."
    },
    {
      "category": "history",
      "text": "The Tassili n'Ajjer plateau in southeastern Algeria preserves over 15,000 prehistoric rock paintings and engravings depicting giraffes, hippos, and cattle from when the Sahara was green."
    },
    {
      "category": "nature",
      "text": "The tiny fennec fox, Algeria's national animal, has oversized ears up to 15 centimeters long that radiate excess body heat and detect prey moving beneath the desert sand."
    },
    {
      "category": "history",
      "text": "Founded by Emperor Trajan in 100 CE, the Roman colony of Timgad in northeastern Algeria displays one of the best-preserved orthogonal street grids of the ancient Roman world."
    },
    {
      "category": "culture",
      "text": "Rai music, an energetic fusion of Bedouin folk poetry, Andalusian rhythms, and modern pop, originated in the port city of Oran and earned UNESCO Intangible Cultural Heritage status in 2022."
    },
    {
      "category": "geography",
      "text": "Perched atop dramatic limestone cliffs split by the deep Rhumel Gorge, the ancient city of Constantine is known as the \"City of Bridges\" for the soaring spans linking its quarters."
    },
    {
      "category": "science",
      "text": "In the arid M'zab Valley, medieval Ibadi builders engineered five fortified hilltop towns with ingenious water-distribution networks designed to capture and channel rare desert flash floods."
    },
    {
      "category": "culture",
      "text": "Algiers earned the nickname \"Algiers the White\" for its sunlit, whitewashed Ottoman-era Casbah cascading down a steep hillside toward the Mediterranean harbor."
    },
    {
      "category": "quirky",
      "text": "Although Algeria's official currency is the dinar, market shoppers frequently quote prices in centimes—multiplying amounts by 100 in a holdover habit from the French colonial franc era."
    }
  ],
  "EC": [
    {
      "category": "records",
      "text": "Because Earth bulges at the equator, the summit of Ecuador's Mount Chimborazo—not Mount Everest—is the point on Earth's surface farthest from the planet's center."
    },
    {
      "category": "geography",
      "text": "Named for the equator running through it, Ecuador packs Pacific coasts, the Andean \"Avenue of the Volcanoes,\" Amazon rainforest, and the Galápagos Islands into one compact nation."
    },
    {
      "category": "science",
      "text": "Charles Darwin's 1835 visit to Ecuador's Galápagos Islands, where he studied island-specific finches and giant tortoises, helped inspire his theory of evolution by natural selection."
    },
    {
      "category": "science",
      "text": "At Ecuador's Santa Ana-La Florida archaeological site, researchers discovered the oldest known evidence of domesticated cacao, dating back roughly 5,300 years—over a millennium before Mesoamerica."
    },
    {
      "category": "nature",
      "text": "Roughly 80 percent of land birds and 97 percent of reptiles in Ecuador's Galápagos Islands—including the world's only ocean-foraging marine iguana—exist nowhere else on Earth."
    },
    {
      "category": "nature",
      "text": "Ecuador's Yasuní National Park is so biodiverse that a single hectare of its Amazonian rainforest can contain more tree species than the United States and Canada combined."
    },
    {
      "category": "history",
      "text": "In 1978, Quito's remarkably preserved colonial center and the Galápagos Islands became two of the very first sites inscribed on the UNESCO World Heritage List."
    },
    {
      "category": "history",
      "text": "In 2008, Ecuador became the first country in the world to enshrine enforceable \"rights of nature\" in its constitution, granting ecosystems legal standing in court."
    },
    {
      "category": "culture",
      "text": "Despite their name, genuine Panama hats originated in Ecuador—handwoven from toquilla palm fibers in a UNESCO-recognized craft—and gained their misnomer while shipped through Panama."
    },
    {
      "category": "quirky",
      "text": "In 2000, Ecuador replaced its national currency, the sucre, with the U.S. dollar as legal tender, though it still mints its own centavo coins at equal value."
    }
  ],
  "EE": [
    {
      "category": "science",
      "text": "Estonia pioneered digital governance by introducing legally binding online voting in national parliamentary elections in 2007 and launching the world's first e-Residency program in 2014."
    },
    {
      "category": "geography",
      "text": "Despite its compact mainland, Estonia includes more than 2,200 islands and islets in the Baltic Sea, the largest of which is heavily forested Saaremaa."
    },
    {
      "category": "history",
      "text": "In 1989, roughly two million people linked hands across Estonia, Latvia, and Lithuania to form the Baltic Way, a human chain stretching over 600 kilometers to protest Soviet rule."
    },
    {
      "category": "culture",
      "text": "Estonia's Song Celebration, first held in Tartu in 1869 and later joined by a national Dance Celebration, gathers tens of thousands of singers onstage and inspired the peaceful Singing Revolution."
    },
    {
      "category": "nature",
      "text": "Roughly half of Estonia is covered in forest, and its ancient peat bogs—such as Soomaa National Park—experience a \"fifth season\" of spring floods navigable by canoe."
    },
    {
      "category": "geography",
      "text": "On Estonia's Saaremaa island lies the Kaali crater field, formed by a prehistoric meteorite impact whose main water-filled crater became a sacred lake in regional folklore."
    },
    {
      "category": "records",
      "text": "Tallinn's Raeapteek, operating in the same Town Hall Square building since at least 1422, is one of Europe's oldest continuously operating pharmacies."
    },
    {
      "category": "culture",
      "text": "Estonian is not an Indo-European language; instead, it belongs to the Finno-Ugric family, making it closely related to Finnish and distantly linked to Hungarian."
    },
    {
      "category": "quirky",
      "text": "In winter, when the Baltic Sea freezes thickly enough, Estonia officially opens legal ice roads across the frozen sea—where drivers are forbidden to wear seatbelts for quick escape."
    },
    {
      "category": "science",
      "text": "Skype, the groundbreaking internet voice and video calling service launched in 2003, had its core software engineered in Tallinn by a team of Estonian developers."
    }
  ],
  "EG": [
    {
      "category": "records",
      "text": "Built around 2560 BCE for Pharaoh Khufu, the Great Pyramid of Giza is the oldest of the Seven Wonders of the Ancient World and the only one still standing."
    },
    {
      "category": "quirky",
      "text": "Egypt's famous Queen Cleopatra VII lived closer in time to the 1969 Moon landing than to the construction of the Great Pyramid of Giza."
    },
    {
      "category": "geography",
      "text": "Egypt is a transcontinental country spanning northeastern Africa and southwestern Asia, bridged by the triangular Sinai Peninsula across the Suez Canal."
    },
    {
      "category": "geography",
      "text": "More than 95 percent of Egypt is arid desert, so nearly the entire population clusters along the narrow fertile ribbon of the Nile River and its delta."
    },
    {
      "category": "records",
      "text": "Opened in 1869, the 193-kilometer Suez Canal links the Mediterranean and Red seas at sea level without a single lock, cutting weeks off voyages between Europe and Asia."
    },
    {
      "category": "science",
      "text": "Ancient Egyptians created a 365-day civil calendar—twelve 30-day months plus five festival days—organized into three Nile agricultural seasons, while tracking the star Sirius to anticipate the annual flood."
    },
    {
      "category": "nature",
      "text": "Wadi Al-Hitan (\"Whale Valley\") in Egypt's Western Desert preserves 40-million-year-old fossils of early whales that still had tiny hind legs, proving their land-dwelling ancestry."
    },
    {
      "category": "history",
      "text": "Unearthed in 1799, the 196 BCE Rosetta Stone carried the same decree in hieroglyphs, Demotic, and Ancient Greek, allowing scholars to decipher ancient Egyptian writing in 1822."
    },
    {
      "category": "history",
      "text": "In the 1960s, international engineers sawed the massive Abu Simbel cliff temples into blocks and reassembled them higher up to save them from Lake Nasser's rising waters."
    },
    {
      "category": "culture",
      "text": "Founded in Cairo in 970 CE alongside its historic mosque, Al-Azhar University is one of the world's oldest continuously operating universities and a premier center of Islamic scholarship."
    }
  ],
  "ER": [
    {
      "category": "history",
      "text": "Eritrea's capital, Asmara, is a UNESCO World Heritage Site nicknamed \"Little Rome\" for its extraordinarily preserved 1930s Italian modernist, Art Deco, and Futurist architecture."
    },
    {
      "category": "records",
      "text": "Opened in 1937, the 75-kilometer Massawa–Asmara Cableway was once the world's longest aerial ropeway, hauling freight from the Red Sea up to the highlands before World War II."
    },
    {
      "category": "culture",
      "text": "Road cycling is a national obsession rooted in the Italian colonial era, producing Biniam Girmay, the first Black African to win a Tour de France stage."
    },
    {
      "category": "geography",
      "text": "Eritrea's portion of the Danakil Depression drops about 75 meters below sea level near Lake Kulul, forming one of the hottest, saltiest landscapes on Earth."
    },
    {
      "category": "nature",
      "text": "The Dahlak Archipelago comprises more than 200 mostly uninhabited Red Sea islands ringed by pristine coral reefs and famed since Roman times for pearl diving."
    },
    {
      "category": "history",
      "text": "Ancient Adulis on Eritrea's Red Sea coast was the chief maritime port of the Kingdom of Aksum, linking African gold and ivory with Roman and Indian traders."
    },
    {
      "category": "culture",
      "text": "Rather than designating one official language, Eritrea recognizes all nine of its ethnic groups' languages equally, with Tigrinya, Arabic, and English widely used in public life."
    },
    {
      "category": "science",
      "text": "In 1995, researchers in Eritrea's Danakil Depression unearthed the one-million-year-old Buia skull, a rare Homo erectus fossil displaying early traits linked to modern humans."
    },
    {
      "category": "quirky",
      "text": "Asmara's 1938 Fiat Tagliero gas station resembles a concrete airplane poised for takeoff, boasting twin 15-meter cantilevered wings with no supporting pillars beneath them."
    },
    {
      "category": "geography",
      "text": "Built between 1887 and 1932, the Eritrean Railway climbs nearly 2,400 meters from coastal Massawa to highland Asmara through dozens of tunnels, still running vintage steam trains."
    }
  ],
  "ES": [
    {
      "category": "geography",
      "text": "Spain's town of Llívia is a Spanish exclave completely surrounded by France, created because the 1659 Treaty of the Pyrenees ceded villages, not towns."
    },
    {
      "category": "geography",
      "text": "Spain's North African enclaves of Ceuta and Melilla—along with the tiny Peñón de Vélez de la Gomera peninsula—give the European Union its only land borders with Africa."
    },
    {
      "category": "records",
      "text": "Opened in 1725 in Madrid, Sobrino de Botín is recognized by Guinness World Records as the world's oldest continuously operating restaurant."
    },
    {
      "category": "culture",
      "text": "La Gomera in Spain's Canary Islands preserves Silbo Gomero, a UNESCO-listed whistled language capable of carrying messages across deep ravines for kilometers."
    },
    {
      "category": "quirky",
      "text": "Spain's national anthem, the Marcha Real, is one of the very few national anthems in the world with no official lyrics."
    },
    {
      "category": "history",
      "text": "Construction of Barcelona's Sagrada Família began in 1882 under Francisco de Paula del Villar before Antoni Gaudí took over in 1883, creating a basilica still unfinished over a century later."
    },
    {
      "category": "nature",
      "text": "Teide National Park on Tenerife centers on Mount Teide, a towering volcano and Spain's highest peak, rising over 3,700 meters above sea level."
    },
    {
      "category": "science",
      "text": "In 1888, Spanish naval engineer Isaac Peral launched one of the world's first fully capable electric battery-powered submarines in Cádiz."
    },
    {
      "category": "culture",
      "text": "Each August in Buñol, thousands gather for La Tomatina, a festival where participants hurl overripe tomatoes at one another through the town's streets."
    },
    {
      "category": "quirky",
      "text": "Pheasant Island on the Bidasoa River switches sovereignty between Spain and France every six months, making it the world's smallest condominium."
    }
  ],
  "ET": [
    {
      "category": "quirky",
      "text": "Ethiopia follows its own 13-month Ge'ez calendar—twelve 30-day months plus a short thirteenth month—placing the nation roughly seven to eight years behind the Gregorian calendar."
    },
    {
      "category": "culture",
      "text": "Many Ethiopians tell time on a 12-hour clock starting at sunrise rather than midnight, so 7:00 AM international time is called \"one o'clock\" locally."
    },
    {
      "category": "history",
      "text": "Alongside Liberia, Ethiopia is one of only two African nations never formally colonized by a European power, defeating Italy at Adwa in 1896 and resisting a brief 1936–1941 occupation."
    },
    {
      "category": "science",
      "text": "In 1974, paleoanthropologists in Ethiopia's Afar region discovered \"Lucy\" (Dinkinesh), a 3.2-million-year-old Australopithecus afarensis skeleton that reshaped human evolutionary science."
    },
    {
      "category": "culture",
      "text": "Arabica coffee originated in Ethiopia's southwestern highland forests, where the cherished buna ceremony still roasts green beans over charcoal for three symbolic rounds of coffee."
    },
    {
      "category": "history",
      "text": "At Lalibela, eleven medieval churches were painstakingly carved downward out of solid volcanic rock in the 12th and 13th centuries, including the iconic cross-shaped Church of Saint George."
    },
    {
      "category": "geography",
      "text": "Ethiopia's Danakil Depression holds Dallol, a ghost town that recorded Earth's highest average temperature for an inhabited site in the 1960s, amid sulfur springs and below-sea-level salt flats."
    },
    {
      "category": "nature",
      "text": "The Simien and Bale Mountains shelter wildlife found nowhere else on Earth, including the grass-eating gelada monkey and the Ethiopian wolf, the world's rarest canid."
    },
    {
      "category": "records",
      "text": "Perched at roughly 2,355 meters above sea level, Addis Ababa is Africa's highest national capital and serves as the diplomatic headquarters of the African Union."
    },
    {
      "category": "geography",
      "text": "Often called the \"Roof of Africa,\" the Ethiopian Highlands supply more than 80 percent of the Nile River's water, led by the Blue Nile flowing from Lake Tana."
    }
  ],
  "FI": [
    {
      "category": "geography",
      "text": "Known as the \"Land of a Thousand Lakes,\" Finland actually has around 188,000 lakes larger than 500 square meters, plus tens of thousands of islands in its Archipelago Sea."
    },
    {
      "category": "culture",
      "text": "Sauna culture is so central to Finnish life that the country has over two million saunas for fewer than six million residents—including one inside Finland's Parliament House."
    },
    {
      "category": "history",
      "text": "In 1906, the autonomous Grand Duchy of Finland became the first in Europe to grant women the vote and the first anywhere to give all women unrestricted eligibility to run for parliament, electing 19 in 1907."
    },
    {
      "category": "nature",
      "text": "Finland's Lake Saimaa is the sole home of the Saimaa ringed seal, one of the world's rarest seals and one of only a handful of freshwater seal subspecies."
    },
    {
      "category": "science",
      "text": "In 1991, Finnish computer science student Linus Torvalds created the Linux kernel in Helsinki, sparking the open-source operating system that now powers most of the world's servers and smartphones."
    },
    {
      "category": "quirky",
      "text": "Finland uses a \"day-fine\" system for serious speeding offenses, calculating penalties from the offender's daily disposable income—resulting in individual speeding tickets exceeding €100,000 for wealthy drivers."
    },
    {
      "category": "culture",
      "text": "Rovaniemi, situated right on the Arctic Circle in Finnish Lapland, is the official hometown of Santa Claus, whose local post office receives hundreds of thousands of letters annually."
    },
    {
      "category": "nature",
      "text": "In Finland's northernmost Lapland, the sun stays continuously above the horizon for roughly two months in summer during the Midnight Sun, and remains below it for weeks in winter."
    },
    {
      "category": "records",
      "text": "Finns consistently rank among the world's highest per-capita coffee drinkers, consuming roughly 9 to 10 kilograms of roasted coffee (about 12 kilograms of green coffee equivalent) per person each year."
    },
    {
      "category": "quirky",
      "text": "Finland is famous for inventive summer competitions, including the annual Wife Carrying World Championships in Sonkajärvi and the Air Guitar World Championships in Oulu."
    }
  ],
  "FJ": [
    {
      "category": "geography",
      "text": "The 180th meridian cuts directly across Fiji's island of Taveuni, yet the International Date Line bends eastward around the archipelago so the entire country shares one calendar day."
    },
    {
      "category": "records",
      "text": "Fiji's men's rugby sevens team captured the nation's first-ever Olympic medal by winning inaugural rugby sevens gold at Rio 2016, then successfully defended the title in Tokyo."
    },
    {
      "category": "culture",
      "text": "Traditional Fijian welcomes center on yaqona—widely known as kava—a mildly relaxing drink brewed from pounded pepper-plant roots and shared in a communal coconut shell bowl."
    },
    {
      "category": "culture",
      "text": "Fiji preserves one of the world's oldest firewalking traditions, the vilavilairevo ceremony performed barefoot over white-hot stones exclusively by men of the Sawau tribe from Beqa Island."
    },
    {
      "category": "nature",
      "text": "Celebrated as the \"Soft Coral Capital of the World,\" Fiji's Rainbow Reef in the Somosomo Strait teems with vividly colored soft corals fed by nutrient-rich currents."
    },
    {
      "category": "nature",
      "text": "The endangered Fiji crested iguana, found only on a handful of dry forested islands like Yadua Taba, can shift its skin from bright emerald green to near-black when alarmed."
    },
    {
      "category": "history",
      "text": "Settled by seafaring Lapita peoples roughly 3,000 years ago, Fiji preserves distinctive stamped pottery shards that trace early human migration across the South Pacific."
    },
    {
      "category": "history",
      "text": "Levuka, Fiji's former colonial capital on Ovalau Island, is a UNESCO World Heritage site preserving 19th-century Pacific port architecture wedged between steep volcanic cliffs and the sea."
    },
    {
      "category": "science",
      "text": "Rainwater falling on Viti Levu's volcanic highlands percolates slowly through layers of porous basalt into deep artesian aquifers, naturally filtering and mineralizing Fiji's famous groundwater."
    },
    {
      "category": "quirky",
      "text": "Fiji is the only sovereign republic in the world whose national flag still features the British Union Jack, retained even after the country became a republic in 1987."
    }
  ],
  "FM": [
    {
      "category": "history",
      "text": "On Pohnpei's eastern coast stands Nan Madol, a UNESCO World Heritage ceremonial city built from massive stacked basalt logs atop nearly 100 artificial coral islets."
    },
    {
      "category": "culture",
      "text": "On the island of Yap, giant carved limestone discs called rai stones—some weighing several tons—have served for centuries as traditional currency whose ownership changes without moving the stone."
    },
    {
      "category": "geography",
      "text": "The Federated States of Micronesia unites four distinct states—Yap, Chuuk, Pohnpei, and Kosrae—spanning more than 600 islands stretched across nearly 2,700 kilometers of the western Pacific."
    },
    {
      "category": "records",
      "text": "The Challenger Deep, the deepest known point in Earth's oceans at nearly 11,000 meters down, lies in the Mariana Trench within Micronesia's exclusive economic zone."
    },
    {
      "category": "history",
      "text": "Beneath Chuuk Lagoon lies one of the world's largest underwater ship graveyards, holding dozens of sunken Japanese World War II warships and aircraft from 1944's Operation Hailstone."
    },
    {
      "category": "nature",
      "text": "Pohnpei is one of the wettest places on Earth, with its mountainous interior receiving over 7,500 millimeters of annual rainfall that feeds lush cloud forests and dozens of waterfalls."
    },
    {
      "category": "nature",
      "text": "In 2008, Yap State established one of the world's first dedicated manta ray sanctuaries, protecting resident reef manta rays that gather year-round at lagoon cleaning stations."
    },
    {
      "category": "culture",
      "text": "While English serves as the national language, Micronesia's four states speak at least eight major indigenous languages—including Chuukese, Pohnpeian, Yapese, and Kosraean—that are largely mutually unintelligible."
    },
    {
      "category": "science",
      "text": "In 1976, Satawal master navigator Mau Piailug guided the canoe Hōkūleʻa from Hawaii to Tahiti using only stars, waves, and seabirds, proving ancient Pacific wayfinding science to the modern world."
    },
    {
      "category": "quirky",
      "text": "Micronesia's internet country-code domain, .fm, has become a lucrative global favorite for radio stations, podcasts, and music streaming platforms far beyond the Pacific."
    }
  ],
  "FR": [
    {
      "category": "records",
      "text": "Thanks to its overseas departments and territories scattered from the Caribbean to the South Pacific, France spans 12 time zones—more than any other country on Earth."
    },
    {
      "category": "geography",
      "text": "France's longest land border isn't in Europe at all—it is the 730-kilometer frontier between French Guiana in South America and Brazil."
    },
    {
      "category": "history",
      "text": "The 17,000-year-old Lascaux Cave in southwestern France preserves hundreds of vivid Paleolithic paintings of horses, bulls, and stags, now protected by full-scale replicas for visitors."
    },
    {
      "category": "science",
      "text": "During the French Revolution in the 1790s, France created the modern metric system, originally defining the meter as one ten-millionth of the distance from the Equator to the North Pole."
    },
    {
      "category": "records",
      "text": "France is the world's most-visited country by international tourists, drawn by landmarks ranging from the Louvre—the world's most-visited museum—to the lavender fields of Provence."
    },
    {
      "category": "culture",
      "text": "In 2022, UNESCO added the artisanal know-how and culture of the French baguette to its Representative List of the Intangible Cultural Heritage of Humanity."
    },
    {
      "category": "science",
      "text": "In December 1895, brothers Auguste and Louis Lumière held a landmark paying public film screening in Paris with their patented Cinématographe, widely celebrated as the birth of modern commercial cinema."
    },
    {
      "category": "nature",
      "text": "The Camargue delta in southern France is one of Europe's largest river deltas, famed for its pink greater flamingos, wild white horses, and salt marshes."
    },
    {
      "category": "quirky",
      "text": "Because iron expands in warm weather, the Eiffel Tower grows up to 15 centimeters taller during hot Paris summers than it stands in winter."
    },
    {
      "category": "history",
      "text": "Built between 1666 and 1681, the 240-kilometer Canal du Midi linked the Mediterranean Sea to the Atlantic watershed across southern France and became a landmark of early civil engineering."
    }
  ],
  "GA": [
    {
      "category": "science",
      "text": "At Oklo in southeastern Gabon, uranium deposits underwent spontaneous nuclear fission around two billion years ago, forming the only known natural nuclear reactors on Earth."
    },
    {
      "category": "records",
      "text": "Tropical rainforest blankets roughly 88 percent of Gabon—one of the highest forest-cover rates of any nation on Earth—making the country a major global carbon sink."
    },
    {
      "category": "nature",
      "text": "Loango National Park is famed for its wild Atlantic beaches where hippos surf ocean waves alongside roaming forest elephants and western lowland gorillas."
    },
    {
      "category": "nature",
      "text": "Gabon harbors more than half of the world's remaining African forest elephants, safeguarded within a sweeping network of 13 national parks established together in 2002."
    },
    {
      "category": "history",
      "text": "The capital, Libreville—French for \"Free Town\"—was founded in 1849 as a refuge for enslaved Africans freed by the French navy from the captured ship L'Elizia."
    },
    {
      "category": "history",
      "text": "Nobel Peace Prize laureate Albert Schweitzer founded his renowned rainforest hospital at Lambaréné along the Ogooué River in 1913, serving patients there for decades."
    },
    {
      "category": "geography",
      "text": "The Equator slices almost cleanly across central Gabon, fueling heavy equatorial rains that feed the sprawling Ogooué River basin draining most of the country."
    },
    {
      "category": "culture",
      "text": "Gabon's name comes from the Portuguese word gabão, meaning \"hooded cloak,\" inspired by the silhouette of the Komo River estuary seen by 15th-century mariners."
    },
    {
      "category": "culture",
      "text": "Traditional Bwiti spirituality centers on iboga, a native rainforest shrub used in initiation ceremonies whose active compound has drawn global medical research for addiction treatment."
    },
    {
      "category": "quirky",
      "text": "Despite being a former French colony with no historical ties to the British Empire, Gabon officially joined the Commonwealth of Nations in 2022."
    }
  ],
  "GB": [
    {
      "category": "records",
      "text": "Opened in 1863 as the Metropolitan Railway, the London Underground is the world's oldest subterranean passenger railway system."
    },
    {
      "category": "science",
      "text": "The historic Prime Meridian passes through the Royal Observatory in Greenwich, London, establishing the global reference for time zones, though modern GPS places zero degrees longitude about 102 meters east."
    },
    {
      "category": "history",
      "text": "Built in stages starting around 3000 BCE on England's Salisbury Plain, Stonehenge aligns with the sunrise of the summer solstice and sunset of the winter solstice."
    },
    {
      "category": "quirky",
      "text": "The United Kingdom is the only country in the world that does not need to print its own name on its postage stamps, as it invented them."
    },
    {
      "category": "geography",
      "text": "The Giant's Causeway in Northern Ireland consists of roughly 40,000 interlocking, mostly hexagonal basalt columns formed as ancient volcanic lava cooled slowly and cracked into geometric pillars."
    },
    {
      "category": "culture",
      "text": "The Welsh village of Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch boasts one of the world's longest place names, coined in the 1860s as a publicity stunt to attract rail travelers."
    },
    {
      "category": "history",
      "text": "Sealed in 1215 at Runnymede, England's Magna Carta established the foundational principle that even the monarch is subject to the rule of law."
    },
    {
      "category": "nature",
      "text": "Scotland's Loch Ness holds more freshwater than all the lakes and reservoirs in England and Wales combined, thanks to its depth of over 220 meters."
    },
    {
      "category": "science",
      "text": "In 1928, Scottish physician Alexander Fleming discovered penicillin in London after noticing that a stray mold contaminating a petri dish had killed surrounding bacteria."
    },
    {
      "category": "quirky",
      "text": "Under centuries-old royal prerogative, the British monarch still retains the traditional legal right to claim unmarked mute swans swimming in open waters of the Thames."
    }
  ],
  "GD": [
    {
      "category": "quirky",
      "text": "Nicknamed the \"Isle of Spice,\" Grenada puts a nutmeg pod right on its national flag—and every fruit yields two spices: nutmeg inside and bright red mace wrapped around it."
    },
    {
      "category": "quirky",
      "text": "Despite Grenada's small size, St. George's University on the island has become one of the single largest suppliers of newly licensed physicians entering the United States workforce."
    },
    {
      "category": "records",
      "text": "Opened in 2006 off Grenada's west coast, the Molinere Underwater Sculpture Park was the world's first underwater sculpture park, doubling as an artificial reef for marine life."
    },
    {
      "category": "records",
      "text": "Sprinter Kirani James's 400-meter victory at the 2012 London Games won Grenada its first Olympic medal, making it then the least populous nation ever to win Summer Olympic gold."
    },
    {
      "category": "science",
      "text": "Just eight kilometers north of Grenada sits Kick 'em Jenny, the eastern Caribbean's only active submarine volcano, monitored closely by seismologists inside a maritime exclusion zone."
    },
    {
      "category": "geography",
      "text": "Grenada is a tri-island nation consisting of the main island of Grenada alongside two smaller Grenadine islands to the north: Carriacou and Petite Martinique."
    },
    {
      "category": "nature",
      "text": "High in Grenada's rainforest sits Grand Etang Lake inside an extinct volcanic crater, surrounded by cloud forest inhabited by West African Mona monkeys introduced centuries ago."
    },
    {
      "category": "nature",
      "text": "Each spring and summer, Grenada's remote Levera Beach transforms into one of the Caribbean's most important nesting grounds for endangered leatherback sea turtles."
    },
    {
      "category": "history",
      "text": "In 1651, rather than submit to French colonial rule, Indigenous Kalinago warriors leaped from a sheer northern cliff still remembered as Leapers' Hill in the town of Sauteurs."
    },
    {
      "category": "culture",
      "text": "Grenada's signature national dish is \"oil down,\" a hearty one-pot stew of breadfruit, salted meat, callaloo leaves, and dumplings simmered in turmeric-tinted coconut milk."
    }
  ],
  "GE": [
    {
      "category": "history",
      "text": "Neolithic clay jars unearthed in Georgia contain grape wine residue dating back roughly 8,000 years, making the country the earliest known cradle of winemaking."
    },
    {
      "category": "culture",
      "text": "Traditional Georgian winemakers still ferment grapes underground in giant beeswax-lined clay vessels called qvevri, an ancient craft inscribed by UNESCO as Intangible Cultural Heritage."
    },
    {
      "category": "science",
      "text": "Fossils discovered at Dmanisi in southern Georgia represent the earliest confirmed hominins found outside Africa, dating back roughly 1.8 million years."
    },
    {
      "category": "records",
      "text": "Georgia's Caucasus Mountains hold Earth's two deepest known caves—Krubera Cave (2,224 meters) and Veryovkina Cave (2,209 meters)—the only cave systems confirmed deeper than two kilometers."
    },
    {
      "category": "culture",
      "text": "Modern Georgian uses its own graceful, curved script (Mkhedruli), a unique unicameral alphabet that makes no distinction between uppercase and lowercase letters."
    },
    {
      "category": "quirky",
      "text": "Georgians do not call their country 'Georgia'—in their own language, they call it Sakartvelo, meaning 'Land of the Kartvelians.'"
    },
    {
      "category": "geography",
      "text": "Straddling the towering Greater Caucasus mountains along the Black Sea coast, Georgia sits directly at a dramatic geographical crossroads of Europe and Asia."
    },
    {
      "category": "culture",
      "text": "A recording of 'Chakrulo,' a traditional Georgian polyphonic folk song, was included on NASA's Voyager Golden Record launched into interstellar space in 1977."
    },
    {
      "category": "history",
      "text": "In the remote Svaneti highlands, medieval stone defensive towers called koshkebi still rise over mountain villages, built centuries ago to shelter families from invaders."
    },
    {
      "category": "nature",
      "text": "Georgia's UNESCO-listed Colchic rainforests and wetlands along the Black Sea preserve ancient subtropical ecosystems that survived the Ice Ages."
    }
  ],
  "GH": [
    {
      "category": "history",
      "text": "In 1957, Ghana—formerly the British Gold Coast—became the first European colony in West Africa to win independence, energizing decolonization movements across sub-Saharan Africa."
    },
    {
      "category": "records",
      "text": "Formed by the Akosombo Dam in 1965, Lake Volta is the world's largest artificial reservoir by surface area, spreading across roughly 8,500 square kilometers."
    },
    {
      "category": "geography",
      "text": "The Prime Meridian (0° longitude) passes straight through the port city of Tema, making Ghana the closest sovereign country to \"Null Island\" (0°N, 0°E)."
    },
    {
      "category": "science",
      "text": "Lake Bosumtwi, Ghana's only natural lake, fills a nearly circular 10.5-kilometer meteorite impact crater blasted into the earth roughly one million years ago."
    },
    {
      "category": "quirky",
      "text": "Woodcarvers in Accra's Teshie district craft colorful \"fantasy coffins\" shaped like lobsters, cars, pineapples, or airplanes to celebrate the deceased's profession or passions."
    },
    {
      "category": "culture",
      "text": "Iconic handwoven kente cloth originated among Ghana's Ashanti and Ewe peoples, with every intricate geometric pattern and hue symbolizing proverbs, history, or royal prestige."
    },
    {
      "category": "history",
      "text": "Built by Portugal in 1482, Elmina Castle is the oldest surviving European structure in sub-Saharan Africa and part of a UNESCO-listed chain of coastal slave-trade forts."
    },
    {
      "category": "culture",
      "text": "At the spiritual heart of the Ashanti Kingdom lies the sacred Golden Stool (Sika Dwa), revered as the nation's soul and never allowed to touch bare ground."
    },
    {
      "category": "nature",
      "text": "Kakum National Park's 350-meter canopy walkway suspends visitors high in the rainforest treetops across seven rope bridges, revealing hornbills, monkeys, and hundreds of butterfly species."
    },
    {
      "category": "quirky",
      "text": "Ghana's name—meaning \"Warrior King\"—honors the medieval Ghana Empire, even though that historic kingdom actually lay hundreds of kilometers northwest in modern Mali and Mauritania."
    }
  ],
  "GM": [
    {
      "category": "records",
      "text": "Covering roughly 11,300 square kilometers, The Gambia is the smallest country on the African mainland and measures less than 50 kilometers wide at its broadest point."
    },
    {
      "category": "geography",
      "text": "Snaking along the lower Gambia River, the country is completely enclosed by Senegal on three sides, opening only onto a short Atlantic Ocean coastline."
    },
    {
      "category": "quirky",
      "text": "The Gambia is one of only two nations whose official short English name begins with \"The,\" adopted alongside The Bahamas and emphasized to prevent confusion with Zambia."
    },
    {
      "category": "quirky",
      "text": "Gambian voters cast ballots by dropping glass marbles into color-coded metal drums fitted with bells—an ingenious 1960 system ensuring accessibility while making double-voting audible."
    },
    {
      "category": "history",
      "text": "Kunta Kinteh Island in the Gambia River is a UNESCO World Heritage Site preserving a former hub of the transatlantic slave trade immortalized in Alex Haley's Roots."
    },
    {
      "category": "history",
      "text": "Shared with Senegal, the Stone Circles of Senegambia feature over a thousand ancient laterite megaliths erected across more than a millennium as sacred burial monuments."
    },
    {
      "category": "history",
      "text": "Gambia's ribbon-like borders were drawn by an 1889 Anglo-French treaty that traced boundaries roughly 10 kilometers from each bank of the winding Gambia River."
    },
    {
      "category": "culture",
      "text": "Traditional griot storytellers preserve Gambian history with the kora, a 21-stringed bridge-harp built from a giant calabash gourd that produces a shimmering, harp-like sound."
    },
    {
      "category": "nature",
      "text": "Despite its tiny footprint, The Gambia is a world-class birdwatching haven, boasting more than 540 recorded bird species across its river mangroves, wetlands, and woodlands."
    },
    {
      "category": "culture",
      "text": "At Bakau's sacred Kachikally Crocodile Pool, dozens of remarkably docile West African crocodiles lounge near visitors at a historic site associated with traditional fertility blessings."
    }
  ],
  "GN": [
    {
      "category": "geography",
      "text": "Guinea's highlands, centered on the Fouta Djallon plateau, are called the \"Water Tower of West Africa,\" giving rise to the Niger, Senegal, and Gambia rivers."
    },
    {
      "category": "records",
      "text": "Guinea possesses the world's largest known reserves of bauxite—the primary ore refined into aluminum—accounting for roughly a quarter of the planet's supply."
    },
    {
      "category": "nature",
      "text": "Mount Nimba Strict Nature Reserve, a UNESCO site on the Côte d'Ivoire border, shelters the western Nimba toad, the only known frog or toad that nourishes live-born young via maternal secretions."
    },
    {
      "category": "science",
      "text": "Wild chimpanzees at Bossou in southeastern Guinea pass down a learned stone-tool culture, pairing rock hammers and anvils—sometimes stabilized with wedges—to crack oil palm nuts."
    },
    {
      "category": "history",
      "text": "In 1958, Guinea was the only colony in French West Africa to vote \"No\" to joining Charles de Gaulle's French Community, choosing immediate full independence."
    },
    {
      "category": "culture",
      "text": "Founded in 1950, Guinea's pioneering troupe Les Ballets Africains introduced the carved djembe goblet drum to global audiences, turning a Mandinka instrument into a worldwide icon."
    },
    {
      "category": "quirky",
      "text": "Because three African nations and Papua New Guinea share the name \"Guinea,\" the country is often called \"Guinea-Conakry\" after its capital to avoid mix-ups."
    },
    {
      "category": "geography",
      "text": "The capital, Conakry, originated on tiny Tombo Island before expanding along the narrow, 36-kilometer Kaloum Peninsula jutting directly into the Atlantic Ocean."
    },
    {
      "category": "history",
      "text": "The northeastern town of Niani is widely celebrated in Mandinka oral tradition as a historic capital of the wealthy 13th-century Mali Empire founded by Sundiata Keita."
    },
    {
      "category": "records",
      "text": "Guinea's Simandou mountain range holds one of Earth's largest deposits of high-grade iron ore, stretching over 100 kilometers across southeastern hills and entering production in late 2025."
    }
  ],
  "GQ": [
    {
      "category": "quirky",
      "text": "Despite its name, the Equator does not touch any of Equatorial Guinea's land; it passes through the ocean between the mainland and remote Annobón Island."
    },
    {
      "category": "culture",
      "text": "Equatorial Guinea is the only sovereign African country where Spanish is an official language, alongside French and Portuguese, reflecting its colonial past under Spain."
    },
    {
      "category": "geography",
      "text": "The nation is split between mainland Río Muni and five Atlantic islands, including volcanic Bioko—site of Malabo—and tiny Annobón over 600 kilometers southwest."
    },
    {
      "category": "records",
      "text": "The Goliath frog, the world's largest living frog, inhabits fast-flowing rainforest rivers in mainland Equatorial Guinea and neighboring Cameroon, growing over 30 centimeters long."
    },
    {
      "category": "geography",
      "text": "Pico Basilé, a 3,011-meter shield volcano on Bioko Island, is the country's highest peak and offers clear-day views across the sea to Mount Cameroon."
    },
    {
      "category": "nature",
      "text": "Ureka, on Bioko Island's southern coast, is one of the wettest places on Earth and serves as a crucial nesting beach for endangered sea turtles."
    },
    {
      "category": "history",
      "text": "Under the 1778 Treaty of El Pardo, Portugal ceded Bioko and Annobón to Spain in exchange for settling colonial territorial disputes in South America."
    },
    {
      "category": "culture",
      "text": "Equatorial Guinea's isolated Annobón Island is the homeland of Fá d'Ambô, a distinct Portuguese-based creole language also spoken by Annobonese communities in Malabo."
    },
    {
      "category": "geography",
      "text": "Because former capital Malabo sits offshore on Bioko Island, Equatorial Guinea carved Ciudad de la Paz from the mainland rainforest and officially made it the capital in 2026."
    },
    {
      "category": "culture",
      "text": "Swimmer Eric \"the Eel\" Moussambani became a Sydney 2000 Olympic legend after winning his 100-meter freestyle heat solo, having learned to swim only months earlier."
    }
  ],
  "GR": [
    {
      "category": "geography",
      "text": "Greece has one of the longest coastlines in the Mediterranean—over 13,600 kilometers—and encompasses roughly 6,000 islands and islets, of which only about 227 are inhabited."
    },
    {
      "category": "history",
      "text": "Around 508 BCE, ancient Athens introduced \"demokratia\" (\"rule by the people\"), laying the foundational concepts of citizen assemblies and civic governance that inspired modern democracies."
    },
    {
      "category": "history",
      "text": "The ancient Olympic Games began in Olympia around 776 BCE and were held every four years for more than a millennium before being revived in Athens in 1896."
    },
    {
      "category": "science",
      "text": "Recovered in 1901 from a 1st-century BCE shipwreck found off the Greek island of Antikythera, the 2,100-year-old Antikythera mechanism is a bronze gearwork device widely regarded as the oldest known analog computer."
    },
    {
      "category": "geography",
      "text": "Roughly 80 percent of Greece is mountainous, crowned by Mount Olympus at 2,917 meters—the storied home of the twelve Olympian gods in ancient Greek mythology."
    },
    {
      "category": "culture",
      "text": "Greek has one of the longest documented continuous histories of any living language, with written records stretching back roughly 3,400 years from Mycenaean Linear B to modern Greek."
    },
    {
      "category": "nature",
      "text": "The dramatic horseshoe caldera of Santorini was carved by the Minoan volcanic eruption around 1600 BCE, one of the largest volcanic events in recorded human history."
    },
    {
      "category": "records",
      "text": "Greece's national anthem, \"Hymn to Liberty,\" comprises 158 stanzas—making it the world's longest national anthem by text, though only the first two stanzas are normally sung."
    },
    {
      "category": "nature",
      "text": "Northwestern Greece's Vikos Gorge plunges over 900 meters deep while spanning just a few hundred meters across, ranking among the deepest canyons in the world for its width."
    },
    {
      "category": "quirky",
      "text": "Mount Athos in northern Greece is an autonomous monastic state of 20 Eastern Orthodox monasteries where an ancient rule has restricted entry exclusively to men for centuries."
    }
  ],
  "GT": [
    {
      "category": "history",
      "text": "Northern Guatemala's jungle hides Tikal, an ancient Maya metropolis whose 70-meter limestone temples pierce the rainforest canopy and doubled as the Rebel base Yavin 4 in Star Wars."
    },
    {
      "category": "geography",
      "text": "Guatemala bristles with over 30 volcanoes, including 4,203-meter Tajumulco—the highest peak in Central America—and Volcán de Fuego, one of the hemisphere's most active cones."
    },
    {
      "category": "culture",
      "text": "Guatemala is remarkably multilingual, officially recognizing 25 languages: Spanish, 22 distinct Mayan languages, plus Xinca and Garifuna."
    },
    {
      "category": "quirky",
      "text": "Guatemala's currency is named after the resplendent quetzal, an emerald-and-crimson cloud-forest bird whose iridescent tail feathers were once prized above gold by Maya royalty."
    },
    {
      "category": "records",
      "text": "Ringed by three dramatic volcanoes in Guatemala's western highlands, Lake Atitlán plunges roughly 340 meters deep, making it the deepest lake in Central America."
    },
    {
      "category": "science",
      "text": "In 2018, airborne lidar laser scans beneath Guatemala's Petén rainforest revealed more than 60,000 previously hidden Maya structures, including causeways, fortresses, and canals."
    },
    {
      "category": "culture",
      "text": "During Holy Week, Antigua Guatemala's cobblestone streets are draped in intricate carpets of dyed sawdust and flower petals called alfombras, which vanish beneath passing processions."
    },
    {
      "category": "history",
      "text": "Antigua Guatemala served as Central America's colonial capital for over two centuries until catastrophic 1773 earthquakes forced officials to relocate to modern Guatemala City."
    },
    {
      "category": "science",
      "text": "Mass-produced instant coffee traces its spark to Guatemala in 1906, when inventor George Constant Louis Washington noticed dried coffee powder on a silver carafe and went on to launch the first widely commercialized brand."
    },
    {
      "category": "nature",
      "text": "In Guatemala's Alta Verapaz canyon, Semuc Champey forms a 300-meter natural limestone bridge crowned with stepped turquoise pools while the Cahabón River thunders unseen beneath it."
    }
  ],
  "GW": [
    {
      "category": "nature",
      "text": "Off Guinea-Bissau's coast, the 88-island Bijagós Archipelago is a UNESCO Biosphere Reserve famed for rare saltwater-tolerant hippos that swim between marine islands in Orango National Park."
    },
    {
      "category": "culture",
      "text": "In traditional Bijagó island society, women hold major social authority, owning family homes, leading sacred ceremonies, and traditionally proposing marriage to men."
    },
    {
      "category": "records",
      "text": "Raw cashew nuts dominate Guinea-Bissau's exports, making this compact West African nation one of the world's leading cashew exporters and sustaining most rural households."
    },
    {
      "category": "history",
      "text": "Guided by revolutionary agronomist Amílcar Cabral, Guinea-Bissau became the first Portuguese colony in Africa to achieve independence, declaring sovereignty in 1973 and gaining recognition in 1974."
    },
    {
      "category": "culture",
      "text": "Bissau's lively annual Carnival blends Portuguese festive traditions with West African masquerades, showcasing bold papier-mâché shark, hippo, and bull masks from the Bijagós islands."
    },
    {
      "category": "geography",
      "text": "Guinea-Bissau is one of Africa's flattest countries, crisscrossed by mangrove-lined tidal estuaries, with its highest point, Monte Torin in the southeast, reaching only about 262 meters."
    },
    {
      "category": "nature",
      "text": "Tiny Poilão Island in the southern Bijagós Archipelago is Africa's largest Atlantic nesting ground for green sea turtles, safeguarded for generations by local sacred taboos."
    },
    {
      "category": "culture",
      "text": "Although Portuguese is the official language, Upper Guinea Creole—known locally as Kriol—serves as the everyday lingua franca uniting more than 20 ethnic groups."
    },
    {
      "category": "history",
      "text": "For over three centuries, the powerful Kingdom of Kaabu—born as a western province of the Mali Empire—flourished across modern Guinea-Bissau before falling in 1867."
    },
    {
      "category": "quirky",
      "text": "To distinguish itself from neighboring Guinea upon declaring independence in 1973, the nation hyphenated its capital city, Bissau, directly onto its official name."
    }
  ],
  "GY": [
    {
      "category": "culture",
      "text": "Guyana is the only South American country whose official language is English, reflecting its past as the colony of British Guiana before independence in 1966."
    },
    {
      "category": "records",
      "text": "Plunging 226 meters (741 feet) in a single uninterrupted drop, Guyana's Kaieteur Falls is one of Earth's tallest single-drop waterfalls—more than four times higher than Niagara Falls."
    },
    {
      "category": "nature",
      "text": "More than 80 percent of Guyana is blanketed by largely intact tropical rainforest, making it one of the most heavily forested countries in the world."
    },
    {
      "category": "geography",
      "text": "Guyana's name comes from an Indigenous word meaning \"Land of Many Waters,\" reflecting the massive Essequibo, Demerara, and Berbice river systems winding through its interior."
    },
    {
      "category": "geography",
      "text": "Although located on the South American mainland, Guyana is culturally and politically aligned with the English-speaking Caribbean and hosts the headquarters of CARICOM in Georgetown."
    },
    {
      "category": "history",
      "text": "Dutch colonists who settled Guyana before British rule engineered a coastal network of seawalls, canals, and sluice gates called kokers to protect plains below high-tide sea level."
    },
    {
      "category": "culture",
      "text": "Cricket is Guyana's beloved national pastime, and its players compete on the combined West Indies team—producing greats like Clive Lloyd and Shivnarine Chanderpaul."
    },
    {
      "category": "nature",
      "text": "Rising over 2,800 meters along the tri-border with Brazil and Venezuela, the flat-topped sandstone plateau of Mount Roraima inspired Arthur Conan Doyle's novel The Lost World."
    },
    {
      "category": "science",
      "text": "In 1989, Guyana dedicated 371,000 hectares of pristine rainforest to create the Iwokrama Reserve, an international living laboratory for studying sustainable tropical forest management."
    },
    {
      "category": "quirky",
      "text": "Guyana's flag, the Golden Arrowhead, was designed in the 1960s by American scholar Whitney Smith—the very vexillologist who coined the word \"vexillology\" for flag study."
    }
  ],
  "HN": [
    {
      "category": "history",
      "text": "The ancient Maya city of Copán in western Honduras preserves the longest known Maya hieroglyphic text—a grand stone staircase carved with more than 2,000 individual glyphs."
    },
    {
      "category": "nature",
      "text": "The Mesoamerican Barrier Reef—the largest coral reef system in the Western Hemisphere—stretches past Honduras's Bay Islands, making Utila a premier spot to see migrating whale sharks."
    },
    {
      "category": "quirky",
      "text": "In the town of Yoro, locals celebrate the annual Lluvia de Peces ('Rain of Fish'), a real phenomenon in which small silver fish appear on streets after heavy summer storms."
    },
    {
      "category": "geography",
      "text": "Honduras takes its name from the Spanish word for 'depths,' recalling the deep Caribbean coastal waters that challenged 16th-century Spanish navigators."
    },
    {
      "category": "culture",
      "text": "Honduras inspired the phrase 'banana republic,' coined by American author O. Henry in 1904 after living in Trujillo and observing foreign fruit companies' sweeping political sway."
    },
    {
      "category": "records",
      "text": "Installed in Comayagua's cathedral in 1711 after arriving in Honduras by 1636, its historic iron timepiece is widely regarded as one of the oldest working mechanical clocks in the Americas."
    },
    {
      "category": "geography",
      "text": "Tegucigalpa and its twin city Comayagüela jointly form Honduras's capital across the Choluteca River, tucked inside a mountain valley that never received a railway connection."
    },
    {
      "category": "culture",
      "text": "Garifuna communities along Honduras's Caribbean coast sustain a UNESCO-recognized heritage blending West African, Carib, and Arawak roots through punta dancing, drumming, and cassava flatbread."
    },
    {
      "category": "history",
      "text": "In July 1969, disputes over migration and land escalated into the four-day 'Football War' between Honduras and El Salvador, ignited during tense World Cup qualifying matches."
    },
    {
      "category": "science",
      "text": "In 2012, airborne LiDAR laser mapping pierced the dense canopy of Honduras's Mosquitia rainforest, revealing unmapped pre-Columbian plazas and earthworks linked to the legendary Ciudad Blanca."
    }
  ],
  "HR": [
    {
      "category": "geography",
      "text": "Croatia's Adriatic coastline is fringed by more than 1,200 islands, islets, and reefs, though fewer than 50 of them are permanently inhabited."
    },
    {
      "category": "culture",
      "text": "The modern necktie traces its name and origin to 17th-century Croatian mercenaries whose knotted neckerchiefs sparked the \"cravat\" fashion craze at the French royal court."
    },
    {
      "category": "science",
      "text": "Pioneering electrical engineer Nikola Tesla was born in 1856 in the village of Smiljan, in present-day Croatia, before designing the alternating-current system that electrified the world."
    },
    {
      "category": "nature",
      "text": "Plitvice Lakes National Park features 16 terraced turquoise lakes linked by waterfalls and constantly reshaped by living travertine mineral dams growing across the water."
    },
    {
      "category": "records",
      "text": "Croatia's walled hilltop settlement of Hum in Istria is widely celebrated as the world's smallest town, home to only a few dozen permanent residents within its medieval gates."
    },
    {
      "category": "history",
      "text": "In 305 CE, Roman Emperor Diocletian retired to a vast fortified palace on the Dalmatian coast whose ancient stone walls and courtyards today form the living heart of Split."
    },
    {
      "category": "quirky",
      "text": "On Zadar's waterfront, the Sea Organ uses 35 submerged pipes driven solely by Adriatic waves and wind to play a constantly changing, natural musical symphony."
    },
    {
      "category": "culture",
      "text": "The spotted Dalmatian dog breed takes its name from Croatia's historic coastal region of Dalmatia, where the distinctive black-and-white dogs were documented centuries ago."
    },
    {
      "category": "history",
      "text": "The maritime Republic of Ragusa—centered on walled Dubrovnik—abolished the slave trade in 1416, becoming one of the earliest European states to outlaw human trafficking."
    },
    {
      "category": "science",
      "text": "Zagreb-based inventor Slavoljub Eduard Penkala patented an automatic mechanical pencil in 1906 and the first solid-ink fountain pen in 1907, inspiring the Croatian word \"penkala\" still used for pens."
    }
  ],
  "HT": [
    {
      "category": "history",
      "text": "In 1804, Haiti became the world's first independent Black-led nation—and the only country founded directly through a successful revolution of enslaved people."
    },
    {
      "category": "geography",
      "text": "The name Haiti comes from the indigenous Taíno word Ayiti, meaning 'land of high mountains,' reflecting the rugged peaks covering most of the country."
    },
    {
      "category": "records",
      "text": "Perched atop a northern mountain after independence, Citadelle Laferrière is one of the largest fortresses in the Americas, built to defend Haiti against a potential French invasion."
    },
    {
      "category": "culture",
      "text": "Haitian Creole, an official language alongside French, weaves 18th-century French vocabulary with West African grammar and influences from Taíno, Spanish, and English."
    },
    {
      "category": "culture",
      "text": "Haiti's iconic 'tap-taps' are brightly hand-painted pickup trucks and buses serving as shared taxis, named for the tapping sound riders make to signal a stop."
    },
    {
      "category": "history",
      "text": "Christopher Columbus's flagship, the Santa María, ran aground off Haiti's north coast in late December 1492, and its timbers built La Navidad, the first Spanish settlement in the Americas."
    },
    {
      "category": "nature",
      "text": "Pic Macaya National Park shelters rare cloud forests and the Hispaniolan solenodon, one of Earth's few venomous mammals, whose ancient lineage predates the dinosaurs' extinction."
    },
    {
      "category": "geography",
      "text": "Occupying the western third of Hispaniola alongside the Dominican Republic, Haiti curves around the Gulf of Gonâve in two long peninsulas shaped like a giant horseshoe."
    },
    {
      "category": "quirky",
      "text": "At the 1936 Berlin Olympics, Haiti and Liechtenstein discovered their horizontal blue-and-red flags were identical, prompting Liechtenstein to add a golden crown to its design."
    },
    {
      "category": "culture",
      "text": "In Croix-des-Bouquets near Port-au-Prince, generations of artisans flatten and chisel discarded steel oil drums into intricate iron sculptures exhibited in museums worldwide."
    }
  ],
  "HU": [
    {
      "category": "geography",
      "text": "Hungary's capital, Budapest, was created in 1873 by uniting three historic cities across the Danube: hilly Buda and Óbuda on the west bank, and flat Pest on the east."
    },
    {
      "category": "science",
      "text": "Hungarian architecture professor Ernő Rubik invented the Rubik's Cube in Budapest in 1974 as a 3D teaching model for spatial geometry before it became the world's best-selling puzzle toy."
    },
    {
      "category": "science",
      "text": "Budapest-born journalist László Bíró patented the modern ballpoint pen in 1938 after noticing that newspaper printing ink dried far faster than fountain pen ink."
    },
    {
      "category": "records",
      "text": "Opened in 1896, Budapest's Line M1 is continental Europe's oldest underground metro line and the world's second-oldest electrically operated underground railway, after London's 1890 line."
    },
    {
      "category": "nature",
      "text": "Lake Balaton in western Hungary is Central Europe's largest freshwater lake, stretching 77 kilometers long yet averaging only about three meters deep, so its waters warm rapidly each summer."
    },
    {
      "category": "geography",
      "text": "Beneath Budapest lies a vast network of geothermal springs that feed more than 100 thermal wells and grand historic bathhouses such as Széchenyi and Gellért."
    },
    {
      "category": "culture",
      "text": "Hungarian (Magyar) is a linguistic island in Central Europe: unrelated to neighboring Slavic and Germanic languages, it belongs to the Uralic family alongside Finnish and Estonian."
    },
    {
      "category": "history",
      "text": "Hungary's Tokaj wine region established one of the world's earliest formal vineyard classification systems in 1737, long famous for its honeyed, botrytis-affected Tokaji Aszú dessert wines."
    },
    {
      "category": "culture",
      "text": "Sweet and smoky paprika became Hungary's signature spice after peppers arrived from the Americas via Ottoman trade routes, giving dishes like goulash and paprikash their deep crimson color."
    },
    {
      "category": "quirky",
      "text": "In Hungary, people traditionally write and say names in Eastern order—family name first, given name second—making it one of the very few European countries to follow this convention."
    }
  ],
  "ID": [
    {
      "category": "records",
      "text": "Indonesia is the world's largest archipelagic state, encompassing more than 17,000 islands stretched over 5,000 kilometers along the equator between two oceans."
    },
    {
      "category": "nature",
      "text": "The Komodo dragon, Earth's largest living lizard at up to three meters long, survives in the wild on only a handful of eastern Indonesian islands."
    },
    {
      "category": "geography",
      "text": "Sitting squarely on the Pacific Ring of Fire, Indonesia hosts more than 120 active volcanoes, making it one of the most volcanically active nations on Earth."
    },
    {
      "category": "history",
      "text": "The colossal 1815 eruption of Indonesia's Mount Tambora was the most powerful volcanic blast in recorded history, triggering the global 'Year Without a Summer' in 1816."
    },
    {
      "category": "nature",
      "text": "Indonesian rainforests harbor Rafflesia arnoldii, the 'corpse lily,' which blooms into the largest individual flower on Earth—up to a meter wide and smelling of rotting flesh."
    },
    {
      "category": "culture",
      "text": "More than 700 living languages are spoken across Indonesia, making it the second most linguistically diverse country on Earth after Papua New Guinea."
    },
    {
      "category": "history",
      "text": "Built in Central Java during the 9th century, Borobudur is the world's largest Buddhist temple, adorned with 2,672 carved relief panels and over 500 Buddha statues."
    },
    {
      "category": "science",
      "text": "East Java's Kawah Ijen volcano is famous for eerie electric-blue 'flames' glowing at night, created when escaping sulfuric gas ignites upon meeting the air."
    },
    {
      "category": "quirky",
      "text": "On Bali's annual Nyepi, or Day of Silence, the entire island observes 24 hours of stillness—even closing its international airport and dimming outdoor lights."
    },
    {
      "category": "geography",
      "text": "The Wallace Line, an invisible biogeographical boundary cutting through Indonesia's straits, sharply separates Asian fauna like tigers from Australasian wildlife like marsupials and cockatoos."
    }
  ],
  "IE": [
    {
      "category": "culture",
      "text": "Halloween traces its roots to the ancient Celtic festival of Samhain in Ireland, when bonfires, disguises, and carved turnip lanterns marked the end of harvest and onset of winter."
    },
    {
      "category": "records",
      "text": "Older than both Stonehenge and the Great Pyramid of Giza, the Neolithic passage tomb of Newgrange was built around 3200 BCE to align precisely with the winter solstice sunrise."
    },
    {
      "category": "quirky",
      "text": "Ireland is uniquely famous for using a musical instrument—the medieval Celtic harp—as the sole symbol of its official national coat of arms, appearing on passports, state seals, and Irish euro coins."
    },
    {
      "category": "nature",
      "text": "Ireland genuinely has no native wild snakes, not because of Saint Patrick's legend, but because the Irish Sea formed after the last Ice Age before snakes could migrate over."
    },
    {
      "category": "history",
      "text": "The 9th-century Book of Kells, housed at Trinity College Dublin, is a richly illuminated manuscript of the four Gospels famed for its intricate Celtic knotwork and mineral pigments."
    },
    {
      "category": "culture",
      "text": "Ireland has produced four Nobel Prize winners in Literature—W. B. Yeats, George Bernard Shaw, Samuel Beckett, and Seamus Heaney—a remarkable tally for a small island nation."
    },
    {
      "category": "science",
      "text": "In 1845, astronomer William Parsons built the 72-inch \"Leviathan of Parsonstown\" telescope at Birr Castle, which remained the world's largest telescope for over 70 years and revealed spiral galaxies."
    },
    {
      "category": "geography",
      "text": "The dramatic Cliffs of Moher on Ireland's Atlantic coast rise up to 214 meters straight out of the ocean and stretch for roughly 14 kilometers across County Clare."
    },
    {
      "category": "geography",
      "text": "The Burren in County Clare is an eerie glaciated karst landscape of cracked limestone pavements where Arctic, Alpine, and Mediterranean wildflowers unexpectedly grow side by side."
    },
    {
      "category": "quirky",
      "text": "In 1759, Arthur Guinness signed a famously optimistic 9,000-year lease on Dublin's St. James's Gate Brewery at a fixed annual rent of £45."
    }
  ],
  "IL": [
    {
      "category": "records",
      "text": "Sharing the Dead Sea with Jordan, Israel's eastern shoreline lies more than 430 meters below sea level—the lowest land elevation on Earth."
    },
    {
      "category": "history",
      "text": "Modern Hebrew is the only known language in history to be revived from liturgical and scholarly use into a thriving everyday national spoken language."
    },
    {
      "category": "science",
      "text": "Modern drip irrigation was pioneered in Israel in the 1960s by engineer Simcha Blass, transforming desert farming worldwide by delivering water straight to plant roots."
    },
    {
      "category": "nature",
      "text": "Sitting at the crossroads of Africa, Asia, and Europe, Israel lies along a major flyway crossed by an estimated 500 million migrating birds twice a year."
    },
    {
      "category": "geography",
      "text": "Makhtesh Ramon in the Negev Desert is the world's largest erosion cirque—a 40-kilometer-long crater-like valley carved by water erosion rather than a meteor impact."
    },
    {
      "category": "culture",
      "text": "Tel Aviv's White City, a UNESCO World Heritage site, boasts more than 4,000 Bauhaus and International Style buildings—the largest concentration of such architecture in the world."
    },
    {
      "category": "history",
      "text": "Built atop an isolated rock plateau overlooking the Dead Sea, King Herod's ancient fortress of Masada became famous for a dramatic Roman siege in 73–74 CE."
    },
    {
      "category": "quirky",
      "text": "Albert Einstein was formally offered the ceremonial presidency of Israel in 1952 after Chaim Weizmann's death, but he politely declined, citing a lack of political experience."
    },
    {
      "category": "science",
      "text": "Israel recycles roughly 85 to 90 percent of its municipal wastewater for agriculture—the highest rate of any country in the world—paired with large-scale seawater desalination."
    },
    {
      "category": "culture",
      "text": "The Dead Sea Scrolls, discovered in caves near Qumran starting in 1947, include the oldest known Hebrew Bible manuscripts and are displayed in Jerusalem's Shrine of the Book."
    }
  ],
  "IN": [
    {
      "category": "science",
      "text": "Ancient Indian mathematicians formalized zero as a true number and pioneered the decimal place-value system that underpins modern mathematics worldwide."
    },
    {
      "category": "records",
      "text": "Mawsynram and nearby Cherrapunji in Meghalaya rank among the wettest inhabited places on Earth, receiving roughly 11 to 12 meters of rain in a typical year."
    },
    {
      "category": "culture",
      "text": "India is one of the world's most linguistically diverse nations, with 22 constitutionally recognized 'scheduled' languages while hundreds of regional tongues are spoken daily."
    },
    {
      "category": "history",
      "text": "Modern chess evolved from the ancient Indian strategy game chaturanga, played during the Gupta Empire around the 6th century CE with infantry, cavalry, elephants, and chariots."
    },
    {
      "category": "nature",
      "text": "In northeastern Meghalaya, Khasi and Jaintia communities grow living bridges by patiently weaving aerial roots of rubber fig trees across rivers over decades."
    },
    {
      "category": "science",
      "text": "In 2023, India's Chandrayaan-3 mission made the country the first in history to soft-land a spacecraft near the Moon's rugged south polar region."
    },
    {
      "category": "quirky",
      "text": "India's vast postal network includes a floating post office moored on Srinagar's scenic Dal Lake, operating out of a traditional carved wooden houseboat."
    },
    {
      "category": "geography",
      "text": "India observes a single national time zone set at UTC+5:30—an unusual half-hour offset—spanning the entire breadth of the country under one clock."
    },
    {
      "category": "records",
      "text": "Rotating on a 12-year cycle among four sacred river sites, India's Kumbh Mela pilgrimage draws tens of millions of devotees, making it Earth's largest peaceful human gathering."
    },
    {
      "category": "culture",
      "text": "India's sprawling film industry—encompassing Hindi Bollywood alongside powerhouse Telugu, Tamil, and Malayalam cinema—produces more feature films annually than any other country."
    }
  ],
  "IQ": [
    {
      "category": "history",
      "text": "Ancient Mesopotamia—the 'Land Between the Rivers' Tigris and Euphrates in modern Iraq—is widely known as the Cradle of Civilization, where humanity's earliest cities arose."
    },
    {
      "category": "records",
      "text": "Around 3200 BCE, Sumerians in southern Iraq invented cuneiform, the oldest known writing system in human history, pressing wedge-shaped reeds into wet clay tablets."
    },
    {
      "category": "science",
      "text": "Ancient Babylonian mathematicians in what is now Iraq used a base-60 number system, which is why we still divide hours into 60 minutes and circles into 360 degrees."
    },
    {
      "category": "history",
      "text": "Carved onto a towering basalt stele in Babylon around 1750 BCE, the Code of Hammurabi is one of the oldest and best-preserved written legal codes in history."
    },
    {
      "category": "science",
      "text": "Medieval Baghdad's House of Wisdom was a premier center of the Islamic Golden Age, where scholar al-Khwarizmi wrote foundational works that gave us the word 'algebra.'"
    },
    {
      "category": "nature",
      "text": "Southern Iraq's UNESCO-listed Mesopotamian Marshes form the largest wetland ecosystem in the Middle East, where Marsh Arabs have built arched homes from reeds for millennia."
    },
    {
      "category": "quirky",
      "text": "Unearthed in ancient Ur, a 3,750-year-old clay tablet addressed to merchant Ea-nāṣir is the world's oldest known customer complaint, angrily protesting a shipment of subpar copper."
    },
    {
      "category": "geography",
      "text": "The Tigris and Euphrates rivers traverse Iraq before merging in the south to form the Shatt al-Arab waterway, which flows into the Persian Gulf."
    },
    {
      "category": "culture",
      "text": "In Samarra, the 9th-century Great Mosque's iconic Malwiya Minaret rises 52 meters high as a striking baked-brick spiral cone with an external ramp winding to the summit."
    },
    {
      "category": "records",
      "text": "Ancient Iraq's Epic of Gilgamesh, preserved on cuneiform clay tablets from Nineveh and earlier Sumerian cities, stands as the oldest surviving major work of literature."
    }
  ],
  "IR": [
    {
      "category": "science",
      "text": "Over 2,500 years ago, ancient Persian engineers invented the qanat—gently sloped underground aqueducts that channel mountain groundwater across arid plains without evaporation."
    },
    {
      "category": "history",
      "text": "Inscribed around 539 BCE after Cyrus the Great conquered Babylon, the clay Cyrus Cylinder is widely celebrated as an early charter of religious and cultural tolerance."
    },
    {
      "category": "science",
      "text": "Centuries before modern refrigeration, Persians built domed mud-brick ice houses called yakhchals that used evaporative cooling and windcatchers to keep ice frozen through desert summers."
    },
    {
      "category": "records",
      "text": "Iran's Lut Desert (Dasht-e Lut) has recorded some of the hottest land-surface temperatures ever measured by satellites on Earth, exceeding 70 degrees Celsius."
    },
    {
      "category": "culture",
      "text": "Nowruz, the Persian New Year celebrated for more than 3,000 years, begins at the exact astronomical moment of the spring equinox rather than at midnight."
    },
    {
      "category": "history",
      "text": "Known abroad as Persia for millennia, the country formally asked foreign governments in 1935 to use its native name, Iran, meaning 'Land of the Aryans.'"
    },
    {
      "category": "quirky",
      "text": "Iranian etiquette features 'ta'arof,' an elaborate art of polite ritual where shopkeepers may initially refuse payment and guests insistently decline offers before accepting."
    },
    {
      "category": "culture",
      "text": "Hand-knotted Persian carpets have been woven in Iran for over two millennia, with distinct regional motifs celebrated worldwide as masterpieces of textile art."
    },
    {
      "category": "nature",
      "text": "Critically endangered Asiatic cheetahs, which once roamed across Southwest Asia, now survive in the wild exclusively in Iran's arid central plains."
    },
    {
      "category": "geography",
      "text": "Stretching from 5,610-meter snow-capped Mount Damavand—Asia's highest volcano—to subtropical Caspian Sea shores below sea level, Iran spans dramatic geographic extremes."
    }
  ],
  "IS": [
    {
      "category": "geography",
      "text": "Iceland sits directly atop the Mid-Atlantic Ridge where the North American and Eurasian tectonic plates pull apart, letting visitors actually walk or dive between two continents at Þingvellir."
    },
    {
      "category": "history",
      "text": "Founded at Þingvellir in 930 CE, Iceland's Alþingi (Althing) is one of the world's oldest surviving parliamentary institutions, originally meeting outdoors beside a volcanic cliff."
    },
    {
      "category": "science",
      "text": "Thanks to abundant volcanic heat and rushing glacial rivers, Iceland generates virtually 100 percent of its electricity from renewable geothermal and hydroelectric energy."
    },
    {
      "category": "nature",
      "text": "The Arctic fox is Iceland's only native land mammal, believed to have arrived by crossing frozen sea ice near the end of the last Ice Age."
    },
    {
      "category": "records",
      "text": "Covering roughly 8 percent of the island, Vatnajökull is Europe's largest glacier by volume and conceals active subglacial volcanoes—including Grímsvötn and Bárðarbunga—beneath its ice cap."
    },
    {
      "category": "nature",
      "text": "In 1963, an undersea volcanic eruption off Iceland's southern coast created a brand-new island called Surtsey, which remains strictly off-limits to tourists so scientists can study untouched ecological colonization."
    },
    {
      "category": "culture",
      "text": "Most Icelanders do not use inherited family surnames; instead, they follow a traditional patronymic or matronymic system adding \"-son\" or \"-dóttir\" to a parent's first name."
    },
    {
      "category": "quirky",
      "text": "Because of strict biosecurity laws protecting Iceland's purebred Icelandic horses from foreign diseases, any horse exported from the island is never allowed to return."
    },
    {
      "category": "geography",
      "text": "Reykjavík is the world's northernmost capital of a sovereign state, sitting at 64°08′ north latitude—just a few degrees south of the Arctic Circle."
    },
    {
      "category": "culture",
      "text": "Iceland boasts a fiercely cherished literary tradition called \"Jólabókaflóð\" (\"Christmas Book Flood\"), where publishers release most new books before winter and families exchange and read them on Christmas Eve."
    }
  ],
  "IT": [
    {
      "category": "geography",
      "text": "Italy completely surrounds two independent microstates within its borders: Vatican City—the world's smallest sovereign country—and San Marino, one of the world's oldest surviving republics."
    },
    {
      "category": "records",
      "text": "Italy holds more UNESCO World Heritage Sites than any other country on Earth, with at least 60 cultural and natural landmarks ranging from Venice's lagoon to Pompeii."
    },
    {
      "category": "records",
      "text": "Founded in 1088, the University of Bologna is the oldest continuously operating university in the Western world, whose medieval scholar guilds gave rise to the modern word \"university.\""
    },
    {
      "category": "nature",
      "text": "Sicily's Mount Etna is Europe's tallest active volcano, while nearby Stromboli has erupted so regularly for over 2,000 years that ancient sailors called it the Lighthouse of the Mediterranean."
    },
    {
      "category": "history",
      "text": "In 79 CE, a catastrophic eruption of Mount Vesuvius buried the Roman cities of Pompeii and Herculaneum under volcanic ash, preserving everyday streets, frescoes, and bakeries for millennia."
    },
    {
      "category": "science",
      "text": "In 1800, Italian physicist Alessandro Volta invented the voltaic pile—the first true electrical battery—and the unit of electrical potential, the volt, is named in his honor."
    },
    {
      "category": "culture",
      "text": "Around 1700 in Florence, instrument maker Bartolomeo Cristofori invented the piano, originally called the \"gravicembalo col piano e forte\" because it could play both soft and loud notes."
    },
    {
      "category": "science",
      "text": "Using an improved telescope in Padua in 1610, Galileo Galilei discovered Jupiter's four largest moons, providing decisive observational evidence that not everything in the cosmos orbits Earth."
    },
    {
      "category": "culture",
      "text": "Italy's culinary heritage features more than 350 documented traditional pasta shapes—many tailored to specific regional sauces—alongside hundreds of protected local cheeses and native grape varieties."
    },
    {
      "category": "quirky",
      "text": "Rome's iconic Trevi Fountain collects roughly €1.5 million in tossed coins each year, which the city sweeps up and donates to the Catholic charity Caritas to help people in need."
    }
  ],
  "JM": [
    {
      "category": "quirky",
      "text": "Jamaica's black, green, and gold banner is the only national flag of a sovereign state in the world containing neither red, white, nor blue."
    },
    {
      "category": "culture",
      "text": "Jamaica gave the world ska, rocksteady, dub, and reggae music, and in 2018 UNESCO inscribed reggae on its Representative List of the Intangible Cultural Heritage of Humanity."
    },
    {
      "category": "records",
      "text": "Jamaica's 1988 Winter Olympic bobsled team became one of the first tropical squads to compete in the sport, famously inspiring the hit film Cool Runnings."
    },
    {
      "category": "geography",
      "text": "Cockpit Country in western Jamaica is a rugged karst labyrinth of steep limestone hills and deep sinkholes that served as an impenetrable stronghold for Maroon freedom fighters."
    },
    {
      "category": "history",
      "text": "In 1692, a massive earthquake and tsunami sank roughly two-thirds of Port Royal—then a notorious pirate haven dubbed the 'wickedest city on Earth'—beneath Kingston Harbour."
    },
    {
      "category": "nature",
      "text": "Jamaica's Luminous Lagoon in Falmouth glows electric blue at night as millions of microscopic bioluminescent dinoflagellates thrive where the Martha Brae River meets the sea."
    },
    {
      "category": "culture",
      "text": "Grown on misty slopes above 900 meters, Jamaican Blue Mountain Coffee is among the world's rarest beans and is traditionally exported in wooden barrels instead of burlap sacks."
    },
    {
      "category": "records",
      "text": "Despite a population under three million, Jamaica is a global sprinting powerhouse, home to Olympic icons like Shelly-Ann Fraser-Pryce and Usain Bolt, who ran 100 meters in 9.58 seconds."
    },
    {
      "category": "nature",
      "text": "The red-billed streamertail, nicknamed the 'doctor bird,' is an iridescent hummingbird found nowhere else on Earth and serves as Jamaica's national bird."
    },
    {
      "category": "science",
      "text": "Jamaica's national fruit, the ackee, contains toxic hypoglycins when unripe; only its yellow arils become safe to eat after the red pods split open naturally and the toxic seeds are removed."
    }
  ],
  "JO": [
    {
      "category": "history",
      "text": "Carved into rose-red sandstone cliffs by the Nabataeans over 2,000 years ago, the ancient caravan city of Petra hid a clever network of dams and water conduits."
    },
    {
      "category": "geography",
      "text": "Jordan shares the hypersaline Dead Sea with Israel and the West Bank; its water is nearly ten times saltier than the ocean, making swimmers float effortlessly."
    },
    {
      "category": "nature",
      "text": "Wadi Rum's crimson sand dunes and towering granite and sandstone monoliths look so alien that filmmakers routinely use the desert valley to double for Mars in movies like The Martian."
    },
    {
      "category": "history",
      "text": "The 6th-century mosaic floor of St. George's Church in Madaba preserves the oldest surviving cartographic map of the Holy Land, originally built from roughly two million colored stone tiles."
    },
    {
      "category": "geography",
      "text": "Jordan has only about 26 kilometers of sea coastline, wedged at the northern tip of the Gulf of Aqaba where the Red Sea meets vibrant coral reefs."
    },
    {
      "category": "records",
      "text": "At the Neolithic site of Ain Ghazal near Amman, archaeologists uncovered lime-plaster human statues dating back around 9,000 years—among the oldest large-scale human sculptures ever found."
    },
    {
      "category": "culture",
      "text": "Jordan's national dish, mansaf, features slow-cooked lamb served over rice and flatbread with a tangy sauce made from jameed—sun-dried, fermented yogurt traditionally eaten from a shared platter."
    },
    {
      "category": "science",
      "text": "Near Amman stands SESAME, the Middle East's first synchrotron light source, where scientists from rival nations including Jordan, Israel, Iran, and Egypt collaborate on physics and biology research."
    },
    {
      "category": "quirky",
      "text": "In 1965, Jordan and Saudi Arabia peacefully swapped desert land, giving Jordan 18 extra kilometers of Red Sea coastline to expand its only seaport at Aqaba."
    },
    {
      "category": "history",
      "text": "The remarkably preserved Roman city of Jerash still features a rare oval colonnaded plaza, three ancient theaters, and chariot ruts worn into its paved stone streets."
    }
  ],
  "JP": [
    {
      "category": "geography",
      "text": "Japan is an archipelago of more than 14,000 islands after a 2023 government digital recount more than doubled the long-standing official count of 6,852."
    },
    {
      "category": "records",
      "text": "Founded in 705 CE in Yamanashi Prefecture, the hot-spring inn Nishiyama Onsen Keiunkan has been operated by over 50 generations and is recognized as the world's oldest hotel."
    },
    {
      "category": "science",
      "text": "Opened in 1964 ahead of the Tokyo Olympics, the Tokaido Shinkansen was the world's first dedicated high-speed rail line, launching the modern era of bullet trains."
    },
    {
      "category": "history",
      "text": "Written in the early 11th century by court noblewoman Murasaki Shikibu—with chapters circulating by 1008—The Tale of Genji is widely regarded as the world's first full-length novel."
    },
    {
      "category": "nature",
      "text": "Japanese macaques—nicknamed snow monkeys—are the northernmost-living non-human primates on Earth, ranging north to Aomori, while troops in Nagano's Jigokudani Monkey Park famously soak in hot springs."
    },
    {
      "category": "culture",
      "text": "The traditional Japanese art of kintsugi repairs broken pottery with lacquer dusted in powdered gold, celebrating cracks as part of an object's history rather than hiding them."
    },
    {
      "category": "quirky",
      "text": "Japan has millions of vending machines dispensing everything from hot ramen and fresh umbrellas to dashi soup stock, averaging roughly one machine for every 30 to 40 residents."
    },
    {
      "category": "geography",
      "text": "Japan sits atop four colliding tectonic plates along the Pacific Ring of Fire, giving it over 100 active volcanoes—including iconic Mount Fuji—and thousands of natural hot springs."
    },
    {
      "category": "science",
      "text": "In 2010, Japan's Hayabusa spacecraft became the first mission in history to land on an asteroid and return samples of asteroid dust safely to Earth."
    },
    {
      "category": "culture",
      "text": "Every spring, millions follow the sakura-zensen—the cherry blossom front predicted by private weather agencies—tracking pink blossoms as they sweep northward from Okinawa to Hokkaido."
    }
  ],
  "KE": [
    {
      "category": "science",
      "text": "In 2007, Kenya pioneered M-Pesa, a mobile-phone money-transfer network that transformed everyday banking across Africa years before smartphone payment apps went mainstream globally."
    },
    {
      "category": "geography",
      "text": "Nairobi is the only national capital in the world bordered directly by a wild safari national park, where free-roaming lions, rhinos, and giraffes graze beside city skyscrapers."
    },
    {
      "category": "nature",
      "text": "Each year, over a million wildebeest, zebras, and gazelles surge across the Mara River into Kenya's Maasai Mara during the Great Migration, one of Earth's grandest wildlife spectacles."
    },
    {
      "category": "science",
      "text": "Kenya's Lake Turkana basin has yielded landmark human-evolution fossils, including \"Turkana Boy,\" a remarkably complete 1.5-million-year-old Homo erectus skeleton unearthed in 1984."
    },
    {
      "category": "records",
      "text": "Kenya's high-altitude Rift Valley—especially the training town of Iten, dubbed the \"Home of Champions\"—has produced an extraordinary share of history's fastest distance runners."
    },
    {
      "category": "science",
      "text": "Tapping volcanic heat beneath the Great Rift Valley at sites like Olkaria, Kenya generates more geothermal electricity than any other African nation, ranking among global leaders."
    },
    {
      "category": "geography",
      "text": "Mount Kenya, Africa's second-highest peak at 5,199 meters, rises almost directly on the Equator yet still bears shrinking high-altitude glaciers and inspired the country's name."
    },
    {
      "category": "history",
      "text": "Lamu Old Town on Kenya's coast is East Africa's oldest surviving Swahili settlement, where virtually car-free coral-stone alleys have been navigated on foot and by donkey for centuries."
    },
    {
      "category": "culture",
      "text": "Kenyan environmentalist Wangari Maathai became the first African woman to win the Nobel Peace Prize in 2004 after founding the Green Belt Movement, planting tens of millions of trees."
    },
    {
      "category": "quirky",
      "text": "In 2017, Kenya enacted one of the world's strictest bans on single-use plastic bags, introducing steep fines or potential prison sentences for selling or even carrying them."
    }
  ],
  "KG": [
    {
      "category": "geography",
      "text": "More than 90 percent of Kyrgyzstan is covered by mountains, with the towering Tian Shan and Pamir ranges giving the nation an average elevation of about 2,750 meters."
    },
    {
      "category": "records",
      "text": "At 1,607 meters above sea level, Issyk-Kul is the world's second-largest alpine lake, yet its depth and slight salinity keep it from ever freezing over in winter."
    },
    {
      "category": "culture",
      "text": "The Epic of Manas, traditionally recited from memory by bards called manaschi, is roughly 500,000 lines long—about twenty times longer than Homer's Iliad and Odyssey combined."
    },
    {
      "category": "quirky",
      "text": "The circular emblem at the center of Kyrgyzstan's national flag depicts a tunduk—the wooden crown of a traditional felt yurt—surrounded by 40 sun rays symbolizing the country's 40 historic tribes."
    },
    {
      "category": "nature",
      "text": "Arslanbob in southern Kyrgyzstan holds the world's largest natural walnut forest, a sprawling mountain woodland whose wild walnut trees have supplied traders since the days of the Silk Road."
    },
    {
      "category": "culture",
      "text": "Kyrgyzstan's traditional equestrian sport, kok-boru, is a thrilling full-contact game in which teams of horseback riders wrestle to drop a heavy goat carcass—or modern dummy—into the opposing goal."
    },
    {
      "category": "geography",
      "text": "Kyrgyzstan contains some of the world's most complex borders, including several tiny Uzbek and Tajik enclaves—such as Sokh and Vorukh—completely surrounded by Kyrgyz territory in the Fergana Valley."
    },
    {
      "category": "history",
      "text": "High in the Tian Shan mountains stands Tash Rabat, a remarkably intact 15th-century stone caravanserai that once sheltered Silk Road merchants and their pack animals from blizzards and bandits."
    },
    {
      "category": "nature",
      "text": "Kyrgyzstan's craggy alpine peaks are one of the most important remaining habitats for the elusive snow leopard, which serves as the official symbol of its capital, Bishkek."
    },
    {
      "category": "science",
      "text": "Lake Merzbacher in eastern Kyrgyzstan's Inylchek Glacier is a glacial phenomenon that dramatically drains itself almost every summer through ice tunnels, releasing massive torrents down the valley."
    }
  ],
  "KH": [
    {
      "category": "records",
      "text": "Covering more than 160 hectares, Angkor Wat is the world's largest religious monument, originally built in the 12th century as a Hindu temple before becoming Buddhist."
    },
    {
      "category": "quirky",
      "text": "Cambodia's national flag is one of the very few in the world to feature an actual building, displaying the silhouette of Angkor Wat's iconic towers at its center."
    },
    {
      "category": "geography",
      "text": "Every monsoon season, the Tonlé Sap River reverses direction, pushing Mekong floodwaters back into Tonlé Sap Lake and expanding Southeast Asia's largest freshwater lake severalfold."
    },
    {
      "category": "science",
      "text": "Airborne lidar laser surveys beneath Cambodia's dense jungle canopy revealed vast hidden urban grids and sophisticated hydraulic canal networks surrounding Angkor's temples."
    },
    {
      "category": "records",
      "text": "The Khmer alphabet, used to write Cambodia's official language, holds the Guinness World Record as the world's longest alphabet, totaling 74 letters."
    },
    {
      "category": "history",
      "text": "Between the 9th and 15th centuries, the Khmer Empire dominated much of mainland Southeast Asia and built Angkor into one of the pre-industrial world's largest cities."
    },
    {
      "category": "culture",
      "text": "Traditional Khmer Apsara dance, inspired by celestial carvings on Angkor's stone walls, is celebrated for its hypnotic slowness and intricate, hyper-flexible hand gestures."
    },
    {
      "category": "nature",
      "text": "A stretch of the Mekong River in northeastern Cambodia is the last refuge of the river's critically endangered freshwater population of snub-nosed Irrawaddy dolphins."
    },
    {
      "category": "quirky",
      "text": "Cambodia runs a dual-currency economy where US dollars circulate alongside the riel, so ATMs commonly dispense US bills while small change is handed back in riel."
    },
    {
      "category": "culture",
      "text": "Kampot pepper, grown in coastal Cambodian soil, holds Protected Geographical Indication status and is prized by chefs worldwide for its floral, eucalyptus-like aroma."
    }
  ],
  "KI": [
    {
      "category": "records",
      "text": "Straddling both the Equator and the 180th meridian, Kiribati is the only country whose core territory spans all four hemispheres at once without relying on distant overseas territories."
    },
    {
      "category": "records",
      "text": "Kiribati's Line Islands sit in UTC+14, the world's earliest time zone, making Kiritimati one of the first inhabited places on Earth to welcome each New Year."
    },
    {
      "category": "geography",
      "text": "Though Kiribati's 33 atolls and reef islands total only about 811 square kilometers of land, they span roughly 3.5 million square kilometers of the central Pacific Ocean."
    },
    {
      "category": "geography",
      "text": "Kiritimati—also called Christmas Island—is the world's largest coral atoll by land area, covering more than 380 square kilometers across nearly half of Kiribati's landmass."
    },
    {
      "category": "quirky",
      "text": "The country's name, Kiribati, is pronounced \"Kee-ree-bahss\" because the Gilbertese alphabet adapts the English name \"Gilberts\" phonetically, pronouncing the letters \"ti\" like an \"s.\""
    },
    {
      "category": "quirky",
      "text": "Kiritimati Island features settlements and place names including London, Paris, Poland, and Banana, a quirky legacy of colonial planters, visiting engineers, and wartime personnel."
    },
    {
      "category": "nature",
      "text": "Kiribati's Phoenix Islands Protected Area, a UNESCO World Heritage site, encompasses 408,250 square kilometers of remote coral atolls, underwater seamounts, and vital seabird breeding grounds."
    },
    {
      "category": "history",
      "text": "In November 1943, the fierce 76-hour Battle of Tarawa became one of the Pacific War's bloodiest amphibious assaults, leaving rusted bunkers and artillery pieces still visible along Betio's shore."
    },
    {
      "category": "science",
      "text": "Because most of Kiribati's coral atolls rise less than two meters above sea level, the nation sits at the front lines of climate science and sea-level adaptation research."
    },
    {
      "category": "culture",
      "text": "Village life in Kiribati revolves around the maneaba, a grand thatched meeting house traditionally lashed with coconut-fiber cord where each clan holds an inherited seating place."
    }
  ],
  "KM": [
    {
      "category": "geography",
      "text": "Comoros is the southernmost member state of the Arab League and the only Arab League country located entirely in the Southern Hemisphere."
    },
    {
      "category": "nature",
      "text": "Mount Karthala on Grande Comore is an active shield volcano crowned by one of the world's largest active calderas, measuring roughly three by four kilometers across."
    },
    {
      "category": "science",
      "text": "The deep volcanic waters off Comoros are a stronghold of the coelacanth, an ancient lobe-finned \"living fossil\" fish once believed extinct for 66 million years."
    },
    {
      "category": "records",
      "text": "Comoros is the world's leading producer of ylang-ylang essential oil, distilled from fragrant yellow blossoms used in luxury perfumes such as Chanel No. 5."
    },
    {
      "category": "history",
      "text": "Medieval Arab sailors navigating Indian Ocean monsoon routes gave the archipelago its name from \"Juzur al-Qamar,\" meaning \"Islands of the Moon.\""
    },
    {
      "category": "quirky",
      "text": "Since gaining independence from France in 1975, Comoros has experienced more than 20 coups and attempted coups, earning a reputation for turbulent island politics."
    },
    {
      "category": "quirky",
      "text": "The Comorian flag displays four stripes and four stars for the archipelago's four main islands—including Mayotte, which voted to remain part of France."
    },
    {
      "category": "culture",
      "text": "On Grande Comore, the Anda (Grand Marriage) is an elaborate, multi-day wedding celebration that grants men elevated community status and the right to wear ceremonial attire."
    },
    {
      "category": "nature",
      "text": "Comoros is the sole wild home of Livingstone's fruit bat, a critically endangered giant flying fox whose wingspan can reach 1.4 meters."
    },
    {
      "category": "culture",
      "text": "Most Comorians speak Shikomori, a Bantu language closely related to Swahili and enriched with Arabic loanwords; it serves as an official language alongside French and Arabic."
    }
  ],
  "KN": [
    {
      "category": "records",
      "text": "Covering roughly 261 square kilometers, Saint Kitts and Nevis is the smallest sovereign state in the Western Hemisphere by both land area and population."
    },
    {
      "category": "history",
      "text": "Settled by English colonists in 1624, Saint Kitts became the first permanent British colony in the Caribbean, earning the historic nickname 'Mother Colony of the West Indies.'"
    },
    {
      "category": "history",
      "text": "U.S. Founding Father Alexander Hamilton was born on Nevis in the 1750s, and a reconstructed stone house on the site of his childhood home now operates as a museum in Charlestown."
    },
    {
      "category": "history",
      "text": "Perched dramatically on a steep volcanic cliff, Brimstone Hill Fortress on Saint Kitts is a UNESCO World Heritage site so formidable it was dubbed the 'Gibraltar of the West Indies.'"
    },
    {
      "category": "geography",
      "text": "Saint Kitts and Nevis are separated by a shallow three-kilometer channel called The Narrows, where swimmers compete annually in the Nevis to Saint Kitts Cross Channel Swim."
    },
    {
      "category": "nature",
      "text": "Thousands of wild African vervet monkeys roam Saint Kitts and Nevis—descendants of pets brought by 17th-century French colonists—often spotted darting across roads and rainforest trails."
    },
    {
      "category": "culture",
      "text": "Built in 1912 to haul sugarcane, the narrow-gauge Saint Kitts Scenic Railway now carries sightseers around the island on open-air double-decker cars, preserving one of the Caribbean's last island railways."
    },
    {
      "category": "records",
      "text": "Saint Kitts and Nevis launched the world's first modern Citizenship by Investment program in 1984, offering citizenship to foreign applicants through qualifying economic or real estate contributions."
    },
    {
      "category": "geography",
      "text": "Nevis derives its name from Spanish explorers' 'Nuestra Señora de las Nieves' ('Our Lady of the Snows'), inspired by the white clouds perpetually crowning Nevis Peak."
    },
    {
      "category": "quirky",
      "text": "Under the nation's 1983 constitution, Nevis holds the rare legal right to secede from Saint Kitts with a two-thirds referendum majority—an independence vote that narrowly fell short in 1998."
    }
  ],
  "KP": [
    {
      "category": "geography",
      "text": "Mount Paektu, an active stratovolcano on the Chinese border, cradles the deep volcanic caldera of Heaven Lake and is the Korean Peninsula's highest peak."
    },
    {
      "category": "geography",
      "text": "Mountains cover roughly 80 percent of North Korea, while a narrow 17-kilometer northeastern strip along the Tumen River gives it a short land border with Russia."
    },
    {
      "category": "nature",
      "text": "The 4-kilometer-wide Korean Demilitarized Zone, largely closed to civilian settlement since 1953 aside from two border villages, has inadvertently become a sanctuary for red-crowned cranes and Asiatic black bears."
    },
    {
      "category": "history",
      "text": "The Korean War halted in 1953 with an armistice rather than a formal peace treaty, leaving North and South Korea technically still in a state of war."
    },
    {
      "category": "history",
      "text": "North Korea's historic city of Kaesong served as the capital of the Goryeo Dynasty (918–1392), the medieval kingdom from which the English name \"Korea\" derives."
    },
    {
      "category": "records",
      "text": "Pyongyang's 105-story, 330-meter pyramid-shaped Ryugyong Hotel—begun in 1987 and never opened to guests—held the record as the world's tallest unoccupied building until China's Goldin Finance 117 surpassed it."
    },
    {
      "category": "science",
      "text": "Excavated more than 100 meters underground so its marble stations can double as blast shelters, the Pyongyang Metro ranks among Earth's deepest subway systems."
    },
    {
      "category": "culture",
      "text": "North Korea's Mass Games synchronize tens of thousands of gymnasts with card-flipping stadium crowds to create enormous animated mosaics."
    },
    {
      "category": "culture",
      "text": "Both Koreas write with the 15th-century Hangul alphabet, yet decades of division have led North Korea to replace many foreign loanwords with native Korean terms."
    },
    {
      "category": "quirky",
      "text": "From 2015 to 2018, North Korea observed \"Pyongyang Time\" (UTC+8:30), thirty minutes behind South Korea, before syncing its clocks back to UTC+9:00."
    }
  ],
  "KR": [
    {
      "category": "culture",
      "text": "The Korean alphabet, Hangul, was scientifically designed in the 1440s under King Sejong the Great so that consonant letter shapes mirror the positions of the tongue and mouth."
    },
    {
      "category": "history",
      "text": "In 1377, Korea printed the Jikji, the world's oldest surviving book made with movable metal type—78 years before Johannes Gutenberg completed his famous 1455 Bible in Europe."
    },
    {
      "category": "nature",
      "text": "The four-kilometer-wide Korean Demilitarized Zone bisecting the peninsula has inadvertently become an untouched wildlife sanctuary for endangered cranes and Asiatic black bears."
    },
    {
      "category": "geography",
      "text": "South Korea's southern island of Jeju is crowned by Hallasan, a dormant shield volcano rising 1,947 meters and surrounded by an extensive network of UNESCO-listed lava tubes."
    },
    {
      "category": "quirky",
      "text": "In South Korea's traditional age system, babies started at age one and everyone aged a year on January 1, until a 2023 law standardized international age for official use."
    },
    {
      "category": "science",
      "text": "Built in the 7th century in Gyeongju, Cheomseongdae is East Asia's oldest surviving astronomical observatory, erected as a bottle-shaped granite tower during the Silla Kingdom."
    },
    {
      "category": "culture",
      "text": "On Jeju Island, communities of haenyeo—predominantly older women free-divers—harvest abalone and sea urchins underwater without oxygen tanks, a UNESCO-recognized cultural tradition."
    },
    {
      "category": "records",
      "text": "South Korea leads the world in industrial automation, operating roughly 1,000 robots per 10,000 manufacturing workers—the highest robot density of any nation."
    },
    {
      "category": "quirky",
      "text": "South Korea observes Black Day on April 14, when single people who received no gifts on Valentine's Day or White Day gather to eat black bean sauce noodles called jajangmyeon."
    },
    {
      "category": "history",
      "text": "During the 16th-century Imjin War, Admiral Yi Sun-sin deployed geobukseon, or \"turtle ships\"—low-profile Korean warships topped with spiked roofs to repel enemy boarding parties."
    }
  ],
  "KW": [
    {
      "category": "records",
      "text": "The Kuwaiti dinar (KWD) has long been the highest-valued circulating currency unit in the world, with a single dinar typically worth more than three US dollars."
    },
    {
      "category": "geography",
      "text": "Kuwait has no permanent rivers or natural freshwater lakes, making it one of the most arid countries on Earth and heavily reliant on seawater desalination."
    },
    {
      "category": "records",
      "text": "In July 2016, Mitribah in northern Kuwait hit 53.9°C (129.0°F), verified by the World Meteorological Organization as the highest temperature ever reliably recorded in Asia."
    },
    {
      "category": "science",
      "text": "Standing 187 meters tall on the Persian Gulf coast, the iconic Kuwait Towers blend modernist architecture with utility: their blue-tiled spheres house both a rotating restaurant and massive water reservoirs."
    },
    {
      "category": "history",
      "text": "Before oil was discovered in 1938, Kuwait prospered through pearl diving and wooden dhow shipbuilding, trading across the Indian Ocean with India and East Africa."
    },
    {
      "category": "history",
      "text": "Off Kuwait's coast lies Failaka Island, where ancient Dilmun settlements and a fortress built by Alexander the Great's successors left behind Greek inscriptions and Bronze Age seals."
    },
    {
      "category": "culture",
      "text": "Traditional Kuwaiti social and political life revolves around the diwaniya—evening reception halls hosted by families where neighbors, scholars, and politicians gather over cardamom coffee to debate current affairs."
    },
    {
      "category": "geography",
      "text": "Kuwait sits atop the Greater Burgan oil field, the world's largest sandstone oil reservoir and the second-largest conventional oil field ever discovered after Saudi Arabia's Ghawar."
    },
    {
      "category": "nature",
      "text": "Every spring and autumn, tens of thousands of migratory birds spanning over 250 species stop at Kuwait's Jahra Pools Reserve—a desert wetland sustained in part by treated wastewater."
    },
    {
      "category": "quirky",
      "text": "At the 1982 FIFA World Cup, Kuwait's football federation president famously walked onto the pitch over a crowd whistle and persuaded the referee to disallow a French goal."
    }
  ],
  "KZ": [
    {
      "category": "records",
      "text": "Covering over 2.7 million square kilometers, Kazakhstan is the world's largest landlocked country—larger than all of Western Europe combined."
    },
    {
      "category": "science",
      "text": "Baikonur Cosmodrome in southern Kazakhstan is the world's oldest and largest operational spaceport, from which both Sputnik 1 in 1957 and Yuri Gagarin in 1961 launched into space."
    },
    {
      "category": "nature",
      "text": "Genetic studies show that the wild apple tree Malus sieversii, native to Kazakhstan's Tian Shan mountains, is the primary ancestor of nearly all modern domesticated apples worldwide."
    },
    {
      "category": "history",
      "text": "Northern Kazakhstan's 5,500-year-old Botai culture reveals some of the earliest intensive horse herding—now linked by DNA to Przewalski's horses rather than modern domestic breeds."
    },
    {
      "category": "geography",
      "text": "Lake Balkhash in southeastern Kazakhstan is a geological rarity: its western half is fresh water fed by the Ili River, while its eastern half is salty."
    },
    {
      "category": "quirky",
      "text": "Kazakhstan's capital has been renamed multiple times in recent decades—from Akmola to Astana in 1998, to Nur-Sultan in 2019, and back to Astana again in 2022."
    },
    {
      "category": "geography",
      "text": "Stretching west of the Ural River into Europe while lying mostly in Central Asia, Kazakhstan is a transcontinental nation spanning two continents."
    },
    {
      "category": "nature",
      "text": "High in the Tian Shan mountains, Lake Kaindy hides a surreal sunken forest of dead spruce trunks rising from turquoise water after a 1911 earthquake formed a natural dam."
    },
    {
      "category": "culture",
      "text": "Traditional Kazakh nomads have hunted with trained golden eagles on horseback for centuries, a skill still celebrated at annual eagle-hunting festivals across the steppe."
    },
    {
      "category": "records",
      "text": "Kazakhstan is the world's largest producer of uranium, supplying roughly 40 percent of the global mined supply used to fuel nuclear power plants."
    }
  ],
  "LA": [
    {
      "category": "geography",
      "text": "Laos is the only landlocked country in Southeast Asia, with the mighty Mekong River winding along much of its western border with Thailand."
    },
    {
      "category": "history",
      "text": "From the 14th to 18th centuries, Laos was known as Lan Xang—the Land of a Million Elephants—and stood as one of mainland Southeast Asia's largest kingdoms."
    },
    {
      "category": "history",
      "text": "Across the Xiangkhouang Plateau, the Plain of Jars holds thousands of giant carved stone vessels linked to Iron Age burial rituals more than 2,000 years ago."
    },
    {
      "category": "records",
      "text": "Southern Laos is home to Khone Phapheng Falls on the Mekong River, the widest waterfall system on Earth, spanning more than 10 kilometers across braided channels and rocky islets."
    },
    {
      "category": "nature",
      "text": "The elusive saola—a forest-dwelling bovine nicknamed the Asian unicorn—was completely unknown to modern science until 1992 in the Annamite Mountains along the Laos–Vietnam border."
    },
    {
      "category": "culture",
      "text": "Laos consumes more glutinous rice per capita than any other nation, and many Lao people proudly refer to themselves as luk khao niao—children of sticky rice."
    },
    {
      "category": "geography",
      "text": "In central Laos, the Hin Boun River flows straight through Kong Lor Cave, a 7.5-kilometer-long limestone tunnel that boats navigate entirely underground through chambers up to 90 meters high."
    },
    {
      "category": "science",
      "text": "Nicknamed the Battery of Southeast Asia, mountainous Laos harnesses its fast-flowing Mekong tributaries to generate most of its electricity from hydropower, exporting surplus power to neighboring countries."
    },
    {
      "category": "quirky",
      "text": "Every spring before the monsoon, Lao communities celebrate Boun Bang Fai by launching giant homemade bamboo rockets—some packed with kilograms of gunpowder—into the sky to summon the rains."
    },
    {
      "category": "culture",
      "text": "At dawn in the UNESCO-listed city of Luang Prabang, hundreds of saffron-robed Buddhist monks walk barefoot in silent single file to receive daily alms of sticky rice from residents."
    }
  ],
  "LB": [
    {
      "category": "history",
      "text": "Continuously inhabited for over 7,000 years, the ancient port of Byblos gave its Greek name to the word Bible because it was a major hub for the papyrus trade."
    },
    {
      "category": "history",
      "text": "Around 1050 BCE, the seafaring Phoenicians of present-day Lebanon developed a 22-letter consonantal alphabet (abjad) that became the ancestor of the Greek, Latin, Arabic, and Hebrew scripts."
    },
    {
      "category": "quirky",
      "text": "Lebanon's national flag features a bold green Lebanon cedar (Cedrus libani) at its center—one of the very few national flags in the world depicting a specific tree species."
    },
    {
      "category": "records",
      "text": "The Roman ruins of Baalbek rest on three limestone blocks called the Trilithon, each weighing roughly 800 metric tons—among the heaviest building stones ever moved in antiquity."
    },
    {
      "category": "geography",
      "text": "Unlike most Middle Eastern countries, Lebanon has no desert; its snowy Mount Lebanon peaks sit so close to the Mediterranean that you can ski and swim on the same spring day."
    },
    {
      "category": "nature",
      "text": "The Kadisha Valley and the Forest of the Cedars of God preserve ancient groves of Lebanon cedars—some trees over 1,000 years old—whose timber once built Phoenician ships and ancient temples."
    },
    {
      "category": "culture",
      "text": "Lebanon's global diaspora far outnumbers its domestic population, with millions of people of Lebanese descent living across Brazil, Argentina, the United States, Canada, Australia, and West Africa."
    },
    {
      "category": "science",
      "text": "In the early 1960s, university students in Beirut founded the Lebanese Rocket Society, designing and launching a series of solid-fuel sounding rockets that reached heights over 140 kilometers."
    },
    {
      "category": "culture",
      "text": "Lebanese poet and philosopher Kahlil Gibran's 1923 book The Prophet has been translated into more than 100 languages and remains one of the best-selling books of poetry in history."
    },
    {
      "category": "geography",
      "text": "Carved by an underground river north of Beirut, Jeita Grotto consists of two interconnected karst limestone caves housing one of the world's largest known stalactites, measuring over eight meters long."
    }
  ],
  "LC": [
    {
      "category": "records",
      "text": "Saint Lucia has produced two Nobel Prize laureates—economist Sir Arthur Lewis (1979) and poet Derek Walcott (1992)—giving it one of the highest numbers of Nobel winners per capita on Earth."
    },
    {
      "category": "quirky",
      "text": "Saint Lucia is the only sovereign nation named after a historical woman—Saint Lucy of Syracuse—whose December 13 feast day the island celebrates as its National Day."
    },
    {
      "category": "nature",
      "text": "The Pitons—Gros Piton and Petit Piton—are twin volcanic plugs soaring over 740 meters straight from the Caribbean Sea, earning UNESCO World Heritage status and gracing Saint Lucia's flag."
    },
    {
      "category": "geography",
      "text": "Near the town of Soufrière, Sulphur Springs is famously billed as the 'world's only drive-in volcano,' where a paved road leads visitors directly into a steaming volcanic caldera."
    },
    {
      "category": "history",
      "text": "So fiercely contested for its strategic harbors, Saint Lucia changed hands between Britain and France 14 times over two centuries, earning the dramatic nickname 'Helen of the West Indies.'"
    },
    {
      "category": "nature",
      "text": "The endemic Saint Lucia amazon parrot, locally called the jacquot, rebounded from fewer than 100 wild birds in the 1970s to become a celebrated Caribbean conservation success story."
    },
    {
      "category": "culture",
      "text": "Although English is Saint Lucia's official language, most residents also speak Kwéyòl, a French-based Antillean Creole celebrated each October during Jounen Kwéyòl with traditional food and music."
    },
    {
      "category": "culture",
      "text": "Saint Lucia's historic La Rose and La Marguerite flower festivals stage friendly theatrical rivalries between two island societies, complete with mock royalty, folk songs, and floral parades."
    },
    {
      "category": "records",
      "text": "Tiny Maria Major islet off Saint Lucia's southern coast is the sole remaining habitat of the Saint Lucia racer, widely recognized as the rarest snake on Earth."
    },
    {
      "category": "history",
      "text": "Once a separate islet where British Admiral George Rodney monitored French warships in 1782, Pigeon Island was permanently joined to mainland Saint Lucia by a man-made causeway in 1972."
    }
  ],
  "LI": [
    {
      "category": "geography",
      "text": "Liechtenstein is one of only two doubly landlocked countries on Earth—alongside Uzbekistan—meaning you must cross at least two international borders to reach an open ocean."
    },
    {
      "category": "geography",
      "text": "Liechtenstein is the only country located entirely within the Alps, bordered on the west by the Rhine River and rising above 2,500 meters in the east."
    },
    {
      "category": "records",
      "text": "Liechtenstein holds the most Winter Olympic medals per capita of any country, led by Alpine skiing siblings Hanni and Andreas Wenzel, who won multiple medals in 1980."
    },
    {
      "category": "science",
      "text": "Tiny Liechtenstein is a surprise hub of precision engineering and dental science, with Schaan-based Ivoclar manufacturing millions of ceramic teeth and prosthetics used worldwide."
    },
    {
      "category": "quirky",
      "text": "At the 1936 Berlin Olympics, Liechtenstein realized its red-and-blue flag was identical to Haiti's, prompting the principality to add a golden princely crown the following year."
    },
    {
      "category": "quirky",
      "text": "In 2011, Liechtenstein briefly went up for rent on Airbnb at $70,000 per night, offering guests a symbolic key to the country and custom street signs."
    },
    {
      "category": "history",
      "text": "Liechtenstein abolished its army in 1868 after its last deployment of 80 soldiers saw zero combat, making it one of the few sovereign nations with no military."
    },
    {
      "category": "history",
      "text": "The country takes its name from the Austrian House of Liechtenstein, which bought the tiny territories of Schellenberg and Vaduz in 1699 and 1712 to gain an imperial seat."
    },
    {
      "category": "culture",
      "text": "Every August 15 on National Day, the Prince of Liechtenstein invites the entire country to a free garden party and drinks reception on the lawn of Vaduz Castle."
    },
    {
      "category": "nature",
      "text": "Despite spanning just 160 square kilometers, Liechtenstein harbors over 1,600 plant species—including nearly 50 wild orchids—across habitats ranging from Rhine meadows to high Alpine peaks."
    }
  ],
  "LK": [
    {
      "category": "records",
      "text": "In 1960, Sri Lanka (then Ceylon) elected Sirimavo Bandaranaike, who became the world's first female prime minister—an office she went on to hold three separate times."
    },
    {
      "category": "geography",
      "text": "A 48-kilometer chain of limestone shoals called Adam's Bridge stretches between Sri Lanka and India and was reportedly passable on foot until a 1480 cyclone deepened the channel."
    },
    {
      "category": "history",
      "text": "Rising 180 meters above the central jungle, the 5th-century fortress of Sigiriya was built atop a sheer granite monolith by King Kashyapa with frescoes and terraced water gardens."
    },
    {
      "category": "records",
      "text": "Planted in 288 BCE in Anuradhapura, the Jaya Sri Maha Bodhi is the world's oldest continuously documented human-planted tree, grown from a cutting of the Buddha's Bodhi tree."
    },
    {
      "category": "nature",
      "text": "Sri Lanka is a premier hotspot for blue whales, as the continental shelf plunges steeply off the southern coast, allowing these ocean giants to feed unusually close to shore."
    },
    {
      "category": "nature",
      "text": "Every dry season, hundreds of Asian elephants congregate along the receding shores of Minneriya Tank in \"The Gathering,\" one of Asia's largest wild elephant assemblies."
    },
    {
      "category": "quirky",
      "text": "Sri Lanka's legislative capital, Sri Jayawardenepura Kotte, has one of the world's longest capital names, while neighboring Colombo serves as the executive and commercial hub."
    },
    {
      "category": "culture",
      "text": "Known globally as Ceylon tea, Sri Lanka's signature export only boomed in the 1870s after a devastating leaf-rust fungus wiped out the island's flourishing coffee plantations."
    },
    {
      "category": "science",
      "text": "Ancient Sri Lankan engineers built vast interconnected reservoirs called wewas and stone sluices over 2,000 years ago, pioneering hydraulic irrigation systems still used today."
    },
    {
      "category": "quirky",
      "text": "Sri Lanka's national flag depicts a sword-wielding golden lion framed by four bo leaves symbolizing the Buddhist virtues of kindness, compassion, joy, and equanimity."
    }
  ],
  "LR": [
    {
      "category": "history",
      "text": "Founded in 1822 by freed African American settlers via the American Colonization Society—and later joined by Barbadian emigrants in 1865—Liberia declared independence in 1847 as Africa's oldest modern republic."
    },
    {
      "category": "quirky",
      "text": "Alongside the United States and Myanmar, Liberia is one of the last three nations that had not officially made the metric system mandatory, though it began transitioning to metric standards in 2018."
    },
    {
      "category": "history",
      "text": "Liberia's capital, Monrovia, is the only foreign capital city in the world named after a U.S. president, honoring James Monroe for supporting the settlement's founding."
    },
    {
      "category": "records",
      "text": "Liberia maintains one of the world's largest merchant shipping registries by tonnage, with thousands of international cargo vessels flying its flag under an open maritime registry."
    },
    {
      "category": "history",
      "text": "In 2006, Ellen Johnson Sirleaf made history in Liberia by becoming Africa's first elected female head of state, later sharing the 2011 Nobel Peace Prize."
    },
    {
      "category": "nature",
      "text": "Sapo National Park protects one of West Africa's largest remaining tracts of Upper Guinean lowland rainforest, sheltering endangered pygmy hippopotamuses and forest elephants."
    },
    {
      "category": "culture",
      "text": "The Vai people of northwestern Liberia developed an indigenous syllabic writing system in the 1830s, creating one of sub-Saharan Africa's few homegrown scripts still used today."
    },
    {
      "category": "geography",
      "text": "Monrovia ranks among the wettest capital cities on Earth, receiving more than 4,500 millimeters of rain annually, mostly during its intense May-to-October rainy season."
    },
    {
      "category": "culture",
      "text": "Football legend George Weah, the only African player to win FIFA World Player of the Year and the Ballon d'Or, later served as Liberia's president from 2018 to 2024."
    },
    {
      "category": "quirky",
      "text": "Liberia's national flag closely mirrors the U.S. Stars and Stripes, featuring eleven red-and-white stripes for the signers of its Declaration of Independence and a single white star."
    }
  ],
  "LS": [
    {
      "category": "records",
      "text": "Lesotho is the only independent nation on Earth whose entire territory lies above 1,000 meters in elevation, with its lowest point sitting at 1,400 meters."
    },
    {
      "category": "geography",
      "text": "Completely encircled by South Africa, Lesotho is the largest of only three independent enclaved countries in the world, alongside San Marino and Vatican City."
    },
    {
      "category": "culture",
      "text": "The distinctive conical straw hat called the mokorotlo is so central to Basotho identity that its silhouette appears at the center of Lesotho's national flag."
    },
    {
      "category": "nature",
      "text": "The Maluti Mountains receive enough winter snowfall to host Afriski, one of the very few commercial ski resorts on the African continent."
    },
    {
      "category": "science",
      "text": "Lesotho's Katse Dam, standing 185 meters tall, is one of Africa's highest dams and diverts mountain water through massive tunnels to supply South Africa's Gauteng province."
    },
    {
      "category": "history",
      "text": "Founded in the 1820s by King Moshoeshoe I, the Basotho kingdom defended itself from his flat-topped mountain fortress of Thaba Bosiu, which enemies never conquered by storm."
    },
    {
      "category": "nature",
      "text": "The rare spiral aloe (Aloe polyphylla), prized for its mathematical five-ranked leaf spirals, grows naturally only on the high-altitude slopes of Lesotho's Maluti Mountains."
    },
    {
      "category": "records",
      "text": "At 192 meters, Maletsunyane Falls near Semonkong boasts one of Africa's highest single-drop waterfalls and hosts the world's longest commercially operated abseil down its cliff face."
    },
    {
      "category": "culture",
      "text": "Traditional wool Basotho blankets serve as daily outerwear across Lesotho's chilly highlands, with iconic patterns like Victoria England commemorating historical ties and royal milestones."
    },
    {
      "category": "quirky",
      "text": "Just across the dramatic Sani Pass border into Lesotho sits Africa's highest pub, perched at 2,874 meters above sea level with views over the Drakensberg escarpment."
    }
  ],
  "LT": [
    {
      "category": "culture",
      "text": "Lithuanian is the most conservative living Indo-European language, retaining archaic grammatical forms, pitch accents, and vocabulary closely resembling ancient Sanskrit."
    },
    {
      "category": "culture",
      "text": "Basketball is practically a second religion in Lithuania; this nation of under three million has won four Olympic basketball bronze medals—including 3x3 in 2024—and multiple EuroBasket titles."
    },
    {
      "category": "history",
      "text": "In the late 14th century, the Grand Duchy of Lithuania was the largest state in Europe, stretching all the way from the Baltic Sea to the Black Sea."
    },
    {
      "category": "history",
      "text": "Lithuania was Europe's last major pagan state, officially adopting Christianity in 1387—the year after Grand Duke Jogaila converted and married Queen Jadwiga of Poland."
    },
    {
      "category": "records",
      "text": "On March 11, 1990, Lithuania became the very first Soviet republic to declare the restoration of its independence from the USSR, accelerating the Soviet Union's collapse."
    },
    {
      "category": "geography",
      "text": "In 1989, France's National Geographic Institute calculated that the geographical center of Europe lies just north of Vilnius near the village of Purnuškės."
    },
    {
      "category": "nature",
      "text": "The Curonian Spit, a 98-kilometer-long sand dune peninsula shared with Russia, boasts some of Northern Europe's highest shifting sand dunes and is a UNESCO World Heritage Site."
    },
    {
      "category": "science",
      "text": "Lithuania is a global leader in laser technology, with local companies producing a major share of the world's ultrashort-pulse scientific lasers used in physics labs and medicine."
    },
    {
      "category": "quirky",
      "text": "Inside Vilnius lies Užupis, a bohemian neighborhood that declared itself an independent 'republic' on April Fools' Day 1997—complete with its own flag, currency, and whimsical constitution."
    },
    {
      "category": "quirky",
      "text": "Near Šiauliai stands the Hill of Crosses, a pilgrimage site covered with more than 100,000 crosses that locals repeatedly rebuilt even after Soviet bulldozers flattened it."
    }
  ],
  "LU": [
    {
      "category": "records",
      "text": "In 2020, Luxembourg became the first country in the world to make standard-class public transportation—buses, trams, and second-class trains—free for residents and visitors alike."
    },
    {
      "category": "quirky",
      "text": "Luxembourg is the world's only remaining sovereign Grand Duchy, headed ceremonially by a Grand Duke rather than a king, prince, or president."
    },
    {
      "category": "quirky",
      "text": "Every workday, over 200,000 commuters cross into Luxembourg from France, Belgium, and Germany—outnumbering the entire population of Luxembourg City itself."
    },
    {
      "category": "history",
      "text": "The 1985 Schengen Agreement—which eliminated border checks across most of Europe—was signed aboard a riverboat on the Moselle River near the tiny Luxembourgish wine village of Schengen."
    },
    {
      "category": "history",
      "text": "Beneath Luxembourg City lies a rock-hewn fortress tunnel network—including the Pétrusse and Bock Casemates—begun in 1644 that once stretched 23 kilometers, earning the city the nickname 'Gibraltar of the North.'"
    },
    {
      "category": "science",
      "text": "Luxembourg was the first European country to pass a dedicated space mining law in 2017, establishing legal ownership rights for private companies harvesting resources from asteroids."
    },
    {
      "category": "culture",
      "text": "Luxembourg operates in three official languages—Luxembourgish, French, and German—and residents routinely switch between all three in a single day across schools, media, and government."
    },
    {
      "category": "culture",
      "text": "Every Whit Tuesday, thousands of participants hop sideways through the medieval streets of Echternach in a centuries-old UNESCO-listed dancing procession honoring Saint Willibrord."
    },
    {
      "category": "geography",
      "text": "Luxembourg City is split dramatically across steep gorges carved by the Alzette and Pétrusse rivers, linked by more than 100 bridges and a public panoramic glass elevator."
    },
    {
      "category": "nature",
      "text": "The Mullerthal region in eastern Luxembourg is a UNESCO Global Geopark dubbed 'Little Switzerland' for its mossy sandstone rock formations, dense beech forests, and winding narrow canyons."
    }
  ],
  "LV": [
    {
      "category": "records",
      "text": "Latvia's Venta Rapid in Kuldīga is Europe's widest natural waterfall, stretching about 249 meters across even though it drops only around two meters."
    },
    {
      "category": "culture",
      "text": "Riga boasts one of the world's largest concentrations of Art Nouveau architecture, with roughly a third of the buildings in its historic center styled in the movement."
    },
    {
      "category": "culture",
      "text": "Every five years, Latvia holds its UNESCO-recognized Song and Dance Festival, where tens of thousands of singers perform together in a single massive open-air choir."
    },
    {
      "category": "history",
      "text": "Riga claims one of the earliest documented public Christmas trees, erected in the Town Hall Square in 1510 by the Brotherhood of Blackheads guild."
    },
    {
      "category": "history",
      "text": "Riga-born tailor Jacob Davis invented copper-riveted denim trousers and teamed up with Levi Strauss in 1873 to patent the world's first blue jeans."
    },
    {
      "category": "science",
      "text": "Latvia's VEF factory in Riga began manufacturing the iconic Minox subminiature camera in the late 1930s, turning Walter Zapp's pocket-sized invention into a legendary Cold War spy tool."
    },
    {
      "category": "nature",
      "text": "More than half of Latvia is covered in forests, making it one of Europe's greenest nations and a prime refuge for wild lynxes, wolves, and black storks."
    },
    {
      "category": "geography",
      "text": "Latvia's Baltic coastline stretches nearly 500 kilometers of mostly uninterrupted white-sand beaches, bordered by coastal pine forests and windswept dunes rather than rocky cliffs."
    },
    {
      "category": "quirky",
      "text": "Latvia's carmine-and-white flag revives one of the oldest documented banner designs in Europe, recorded in a 13th-century Baltic chronicle and resurrected by patriots in the late 1800s."
    },
    {
      "category": "quirky",
      "text": "Riga's sprawling Central Market operates inside five enormous pavilions built from the repurposed steel frames of two World War I German Zeppelin hangars, forming one of Europe's largest markets."
    }
  ],
  "LY": [
    {
      "category": "geography",
      "text": "Roughly 90 percent of Libya's vast territory is covered by the Sahara Desert, making it one of the most arid and sparsely populated countries on Earth."
    },
    {
      "category": "history",
      "text": "Leptis Magna, on Libya's Mediterranean coast, preserves some of the best-intact Roman ruins anywhere in the world, having been the prosperous birthplace of Emperor Septimius Severus."
    },
    {
      "category": "science",
      "text": "Beneath Libya's desert lies the Nubian Sandstone Aquifer, tapped by the Great Man-Made River—the world's largest irrigation pipeline network, delivering fossil water to coastal cities."
    },
    {
      "category": "nature",
      "text": "The Ubari Oasis in southwestern Libya features striking salt lakes framed by towering golden sand dunes, including Umm al-Maa, whose name translates as \"Mother of Water.\""
    },
    {
      "category": "history",
      "text": "In ancient Greek geography, the name \"Libya\" originally referred not just to one country, but to the entire known African continent west of the Nile River."
    },
    {
      "category": "culture",
      "text": "Known as the \"Pearl of the Desert,\" the UNESCO-listed old town of Ghadames uses covered, whitewashed mud-brick alleys and rooftop walkways to keep residents cool in desert heat."
    },
    {
      "category": "records",
      "text": "Libya holds Africa's largest proven crude oil reserves, which transformed it in the 1960s from one of the world's poorest nations into a major energy exporter."
    },
    {
      "category": "nature",
      "text": "Deep in the Acacus Mountains, prehistoric rock paintings and engravings dating back up to 12,000 years depict giraffes, elephants, and cattle herders from when the Sahara was lush and green."
    },
    {
      "category": "quirky",
      "text": "From 1977 to 2011, Libya flew a plain, solid green rectangle as its national flag—standing for most of that period as the only active national flag in the world made of a single color with no symbols."
    },
    {
      "category": "geography",
      "text": "Stretching over 1,770 kilometers, Libya possesses the longest Mediterranean coastline of any African country, lined with ancient Phoenician, Greek, and Roman port cities."
    }
  ],
  "MA": [
    {
      "category": "records",
      "text": "Founded in 859 CE in Fez by Fatima al-Fihri, the University of al-Qarawiyyin is recognized by UNESCO and Guinness World Records as the oldest continuously operating university in the world."
    },
    {
      "category": "history",
      "text": "In 1777, Morocco became the first country to recognize the newly independent United States by opening its ports to American ships, later formalizing ties with a 1786 Treaty of Peace and Friendship."
    },
    {
      "category": "geography",
      "text": "At the Strait of Gibraltar, northern Morocco sits just about 14 kilometers from southern Spain, making it the closest point between the African and European continents."
    },
    {
      "category": "culture",
      "text": "Nestled in the Rif Mountains, the town of Chefchaouen is famously known as the \"Blue Pearl\" because nearly all of its narrow medina walls, doors, and staircases are painted blue."
    },
    {
      "category": "science",
      "text": "Near Ouarzazate on the Sahara's edge sits Noor, one of the world's largest concentrated solar power complexes, using curved mirrors and molten-salt storage to generate electricity even after dusk."
    },
    {
      "category": "nature",
      "text": "Native primarily to southwestern Morocco, thorny argan trees produce the prized kernels for argan oil—and agile local goats famously climb into their high branches to munch on the fruit."
    },
    {
      "category": "culture",
      "text": "The walled medina of Fez el-Bali contains more than 9,000 labyrinthine alleys so narrow that cars cannot enter, making it one of the world's largest car-free urban zones."
    },
    {
      "category": "science",
      "text": "In 2017, fossil discoveries at Jebel Irhoud in Morocco pushed back the known origin of Homo sapiens by roughly 100,000 years, dating early modern human remains to around 300,000 years ago."
    },
    {
      "category": "geography",
      "text": "Rising to 4,167 meters, Mount Toubkal in the High Atlas is North Africa's highest peak, allowing travelers to gaze toward the Sahara Desert from snowy winter summits."
    },
    {
      "category": "quirky",
      "text": "Aït Benhaddou, a fortified clay-brick village near the Atlas Mountains, has doubled as a dramatic film set for dozens of blockbusters including \"Gladiator,\" \"Lawrence of Arabia,\" and \"Game of Thrones.\""
    }
  ],
  "MC": [
    {
      "category": "records",
      "text": "Spanning just about two square kilometers, Monaco is the world's second-smallest sovereign state after Vatican City—smaller than New York's Central Park—and the most densely populated country on Earth."
    },
    {
      "category": "geography",
      "text": "Cramped between mountains and sea, Monaco has grown by roughly 20 percent since the 19th century through bold Mediterranean land reclamation, including the Fontvieille and Mareterra districts."
    },
    {
      "category": "history",
      "text": "The House of Grimaldi has ruled Monaco nearly continuously since 1297, when François Grimaldi famously captured its clifftop fortress by disguising himself and his soldiers as Franciscan monks."
    },
    {
      "category": "history",
      "text": "Monaco abolished personal income tax for its residents in 1869 after booming revenues from the Monte Carlo Casino made the principality financially self-sufficient."
    },
    {
      "category": "quirky",
      "text": "Citizens of Monaco—known as Monégasques—are legally banned from gambling inside the famous Monte Carlo Casino, a 19th-century rule introduced to protect locals from losing their fortunes."
    },
    {
      "category": "quirky",
      "text": "Monaco's red-and-white bicolored flag is virtually identical to Indonesia's, differing mainly in its proportions—Monaco's is noticeably squarer at 4:5 compared to Indonesia's 2:3."
    },
    {
      "category": "culture",
      "text": "Each spring, Monaco's narrow public streets become Formula 1's most iconic racetrack for the Monaco Grand Prix—first run in 1929, famed for its hairpin and tunnel, and held in June since 2026."
    },
    {
      "category": "culture",
      "text": "Opened in 1879 inside the Monte Carlo Casino complex, the gilded Opéra de Monte-Carlo was designed by Charles Garnier, the same French architect behind Paris's Palais Garnier."
    },
    {
      "category": "science",
      "text": "Perched dramatically on a sheer sea cliff, Monaco's Oceanographic Museum—founded by pioneering oceanographer Prince Albert I in 1910—was directed for more than 30 years by Jacques Cousteau."
    },
    {
      "category": "nature",
      "text": "Monaco's Larvotto Marine Reserve, created in 1976, was one of the Mediterranean's earliest marine protected areas, sheltering endangered Posidonia seagrass meadows beside its superyacht skyline."
    }
  ],
  "MD": [
    {
      "category": "records",
      "text": "Moldova's Mileștii Mici winery holds the Guinness World Record for the largest wine collection on Earth, storing roughly 1.5 million bottles inside a vast underground limestone tunnel network."
    },
    {
      "category": "geography",
      "text": "Though landlocked between Romania and Ukraine, Moldova reaches the international shipping lanes of the Danube through a tiny 430-meter strip of riverbank at the port of Giurgiulești."
    },
    {
      "category": "nature",
      "text": "Roughly three-quarters of Moldova is blanketed in 'chernozem'—ultra-fertile black earth topsoil—making it one of the most agriculturally rich landscapes in all of Europe."
    },
    {
      "category": "history",
      "text": "Carved into limestone cliffs overlooking the Răut River, Old Orhei preserves centuries-old cave monasteries hollowed out by Orthodox monks starting in the 13th century."
    },
    {
      "category": "history",
      "text": "The 15th-century ruler Stephen the Great defended medieval Moldavia in dozens of battles against Ottoman, Polish, Hungarian, and Tatar foes and appears on every Moldovan leu banknote."
    },
    {
      "category": "quirky",
      "text": "Cricova, Moldova's famous underground wine city, features subterranean streets named after grape varieties—like Cabernet and Pinot—complete with traffic signs and vaults for world leaders' private collections."
    },
    {
      "category": "quirky",
      "text": "Along Moldova's eastern bank of the Dniester River lies Transnistria, an unrecognized breakaway territory that still displays Soviet hammer-and-sickle symbols and issues its own plastic coins."
    },
    {
      "category": "culture",
      "text": "Moldova's UNESCO-listed Mărțișor tradition welcomes spring every March 1 with red-and-white braided charms exchanged for good luck and later tied to blossoming fruit trees."
    },
    {
      "category": "culture",
      "text": "Southern Moldova includes the autonomous region of Gagauzia, home to the Gagauz people—a rare Turkic-speaking community that predominantly practices Eastern Orthodox Christianity."
    },
    {
      "category": "science",
      "text": "One of the surviving survey points of the UNESCO-listed Struve Geodetic Arc—the 19th-century triangulation chain that measured Earth's flattened shape—stands in the Moldovan village of Rudi."
    }
  ],
  "ME": [
    {
      "category": "records",
      "text": "Montenegro's Tara River Canyon in UNESCO-listed Durmitor National Park plunges up to 1,300 meters deep, making it Europe's deepest river gorge outside the Caucasus."
    },
    {
      "category": "records",
      "text": "Outside the coastal town of Bar grows Stara Maslina, an ancient olive tree estimated to be over 2,000 years old—one of the oldest living olive trees on Earth."
    },
    {
      "category": "geography",
      "text": "The Bay of Kotor winds nearly 30 kilometers inland between sheer limestone cliffs—often mistaken for Europe's southernmost fjord, it is actually a submerged river canyon called a ria."
    },
    {
      "category": "nature",
      "text": "Lake Skadar, shared with Albania, is the largest lake in the Balkans and a vital sanctuary for over 260 bird species, including one of Europe's last Dalmatian pelican colonies."
    },
    {
      "category": "history",
      "text": "Montenegro's name literally means 'Black Mountain,' coined by Venetian sailors who saw the dense, dark-pine-covered slopes of Mount Lovćen towering above the Adriatic coast."
    },
    {
      "category": "history",
      "text": "Carved into a sheer vertical cliff high above the Bjelopavlići plain, the 17th-century Ostrog Monastery is one of the Balkans' most dramatic pilgrimage sites, welcoming visitors of multiple faiths."
    },
    {
      "category": "culture",
      "text": "Sitting on an artificial island in the Bay of Kotor, Our Lady of the Rocks church was built over centuries by sailors dropping stones and sinking old ships around a reef."
    },
    {
      "category": "quirky",
      "text": "In 1991, Montenegro's parliament declared it the world's first 'ecological state,' enshrining environmental protection directly into the country's constitution."
    },
    {
      "category": "quirky",
      "text": "Montenegro unilaterally adopted the euro in 2002 despite not belonging to the European Union or the Eurozone, having switched directly from the German mark."
    },
    {
      "category": "science",
      "text": "Completed in 1940 over the Tara River, the 172-meter-high Đurđevića Tara Bridge was one of Europe's grandest concrete arch road bridges—until its own engineer helped partisans blow up its smallest arch in 1942 to stall Axis troops."
    }
  ],
  "MG": [
    {
      "category": "nature",
      "text": "Completely isolated as an island for roughly 88 million years—after splitting from Africa around 160 million years ago—Madagascar is home to over 100 species of lemurs found naturally nowhere else."
    },
    {
      "category": "records",
      "text": "Covering roughly 587,000 square kilometers, Madagascar is the world's fourth-largest island, trailing only Greenland, New Guinea, and Borneo."
    },
    {
      "category": "history",
      "text": "Madagascar's earliest permanent settlers sailed roughly 6,000 kilometers across the Indian Ocean from Borneo, leaving Malagasy closely related to Indonesian languages rather than mainland African tongues."
    },
    {
      "category": "culture",
      "text": "During the highland tradition of Famadihana, or \"turning of the bones,\" families honor ancestors by exhuming their remains, wrapping them in fresh silk shrouds, and dancing together."
    },
    {
      "category": "nature",
      "text": "The iconic Avenue of the Baobabs showcases Grandidier's baobabs up to 30 meters tall—one of six baobab species found naturally nowhere else on Earth."
    },
    {
      "category": "geography",
      "text": "Tsingy de Bemaraha National Park features a vast \"stone forest\" of razor-sharp limestone pinnacles carved by rainwater, whose Malagasy name means \"where one cannot walk barefoot.\""
    },
    {
      "category": "records",
      "text": "Madagascar produces roughly 80 percent of the world's natural Bourbon vanilla, a labor-intensive crop whose orchid flowers must be pollinated by hand within hours of blooming."
    },
    {
      "category": "nature",
      "text": "Almost half of all known chameleon species live exclusively in Madagascar, ranging from the giant Oustalet's chameleon to tiny leaf chameleons small enough to perch on a fingertip."
    },
    {
      "category": "science",
      "text": "Charles Darwin famously predicted a giant-tongued moth must exist after examining Madagascar's star orchid—a bold evolutionary forecast confirmed 41 years later when the moth was discovered."
    },
    {
      "category": "quirky",
      "text": "Nicknamed the \"Great Red Island,\" Madagascar's iron-rich laterite soils wash into rivers after heavy rains, turning deltas like the Betsiboka blood-red—a color clearly visible from space."
    }
  ],
  "MH": [
    {
      "category": "history",
      "text": "Between 1946 and 1958, the United States conducted 67 nuclear tests at Bikini and Enewetak atolls, including the 1954 Castle Bravo blast—the largest U.S. nuclear detonation ever."
    },
    {
      "category": "quirky",
      "text": "French designer Louis Réard named the bikini swimsuit after Bikini Atoll in 1946, hoping his daring two-piece design would create an \"explosive\" sensation like the nuclear tests begun there."
    },
    {
      "category": "science",
      "text": "Traditional Marshallese navigators built intricate \"stick charts\" from coconut palm ribs and cowrie shells to map how ocean swells refract around distant, low-lying coral atolls."
    },
    {
      "category": "geography",
      "text": "The Marshall Islands comprises 29 coral atolls and five single islands arranged in two parallel chains: the western Ralik (\"Sunset\") chain and the eastern Ratak (\"Sunrise\") chain."
    },
    {
      "category": "records",
      "text": "Kwajalein Atoll surrounds one of the largest coral lagoons on Earth, enclosing more than 2,100 square kilometers of water within a ring of roughly 97 narrow islets."
    },
    {
      "category": "nature",
      "text": "In 2011, the Marshall Islands created a nationwide shark sanctuary banning commercial shark fishing across nearly two million square kilometers of Pacific Ocean."
    },
    {
      "category": "records",
      "text": "Despite a small domestic population, the Marshall Islands operates one of the world's largest open ship registries, flying its flag on thousands of commercial vessels worldwide."
    },
    {
      "category": "history",
      "text": "Bikini Atoll became the Marshall Islands' first UNESCO World Heritage site in 2010, preserving sunken warships such as the aircraft carrier USS Saratoga on the lagoon floor."
    },
    {
      "category": "culture",
      "text": "Skilled Marshallese weavers craft finely patterned jaki-ed mats and intricate baskets from dried pandanus leaves, treasured as ceremonial gifts and symbols of family heritage."
    },
    {
      "category": "science",
      "text": "In 2008, SpaceX launched Falcon 1 from tiny Omelek Island in Kwajalein Atoll, marking the first time a privately developed liquid-fueled rocket reached Earth orbit."
    }
  ],
  "MK": [
    {
      "category": "records",
      "text": "Lake Ohrid, shared with Albania, is one of Europe's oldest and deepest tectonic lakes, estimated at over a million years old and home to more than 200 endemic species."
    },
    {
      "category": "history",
      "text": "In 2019, the country officially renamed itself North Macedonia under the Prespa Agreement, ending a 27-year naming dispute with neighboring Greece."
    },
    {
      "category": "history",
      "text": "At Kokino in northeastern North Macedonia, a 3,800-year-old Bronze Age peak sanctuary features carved stone seats and ritual pits; though locally promoted as an ancient observatory, its astronomical alignments remain disputed."
    },
    {
      "category": "culture",
      "text": "Saint Clement of Ohrid founded the Ohrid Literary School in the late 9th century, making Lake Ohrid's shores one of the earliest major centers of Slavic literacy."
    },
    {
      "category": "geography",
      "text": "Though landlocked and smaller than Belgium, North Macedonia packs more than 30 peaks exceeding 2,000 meters, topped by Mount Korab on the Albanian border."
    },
    {
      "category": "culture",
      "text": "Mother Teresa, the Nobel Peace Prize–winning missionary who spent decades serving in Kolkata, was born in Skopje in 1910 during Ottoman rule."
    },
    {
      "category": "nature",
      "text": "The critically endangered Balkan lynx, one of Europe's rarest wild cats with only a few dozen individuals left, survives primarily in North Macedonia's Mavrovo National Park."
    },
    {
      "category": "history",
      "text": "Skopje's 15th-century Stone Bridge across the Vardar River withstood the catastrophic 1963 earthquake that destroyed roughly 80 percent of the city and remains Skopje's emblem."
    },
    {
      "category": "quirky",
      "text": "Traditional Ohrid pearls are not grown in oysters, but handcrafted from shell beads coated with a secret iridescent emulsion made from scales of the plašica fish, native to the Ohrid–Skadar lake basin."
    },
    {
      "category": "geography",
      "text": "Matka Canyon outside Skopje hides Vrelo Cave, a submerged cavern so deep that technical divers descended to 338 meters in 2026 without ever reaching its bottom."
    }
  ],
  "ML": [
    {
      "category": "history",
      "text": "During the 14th century, Mali's Emperor Mansa Musa led a legendary pilgrimage to Mecca carrying so much gold that his lavish spending reportedly disrupted Egypt's gold market for years."
    },
    {
      "category": "records",
      "text": "Constructed from sun-baked mud bricks, the Great Mosque of Djenné is the world's largest earthen building, replastered every year by the entire community during the annual Crépissage celebration."
    },
    {
      "category": "history",
      "text": "At its height in the 15th and 16th centuries, Timbuktu was an intellectual powerhouse hosting Sankore University and hundreds of thousands of handwritten manuscripts on astronomy, law, and medicine."
    },
    {
      "category": "culture",
      "text": "In Mali's Bandiagara Escarpment, the Dogon people built cliffside mud villages and granaries perched high above the plains, renowned for their intricate wooden masks and stilt-dancing rituals."
    },
    {
      "category": "geography",
      "text": "The Niger River curves dramatically northward toward the Sahara through Mali, forming the Inner Niger Delta—a seasonal wetland oasis roughly the size of Belgium during peak floods."
    },
    {
      "category": "culture",
      "text": "Mali is a powerhouse of West African music, home to hereditary griot storytellers and iconic instruments like the 21-string kora, whose rhythms helped shape the roots of American blues."
    },
    {
      "category": "quirky",
      "text": "Though \"Timbuktu\" became an English idiom for the ends of the Earth, the real Malian city was once a bustling crossroads of trans-Saharan gold and salt trade caravans."
    },
    {
      "category": "nature",
      "text": "Mali's Gourma region shelters one of Africa's northernmost herds of desert-adapted elephants, which migrate hundreds of kilometers each year in a circular route chasing scarce Saharan waterholes."
    },
    {
      "category": "science",
      "text": "In 2012–2013, brave Malian librarians and families smuggled over 300,000 historic Timbuktu manuscripts—dating from the 13th to 20th centuries—to safety in metal trunks and riverboats."
    },
    {
      "category": "culture",
      "text": "Artisanal Bògòlanfini—commonly called mud cloth—is a celebrated Malian textile hand-dyed using fermented river mud and plant leaves to create bold geometric symbols that tell traditional stories."
    }
  ],
  "MM": [
    {
      "category": "history",
      "text": "The ancient plains of Bagan hold more than 2,000 surviving Buddhist temples, stupas, and monasteries built primarily between the 11th and 13th centuries."
    },
    {
      "category": "history",
      "text": "In 2005, Myanmar relocated its capital from bustling Yangon to Naypyidaw, a purpose-built planned city featuring an enormous 20-lane boulevard near its parliament."
    },
    {
      "category": "records",
      "text": "Mandalay's Kuthodaw Pagoda houses the \"world's largest book\"—729 upright marble slabs inscribed with the entire Pali Canon of Theravada Buddhism."
    },
    {
      "category": "geography",
      "text": "Myanmar observes a non-standard time zone of UTC+6:30, setting its clocks half an hour ahead of Bangladesh and half an hour behind neighboring Thailand."
    },
    {
      "category": "culture",
      "text": "People across Myanmar apply thanaka, a pale yellow paste ground from tree bark, to their faces as both a traditional cosmetic and natural sunblock."
    },
    {
      "category": "culture",
      "text": "On Inle Lake, Intha fishermen practice a rare leg-rowing technique, standing on the stern and wrapping one leg around the oar to keep both hands free for nets."
    },
    {
      "category": "nature",
      "text": "On Myanmar's Ayeyarwady River, endangered Irrawaddy dolphins cooperatively herd fish into fishermen's cast nets when summoned by rhythmic taps on wooden canoes."
    },
    {
      "category": "science",
      "text": "Burmese amber mined in northern Myanmar dates back roughly 99 million years and has preserved extraordinary Cretaceous fossils, including a feathered dinosaur tail."
    },
    {
      "category": "quirky",
      "text": "In 1970, Myanmar abruptly switched traffic from the left side of the road to the right, yet many imported Japanese cars still have right-hand steering wheels."
    },
    {
      "category": "quirky",
      "text": "Myanmar retains its own traditional units of measurement alongside imperial ones, with local markets still weighing produce in the viss, roughly 1.63 kilograms."
    }
  ],
  "MN": [
    {
      "category": "records",
      "text": "Mongolia is the world's most sparsely populated sovereign nation, averaging roughly two people per square kilometer across its vast steppe and desert expanses."
    },
    {
      "category": "geography",
      "text": "Ulaanbaatar is the coldest national capital on Earth by average annual temperature, routinely plunging below -25°C (-13°F) on winter nights."
    },
    {
      "category": "geography",
      "text": "Mongolia shares land borders with only Russia and China, yet its far western tip comes within roughly 38 kilometers of Kazakhstan."
    },
    {
      "category": "history",
      "text": "In the 13th century, Genghis Khan united nomadic tribes to launch the Mongol Empire, which grew into the largest contiguous land empire in human history."
    },
    {
      "category": "culture",
      "text": "Traditional Mongolian throat singing, called khoomei, enables a single vocalist to produce two or more distinct pitches simultaneously using vocal overtones."
    },
    {
      "category": "culture",
      "text": "Every July, Mongolians celebrate Naadam, an ancient festival centered on wrestling, long-distance horse racing, and archery—often called the \"Three Manly Games.\""
    },
    {
      "category": "nature",
      "text": "Mongolia's Gobi Desert is home to the critically endangered Gobi bear, the world's only brown bear population adapted to survive in an arid desert."
    },
    {
      "category": "nature",
      "text": "Przewalski's horse (takhi), long called Earth's last truly wild horse—though 2018 DNA evidence linked it to ancient domesticated Botai horses—was reintroduced to Mongolia's steppes after vanishing from the wild in the 1960s."
    },
    {
      "category": "science",
      "text": "In 1923, paleontologists at Mongolia's Flaming Cliffs made the first widely recognized discovery of fossilized dinosaur eggs, alongside Protoceratops and Velociraptor skeletons."
    },
    {
      "category": "quirky",
      "text": "Despite being completely landlocked, Mongolia operates an open ship registry, allowing hundreds of foreign-owned merchant vessels to sail the oceans under its flag."
    }
  ],
  "MR": [
    {
      "category": "geography",
      "text": "Visible clearly to astronauts from orbit, the Richat Structure—or \"Eye of the Sahara\"—is a 40-kilometer-wide circular geological dome carved by erosion in Mauritania's Adrar Plateau."
    },
    {
      "category": "records",
      "text": "The Mauritania Railway operates one of the world's longest and heaviest freight trains, stretching up to 2.5 kilometers with over 200 wagons hauling iron ore across the Sahara."
    },
    {
      "category": "nature",
      "text": "Banc d'Arguin National Park, where Saharan sand dunes meet Atlantic shallows, hosts over two million migratory shorebirds each winter—one of the largest concentrations of wintering waders worldwide."
    },
    {
      "category": "culture",
      "text": "Traditional Imraguen fishermen along Mauritania's Banc d'Arguin coast have practiced a remarkable partnership with wild coastal dolphins, slapping the water to summon them to herd mullet into nets."
    },
    {
      "category": "history",
      "text": "Ancient caravan towns like Chinguetti, founded in the 13th century, preserve family-run desert libraries safeguarding thousands of centuries-old Arabic manuscripts on astronomy, poetry, and Islamic jurisprudence."
    },
    {
      "category": "quirky",
      "text": "Mauritania is one of only two countries in the world—alongside Madagascar—whose currency is not decimal-based, dividing each ouguiya into five khoums instead of one hundred subunits."
    },
    {
      "category": "history",
      "text": "In 1981, Mauritania became the last country in the world to formally abolish slavery by decree, though criminal penalties for the practice were not enacted until 2007."
    },
    {
      "category": "science",
      "text": "Mauritania's Sahara contains Tenoumer Crater, a nearly perfect 1.9-kilometer-wide circle blasted out by a meteorite impact roughly 1.57 million years ago and strikingly preserved by the arid climate."
    },
    {
      "category": "geography",
      "text": "Nouakchott, Mauritania's capital, grew from a tiny coastal fishing village of a few hundred people in the 1950s into a sprawling Saharan metropolis of over a million residents."
    },
    {
      "category": "culture",
      "text": "Hosting guests in Mauritania centers on a three-round green tea ritual poured from high above to create thick foam, symbolizing life's journey from bitter to sweet to gentle."
    }
  ],
  "MT": [
    {
      "category": "records",
      "text": "Malta's megalithic temples—such as Ġgantija on Gozo, built around 3600 BCE—are among the world's oldest freestanding stone structures, predating both Stonehenge and Egypt's Great Pyramid."
    },
    {
      "category": "culture",
      "text": "Maltese is the European Union's only official Semitic language, evolving from medieval Siculo-Arabic yet written in the Latin alphabet and infused with Italian and English words."
    },
    {
      "category": "culture",
      "text": "Malta is home to more than 350 Catholic churches—roughly one for every square kilometer—and villages compete fiercely every summer with elaborate 'festa' fireworks displays."
    },
    {
      "category": "history",
      "text": "In 1942, Britain awarded the George Cross for bravery to the entire nation of Malta for enduring relentless World War II bombing—and the medal still adorns Malta's flag."
    },
    {
      "category": "history",
      "text": "Valletta, founded in 1566 by the Knights of St. John after the Great Siege of Malta, was one of Europe's first grid-planned fortified capital cities."
    },
    {
      "category": "geography",
      "text": "Malta has no permanent rivers or lakes, relying instead on reverse-osmosis desalination plants and underground rainwater aquifers to supply most of its freshwater."
    },
    {
      "category": "nature",
      "text": "Malta's rugged limestone coast hides the Blue Grotto, a network of sea caverns where sunlight reflects off the pale sandy seabed and underwater flora to turn the water vivid cobalt blue."
    },
    {
      "category": "science",
      "text": "Carved around 4000–2500 BCE, Malta's three-level underground Ħal Saflieni Hypogeum features an 'Oracle Room' whose acoustics amplify low-pitched voices across the entire prehistoric complex."
    },
    {
      "category": "quirky",
      "text": "Traditional Maltese fishing boats called 'luzzu' are painted in bright primary colors and carry a sculpted pair of eyes—the Eye of Osiris—on the bow to ward off misfortune."
    },
    {
      "category": "quirky",
      "text": "Alongside the United Kingdom, Ireland, and Cyprus, Malta is one of only four European countries where drivers keep to the left, a legacy of British rule until 1964."
    }
  ],
  "MU": [
    {
      "category": "nature",
      "text": "Mauritius was the only natural home of the flightless dodo, a giant pigeon relative that went extinct in the late 17th century less than a century after human arrival."
    },
    {
      "category": "geography",
      "text": "Off Mauritius's southwestern tip at Le Morne, underwater sand and silt cascading down a coastal shelf create a breathtaking optical illusion of a giant \"underwater waterfall\" from the air."
    },
    {
      "category": "nature",
      "text": "The Seven Coloured Earths of Chamarel are undulating dunes of weathered volcanic clay naturally striped in red, violet, blue, and ochre hues by iron and aluminum oxides formed over millions of years."
    },
    {
      "category": "history",
      "text": "Before Dutch sailors arrived in 1598 and named it after Prince Maurice of Nassau, Mauritius was completely uninhabited by humans, allowing fearless endemic wildlife to evolve without land predators."
    },
    {
      "category": "quirky",
      "text": "In 1847, Mauritius issued the \"Post Office\" one-penny and two-pence stamps—the first British colonial postage stamps—and surviving copies now rank among the rarest and most valuable stamps on Earth."
    },
    {
      "category": "records",
      "text": "Mauritius is the only country in Africa where Hinduism is the most widely practiced religion, shaped by generations of Indian indentured laborers who arrived in the 19th century."
    },
    {
      "category": "culture",
      "text": "Sega, Mauritius's vibrant national music and dance form, evolved from songs of enslaved Africans and is driven by the ravanne—a large goatskin frame drum warmed over fire before playing."
    },
    {
      "category": "history",
      "text": "Towering Le Morne Brabant, a rugged basalt peninsula and UNESCO World Heritage site, served as a cliffside refuge for escaped slaves, or maroons, during the 18th and early 19th centuries."
    },
    {
      "category": "science",
      "text": "In 2017, geologists confirmed that tiny ancient zircon crystals found in Mauritian volcanic rocks came from \"Mauritia,\" a lost prehistoric microcontinent sunk beneath the Indian Ocean millions of years ago."
    },
    {
      "category": "quirky",
      "text": "Despite its tiny island footprint, Mauritius controls an enormous Exclusive Economic Zone spanning over two million square kilometers of the Indian Ocean, including remote Rodrigues and Agaléga islands."
    }
  ],
  "MV": [
    {
      "category": "records",
      "text": "With an average elevation of roughly 1.5 meters above sea level and no natural point exceeding a few meters, the Maldives is the flattest and lowest-lying country on Earth."
    },
    {
      "category": "geography",
      "text": "The Maldives consists of about 1,190 coral islands grouped into 26 natural ring-shaped atolls—and the English word atoll itself comes from the Dhivehi language spoken there (atholhu)."
    },
    {
      "category": "geography",
      "text": "More than 99 percent of the Maldives' total territory is open ocean rather than dry land, making it one of the most water-dominated nations on the planet."
    },
    {
      "category": "quirky",
      "text": "In October 2009, Maldivian President Mohamed Nasheed and his cabinet donned scuba gear to hold the world's first underwater cabinet meeting—signing a climate appeal six meters beneath the sea."
    },
    {
      "category": "nature",
      "text": "Certain Maldivian beaches occasionally glow electric blue at night in a Sea of Stars display caused by bioluminescent plankton that flash when disturbed by waves or footsteps."
    },
    {
      "category": "history",
      "text": "Centuries before modern banking, money cowrie shells harvested from Maldivian lagoons served as widely accepted currency across parts of Africa, South Asia, and the Indian Ocean trade network."
    },
    {
      "category": "culture",
      "text": "The Maldives' national language, Dhivehi, is written from right to left in its own unique script called Thaana, whose first nine letters evolved from Arabic numerals."
    },
    {
      "category": "science",
      "text": "To combat severe overcrowding in its capital Malé, the Maldives engineered Hulhumalé—a sprawling artificial island pumped from seafloor sand and raised higher than natural islands to resist rising seas."
    },
    {
      "category": "nature",
      "text": "Inside Baa Atoll's UNESCO Biosphere Reserve, Hanifaru Bay funnels seasonal plankton that draws hundreds of reef manta rays—plus occasional whale sharks—into one of Earth's largest manta feeding gatherings."
    },
    {
      "category": "records",
      "text": "Spanning barely two square kilometers yet home to over 100,000 people on its main island, Malé is one of the most densely populated capital islands in the world."
    }
  ],
  "MW": [
    {
      "category": "records",
      "text": "Lake Malawi contains more species of fish—roughly 700 to 1,000, mostly colorful endemic cichlids—than any other lake on Earth."
    },
    {
      "category": "geography",
      "text": "Dominating the eastern side of the country, Lake Malawi occupies roughly one-fifth of Malawi's total surface area and ranks as the world's ninth-largest lake."
    },
    {
      "category": "quirky",
      "text": "Lake Malawi is popularly nicknamed the \"Calendar Lake\" because it measures roughly 365 miles from north to south and 52 miles wide at its broadest point."
    },
    {
      "category": "nature",
      "text": "Lake Malawi National Park, established in 1980, became the world's first freshwater national park created specifically to protect tropical freshwater fish and aquatic habitats."
    },
    {
      "category": "culture",
      "text": "Known affectionately as the \"Warm Heart of Africa,\" Malawi is celebrated for traditional Gule Wamkulu masked dances of the Chewa people, recognized by UNESCO as intangible cultural heritage."
    },
    {
      "category": "science",
      "text": "In 2001, Malawian teenager William Kamkwamba built a working electricity-generating windmill from bicycle parts and scrap metal using library textbooks, inspiring \"The Boy Who Harnessed the Wind.\""
    },
    {
      "category": "history",
      "text": "The Chongoni Rock Art Area in central Malawi contains 127 granite hill sites displaying the richest concentration of rock art in Central Africa, spanning from Late Stone Age hunters to 20th-century Chewa traditions."
    },
    {
      "category": "geography",
      "text": "Rising abruptly to 3,002 meters, Mount Mulanje is a dramatic granite inselberg massif whose misty plateau harbors the endangered Mulanje cedar, Malawi's national tree."
    },
    {
      "category": "history",
      "text": "Before gaining independence from Britain in 1964, Malawi was known as Nyasaland, taking its modern name from the 16th-century Maravi Empire—meaning \"flames\" or reflected sunlight on water."
    },
    {
      "category": "quirky",
      "text": "Although Likoma and Chizumulu Islands lie completely surrounded by Mozambican waters on Lake Malawi's eastern side, both belong to Malawi as lake exclaves from colonial missionary history."
    }
  ],
  "MX": [
    {
      "category": "science",
      "text": "Roughly 66 million years ago, the asteroid that triggered the extinction of non-avian dinosaurs struck Mexico's Yucatán Peninsula, carving out the 180-kilometer-wide Chicxulub crater."
    },
    {
      "category": "records",
      "text": "The Great Pyramid of Cholula in Puebla is the largest pyramid by volume ever built—nearly twice the volume of Giza's Great Pyramid—though it now resembles a church-topped hill."
    },
    {
      "category": "geography",
      "text": "Built atop the Aztec island capital of Tenochtitlan in drained Lake Texcoco, parts of Mexico City sink tens of centimeters each year due to heavy groundwater extraction."
    },
    {
      "category": "nature",
      "text": "Every autumn, millions of monarch butterflies migrate thousands of kilometers from Canada and the United States to overwinter in the high-altitude oyamel fir forests of central Mexico."
    },
    {
      "category": "culture",
      "text": "Mexico is the birthplace of domesticated maize, avocados, vanilla, and chili peppers, and ancient Mesoamericans here crafted iconic frothy, spiced chocolate drinks from cacao beans."
    },
    {
      "category": "history",
      "text": "During the spring and autumn equinoxes, sunlight casts a rippling shadow down the steps of Chichén Itzá's Temple of Kukulcán, creating the illusion of a descending feathered serpent."
    },
    {
      "category": "nature",
      "text": "The Yucatán Peninsula's porous limestone bedrock hides thousands of cenotes—natural freshwater sinkholes connected to some of the longest underwater cave systems on Earth."
    },
    {
      "category": "culture",
      "text": "Mexico's Day of the Dead blends indigenous Mesoamerican ancestor traditions with Catholic All Souls' Day, honoring departed loved ones with marigolds, candles, and elaborate altars."
    },
    {
      "category": "records",
      "text": "Mexico has more native Spanish speakers than any other country on Earth, while its government also officially recognizes 68 indigenous national languages including Nahuatl, Maya, and Zapotec."
    },
    {
      "category": "quirky",
      "text": "In 1943, the Parícutin volcano erupted straight out of a farmer's cornfield in Michoacán, allowing scientists to witness a volcano's entire life cycle from birth to dormancy."
    }
  ],
  "MY": [
    {
      "category": "geography",
      "text": "Malaysia is split into two distinct landmasses separated by the South China Sea: Peninsular Malaysia on the Asian mainland and East Malaysia on the giant island of Borneo."
    },
    {
      "category": "records",
      "text": "Rising 451.9 meters in Kuala Lumpur, the Petronas Twin Towers held the title of the world's tallest buildings from 1998 to 2004 and remain the tallest twin towers on Earth."
    },
    {
      "category": "quirky",
      "text": "Malaysia has a unique rotating monarchy: nine Malay state rulers—seven sultans, the Raja of Perlis, and Negeri Sembilan's Yang di-Pertuan Besar—take turns serving five-year terms as king."
    },
    {
      "category": "nature",
      "text": "Stretching across Malaysian Borneo, Gunung Mulu National Park contains Sarawak Chamber—the largest known natural cave chamber in the world by surface area, big enough to fit dozens of jumbo jets."
    },
    {
      "category": "nature",
      "text": "Taman Negara on Peninsular Malaysia protects one of Southeast Asia's oldest and richest dipterocarp rainforests, sheltering endangered Malayan tigers, Asian elephants, and rare hornbills."
    },
    {
      "category": "records",
      "text": "Rainforests in Malaysia are home to the Rafflesia, a leafless parasitic plant that produces the world's largest individual flowers—growing up to a meter wide and smelling like rotting meat."
    },
    {
      "category": "science",
      "text": "Malaysia is one of the world's major hubs for semiconductor assembly, testing, and packaging, with Penang earning the nickname Silicon Valley of the East since electronics giants arrived in the 1970s."
    },
    {
      "category": "history",
      "text": "Along the vital Strait of Malacca, the historic port of Melaka blended Malay, Chinese, Indian, Portuguese, Dutch, and British influences across more than five centuries of maritime trade."
    },
    {
      "category": "geography",
      "text": "Tanjung Piai at the southern tip of Peninsular Malaysia marks the southernmost point of mainland Eurasia, where three bodies of water meet near lush mangrove forests."
    },
    {
      "category": "culture",
      "text": "Malaysian street food reflects its multicultural heritage through dishes like nasi lemak, char kway teow, and teh tarik—sweetened milk tea dramatically pulled between two mugs to build a frothy top."
    }
  ],
  "MZ": [
    {
      "category": "quirky",
      "text": "Mozambique is the only country in the world whose national flag features a modern assault rifle—an AK-47 with a bayonet—paired with a hoe and an open book."
    },
    {
      "category": "quirky",
      "text": "Mozambique is the only single-word country name in English that contains all five standard vowels—A, E, I, O, and U—each appearing exactly once."
    },
    {
      "category": "history",
      "text": "The Island of Mozambique, a tiny coral island linked to the mainland by a bridge, was Portugal's East African colonial capital for nearly four centuries and gave the nation its name."
    },
    {
      "category": "geography",
      "text": "Stretching roughly 2,470 kilometers along the Indian Ocean, Mozambique's coastline borders the Mozambique Channel and includes idyllic archipelagos like Bazaruto and the Quirimbas."
    },
    {
      "category": "nature",
      "text": "The turquoise waters of the Bazaruto Archipelago shelter one of East Africa's last viable populations of endangered dugongs—gentle marine mammals often linked to historical mermaid legends."
    },
    {
      "category": "science",
      "text": "Scientists at Mozambique's Gorongosa National Park documented rapid evolutionary selection, finding that heavy ivory poaching during civil war drove a sharp rise in naturally tuskless female elephants."
    },
    {
      "category": "culture",
      "text": "The Chopi people of southern Mozambique are renowned for Timbila, large orchestras of handcrafted wooden xylophones whose intricate, polyrhythmic compositions are recognized by UNESCO as intangible heritage."
    },
    {
      "category": "records",
      "text": "Mozambique's Cahora Bassa Dam on the Zambezi River is one of Africa's largest hydroelectric stations, supplying vast amounts of power both domestically and to neighboring South Africa."
    },
    {
      "category": "culture",
      "text": "Mozambican peri-peri cuisine—fiery marinades of bird's-eye chilies, garlic, and citrus blended with Portuguese grilling traditions—inspired the famous flame-grilled peri-peri chicken dishes enjoyed around the globe."
    },
    {
      "category": "history",
      "text": "Though never a British colony, Mozambique joined the Commonwealth of Nations in 1995, becoming the first member state with no historical colonial ties to the United Kingdom."
    }
  ],
  "NA": [
    {
      "category": "records",
      "text": "The Namib Desert is widely considered the world's oldest desert, having endured arid or semi-arid conditions for at least 55 million years."
    },
    {
      "category": "science",
      "text": "Near Grootfontein lies the Hoba meteorite, the largest intact meteorite ever found on Earth—a roughly 60-ton iron mass so heavy it has never been moved from where it fell."
    },
    {
      "category": "geography",
      "text": "Namibia's narrow Caprivi Strip extends eastward like a panhandle to the Zambezi River, created by an 1890 colonial treaty so Germany could seek river access to East Africa."
    },
    {
      "category": "nature",
      "text": "The Skeleton Coast gets its eerie name from whale bones and hundreds of shipwrecks stranded along foggy shores where cold Atlantic currents collide with towering desert dunes."
    },
    {
      "category": "history",
      "text": "Kolmanskop, a once-booming diamond-mining town in southern Namibia, was abandoned in the 1950s and is now famous for its German-style houses half-buried in drifting desert sand."
    },
    {
      "category": "nature",
      "text": "Namibia's Etosha Pan is a vast salt flat visible from space that transforms during rare heavy rains into a shallow lagoon attracting huge flocks of breeding flamingos."
    },
    {
      "category": "records",
      "text": "Fish River Canyon in southern Namibia is Africa's largest canyon, stretching roughly 160 kilometers long and plunging to depths of up to 550 meters."
    },
    {
      "category": "quirky",
      "text": "In 1990, Namibia became the first African nation to explicitly enshrine ecosystem maintenance, biodiversity protection, and sustainable wildlife use directly into its national constitution."
    },
    {
      "category": "nature",
      "text": "Welwitschia mirabilis, a bizarre desert plant native to the Namib, grows only two ribbon-like leaves over its entire lifetime yet can live for more than 1,000 years."
    },
    {
      "category": "culture",
      "text": "At Twyfelfontein, a UNESCO World Heritage site, ancient hunter-gatherers carved more than 2,000 rock engravings depicting giraffes, rhinos, and even a seal, hinting at early links to the distant coast."
    }
  ],
  "NE": [
    {
      "category": "geography",
      "text": "Roughly four-fifths of Niger lies within the Sahara Desert, concentrating most of its people along the arable southern Sahel belt bordering Nigeria and the Niger River valley in the southwest."
    },
    {
      "category": "science",
      "text": "Niger's desert rocks have yielded remarkable dinosaur fossils, including Nigersaurus—a plant-eating sauropod equipped with hundreds of replaceable teeth along a wide, vacuum-like snout."
    },
    {
      "category": "history",
      "text": "The historic oasis city of Agadez, long a gateway for trans-Saharan camel caravans, is crowned by a 16th-century mud-brick mosque bristling with wooden beams used as permanent scaffolding."
    },
    {
      "category": "culture",
      "text": "Each year after the rains, nomadic Wodaabe men compete in the Gerewol festival, wearing elaborate face paint and dancing in lines while women judge their grace and charm."
    },
    {
      "category": "quirky",
      "text": "The Tree of Ténéré was once Earth's most isolated tree, standing alone in Niger's Sahara roughly 400 kilometers from any other tree until a truck struck it in 1973."
    },
    {
      "category": "nature",
      "text": "The Aïr Mountains rise like a volcanic island out of the Sahara, sheltering rare desert-adapted wildlife and the UNESCO-listed Aïr and Ténéré Natural Reserves."
    },
    {
      "category": "history",
      "text": "At Dabous in the Aïr Mountains, two life-size Neolithic giraffe carvings etched into sandstone—the largest over five meters tall—recall an era when today's Sahara was lush savannah."
    },
    {
      "category": "nature",
      "text": "W National Park, shared with Benin and Burkina Faso, gets its unusual name from the sharp W-shaped double bend carved by the Niger River as it winds through the reserve."
    },
    {
      "category": "culture",
      "text": "In eastern Niger, salt miners around Bilma and Fachi still harvest salt from brine evaporation pits and mold it into heavy pillars using palm-trunk forms to supply centuries-old Saharan camel caravans."
    },
    {
      "category": "records",
      "text": "Niger has one of the youngest populations on Earth, with a median age of roughly 15 years—meaning about half of its citizens are children or young teenagers."
    }
  ],
  "NG": [
    {
      "category": "culture",
      "text": "Nigeria is one of the most linguistically diverse nations on Earth, with more than 500 distinct living languages spoken alongside English."
    },
    {
      "category": "records",
      "text": "Nigeria's film industry, nicknamed Nollywood, ranks among the world's largest by volume, producing more than 1,000 movies a year in English, Yoruba, Hausa, and Igbo."
    },
    {
      "category": "history",
      "text": "More than 2,500 years ago, the Nok culture of central Nigeria crafted some of sub-Saharan Africa's earliest known life-sized terracotta sculptures."
    },
    {
      "category": "history",
      "text": "From the 16th century onward, master guilds of the Kingdom of Benin in southern Nigeria crafted intricate brass plaques and sculptures—the Benin Bronzes—using an indigenous lost-wax casting tradition predating European contact."
    },
    {
      "category": "geography",
      "text": "Nigeria takes its name from the Niger River, Africa's third-longest river, which meets the Benue River at Lokoja before fanning out into one of the world's largest river deltas."
    },
    {
      "category": "culture",
      "text": "Afrobeat, a globally influential genre blending West African rhythms with jazz and funk, was pioneered in Lagos in the 1960s and 1970s by bandleader Fela Kuti."
    },
    {
      "category": "nature",
      "text": "Nigeria's Cross River National Park harbors one of Africa's oldest rainforests and protects the critically endangered Cross River gorilla, the world's rarest gorilla subspecies."
    },
    {
      "category": "geography",
      "text": "Just outside Abuja rises Zuma Rock, a roughly 300-meter-high igneous monolith of gabbro and granodiorite whose face-like cliff profile was famously featured on Nigeria's original 100-naira banknote."
    },
    {
      "category": "science",
      "text": "In 2003, Nigeria became one of the first sub-Saharan African nations to launch an Earth-observation satellite into orbit with the deployment of NigeriaSat-1."
    },
    {
      "category": "quirky",
      "text": "The southwestern town of Igbo-Ora calls itself the 'Twin Capital of the World' because the surrounding Yoruba region has one of the highest natural twinning rates ever recorded."
    }
  ],
  "NI": [
    {
      "category": "nature",
      "text": "Lake Nicaragua is famous for hosting bull sharks that swim up the San Juan River from the Caribbean Sea, adapting effortlessly between saltwater and freshwater."
    },
    {
      "category": "geography",
      "text": "Rising from Lake Nicaragua, Ometepe is one of the world's largest volcanic islands inside a freshwater lake, formed by twin volcanoes Concepción and Maderas linked by a narrow isthmus."
    },
    {
      "category": "quirky",
      "text": "Thrill-seekers hike up Cerro Negro, Central America's youngest active volcano, to slide down its steep black-ash slopes on wooden sleds at over 50 kilometers per hour in 'volcano boarding.'"
    },
    {
      "category": "science",
      "text": "Nicaragua's Masaya Volcano has repeatedly hosted a rare molten lava lake inside its accessible Santiago Crater, where visitors can peer directly into the glowing volcanic vent."
    },
    {
      "category": "quirky",
      "text": "Hidden inside the tiny rainbow of Nicaragua's coat of arms is a sliver of purple, making its national flag one of the rarest on Earth to display that color."
    },
    {
      "category": "history",
      "text": "Founded in 1524 by Francisco Hernández de Córdoba, Granada on Lake Nicaragua is one of the oldest continuously inhabited European-founded cities on the Central American mainland."
    },
    {
      "category": "culture",
      "text": "Nicaragua is celebrated as the 'Land of Poets,' honoring literary icon Rubén Darío, whose 19th-century Modernismo movement transformed poetry across the Spanish-speaking world."
    },
    {
      "category": "records",
      "text": "Covering more than 8,200 square kilometers, Lake Nicaragua is Central America's largest lake and contains hundreds of lush volcanic islets known as Las Isletas near Granada."
    },
    {
      "category": "history",
      "text": "In 1902, lobbyists mailed U.S. senators Nicaraguan postage stamps showing smoking Momotombo volcano, helping persuade Congress to build the interoceanic canal in Panama instead."
    },
    {
      "category": "culture",
      "text": "Unlike most of soccer-loving Central America, Nicaragua's favorite sport is baseball, producing pitcher Dennis Martínez, who threw the first MLB perfect game by a Latin American player in 1991."
    }
  ],
  "NL": [
    {
      "category": "geography",
      "text": "Roughly a quarter of the Netherlands lies below sea level—dipping nearly seven meters below in Zuidplaspolder—kept dry by an intricate network of dikes, pumps, and storm barriers."
    },
    {
      "category": "geography",
      "text": "The town of Baarle-Nassau forms one of the world's strangest borders, tangled with 22 Belgian enclaves where international boundary lines slice straight through houses, cafes, and shops."
    },
    {
      "category": "records",
      "text": "The Netherlands has the highest number of bicycles per capita in the world—over 23 million bikes for roughly 18 million people—supported by more than 35,000 kilometers of dedicated cycling paths."
    },
    {
      "category": "science",
      "text": "After a devastating 1953 flood, Dutch engineers built the Delta Works—a colossal network of dams and movable storm barriers named one of the Seven Wonders of the Modern World."
    },
    {
      "category": "science",
      "text": "Dutch scientists transformed 17th-century science: Antonie van Leeuwenhoek became the first person to observe bacteria under a microscope, while Christiaan Huygens discovered Saturn's moon Titan."
    },
    {
      "category": "history",
      "text": "Founded in 1602, the Amsterdam Stock Exchange—created to trade shares of the Dutch East India Company—is widely recognized as the world's oldest modern stock exchange."
    },
    {
      "category": "history",
      "text": "In the 1630s, the Netherlands experienced 'Tulip Mania,' when rare striped tulip bulbs—patterned by a mosaic virus—briefly traded for sums rivaling the price of a canal house."
    },
    {
      "category": "culture",
      "text": "The Netherlands' national color is orange—absent from its red-white-blue flag—in tribute to William of Orange, who led the 16th-century revolt for Dutch independence."
    },
    {
      "category": "quirky",
      "text": "Although Amsterdam is the constitutional capital of the Netherlands, the national government, parliament, Supreme Court, and royal working palace are all located in The Hague."
    },
    {
      "category": "nature",
      "text": "The Wadden Sea along the northern Dutch coast is the world's largest unbroken system of intertidal sand and mud flats, a UNESCO site hosting millions of migrating birds each year."
    }
  ],
  "NO": [
    {
      "category": "geography",
      "text": "Counting its jagged fjords and roughly 240,000 islands, Norway's coastline stretches over 100,000 kilometers—second in length only to Canada."
    },
    {
      "category": "records",
      "text": "Opened in 2000, Norway's Lærdal Tunnel is the world's longest road tunnel at 24.5 kilometers, featuring blue-lit mountain caverns designed to keep drivers alert."
    },
    {
      "category": "science",
      "text": "Buried inside an Arctic permafrost mountainside on Svalbard, the Global Seed Vault safeguards over a million backup crop seed samples from gene banks worldwide."
    },
    {
      "category": "quirky",
      "text": "Since 1972, a succession of three king penguins named Nils Olav at Edinburgh Zoo have served as mascot of the Norwegian King's Guard, receiving a knighthood in 2008 and rising to Major General."
    },
    {
      "category": "history",
      "text": "While all other Nobel Prizes are presented in Stockholm, the Nobel Peace Prize has been awarded in Oslo since 1901 in accordance with Alfred Nobel's will."
    },
    {
      "category": "culture",
      "text": "Under Norway's allemannsretten (\"everyman's right\"), a centuries-old custom codified into law in 1957, anyone may hike, forage berries, and pitch a tent for free on almost any uncultivated land."
    },
    {
      "category": "nature",
      "text": "In Norway's far north well above the Arctic Circle, such as around Tromsø and the North Cape, the midnight sun stays above the horizon for over two months in summer, while winter brings weeks of polar night."
    },
    {
      "category": "science",
      "text": "Norway generates roughly 90 percent of its electricity from hydropower, using steep mountain rivers and reservoirs to help power one of the world's highest shares of electric cars."
    },
    {
      "category": "geography",
      "text": "Norway extends farther east than both Istanbul and St. Petersburg, because its northern Finnmark coast curves past the 31st meridian to meet Russia."
    },
    {
      "category": "history",
      "text": "Built around 1130 using interlocking timber joinery and wooden pegs for its main frame, Urnes Stave Church is Norway's oldest surviving stave church, blending Viking-style animal carvings with Christian design."
    }
  ],
  "NP": [
    {
      "category": "records",
      "text": "Nepal is home to eight of the world's fourteen mountains over 8,000 meters, including Mount Everest, Earth's highest peak above sea level at 8,848.86 meters."
    },
    {
      "category": "records",
      "text": "Carved between the towering 8,000-meter peaks of Annapurna and Dhaulagiri, Nepal's Kali Gandaki Gorge ranks among the deepest gorges on Earth."
    },
    {
      "category": "quirky",
      "text": "Nepal has the world's only non-quadrilateral national flag, formed by two stacked crimson pennants whose exact geometric construction is written into its constitution."
    },
    {
      "category": "geography",
      "text": "Nepal's standard time is UTC+5:45, one of Earth's rare quarter-hour time zones, anchored to the meridian passing near Mount Gaurishankar."
    },
    {
      "category": "history",
      "text": "Lumbini in southern Nepal is recognized as the birthplace of Siddhartha Gautama, founder of Buddhism, marked by a 3rd-century BCE pillar erected by Emperor Ashoka."
    },
    {
      "category": "history",
      "text": "Unlike most of South Asia, Nepal was never colonized by a European power, preserving its independence following the 1816 Treaty of Sugauli with British India."
    },
    {
      "category": "culture",
      "text": "In Nepal's Kathmandu Valley, young girls chosen as the Kumari are revered as living goddesses by both Hindus and Buddhists until they reach puberty."
    },
    {
      "category": "culture",
      "text": "Nepal officially uses the Bikram Sambat calendar for civic life, placing its calendar year roughly 56 to 57 years ahead of the Gregorian calendar."
    },
    {
      "category": "nature",
      "text": "Across just 160 kilometers from south to north, Nepal climbs from subtropical lowlands below 100 meters to icy Himalayan summits, creating extreme biodiversity."
    },
    {
      "category": "science",
      "text": "Because the Indian tectonic plate continues pushing beneath Eurasia under Nepal, the Himalayas still rise by several millimeters each year—fueling frequent seismic activity."
    }
  ],
  "NR": [
    {
      "category": "records",
      "text": "Covering just 21 square kilometers, Nauru is the world's smallest island nation and the third-smallest sovereign country overall, trailing only Vatican City and Monaco."
    },
    {
      "category": "quirky",
      "text": "Nauru has no official capital city; instead, Parliament and government offices sit in the southern district of Yaren, which functions as the island's administrative center."
    },
    {
      "category": "geography",
      "text": "A single 19-kilometer paved ring road encircles the entire island of Nauru, allowing drivers to loop around the whole country in roughly half an hour."
    },
    {
      "category": "geography",
      "text": "Nauru lies roughly 56 kilometers south of the Equator and consists of a raised coral-limestone plateau called Topside ringed by a narrow coastal belt where nearly everyone lives."
    },
    {
      "category": "history",
      "text": "Formed over millennia from seabird guano and marine deposits, rich phosphate reserves briefly gave Nauru one of the highest per-capita incomes in the world during the 1970s and early 1980s."
    },
    {
      "category": "nature",
      "text": "Decades of open-pit phosphate mining stripped roughly 80 percent of Nauru's central plateau down to jagged coral-limestone pinnacles, leaving an eerie, moonlike landscape that resists regrowth."
    },
    {
      "category": "nature",
      "text": "The Near Threatened Nauru reed warbler, a small olive-brown songbird found nowhere else on Earth, adapts to both coastal thickets and regenerating scrubland across the mined interior."
    },
    {
      "category": "culture",
      "text": "Traditional Nauruan society centers on 12 matrilineal clans, honored by the 12-pointed white star placed just beneath a golden Equator stripe on the national flag."
    },
    {
      "category": "culture",
      "text": "Australian rules football is Nauru's most popular team sport, alongside Olympic weightlifting—a discipline in which the tiny island has repeatedly captured Commonwealth Games gold medals."
    },
    {
      "category": "science",
      "text": "With no rivers or natural streams—only a single brackish inland lagoon—Nauru relies on rainwater capture and reverse-osmosis seawater desalination for most of its drinking water."
    }
  ],
  "NZ": [
    {
      "category": "history",
      "text": "In 1893, New Zealand became the first self-governing country in the world to grant women the right to vote in parliamentary elections, following a petition signed by nearly 32,000 women."
    },
    {
      "category": "records",
      "text": "Wellington is the world's southernmost capital of a sovereign state, sitting at 41 degrees south latitude along the famously windswept Cook Strait."
    },
    {
      "category": "geography",
      "text": "New Zealand forms the highest visible peaks of Zealandia, a vast submerged continent roughly two-thirds the size of Australia—about 4.9 million square kilometers—that lies 94 percent underwater."
    },
    {
      "category": "nature",
      "text": "Before humans arrived roughly 750 years ago, New Zealand had no native land mammals apart from a few species of bats, letting flightless birds like the kiwi and kākāpō evolve."
    },
    {
      "category": "nature",
      "text": "New Zealand's Waitomo Caves glow like a starry night sky thanks to thousands of bioluminescent fungus-gnat larvae—locally called glowworms—dangling sticky silk threads from the limestone ceiling."
    },
    {
      "category": "culture",
      "text": "The haka, a ceremonial Māori posture dance with rhythmic chanting and fierce expressions, is famed through the All Blacks rugby team but also honors weddings, welcomes, and funerals."
    },
    {
      "category": "culture",
      "text": "New Zealand recognizes te reo Māori and New Zealand Sign Language as official languages by law alongside English, making it one of the first nations to grant a sign language official status."
    },
    {
      "category": "science",
      "text": "Geothermal steam fields across the North Island's Taupō Volcanic Zone work alongside hydro and wind farms to generate more than 80 percent of New Zealand's electricity from renewables."
    },
    {
      "category": "science",
      "text": "New Zealand-born physicist Ernest Rutherford won the 1908 Nobel Prize in Chemistry for his work on radioactivity before discovering the atomic nucleus in 1911 and splitting the atom in 1917."
    },
    {
      "category": "quirky",
      "text": "A North Island hill bears one of the longest place names on Earth—an 85-letter Māori name starting with \"Taumatawhakatangi\" that commemorates a legendary flute-playing chief."
    }
  ],
  "OM": [
    {
      "category": "geography",
      "text": "Oman's northern Musandam Peninsula is separated from the rest of the country by the UAE and overlooks the Strait of Hormuz, a vital global oil chokepoint."
    },
    {
      "category": "quirky",
      "text": "Oman's Madha exclave sits entirely inside the United Arab Emirates—and remarkably, it completely surrounds Nahwa, a tiny Emirati counter-enclave inside Oman."
    },
    {
      "category": "history",
      "text": "Oman is the oldest continuously independent Arab state and once commanded a maritime empire reaching Zanzibar, which briefly served as the sultanate's capital in the 1800s."
    },
    {
      "category": "science",
      "text": "Oman's Hajar Mountains expose the Semail Ophiolite, the world's largest and best-preserved slab of ancient oceanic crust and mantle thrust onto dry land."
    },
    {
      "category": "science",
      "text": "Oman's UNESCO-listed aflaj system—gravity-fed underground and surface water channels dating back over 1,500 years—still irrigates desert oasis villages today."
    },
    {
      "category": "nature",
      "text": "Unlike most of the arid Arabian Peninsula, southern Oman's Dhofar region receives a summer monsoon called the Khareef, transforming dry coastal mountains into misty green hills."
    },
    {
      "category": "nature",
      "text": "Oman's Ras al Jinz beach is one of the Indian Ocean's most vital nesting grounds for green sea turtles, hosting tens of thousands of nesting visits each year along its protected shores."
    },
    {
      "category": "culture",
      "text": "For millennia, southern Oman has harvested prized frankincense resin from Boswellia sacra trees, fueling ancient caravan and maritime trade across Arabia and Rome."
    },
    {
      "category": "culture",
      "text": "The traditional curved dagger known as the khanjar is an emblem of Omani identity, worn by men on formal occasions and depicted on the national flag."
    },
    {
      "category": "records",
      "text": "Hidden beneath Oman's Selma Plateau, Majlis al Jinn is one of the world's largest underground cave chambers, reached by rappelling over 120 meters down ceiling shafts."
    }
  ],
  "PA": [
    {
      "category": "geography",
      "text": "Because Panama's narrow isthmus curves horizontally, you can watch the sun rise over the Pacific Ocean and set over the Atlantic, and canal ships head southeast from Atlantic to Pacific."
    },
    {
      "category": "science",
      "text": "Completed in 1914, the 82-kilometer Panama Canal uses freshwater locks fed by artificial Gatun Lake to lift ocean vessels 26 meters above sea level across the Continental Divide."
    },
    {
      "category": "geography",
      "text": "The Darién Gap—a dense, roadless swath of rainforest and swamps on the Panama-Colombia border—is the only break in the roughly 30,000-kilometer Pan-American Highway."
    },
    {
      "category": "nature",
      "text": "The rise of the Isthmus of Panama roughly three million years ago sparked the Great American Biotic Interchange, uniting two continents while reshaping global ocean currents and climate."
    },
    {
      "category": "quirky",
      "text": "Iconic 'Panama hats' actually come from Ecuador, where artisans weave them from toquilla palm straw; they gained their name because travelers and canal workers bought them in Panamanian ports."
    },
    {
      "category": "culture",
      "text": "Indigenous Guna women of Panama's San Blas Islands craft vivid textile panels called molas using reverse appliqué, layering and stitching cut fabrics into intricate geometric and wildlife motifs."
    },
    {
      "category": "records",
      "text": "Panama operates one of the world's largest ship registries, with thousands of foreign-owned merchant vessels flying the Panamanian flag since its open registry began in 1917."
    },
    {
      "category": "history",
      "text": "In 1513, Spanish explorer Vasco Núñez de Balboa trekked across Panama's jungles to become the first European to sight the eastern shore of the Pacific Ocean."
    },
    {
      "category": "science",
      "text": "Formed when the Chagres River was dammed for the canal, Barro Colorado Island hosts the Smithsonian Tropical Research Institute and is one of Earth's most intensively studied rainforest reserves."
    },
    {
      "category": "quirky",
      "text": "Panama uses the U.S. dollar as legal tender alongside its own balboa coins—pegged one-to-one with U.S. currency since 1904—meaning no paper balboa banknotes circulate today."
    }
  ],
  "PE": [
    {
      "category": "history",
      "text": "Built in the 15th century, the Inca citadel of Machu Picchu features mortarless stone walls cut so precisely that a knife blade cannot slide between the blocks."
    },
    {
      "category": "history",
      "text": "Peru's Caral-Supe civilization flourished around 3000–1800 BCE with monumental pyramids and sunken plazas, making it the oldest known urban civilization in the Americas."
    },
    {
      "category": "quirky",
      "text": "Etched into Peru's arid coastal plain between roughly 500 BCE and 500 CE, the Nazca Lines depict giant animals and geometric figures best appreciated from the sky."
    },
    {
      "category": "quirky",
      "text": "On Lake Titicaca, Peru's Uros people live on dozens of hand-built floating islands woven entirely from buoyant totora reeds that must be continually replenished with fresh layers."
    },
    {
      "category": "geography",
      "text": "Plunging more than 3,000 meters deep—roughly twice the depth of the Grand Canyon—Peru's Cotahuasi and Colca canyons rank among the deepest river canyons on Earth."
    },
    {
      "category": "records",
      "text": "La Rinconada, a gold-mining town perched roughly 5,100 meters (16,700 feet) high in the Peruvian Andes, is the highest permanent human settlement on Earth."
    },
    {
      "category": "science",
      "text": "Without a written alphabet, the Inca Empire tracked taxes, censuses, and logistics across thousands of kilometers using quipus—intricate bundles of knotted, dyed cords."
    },
    {
      "category": "nature",
      "text": "Standing over 5,000 meters high in the Andes, Peru's Rainbow Mountain (Vinicunca) owes its vivid red, gold, and turquoise stripes to layered mineral deposits exposed by melting snow."
    },
    {
      "category": "nature",
      "text": "Peru is the birthplace of the domesticated potato and still safeguards more than 3,000 native Andean varieties in vibrant shades of purple, red, and yellow."
    },
    {
      "category": "culture",
      "text": "Lima is celebrated as one of the world's great culinary capitals, fusing Indigenous Andean ingredients with Spanish, African, Chinese (Chifa), and Japanese (Nikkei) traditions, exemplified by ceviche."
    }
  ],
  "PG": [
    {
      "category": "records",
      "text": "Papua New Guinea is the most linguistically diverse country on Earth, with over 800 living languages spoken across its valleys and islands—roughly a tenth of all human languages."
    },
    {
      "category": "history",
      "text": "The UNESCO-listed Kuk Early Agricultural Site in Papua New Guinea's highlands reveals independent swamp farming dating back around 7,000 years, making the island one of agriculture's earliest birthplaces."
    },
    {
      "category": "nature",
      "text": "Papua New Guinea is home to the hooded pitohui, one of the first scientifically documented poisonous birds, whose feathers carry a potent neurotoxin acquired from beetles in its diet."
    },
    {
      "category": "nature",
      "text": "Most of the world's birds-of-paradise species live in New Guinea and nearby islands, celebrated for the males' iridescent plumage and elaborate, acrobatic courtship dances."
    },
    {
      "category": "geography",
      "text": "Occupying the eastern half of the world's second-largest island, Papua New Guinea has a rugged mountain spine whose remote highland valleys remained largely uncontacted by outsiders until the 1930s."
    },
    {
      "category": "culture",
      "text": "Every year, dozens of tribes gather at vibrant festivals called sing-sings, such as the Goroka and Mount Hagen Shows, showcasing intricate body paint, shell ornaments, and feathered headdresses."
    },
    {
      "category": "records",
      "text": "Papua New Guinea's forests shelter the Queen Alexandra's birdwing, the largest butterfly species on Earth, whose females can reach a wingspan of roughly 25 centimeters."
    },
    {
      "category": "culture",
      "text": "Despite its 800-plus indigenous tongues, most Papua New Guineans communicate across tribal lines using Tok Pisin, an English-based creole that serves as an official national language."
    },
    {
      "category": "science",
      "text": "Medical research in the 1950s and 1960s into kuru, a rare brain disease among the Fore people of Papua New Guinea's highlands, helped lead to the discovery of infectious proteins called prions."
    },
    {
      "category": "quirky",
      "text": "Papua New Guinea's currency, the kina, is named after crescent-shaped pearl shells traditionally traded as wealth in the highlands, and its 1-kina coin is minted with a central hole."
    }
  ],
  "PH": [
    {
      "category": "geography",
      "text": "The Philippines is an archipelago of more than 7,600 islands—the exact number shifts slightly with ocean tides—grouped into Luzon, Visayas, and Mindanao."
    },
    {
      "category": "geography",
      "text": "Taal Volcano sits on an island inside Taal Lake on the larger island of Luzon, creating one of the world's most striking examples of nested island geography."
    },
    {
      "category": "records",
      "text": "Palawan's Puerto Princesa Subterranean River flows more than 8 kilometers through a limestone cavern directly into the sea, among Earth's longest navigable underground rivers."
    },
    {
      "category": "history",
      "text": "Named in 1543 after Spain's future King Philip II, the Philippines spent over three centuries under Spanish rule, leaving a lasting legacy of surnames and Catholic festivals."
    },
    {
      "category": "culture",
      "text": "More than 170 living languages are spoken across the Philippine archipelago, making it one of the most linguistically diverse nations on Earth."
    },
    {
      "category": "culture",
      "text": "Colorful jeepneys, originally built by stretching and decorating surplus U.S. military jeeps after World War II, became the Philippines' iconic public transit vehicles."
    },
    {
      "category": "nature",
      "text": "The Philippine tarsier, native to islands such as Bohol, is one of the world's smallest primates—each of its enormous eyes is roughly as large as its entire brain."
    },
    {
      "category": "nature",
      "text": "Positioned at the apex of the Coral Triangle, Philippine waters such as Tubbataha Reefs harbor some of the highest concentrations of marine biodiversity on Earth."
    },
    {
      "category": "science",
      "text": "The 1991 eruption of Mount Pinatubo injected millions of tons of sulfur dioxide into the stratosphere, temporarily cooling average global temperatures by roughly 0.5°C."
    },
    {
      "category": "quirky",
      "text": "By law, the Philippine national flag is flown upside down—with its red stripe on top instead of blue—to signal that the country is officially in a state of war."
    }
  ],
  "PK": [
    {
      "category": "records",
      "text": "Pakistan is home to five of the world's fourteen 8,000-meter peaks: K2 (8,611 m) and three others in the Karakoram Range, plus Nanga Parbat in the western Himalayas."
    },
    {
      "category": "records",
      "text": "Pakistan's Khewra Salt Mine in Punjab is one of the world's largest and oldest rock-salt mines and the primary source of pink Himalayan salt."
    },
    {
      "category": "geography",
      "text": "Three of Earth's mightiest mountain chains—the Himalayas, the Karakoram, and the Hindu Kush—converge in northern Pakistan near the town of Gilgit."
    },
    {
      "category": "history",
      "text": "Mohenjo-daro in southern Pakistan was a major 4,500-year-old metropolis of the Indus Valley Civilization, complete with grid-planned streets and covered drainage networks."
    },
    {
      "category": "science",
      "text": "The Karakoram Highway linking Pakistan and China climbs to 4,693 meters at Khunjerab Pass, the highest paved international border crossing on Earth."
    },
    {
      "category": "science",
      "text": "Pakistani physicist Abdus Salam shared the 1979 Nobel Prize in Physics for electroweak theory, becoming the first Pakistani—and first Muslim—to win a science Nobel."
    },
    {
      "category": "nature",
      "text": "Outside the polar regions, northern Pakistan's Karakoram Range contains some of Earth's longest valley glaciers, including the 67-kilometer Biafo and 63-kilometer Baltoro glaciers."
    },
    {
      "category": "culture",
      "text": "The Pakistani city of Sialkot produces a massive share of the world's hand-stitched soccer balls and also manufactures thermally bonded official match balls for multiple FIFA World Cups."
    },
    {
      "category": "culture",
      "text": "Pakistan is celebrated for \"truck art,\" an exuberant folk craft adorning cargo trucks and buses with intricate hand-painted florals, calligraphy, mirrors, and jingling chains."
    },
    {
      "category": "quirky",
      "text": "Coined in 1933 as 'Pakstan,' Pakistan's name is an acronym for northwestern regions of British India—Punjab, Afghania, Kashmir, Sindh, and Balochistan—and means 'Land of the Pure' in Urdu and Persian."
    }
  ],
  "PL": [
    {
      "category": "nature",
      "text": "Białowieża Forest, straddling the Polish-Belarusian border, preserves one of Europe's last primeval lowland woodlands and brought the European bison back from extinction in the wild."
    },
    {
      "category": "records",
      "text": "Covering more than 14 hectares beside the Nogat River, Malbork Castle—built by the Teutonic Knights in medieval Prussia—is the largest castle in the world by land area."
    },
    {
      "category": "science",
      "text": "Warsaw-born physicist and chemist Marie Skłodowska-Curie remains the only person in history to win Nobel Prizes in two different sciences: physics in 1903 and chemistry in 1911."
    },
    {
      "category": "history",
      "text": "After World War II left roughly 85 percent of Warsaw in ruins, Polish architects rebuilt its Old Town brick by brick using prewar surveys and 18th-century cityscapes."
    },
    {
      "category": "culture",
      "text": "Deep beneath Wieliczka near Kraków, generations of salt miners carved an underground network of statues, salt-crystal chandeliers, and the cavernous Chapel of St. Kinga out of solid rock salt."
    },
    {
      "category": "science",
      "text": "Polish astronomer Nicolaus Copernicus formulated his heliocentric model while working in northern Poland, publishing it in 1543 and overturning centuries of Earth-centered astronomy."
    },
    {
      "category": "geography",
      "text": "In Słowiński National Park on the Baltic coast, giant wind-driven sand dunes migrate several meters each year, slowly burying and later uncovering entire coastal pine forests."
    },
    {
      "category": "history",
      "text": "Adopted in 1791 by the Polish-Lithuanian Commonwealth, the Constitution of 3 May is widely recognized as Europe's first modern codified national constitution."
    },
    {
      "category": "quirky",
      "text": "Poland's Crooked Forest near Gryfino contains a grove of pine trees planted around 1930 whose trunks all curve sharply 90 degrees near the ground for reasons still debated."
    },
    {
      "category": "culture",
      "text": "Rooted in 14th-century watchtower calls, the Hejnał mariacki is now played live every hour from Kraków's St. Mary's Basilica, stopping mid-note to honor a legendary sentry shot during a Mongol raid."
    }
  ],
  "PS": [
    {
      "category": "records",
      "text": "Jericho in the West Bank is one of Earth's oldest continuously inhabited cities—and its lowest—sitting roughly 258 meters below sea level with settlements over 10,000 years old."
    },
    {
      "category": "geography",
      "text": "The Dead Sea shoreline along the eastern West Bank sits more than 400 meters below sea level, forming the lowest dry-land elevation on Earth's surface."
    },
    {
      "category": "geography",
      "text": "Palestine consists of two non-contiguous territories—the West Bank and the Gaza Strip—separated by roughly 40 kilometers of land between them."
    },
    {
      "category": "history",
      "text": "Bethlehem's Church of the Nativity, originally commissioned in the 4th century CE, is one of the world's oldest continuously operating Christian churches."
    },
    {
      "category": "history",
      "text": "The hilltop village of Battir near Bethlehem still farms stone terraces watered by a spring-fed channel system engineered more than 2,000 years ago."
    },
    {
      "category": "science",
      "text": "Archaeologists at Jericho's Tell es-Sultan uncovered an 8.5-meter-tall stone tower built around 8000 BCE, among humanity's earliest known monumental engineering feats."
    },
    {
      "category": "culture",
      "text": "Tatreez, a UNESCO-recognized Palestinian cross-stitch embroidery tradition, uses distinct geometric motifs and colors that historically identified a wearer's home village."
    },
    {
      "category": "culture",
      "text": "Nablus has crafted traditional olive-oil soap in stone workshops for centuries and is widely celebrated as a historic home of knafeh, a warm cheese-and-pastry dessert."
    },
    {
      "category": "nature",
      "text": "Lying along the Great Rift Valley corridor, Palestine sits directly beneath one of the world's busiest bird migration flyways linking Eurasia and Africa."
    },
    {
      "category": "quirky",
      "text": "Palestine has no national currency of its own; daily transactions blend the Israeli new shekel with Jordanian dinars and U.S. dollars depending on the purchase."
    }
  ],
  "PT": [
    {
      "category": "records",
      "text": "Formalized by the Treaty of Windsor in 1386, the Anglo-Portuguese Alliance is the oldest diplomatic alliance in the world that still remains in force today."
    },
    {
      "category": "geography",
      "text": "Cabo da Roca, perched on windswept Atlantic cliffs west of Lisbon, marks the westernmost point of mainland Europe, inscribed with the line: \"Where the land ends and the sea begins.\""
    },
    {
      "category": "records",
      "text": "Founded in Lisbon in 1732, Livraria Bertrand holds the Guinness World Record as the oldest continuously operating bookstore in the world, surviving even the 1755 earthquake."
    },
    {
      "category": "nature",
      "text": "Portugal supplies roughly half of the world's natural cork, harvested sustainably by peeling bark from living cork oak trees every nine years without harming them."
    },
    {
      "category": "geography",
      "text": "Off the town of Nazaré, a 5-kilometer-deep underwater canyon funnels Atlantic swells into monstrous waves where surfers have ridden walls of water taller than 26 meters."
    },
    {
      "category": "culture",
      "text": "Over 250 million people speak Portuguese across four continents, yet more than 95 percent of its speakers live outside Portugal—mostly in Brazil and Lusophone Africa."
    },
    {
      "category": "history",
      "text": "Lisbon's catastrophic 1755 earthquake spurred systematic damage surveys considered the birth of modern seismology and led to Europe's earliest earthquake-resistant wooden building frames."
    },
    {
      "category": "culture",
      "text": "Hand-painted tin-glazed ceramic tiles called azulejos adorn Portuguese churches, palaces, train stations, and townhouses, functioning as both weatherproofing and narrative public art."
    },
    {
      "category": "science",
      "text": "In 2016, Portugal powered its entire national grid solely with renewable wind, solar, and hydro energy for 107 consecutive hours, and has since repeated even longer streaks."
    },
    {
      "category": "quirky",
      "text": "The University of Coimbra's baroque Joanina Library houses a resident colony of tiny bats that emerge nightly to eat paper-destroying insects while staff cover oak tables with leather sheets."
    }
  ],
  "PW": [
    {
      "category": "records",
      "text": "Ngerulmud, Palau's planned capital since 2006, is the world's least populous sovereign national capital, consisting mainly of neoclassical government buildings with virtually no permanent residents of its own."
    },
    {
      "category": "nature",
      "text": "Palau's marine Jellyfish Lake on Eil Malk island shelters golden jellyfish whose sting is too mild for humans to feel; their numbers surge into the millions in cool years but crash during warm El Niño events."
    },
    {
      "category": "records",
      "text": "In 2009, Palau established the world's first national shark sanctuary, prohibiting all commercial shark fishing across roughly 600,000 square kilometers of its surrounding Pacific waters."
    },
    {
      "category": "quirky",
      "text": "Every international visitor arriving in Palau must sign the Palau Pledge, a mandatory environmental oath stamped directly into their passport and written with help from Palauan children."
    },
    {
      "category": "geography",
      "text": "The Rock Islands Southern Lagoon, a UNESCO World Heritage site, features over 400 mushroom-shaped limestone islands enclosing more than 50 saltwater marine lakes—more than anywhere else on Earth."
    },
    {
      "category": "history",
      "text": "Long before European contact, ancient Palauans carved monumental stepped earthen terraces into Babeldaob's hillsides and erected dozens of enigmatic basalt monoliths at the ceremonial site of Badrulchau."
    },
    {
      "category": "culture",
      "text": "Traditional Palauan society is matrilineal, meaning clan membership, land inheritance, and chiefly titles pass through the mother's line, giving women central authority in family and community affairs."
    },
    {
      "category": "quirky",
      "text": "Palau's sky-blue flag displays a golden disk set slightly off-center toward the hoist—representing not the sun, but the full moon that guides traditional fishing, planting, and ceremonies."
    },
    {
      "category": "science",
      "text": "In 2020, Palau became the first nation to enforce a ban on sunscreens containing reef-toxic chemicals like oxybenzone and octinoxate, acting on marine research linking them to coral bleaching."
    },
    {
      "category": "culture",
      "text": "Traditional Palauan men's meeting houses, called bai, are built without metal nails and adorned with vividly painted wooden gables and beams depicting local myths and historical events."
    }
  ],
  "PY": [
    {
      "category": "quirky",
      "text": "Paraguay is the only UN member state whose national flag displays two different emblems: the national coat of arms on the front and the Treasury seal on the reverse."
    },
    {
      "category": "culture",
      "text": "Paraguay is a rare truly bilingual nation where the Indigenous Guaraní language is official alongside Spanish and spoken by the vast majority of citizens."
    },
    {
      "category": "records",
      "text": "Shared with Brazil on the Paraná River, the Itaipu Dam has generated more cumulative electricity—over 3 billion megawatt-hours—than any other power plant in history."
    },
    {
      "category": "geography",
      "text": "Alongside Bolivia, Paraguay is one of only two landlocked nations in the Americas, yet barge convoys and small shallow-draft vessels connect Asunción to the Atlantic via the Paraguay–Paraná rivers."
    },
    {
      "category": "geography",
      "text": "The Paraguay River splits the nation into two distinct regions: the fertile, populated east and the sparsely inhabited Gran Chaco wilderness covering roughly 60 percent of the country."
    },
    {
      "category": "history",
      "text": "Founded in 1537, Asunción earned the nickname \"Mother of Cities\" because Spanish expeditions departed from there to found numerous South American cities, including Buenos Aires's permanent settlement."
    },
    {
      "category": "history",
      "text": "In the 17th and 18th centuries, Jesuit missionaries and Guaraní artisans built flourishing communal towns in Paraguay, leaving striking red-sandstone UNESCO ruins at Trinidad and Jesús de Tavarangue."
    },
    {
      "category": "culture",
      "text": "Paraguay's signature beverage is tereré—yerba mate steeped in ice-cold water with crushed medicinal herbs—inscribed by UNESCO as Intangible Cultural Heritage of Humanity."
    },
    {
      "category": "nature",
      "text": "Eastern Paraguay sits above part of the Guaraní Aquifer—one of Earth's largest underground freshwater reservoirs—which it shares with Brazil, Argentina, and Uruguay."
    },
    {
      "category": "science",
      "text": "The natural zero-calorie sweetener stevia (Stevia rebaudiana), long called \"sweet herb\" by the Guaraní, is native to Paraguay and was first scientifically described there in 1899."
    }
  ],
  "QA": [
    {
      "category": "geography",
      "text": "Qatar is a flat desert peninsula jutting into the Persian Gulf whose highest natural point, Qurayn Abu al Bawl, rises just 103 meters above sea level."
    },
    {
      "category": "geography",
      "text": "Qatar shares a land border with only one country—Saudi Arabia—stretching roughly 87 kilometers across the southern base of the peninsula."
    },
    {
      "category": "records",
      "text": "Sharing the vast offshore North Field with Iran, Qatar holds one of Earth's largest natural gas reserves and ranks among the world's top LNG exporters."
    },
    {
      "category": "quirky",
      "text": "Qatar's maroon-and-white national flag has an 11:28 aspect ratio—the widest proportional shape of any country's flag—with nine serrated white points along the hoist."
    },
    {
      "category": "history",
      "text": "Long before oil and gas transformed Doha, Qatar's wealth centered on Gulf pearl diving, preserved at the UNESCO-listed 18th-century trading town of Al Zubarah."
    },
    {
      "category": "culture",
      "text": "Falconry remains so central to Qatari heritage that Doha's Souq Waqif features both a dedicated Falcon Souq and a specialized veterinary hospital exclusively for falcons."
    },
    {
      "category": "culture",
      "text": "Designed by architect Jean Nouvel, the National Museum of Qatar mimics the interlocking blades of a \"desert rose,\" a crystal cluster formed naturally in arid sands."
    },
    {
      "category": "nature",
      "text": "At Khor Al Adaid—known as Qatar's \"Inland Sea\"—towering golden sand dunes plunge directly into a tidal inlet of the Persian Gulf."
    },
    {
      "category": "nature",
      "text": "Every summer, hundreds of whale sharks gather off Qatar's northeastern coast to feed on tuna spawn, forming one of the largest known whale shark aggregations on Earth."
    },
    {
      "category": "science",
      "text": "For the 2022 World Cup, Qatar engineered Stadium 974—the tournament's first fully demountable venue—using 974 shipping containers matching its international dialing code."
    }
  ],
  "RO": [
    {
      "category": "records",
      "text": "Bucharest's Palace of the Parliament, built in the 1980s under Nicolae Ceaușescu, is the heaviest building on Earth, weighing around four million metric tons of marble, steel, and concrete."
    },
    {
      "category": "nature",
      "text": "Where the Danube meets the Black Sea, Romania's Danube Delta forms Europe's best-preserved river delta, sheltering over 300 bird species including most of Europe's white pelicans."
    },
    {
      "category": "geography",
      "text": "Sweeping in a forested arc across the country, Romania's Carpathian Mountains shelter one of Europe's largest remaining wild populations of brown bears, gray wolves, and Eurasian lynx."
    },
    {
      "category": "culture",
      "text": "In the northern village of Săpânța, the \"Merry Cemetery\" honors the deceased with vivid blue wooden crosses painted with folk scenes and humorous rhyming epitaphs."
    },
    {
      "category": "history",
      "text": "Though Bram Stoker never visited Romania, his 1897 novel Dracula borrowed its name from 15th-century Wallachian prince Vlad III, known as Vlad the Impaler."
    },
    {
      "category": "science",
      "text": "Romanian aviation pioneer Henri Coandă unveiled a propeller-less, piston-driven ducted-fan aircraft in Paris in 1910 and later identified the Coandă effect, the tendency of a fluid jet to follow a curved surface."
    },
    {
      "category": "records",
      "text": "At the 1976 Montreal Olympics, 14-year-old Romanian gymnast Nadia Comăneci earned the first perfect 10.0 in Olympic gymnastics history—a score the scoreboard could only display as \"1.00.\""
    },
    {
      "category": "nature",
      "text": "Sealed from sunlight for over five million years, Romania's Movile Cave sustains a bizarre sulfur-based underground ecosystem with dozens of blind, colorless species found nowhere else."
    },
    {
      "category": "culture",
      "text": "Carved directly into a limestone cliff overlooking the Danube's Iron Gates, the stone face of ancient Dacian king Decebalus rises over 40 meters, making it Europe's tallest rock sculpture."
    },
    {
      "category": "quirky",
      "text": "Near the village of Costești, bulbous Miocene sandstone concretions called trovants inspired local folklore as \"living stones,\" because rain erodes the surrounding sand to gradually expose their lumpy, cemented shapes."
    }
  ],
  "RS": [
    {
      "category": "science",
      "text": "Electrical pioneer Nikola Tesla was born to a Serbian family in 1856, and Belgrade's Nikola Tesla Museum safeguards his UNESCO-listed personal archives, historical instruments, working replicas, and ashes."
    },
    {
      "category": "history",
      "text": "The territory of modern Serbia was the birthplace of 17 or 18 Roman emperors—nearly a fifth of all Roman rulers—including Constantine the Great, born in ancient Naissus, today's Niš."
    },
    {
      "category": "culture",
      "text": "Serbia is one of the very few countries whose official language routinely uses two alphabets side by side, switching seamlessly between Cyrillic and Latin scripts in daily life."
    },
    {
      "category": "quirky",
      "text": "The English word \"vampire\" entered global languages via 18th-century reports of Serbian folk legends surrounding the vampir, becoming one of Serbia's most famous linguistic exports."
    },
    {
      "category": "history",
      "text": "At Lepenski Vir along the Danube's Iron Gates, archaeologists uncovered a 9,000-year-old Mesolithic village famed for trapezoidal homes and Europe's earliest monumental stone sculptures."
    },
    {
      "category": "science",
      "text": "Serbian astrophysicist Milutin Milanković calculated how long-term shifts in Earth's orbit and axial tilt drive global ice ages—cycles now known worldwide as Milankovitch cycles."
    },
    {
      "category": "nature",
      "text": "In southwestern Serbia's Uvac Special Nature Reserve, the Uvac River carves dramatic hairpin meanders through limestone canyons sheltering the largest colony of griffon vultures in the Balkans."
    },
    {
      "category": "culture",
      "text": "For over two decades starting in 2001, Novi Sad's 18th-century Petrovaradin Fortress hosted the EXIT Festival, which began in 2000 as a student democracy protest and became one of Europe's biggest music festivals."
    },
    {
      "category": "records",
      "text": "Serbia consistently ranks among the world's top producers and exporters of raspberries, earning the western town of Arilje a reputation as the country's \"raspberry capital.\""
    },
    {
      "category": "geography",
      "text": "On the slopes of Radan Mountain, Đavolja Varoš (\"Devil's Town\") is a surreal geological site of more than 200 eroded earth pyramids topped with balancing volcanic stone caps."
    }
  ],
  "RU": [
    {
      "category": "records",
      "text": "Spanning more than 17 million square kilometers across Europe and Asia, Russia covers roughly one-ninth of Earth's land surface and stretches across 11 consecutive time zones."
    },
    {
      "category": "records",
      "text": "Siberia's Lake Baikal is both the world's deepest lake at over 1,640 meters and its largest by volume, holding about one-fifth of all unfrozen liquid surface freshwater on Earth."
    },
    {
      "category": "science",
      "text": "In 1957 and 1961, the Soviet Union launched Sputnik 1—humanity's first artificial satellite—and sent cosmonaut Yuri Gagarin into orbit as the first human in space."
    },
    {
      "category": "geography",
      "text": "In the Bering Strait, Russia's Big Diomede Island sits less than four kilometers from Alaska's Little Diomede Island, yet the International Date Line runs between them, separating them by nearly a full day."
    },
    {
      "category": "science",
      "text": "Russian chemist Dmitri Mendeleev published the first widely recognized periodic table of elements in 1869, boldly leaving gaps to predict the properties of undiscovered elements."
    },
    {
      "category": "geography",
      "text": "Running over 9,200 kilometers from Moscow to Vladivostok, the Trans-Siberian Railway is the world's longest continuous rail line, crossing the Urals, Siberia's forests, and eight time zones."
    },
    {
      "category": "culture",
      "text": "Beneath Moscow's streets, dozens of Soviet-era Metro stations were designed as \"palaces for the people,\" decorated with marble columns, stained glass, mosaics, and ornate chandeliers."
    },
    {
      "category": "nature",
      "text": "The Siberian taiga forms Earth's largest contiguous forest belt, while the remote Kamchatka Peninsula bristles with more than two dozen active volcanoes along the Pacific Ring of Fire."
    },
    {
      "category": "history",
      "text": "Founded by Catherine the Great in 1764, St. Petersburg's State Hermitage Museum holds roughly three million artworks and artifacts across a complex centered on the Winter Palace."
    },
    {
      "category": "quirky",
      "text": "Russia's Kaliningrad Oblast is a Baltic Sea exclave completely cut off from mainland Russia, wedged between Poland and Lithuania hundreds of kilometers to the west."
    }
  ],
  "RW": [
    {
      "category": "geography",
      "text": "Known as the 'Land of a Thousand Hills,' Rwanda's rugged terrain sits so high that its lowest elevation is still roughly 950 meters above sea level."
    },
    {
      "category": "nature",
      "text": "Volcanoes National Park in northwestern Rwanda is one of the last refuges of the endangered mountain gorilla, made famous worldwide by primatologist Dian Fossey's decades of field research."
    },
    {
      "category": "quirky",
      "text": "On the last Saturday of every month, Rwandans take part in Umuganda, a nationwide morning of community service where citizens clear litter, plant trees, and repair local infrastructure."
    },
    {
      "category": "science",
      "text": "In 2016, Rwanda launched the world's first national commercial drone delivery network, using autonomous fixed-wing aircraft to parachute blood and vaccines to remote rural hospitals."
    },
    {
      "category": "quirky",
      "text": "Rwanda was one of the first countries on Earth to ban non-biodegradable plastic bags in 2008, with customs officers routinely checking travelers' luggage at airports and borders."
    },
    {
      "category": "records",
      "text": "Rwanda has repeatedly led the world in female political representation, with women consistently holding more than 60 percent of seats in its lower house of parliament."
    },
    {
      "category": "nature",
      "text": "Deep beneath Lake Kivu, on Rwanda's western border, lie vast dissolved pockets of methane and carbon dioxide—a rare geological hazard that Rwanda now extracts to generate electricity."
    },
    {
      "category": "culture",
      "text": "Almost everyone in Rwanda speaks Kinyarwanda, making it one of the very few sub-Saharan African nations where a single indigenous language unites virtually the entire population."
    },
    {
      "category": "nature",
      "text": "Nyungwe National Park preserves one of Africa's oldest montane rainforests, straddling the continental divide that feeds both the Congo River basin and the distant Nile."
    },
    {
      "category": "culture",
      "text": "Traditional Rwandan Imigongo art uses stylized geometric patterns sculpted from cow dung mixed with ash and natural pigments, creating bold black, white, and ochre reliefs."
    }
  ],
  "SA": [
    {
      "category": "records",
      "text": "Saudi Arabia is the largest country on Earth without a single permanent river, relying on underground aquifers and coastal desalination plants for fresh water."
    },
    {
      "category": "records",
      "text": "Rising 601 meters above Mecca, the Abraj Al Bait Clock Tower features the world's largest clock faces, each measuring 43 meters across."
    },
    {
      "category": "geography",
      "text": "Southern Saudi Arabia encompasses most of the Rub' al Khali—the \"Empty Quarter\"—Earth's largest continuous sand desert, with dunes towering over 250 meters high."
    },
    {
      "category": "history",
      "text": "Hegra, Saudi Arabia's first UNESCO World Heritage Site, preserves over 100 monumental tombs carved into sandstone cliffs by the ancient Nabataeans, the builders of Petra."
    },
    {
      "category": "history",
      "text": "In 1938, the discovery of commercial oil at Dammam Well No. 7—later nicknamed \"Prosperity Well\"—transformed Saudi Arabia into one of the world's foremost energy powers."
    },
    {
      "category": "culture",
      "text": "Mecca and Medina in western Saudi Arabia are Islam's two holiest cities, with millions of Muslims journeying to Mecca annually for the Hajj pilgrimage."
    },
    {
      "category": "culture",
      "text": "Serving lightly roasted, cardamom-spiced Arabic coffee (qahwa) from a curved dallah pot alongside dates is a UNESCO-recognized cornerstone of Saudi hospitality."
    },
    {
      "category": "nature",
      "text": "Despite the nation's arid interior, Saudi Arabia's Red Sea coast shelters thriving coral reefs whose corals have evolved remarkable tolerance to heat and high salinity."
    },
    {
      "category": "science",
      "text": "Saudi Arabia is the world's largest producer of desalinated water, operating massive coastal plants that convert Red Sea and Persian Gulf seawater into drinking water."
    },
    {
      "category": "quirky",
      "text": "Because Saudi Arabia's green flag bears the Islamic declaration of faith in white calligraphy, it is never flown at half-mast, even during periods of national mourning."
    }
  ],
  "SB": [
    {
      "category": "history",
      "text": "In 1568, Spanish navigator Álvaro de Mendaña named the archipelago after the biblical King Solomon, mistakenly hoping the islands held the legendary gold mines of Ophir."
    },
    {
      "category": "geography",
      "text": "Marovo Lagoon in the Solomon Islands is one of the world's largest saltwater lagoons, sheltered by a rare double barrier reef enclosing hundreds of forested volcanic islets."
    },
    {
      "category": "records",
      "text": "Rennell Island in the Solomon Islands is the world's largest raised coral atoll, and its UNESCO-listed southern third encloses Lake Tegano, a vast brackish lake inside a former lagoon."
    },
    {
      "category": "nature",
      "text": "Kavachi, one of the Pacific's most active submarine volcanoes, lies off the Solomon Islands and astonished scientists in 2015 when underwater cameras found sharks thriving inside its warm, acidic crater."
    },
    {
      "category": "history",
      "text": "During World War II, the narrow strait off Guadalcanal earned the grim nickname \"Ironbottom Sound\" after dozens of Allied and Japanese warships and hundreds of aircraft sank there."
    },
    {
      "category": "history",
      "text": "After his patrol boat PT-109 sank in the Solomon Islands in 1943, future U.S. President John F. Kennedy was rescued thanks to local scouts carrying his SOS carved on a coconut."
    },
    {
      "category": "science",
      "text": "Up to 10 percent of Indigenous Solomon Islanders have natural blond hair, which geneticists proved in 2012 arose independently from European blondness through a unique mutation in the TYRP1 gene."
    },
    {
      "category": "quirky",
      "text": "In Malaita's Langalanga Lagoon, artisans still hand-craft traditional shell money from polished strings of colored seashells, which remains in active use alongside modern cash for ceremonies and bride prices."
    },
    {
      "category": "culture",
      "text": "On Malaita, some coastal communities live on remarkable artificial islands built over centuries by piling coral boulders onto shallow lagoon reefs, originally created to escape inland raids and mosquitoes."
    },
    {
      "category": "nature",
      "text": "Part of the biodiverse Coral Triangle, the Solomon Islands also shelters unique land mammals, including the Vangunu giant rat—a tree-dwelling rodent capable of chewing through coconuts, scientifically confirmed in 2017."
    }
  ],
  "SC": [
    {
      "category": "records",
      "text": "Seychelles is Africa's smallest sovereign country by both land area and population, consisting of 115 granite and coral islands scattered across the Indian Ocean."
    },
    {
      "category": "geography",
      "text": "Unlike most oceanic archipelagos formed by volcanoes or coral reefs, Seychelles' inner islands are ancient granite remnants of the Gondwana supercontinent left adrift millions of years ago."
    },
    {
      "category": "records",
      "text": "The rare coco de mer palm, native to Praslin and Curieuse islands, produces the largest and heaviest seed in the plant kingdom, often weighing over 15 kilograms."
    },
    {
      "category": "nature",
      "text": "Aldabra, one of the world's largest coral atolls, shelters more than 100,000 wild Aldabra giant tortoises—roughly matching or outnumbering the country's entire human population."
    },
    {
      "category": "quirky",
      "text": "Victoria, on Mahé Island, is one of the smallest national capitals on Earth and features a silver-painted miniature replica of London's Little Ben clock tower at its main crossroads."
    },
    {
      "category": "science",
      "text": "In 2018, Seychelles issued the world's first sovereign 'blue bond,' raising capital specifically to expand marine protected areas and support sustainable fisheries across its vast ocean territory."
    },
    {
      "category": "quirky",
      "text": "Seychelles' national flag radiates five bold diagonal bands of blue, yellow, red, white, and green from the bottom-left corner, a rare sunburst-style design adopted in 1996."
    },
    {
      "category": "geography",
      "text": "Although its land covers just 455 square kilometers, Seychelles' Exclusive Economic Zone spans roughly 1.4 million square kilometers of ocean—over 3,000 times its land area."
    },
    {
      "category": "history",
      "text": "Uninhabited until French settlers established spice plantations in 1770, the archipelago was named after Jean Moreau de Séchelles, France's finance minister under King Louis XV."
    },
    {
      "category": "culture",
      "text": "Seychellois Creole, French, and English are all official languages, and vibrant moutya—a rhythmic dance born among enslaved Africans around beach bonfires—earned UNESCO heritage recognition in 2021."
    }
  ],
  "SD": [
    {
      "category": "records",
      "text": "Sudan boasts more ancient pyramids than Egypt, with over 200 steep-sided royal tombs built by the Kingdom of Kush at sites like Meroë, Nuri, and El-Kurru."
    },
    {
      "category": "geography",
      "text": "At Khartoum, the White Nile from East Africa and the Blue Nile from Ethiopia's highlands merge at a dramatic confluence called al-Mogran to form the Nile."
    },
    {
      "category": "history",
      "text": "Beginning around 2500 BCE, the Nubian Kingdom of Kerma in northern Sudan flourished as one of Africa's earliest major urban civilizations, famed for its mudbrick Deffufa temples."
    },
    {
      "category": "history",
      "text": "In the 8th century BCE, Kushite rulers from Sudan conquered Egypt and reigned for nearly a century as Egypt's 25th Dynasty, often called the \"Black Pharaohs.\""
    },
    {
      "category": "nature",
      "text": "Sanganeb Atoll in Sudan's Red Sea waters is the only true coral atoll in the entire Red Sea and forms part of a UNESCO World Heritage marine park."
    },
    {
      "category": "geography",
      "text": "Before South Sudan's secession in 2011, Sudan was Africa's largest country; today it remains the continent's third-largest nation, behind Algeria and the Democratic Republic of the Congo."
    },
    {
      "category": "culture",
      "text": "Traditional Sudanese jebena coffee ceremonies involve roasting green beans over charcoal, grinding them with ginger or cardamom, and pouring the brew from a long-necked clay pot."
    },
    {
      "category": "nature",
      "text": "The Marrah Mountains in western Sudan rise over 3,000 meters above the arid Sahel, cradling Deriba Caldera—a volcanic crater containing two contrasting saline and freshwater lakes."
    },
    {
      "category": "science",
      "text": "Ancient Meroitic script, developed in Sudan's Kingdom of Kush around 300 BCE, remains an archaeological mystery: scholars can pronounce its letters, but much of the language is still undeciphered."
    },
    {
      "category": "quirky",
      "text": "Between Sudan and Egypt lies Bir Tawil, a barren 2,060-square-kilometer trapezoid of desert that neither country claims because asserting ownership would weaken claims to the Halaib Triangle."
    }
  ],
  "SE": [
    {
      "category": "records",
      "text": "Official statistics count 267,570 islands across Sweden's archipelagos and lakes, giving it the world's largest island tally in many rankings, though counts vary by mapping criteria."
    },
    {
      "category": "history",
      "text": "Sweden's 1766 Freedom of the Press Act was the world's first constitutional law abolishing censorship and guaranteeing public access to official government documents."
    },
    {
      "category": "culture",
      "text": "Sweden's constitutional right of Allemansrätten (\"everyman's right\") lets anyone roam, forage berries, and camp responsibly on almost any uncultivated land, even private property."
    },
    {
      "category": "science",
      "text": "The Celsius temperature scale was invented in 1742 by Swedish astronomer Anders Celsius, who originally set water's boiling point at 0° and freezing at 100°."
    },
    {
      "category": "nature",
      "text": "In Swedish Lapland, Abisko National Park sits in a mountain rain shadow that gives it some of Scandinavia's clearest skies for viewing the northern lights."
    },
    {
      "category": "quirky",
      "text": "Every winter since 1989, artisans in Jukkasjärvi build the Icehotel entirely from snow and clear ice harvested from the frozen Torne River, which melts each spring."
    },
    {
      "category": "culture",
      "text": "Stockholm's metro system is nicknamed the world's longest art gallery, with more than 90 of its stations decorated with murals, mosaics, and bedrock sculptures."
    },
    {
      "category": "history",
      "text": "The 17th-century Swedish warship Vasa sank minutes into its 1628 maiden voyage and was salvaged almost intact 333 years later for display in Stockholm."
    },
    {
      "category": "geography",
      "text": "The 16-kilometer Øresund fixed link connects Sweden's city of Malmö directly to Copenhagen, transitioning from a cable-stayed bridge onto an artificial island and underwater tunnel."
    },
    {
      "category": "science",
      "text": "The three-point seatbelt, now standard in cars worldwide, was invented in 1959 by Swedish engineer Nils Bohlin, and Volvo left the patent open for all manufacturers."
    }
  ],
  "SG": [
    {
      "category": "geography",
      "text": "Singapore has expanded its land area by roughly a quarter since 1965 through massive coastal land reclamation, transforming an archipelago of over 60 islets."
    },
    {
      "category": "quirky",
      "text": "Since 1992, Singapore has banned the import and sale of chewing gum, with narrow exceptions introduced in 2004 for therapeutic dental and nicotine gums sold by pharmacists."
    },
    {
      "category": "records",
      "text": "Jewel Changi Airport houses the Rain Vortex, the world's tallest indoor waterfall, plunging 40 meters through a glass-and-steel dome surrounded by a terraced tropical forest."
    },
    {
      "category": "culture",
      "text": "Singapore's hawker culture—open-air food centers serving affordable dishes from Chinese, Malay, and Indian traditions—was inscribed on UNESCO's Intangible Cultural Heritage list in 2020."
    },
    {
      "category": "nature",
      "text": "Singapore's smooth-coated otters returned after decades of river cleanup and now thrive in urban waterways, regularly spotted swimming past Marina Bay's skyscrapers."
    },
    {
      "category": "history",
      "text": "Founded in 1859, the Singapore Botanic Gardens became a UNESCO World Heritage Site in 2015 and played a pivotal role in sparking Southeast Asia's 19th-century rubber boom."
    },
    {
      "category": "science",
      "text": "To build water independence, Singapore pioneered NEWater—reclaimed wastewater purified via microfiltration, reverse osmosis, and ultraviolet disinfection—meeting a major share of national demand."
    },
    {
      "category": "quirky",
      "text": "Singapore's famous Merlion—a half-lion, half-fish statue—is not an ancient mythical beast, but a 1964 logo originally designed for the Singapore Tourist Promotion Board."
    },
    {
      "category": "culture",
      "text": "Singapore recognizes four official languages—English, Malay, Mandarin, and Tamil—while Malay serves as the ceremonial national language used in its national anthem."
    },
    {
      "category": "geography",
      "text": "Though its longitude near 104°E places it naturally in UTC+7, Singapore uses the UTC+8 time zone, aligning its clocks with Malaysia, Beijing, and Perth and shifting solar noon to about 1:00 p.m."
    }
  ],
  "SI": [
    {
      "category": "geography",
      "text": "Roughly 60 percent of Slovenia is covered by forest, making it one of Europe's greenest countries—so densely wooded that wild brown bears still roam not far from Ljubljana."
    },
    {
      "category": "nature",
      "text": "Inside Slovenia's Postojna Cave lives the olm, a blind, pale, eel-like cave salamander that can survive for years without food and live for up to a century."
    },
    {
      "category": "culture",
      "text": "The world-famous white Lipizzaner horses of Vienna's Spanish Riding School trace both their bloodline and their name to Lipica, a Slovenian stud farm founded in 1580."
    },
    {
      "category": "records",
      "text": "Growing beside the Drava River in Maribor, Slovenia's Old Vine is more than 400 years old and holds the Guinness World Record as the oldest living grapevine still bearing fruit."
    },
    {
      "category": "geography",
      "text": "Slovenia's Kras Plateau gave its name to \"karst\" topography worldwide—the limestone landscapes of sinkholes, disappearing rivers, and caverns studied by geologists everywhere."
    },
    {
      "category": "culture",
      "text": "Beekeeping is so deeply embedded in Slovenian life—with roughly one in 200 residents keeping hives—that Slovenia led the UN campaign establishing World Bee Day on May 20."
    },
    {
      "category": "history",
      "text": "Built directly into the mouth of a 123-meter-high limestone cliff, Predjama Castle—rebuilt in Renaissance style in 1570 on a 13th-century fortress site—holds the Guinness World Record as Earth's largest cave castle."
    },
    {
      "category": "science",
      "text": "In 1872, Slovenia's Postojna Cave installed the world's first underground cave railway, carrying visitors deep into its stalactite caverns on a rail network still operating today."
    },
    {
      "category": "quirky",
      "text": "Slovenia's national flag and coat of arms feature Mount Triglav, its highest peak, and local tradition holds that every Slovenian should climb the 2,864-meter summit at least once."
    },
    {
      "category": "nature",
      "text": "Winding through the Julian Alps over white limestone beds, the Soča River is celebrated for its vivid emerald-turquoise water and its stronghold of rare marble trout, a species endemic to the Adriatic basin."
    }
  ],
  "SK": [
    {
      "category": "records",
      "text": "Slovakia has one of the world's highest densities of castles per capita, with more than 180 castles and over 400 manor houses scattered across its hills and river valleys."
    },
    {
      "category": "geography",
      "text": "Bratislava is the only national capital in the world that directly borders two other sovereign countries, meeting both Austria and Hungary at its city edge."
    },
    {
      "category": "records",
      "text": "Slovakia leads the world in automobile production per capita, with major plants assembling roughly one million vehicles a year for a nation of about 5.4 million people."
    },
    {
      "category": "nature",
      "text": "Beneath Slovakia's karst mountains lie over 6,000 caves, including the UNESCO-listed Ochtinská Aragonite Cave—one of only a few aragonite caves open to visitors worldwide."
    },
    {
      "category": "history",
      "text": "In 1993, Czechoslovakia dissolved peacefully into Slovakia and the Czech Republic in the \"Velvet Divorce,\" one of modern history's rare bloodless separations of a nation-state."
    },
    {
      "category": "science",
      "text": "Founded in 1762 under Empress Maria Theresa, the Mining Academy in Banská Štiavnica was one of the world's first technical universities, pioneering modern metallurgy and mining engineering."
    },
    {
      "category": "culture",
      "text": "In the mountain village of Čičmany, traditional dark-timber log houses are hand-painted with intricate white geometric folk motifs inspired by local embroidery."
    },
    {
      "category": "history",
      "text": "Operating continuously since 1328, the Kremnica Mint in central Slovakia is one of the world's oldest active mints and still strikes the country's euro coins today."
    },
    {
      "category": "nature",
      "text": "Often nicknamed the world's smallest alpine-style mountain range, the High Tatras along the Polish border pack jagged 2,600-meter granite peaks and glacial lakes into a remarkably compact 26-kilometer ridge."
    },
    {
      "category": "quirky",
      "text": "Excluding Vatican City and Rome, Bratislava and Vienna are Europe's closest national capitals—about 60 kilometers apart—and were once connected by a suburban electric tram line."
    }
  ],
  "SL": [
    {
      "category": "history",
      "text": "Freetown was established in 1792 as a haven for freed Black Loyalists and later liberated Africans rescued from slave ships, giving the capital its enduring name."
    },
    {
      "category": "geography",
      "text": "Sierra Leone's name comes from the Portuguese Serra Leoa, meaning 'Lion Mountains,' inspired in 1462 by coastal hills around Freetown whose storm-echoing peaks reminded sailors of roaring lions."
    },
    {
      "category": "culture",
      "text": "Although English is the official language, Krio—an English-based creole blended with West African languages—serves as the vibrant everyday lingua franca spoken across virtually the entire country."
    },
    {
      "category": "nature",
      "text": "Tiwai Island, a forested sanctuary in the Moa River, boasts one of the highest concentrations of primate species anywhere on Earth, alongside the elusive pygmy hippopotamus."
    },
    {
      "category": "history",
      "text": "A giant kapok known as the Cotton Tree stood in central Freetown for centuries as a symbol of freed settlers' liberty until a fierce storm felled it in 2023."
    },
    {
      "category": "records",
      "text": "Founded in 1827 as a missionary college and affiliated with Durham University in 1876, Freetown's Fourah Bay College became West Africa's first Western-style university, earning the city the nickname 'Athens of West Africa.'"
    },
    {
      "category": "nature",
      "text": "Tacugama Chimpanzee Sanctuary, tucked into rainforest hills just outside Freetown, helps protect western chimpanzees—which Sierra Leone officially adopted as its national animal in 2019."
    },
    {
      "category": "records",
      "text": "In 1972, miners in Sierra Leone unearthed the Star of Sierra Leone, a 968.9-carat rough diamond that remains one of the largest gem-quality diamonds ever discovered."
    },
    {
      "category": "geography",
      "text": "Freetown overlooks one of the largest natural deep-water harbors in the world, framed directly by emerald rainforest mountains plunging down to golden Atlantic beaches."
    },
    {
      "category": "quirky",
      "text": "In 2022, Sierra Leone redenominated its currency, the leone, by chopping three zeros off its banknotes—turning an old 10,000-leone bill into a sleek new 10-leone note."
    }
  ],
  "SM": [
    {
      "category": "records",
      "text": "Founded according to tradition in 301 CE by a Christian stonemason fleeing Roman persecution, San Marino is widely recognized as the world's oldest surviving republic."
    },
    {
      "category": "geography",
      "text": "Entirely landlocked inside north-central Italy, San Marino is one of only three countries on Earth completely surrounded by a single nation, alongside Vatican City and Lesotho."
    },
    {
      "category": "history",
      "text": "San Marino's governing system still draws directly on its Statutes of 1600, making it home to one of the oldest written constitutional frameworks still shaping a modern state."
    },
    {
      "category": "quirky",
      "text": "Instead of a single president or monarch, San Marino is jointly led by two Captains Regent elected every six months—the shortest regular head-of-state term in the world."
    },
    {
      "category": "history",
      "text": "In 1861, San Marino granted honorary citizenship to Abraham Lincoln, who replied that although the republic's dominion was small, it was \"one of the most honored in all history.\""
    },
    {
      "category": "culture",
      "text": "Perched along the jagged ridge of Mount Titano, San Marino's medieval Three Towers—Guaita, Cesta, and Montale—appear on both the national flag and coat of arms."
    },
    {
      "category": "quirky",
      "text": "Although not a member of the European Union, San Marino uses the euro under a formal monetary agreement and mints its own scarce, highly collectible euro coins."
    },
    {
      "category": "records",
      "text": "At the Tokyo 2020 Olympics, San Marino became the least populous nation ever to win an Olympic medal, earning three medals across trap shooting and wrestling."
    },
    {
      "category": "history",
      "text": "During World War II, officially neutral San Marino sheltered roughly 100,000 Italian refugees—more than six times its own population at the time."
    },
    {
      "category": "nature",
      "text": "Rising to 739 meters above sea level overlooking the Adriatic coast, Mount Titano is a Miocene limestone ridge formed from an ancient seabed whose rocks preserve marine fossils and prehistoric whale remains."
    }
  ],
  "SN": [
    {
      "category": "geography",
      "text": "The Cap-Vert Peninsula near Dakar includes Pointe des Almadies, the westernmost point on the entire African mainland."
    },
    {
      "category": "geography",
      "text": "Senegal completely surrounds The Gambia on land except for a narrow Atlantic coastline, wrapping around its smaller neighbor like a horseshoe."
    },
    {
      "category": "nature",
      "text": "Lake Retba, known locally as Lac Rose, glows a striking bubblegum pink during the dry season thanks to salt-loving microalgae thriving in water nearly as salty as the Dead Sea."
    },
    {
      "category": "history",
      "text": "Just off Dakar lies Gorée Island, a UNESCO World Heritage site whose pastel-colored House of Slaves stands as a poignant memorial to the transatlantic slave trade."
    },
    {
      "category": "culture",
      "text": "Traditional Senegalese wrestling, called Laamb, blends grappling with pre-match drumming, chants, and dance—and rivals football as the country's most passionately followed spectator sport."
    },
    {
      "category": "records",
      "text": "Rising roughly 50 meters above a hilltop in Dakar, the bronze African Renaissance Monument is the tallest statue in Africa, standing taller than the Statue of Liberty itself."
    },
    {
      "category": "culture",
      "text": "Senegal's national dish, thieboudienne—a fragrant one-pot meal of fish, broken rice, and tomato-stewed vegetables—was inscribed by UNESCO in 2021 as Intangible Cultural Heritage of Humanity."
    },
    {
      "category": "nature",
      "text": "Djoudj National Bird Sanctuary in the Senegal River delta is one of the world's great wetland refuges, hosting millions of migratory birds crossing the Sahara each year."
    },
    {
      "category": "history",
      "text": "Senegal's first president, Léopold Sédar Senghor, was also an acclaimed poet who co-founded the Négritude literary movement and became the first African elected to the prestigious Académie Française."
    },
    {
      "category": "quirky",
      "text": "For nearly three decades, Dakar gave its name to the grueling Paris–Dakar Rally, whose sandy finish near Lake Retba became world-famous even after the race moved to other continents."
    }
  ],
  "SO": [
    {
      "category": "records",
      "text": "Somalia has the longest coastline on the African mainland, stretching roughly 3,025 kilometers along both the Gulf of Aden and the Indian Ocean."
    },
    {
      "category": "geography",
      "text": "Cape Guardafui, at the tip of Somalia's Horn of Africa peninsula, juts dramatically into the sea where the Gulf of Aden meets the Indian Ocean."
    },
    {
      "category": "history",
      "text": "At Laas Geel in northern Somalia, remarkably vivid Neolithic cave paintings—estimated to be around 5,000 years old—depict ceremonial cattle, herders, and domesticated dogs in striking red and white pigments."
    },
    {
      "category": "history",
      "text": "Ancient Egyptians traded with a storied coastal realm called the Land of Punt—widely believed to include parts of modern Somalia—prized for its fragrant frankincense and myrrh."
    },
    {
      "category": "culture",
      "text": "Somalia has long been nicknamed the 'Nation of Poets' because intricate oral poetry, governed by strict alliteration rules, historically settled disputes, recorded history, and spread news across nomadic communities."
    },
    {
      "category": "nature",
      "text": "Somalia is home to one of the world's largest populations of dromedary camels, whose milk and resilience have sustained pastoral livelihoods across its arid plains for millennia."
    },
    {
      "category": "culture",
      "text": "Somali cuisine reflects centuries of Indian Ocean and Italian ties, famously pairing spiced rice or banana-topped dishes with pasta (baasto) served alongside rich stews."
    },
    {
      "category": "science",
      "text": "Despite decades of conflict disrupting traditional banking, Somalia became an early African pioneer in mobile money, with digital phone wallets powering everyday purchases from city markets to rural stalls."
    },
    {
      "category": "quirky",
      "text": "Until 1972, Somali had no single official script; after adopting a Latin alphabet, a mass literacy campaign sent thousands of students into rural areas to teach reading and writing."
    },
    {
      "category": "nature",
      "text": "The rugged Cal Madow mountain range along northern Somalia's coast traps moist air and mist off the Gulf of Aden, sustaining a rare cloud-forest oasis of frankincense trees and endemic birds above arid lowlands."
    }
  ],
  "SR": [
    {
      "category": "records",
      "text": "With more than 90 percent of its territory blanketed in tropical rainforest, Suriname holds the highest share of forest cover of any sovereign country in the world."
    },
    {
      "category": "geography",
      "text": "Suriname is the smallest independent country in South America by land area, yet its interior is so densely forested that most residents live along the northern coast."
    },
    {
      "category": "history",
      "text": "Under the 1667 Treaty of Breda, the Dutch kept control of Suriname while England retained New Amsterdam, the colonial settlement later renamed New York City."
    },
    {
      "category": "culture",
      "text": "Suriname is the only sovereign nation outside Europe where Dutch is the sole official language, though Sranan Tongo serves widely as an everyday lingua franca."
    },
    {
      "category": "culture",
      "text": "In downtown Paramaribo, the Keizerstraat Mosque and the Neveh Shalom Synagogue stand directly side by side, symbolizing Suriname's longstanding tradition of religious coexistence."
    },
    {
      "category": "nature",
      "text": "Suriname's Galibi Nature Reserve shelters major nesting beaches for giant leatherback sea turtles, which return annually to lay eggs near the mouth of the Marowijne River."
    },
    {
      "category": "history",
      "text": "Paramaribo's Historic Inner City, a UNESCO World Heritage site, preserves an original 17th- and 18th-century Dutch street grid lined with distinctive 18th- and 19th-century wooden colonial buildings."
    },
    {
      "category": "quirky",
      "text": "Despite bordering Brazil, Guyana, and French Guiana, Suriname drives on the left side of the road—one of only two mainland South American nations to do so, alongside Guyana."
    },
    {
      "category": "culture",
      "text": "Surinamese cuisine blends Javanese, Hindustani, Creole, Maroon, Chinese, and Indigenous traditions, making dishes like roti, saoto soup, and baked pom beloved national staples."
    },
    {
      "category": "science",
      "text": "Drawing on her 1699 expedition to Suriname, naturalist Maria Sibylla Merian published groundbreaking illustrations of insect metamorphosis in 1705, helping pioneer modern entomology."
    }
  ],
  "SS": [
    {
      "category": "records",
      "text": "South Sudan is the world's youngest internationally recognized sovereign nation, having gained independence from Sudan on July 9, 2011 after a referendum."
    },
    {
      "category": "nature",
      "text": "The Sudd, fed by the White Nile in South Sudan, is one of the world's largest tropical wetlands and seasonally swells to over 50,000 square kilometers."
    },
    {
      "category": "nature",
      "text": "South Sudan hosts one of Earth's largest land mammal migrations, as millions of white-eared kob, tiang, and Mongalla gazelle trek annually across Boma and Bandingilo National Parks."
    },
    {
      "category": "culture",
      "text": "The Dinka and Nuer peoples of South Sudan are renowned for traditional cattle-camp cultures where prized oxen inspire personal songs, poetry, and men's bull-names."
    },
    {
      "category": "culture",
      "text": "South Sudan is home to more than 60 indigenous ethnic groups and languages, with English serving as the official language alongside widely spoken Juba Arabic."
    },
    {
      "category": "geography",
      "text": "The White Nile enters South Sudan from Uganda as the Bahr al-Jabal, winding northward through vast floodplains before joining the Sobat River near Malakal."
    },
    {
      "category": "quirky",
      "text": "South Sudan's national flag features six distinct colors—black, red, green, white, blue, and yellow—making it one of the most colorful geometric flags in the world."
    },
    {
      "category": "geography",
      "text": "In 2011, South Sudan's government approved plans to build a new planned capital at Ramciel near the country's geographic center, though Juba remains the active capital."
    },
    {
      "category": "history",
      "text": "After gaining independence in July 2011, South Sudan was admitted as the 54th member state of the African Union and the 193rd member of the United Nations."
    },
    {
      "category": "science",
      "text": "The floating papyrus mats of the Sudd wetland evaporate so much White Nile water that engineers once excavated the unfinished Jonglei Canal to bypass the swamp."
    }
  ],
  "ST": [
    {
      "category": "geography",
      "text": "This two-island nation sits in the Gulf of Guinea right along the equator, which passes directly across the tiny southern islet of Ilhéu das Rolas."
    },
    {
      "category": "records",
      "text": "São Tomé and Príncipe is Africa's second-smallest sovereign country by both area and population, covering roughly 1,000 square kilometers across its volcanic islands."
    },
    {
      "category": "geography",
      "text": "Rising sharply from the rainforest of São Tomé, Pico Cão Grande is a dramatic needle-shaped volcanic plug that towers more than 300 meters above the surrounding jungle canopy."
    },
    {
      "category": "history",
      "text": "Uninhabited before Portuguese navigators arrived in the 1470s, the islands became an early center of sugar cultivation and, in the early 1900s, briefly the world's largest cocoa producer."
    },
    {
      "category": "nature",
      "text": "Because the islands formed volcanically and were never joined to mainland Africa, they evolved extraordinary endemism—including the world's smallest ibis and the world's largest sunbird."
    },
    {
      "category": "culture",
      "text": "Historic plantation estates called roças still dot the lush hills with colonial-era cocoa drying sheds and narrow-gauge railway tracks left behind by the islands' cacao boom."
    },
    {
      "category": "culture",
      "text": "Alongside Portuguese, islanders speak three distinct Portuguese-based creole languages—Forro, Lung'ie, and Angolar—reflecting centuries of blending between African and European communities."
    },
    {
      "category": "nature",
      "text": "Príncipe Island and its surrounding waters were designated a UNESCO Biosphere Reserve in 2012, protecting pristine rainforests and vital nesting beaches for endangered sea turtles."
    },
    {
      "category": "science",
      "text": "In May 1919, British astrophysicist Arthur Eddington traveled to Príncipe to photograph a total solar eclipse, providing landmark observational proof of Albert Einstein's general theory of relativity."
    },
    {
      "category": "quirky",
      "text": "The country's capital shares its exact name with the main island, while the smaller island of Príncipe was named for the Portuguese crown prince who collected its sugar taxes."
    }
  ],
  "SV": [
    {
      "category": "records",
      "text": "At roughly 21,000 square kilometers, El Salvador is the smallest country on the American mainland yet also its most densely populated nation."
    },
    {
      "category": "geography",
      "text": "El Salvador is the only country in Central America without a Caribbean coastline, opening exclusively onto the Pacific Ocean along its southern border."
    },
    {
      "category": "nature",
      "text": "Known as the \"Land of Volcanoes,\" El Salvador includes Izalco, which erupted so constantly from 1770 to 1958 that sailors called it the \"Lighthouse of the Pacific.\""
    },
    {
      "category": "history",
      "text": "Buried under volcanic ash around 600 CE, the ancient Maya farming village of Joya de Cerén is nicknamed the \"Pompeii of the Americas\" for preserving everyday earthen homes intact."
    },
    {
      "category": "quirky",
      "text": "In 2021, El Salvador became the first country to adopt Bitcoin as legal tender alongside the U.S. dollar (which replaced the colón in 2001), before repealing Bitcoin's mandatory legal-tender status in 2025."
    },
    {
      "category": "culture",
      "text": "El Salvador's national dish is the pupusa—a thick, stuffed corn or rice flatbread—so beloved that the nation celebrates National Pupusa Day every second Sunday of November."
    },
    {
      "category": "science",
      "text": "Tapping the subterranean heat beneath its volcanic chains, El Salvador generates roughly a fifth to a quarter of its national electricity from geothermal power plants."
    },
    {
      "category": "geography",
      "text": "Lake Ilopango, El Salvador's largest natural lake, fills a vast volcanic caldera blasted open by a cataclysmic 5th-century eruption around 431 CE that blanketed much of Central America in ash."
    },
    {
      "category": "nature",
      "text": "Every few years, El Salvador's volcanic Lake Coatepeque dramatically shifts from deep blue to vivid turquoise, driven by volcanic mineral upwelling and microscopic algae blooms."
    },
    {
      "category": "history",
      "text": "In July 1969, border and migration tensions with Honduras ignited a four-day conflict dubbed the \"Football War\" after erupting right after fierce World Cup qualifying matches."
    }
  ],
  "SY": [
    {
      "category": "records",
      "text": "Damascus is widely regarded as one of the world's oldest continuously inhabited cities, with archaeological traces of permanent settlement stretching back at least 5,000 years."
    },
    {
      "category": "history",
      "text": "Excavations at the ancient coastal city of Ugarit uncovered one of history's earliest known alphabets, a 30-letter cuneiform script used around the 14th century BCE."
    },
    {
      "category": "records",
      "text": "The world's oldest surviving substantially complete piece of musical notation—a 3,400-year-old Hurrian hymn to the goddess Nikkal—was found inscribed on a clay tablet at Ugarit in Syria."
    },
    {
      "category": "culture",
      "text": "Villages northeast of Damascus, most famously Maaloula, are among the last places on Earth where Western Neo-Aramaic—closely related to the language of Jesus—is still spoken."
    },
    {
      "category": "science",
      "text": "Hama is renowned for its giant wooden waterwheels, or norias, standing up to 20 meters tall, which lifted Orontes River water into stone aqueducts using only the river's current."
    },
    {
      "category": "history",
      "text": "Originally fortified in 1031 and expanded by the Knights Hospitaller across the 12th and 13th centuries, Krak des Chevaliers is a remarkably preserved concentric Crusader castle atop a volcanic ridge."
    },
    {
      "category": "culture",
      "text": "Aleppo soap, made from olive oil and fragrant laurel berry oil in northern Syria for centuries, is one of the oldest hard bar soaps and inspired Europe's Marseille and Castile soaps."
    },
    {
      "category": "geography",
      "text": "The Euphrates, Western Asia's longest river, cuts diagonally across eastern Syria through arid steppe before entering Iraq, carving a fertile corridor along ancient trade routes."
    },
    {
      "category": "nature",
      "text": "Thought extinct in the Middle East for decades, a tiny wild breeding colony of endangered northern bald ibises was rediscovered near Palmyra in 2002, though the Syrian colony later died out."
    },
    {
      "category": "quirky",
      "text": "The English word \"damask\" for patterned woven fabric and the \"damson\" plum both derive their names from Damascus, reflecting the city's historic fame as a Silk Road hub."
    }
  ],
  "SZ": [
    {
      "category": "history",
      "text": "Formerly called Swaziland, the kingdom officially renamed itself Eswatini—\"land of the Swazis\"—in 2018 to mark 50 years of independence and avoid confusion with Switzerland."
    },
    {
      "category": "records",
      "text": "Ngwenya Mine in northwestern Eswatini is one of the world's oldest known mines, where early humans extracted red ochre iron ore over 40,000 years ago."
    },
    {
      "category": "geography",
      "text": "Landlocked between South Africa and Mozambique, Eswatini is mainland Africa's second-smallest country, measuring roughly 200 kilometers north to south and 130 kilometers across."
    },
    {
      "category": "quirky",
      "text": "Eswatini maintains two capitals: Mbabane handles day-to-day administration, while nearby Lobamba serves as the royal and legislative capital housing Parliament and the Queen Mother's palace."
    },
    {
      "category": "culture",
      "text": "Eswatini is Africa's last remaining absolute monarchy, symbolically co-led by the king, known as the Lion, and the Queen Mother, revered as the She-Elephant."
    },
    {
      "category": "geography",
      "text": "Sibebe Rock near Mbabane is one of the world's largest exposed granite domes, a three-billion-year-old pluton soaring 350 meters above the surrounding valley."
    },
    {
      "category": "culture",
      "text": "Each year, tens of thousands of unmarried young women gather at Lobamba for Umhlanga, the Reed Dance, delivering freshly cut reeds to reinforce the Queen Mother's residence."
    },
    {
      "category": "nature",
      "text": "Despite its compact size, Eswatini spans four distinct ecological zones—from misty mountainous Highveld to warm Lowveld savanna—all crossable in a single afternoon drive."
    },
    {
      "category": "nature",
      "text": "Through intensive protection at reserves like Mkhaya and Hlane, Eswatini achieved a remarkable conservation comeback, restoring both black and white rhinos after local extinction."
    },
    {
      "category": "science",
      "text": "Northwestern Eswatini sits atop the ancient Barberton Greenstone Belt, whose rocks exceed three billion years in age and preserve early geological clues to primitive oceans and life."
    }
  ],
  "TD": [
    {
      "category": "records",
      "text": "Emi Koussi, a vast shield volcano in northern Chad's Tibesti Mountains, rises 3,445 meters and is the highest peak in the entire Sahara Desert."
    },
    {
      "category": "science",
      "text": "In 2001, fossil hunters in Chad's Djurab Desert discovered \"Toumaï\" (Sahelanthropus tchadensis), a roughly 7-million-year-old skull among the oldest known fossils in the human lineage."
    },
    {
      "category": "science",
      "text": "Northern Chad's Bodélé Depression is the single largest source of atmospheric mineral dust on Earth, blowing nutrient-rich dust across the Atlantic to fertilize the Amazon rainforest."
    },
    {
      "category": "geography",
      "text": "The Lakes of Ounianga, a UNESCO World Heritage Site in the hyper-arid Sahara, consist of 18 interconnected desert lakes sustained by ancient fossil groundwater."
    },
    {
      "category": "geography",
      "text": "Chad takes its name from Lake Chad—from the Kanuri word for \"large expanse of water\"—even though the shallow lake has shrunk dramatically since the 1960s."
    },
    {
      "category": "nature",
      "text": "Deep inside the Saharan canyons of the Ennedi Plateau, the Guelta d'Archei oasis shelters a tiny relict population of West African crocodiles surviving from the Green Sahara era."
    },
    {
      "category": "history",
      "text": "The Ennedi Massif's sandstone cliffs preserve thousands of prehistoric rock paintings chronicling the Sahara's shift from lush grasslands with giraffes and cattle to an arid desert crossed by horsemen and camels."
    },
    {
      "category": "history",
      "text": "For more than a thousand years, the Kanem-Bornu Empire flourished around Lake Chad as one of Africa's longest-lasting states and a powerhouse of trans-Saharan trade."
    },
    {
      "category": "culture",
      "text": "Sitting at the crossroads of North and Central Africa, Chad is home to over 120 languages spanning three major African language families alongside official French and Arabic."
    },
    {
      "category": "quirky",
      "text": "Chad and Romania fly nearly identical blue, yellow, and red tricolor flags, distinguished officially only by a slightly darker shade of indigo on Chad's banner."
    }
  ],
  "TG": [
    {
      "category": "geography",
      "text": "Togo is one of Africa's narrowest countries, stretching about 579 kilometers north to south while averaging roughly 100 kilometers wide—and shrinking to just 56 kilometers along its Gulf of Guinea coast."
    },
    {
      "category": "history",
      "text": "Koutammakou in northeastern Togo is a UNESCO World Heritage landscape famed for its two-story mud tower-houses called takienta, built by the Batammariba people as homes and granaries."
    },
    {
      "category": "quirky",
      "text": "Togo's capital, Lomé, sits directly along the Ghana border, placing some of the city's western neighborhoods within walking distance of an international frontier crossing."
    },
    {
      "category": "culture",
      "text": "Lomé's Akodésséwa Fetish Market is widely regarded as the world's largest traditional Vodun market, supplying dried herbs, talismans, and ritual objects for practitioners across West Africa."
    },
    {
      "category": "history",
      "text": "In 1956, the western third of former German Togoland voted in a UN plebiscite to join Ghana, while the eastern portion became independent Togo in 1960."
    },
    {
      "category": "culture",
      "text": "Togolese women traders known as Nana Benz dominated West Africa's Dutch wax-print textile trade from the 1950s to 1980s, earning their nickname from their fleet of Mercedes-Benz cars."
    },
    {
      "category": "geography",
      "text": "Lake Togo is separated from the Atlantic Ocean by a narrow coastal sandbar only a few kilometers wide, forming a calm lagoon used for traditional pirogue fishing and sailing."
    },
    {
      "category": "records",
      "text": "At the 2008 Beijing Olympics, kayaker Benjamin Boukpeti won a bronze medal in men's K-1 slalom, earning Togo its first—and so far only—Olympic medal."
    },
    {
      "category": "nature",
      "text": "Togo's Fazao-Malfakassa National Park protects semi-deciduous highland forests and savanna woodlands along the Togo Mountains, sheltering forest elephants, kob antelope, and diverse primates."
    },
    {
      "category": "science",
      "text": "Northern Togo's Bassar region was a major West African iron-smelting hub for centuries, where artisans built tall clay natural-draft furnaces that produced high-grade iron and steel without bellows."
    }
  ],
  "TH": [
    {
      "category": "history",
      "text": "Thailand—known as Siam until 1939—is the only country in Southeast Asia never colonized by a European power, preserving its sovereignty through 19th-century diplomacy and reforms."
    },
    {
      "category": "records",
      "text": "Bangkok's full ceremonial Thai name—beginning with Krung Thep Mahanakhon—totals 168 letters when Romanized, holding the Guinness World Record for the longest place name."
    },
    {
      "category": "nature",
      "text": "Thailand is home to the bumblebee bat, weighing about two grams and measuring roughly three centimeters long—the world's smallest mammal by skull size and body length."
    },
    {
      "category": "quirky",
      "text": "In Lopburi, residents stage an annual Monkey Buffet Festival each November, serving towering banquets of tropical fruit, sticky rice, and sweets to thousands of free-roaming macaques."
    },
    {
      "category": "culture",
      "text": "Songkran, Thailand's mid-April traditional New Year, turns streets nationwide into joyful multi-day water fights rooted in the Buddhist custom of pouring scented water for blessings."
    },
    {
      "category": "quirky",
      "text": "At the Maeklong Railway Market near Bangkok, vendors retract awnings and clear baskets off active tracks several times daily as commuter trains roll past inches from their stalls."
    },
    {
      "category": "culture",
      "text": "The global energy drink Red Bull traces its origins directly to Thailand's Krating Daeng, a non-carbonated tonic created in 1976 by Chaleo Yoovidhya for truck drivers and laborers."
    },
    {
      "category": "geography",
      "text": "At southern Thailand's Kra Isthmus, the Malay Peninsula pinches to just 44 kilometers wide, inspiring centuries of proposals for a canal linking the Andaman Sea and Gulf of Thailand."
    },
    {
      "category": "history",
      "text": "Founded in 1350 on an island formed by three rivers, the ancient Siamese capital of Ayutthaya grew into one of the world's largest cities by 1700, with around a million residents."
    },
    {
      "category": "science",
      "text": "Thailand's Royal Rainmaking Project, pioneered in the 1950s under King Bhumibol Adulyadej, developed specialized airborne cloud-seeding techniques to relieve droughts for rural farmers."
    }
  ],
  "TJ": [
    {
      "category": "geography",
      "text": "Over 90 percent of Tajikistan is covered by mountains, with more than half of the country lying above 3,000 meters across the towering Pamir and Alay ranges."
    },
    {
      "category": "science",
      "text": "Tajikistan's Nurek Dam on the Vakhsh River stood for decades as the world's tallest dam at 300 meters, while nearby Rogun Dam is designed to climb even higher at 335 meters."
    },
    {
      "category": "geography",
      "text": "Created in 1911 when an earthquake-triggered landslide blocked the Murghab River, Lake Sarez holds vast alpine waters behind Usoi Dam—the world's tallest natural dam."
    },
    {
      "category": "records",
      "text": "Stretching roughly 77 kilometers through the Pamir Mountains, the Tajikistan Glacier—officially renamed from Vanjyakh and historically known as Fedchenko Glacier—is Earth's longest non-polar glacier."
    },
    {
      "category": "culture",
      "text": "Unlike the four other former Soviet Central Asian republics, which are predominantly Turkic-speaking, Tajikistan is mainly Persian-speaking, using Tajik—written in Cyrillic since 1940."
    },
    {
      "category": "history",
      "text": "Built by Soviet engineers in the 1930s along ancient Silk Road tracks, the Pamir Highway crests Ak-Baital Pass at 4,655 meters, making it one of the highest international highways on Earth."
    },
    {
      "category": "nature",
      "text": "Tajikistan's high Pamir plateaus harbor Marco Polo sheep, a wild argali subspecies whose spiraling horns are the longest of any sheep—sometimes exceeding 1.9 meters."
    },
    {
      "category": "history",
      "text": "Dating back roughly 5,500 years, UNESCO-listed Sarazm in northwestern Tajikistan is one of Central Asia's oldest proto-urban centers, linking Eurasian steppe herders with Iran and the Indus Valley."
    },
    {
      "category": "quirky",
      "text": "Dushanbe's name literally means \"Monday\" in Tajik, originating from the weekly Monday market held at the crossroads village before it grew into the nation's capital."
    },
    {
      "category": "culture",
      "text": "In Tajikistan's remote Yaghnob Valley, a small community still speaks Yaghnobi, the sole surviving direct descendant of Sogdian—the ancient lingua franca of the Silk Road."
    }
  ],
  "TL": [
    {
      "category": "records",
      "text": "When Timor-Leste officially restored its independence on May 20, 2002, it became the first new sovereign nation of the 21st century."
    },
    {
      "category": "geography",
      "text": "Timor-Leste includes Oecusse, a coastal exclave completely surrounded on land by Indonesian West Timor and reachable from the rest of the country only by sea, air, or crossing Indonesia."
    },
    {
      "category": "nature",
      "text": "Located in the heart of the Coral Triangle, Timor-Leste's Atauro Island has been documented by marine biologists as holding some of the highest reef-fish biodiversity ever recorded."
    },
    {
      "category": "nature",
      "text": "Plunging over 3,000 meters just off Timor-Leste's north coast, the deep Ombai-Wetar Strait serves as a vital oceanic migration corridor for blue whales, sperm whales, and dolphins."
    },
    {
      "category": "culture",
      "text": "Traditional Timorese tais—intricately handwoven textiles dyed with natural pigments and passed down by women—were added to UNESCO's Urgent Safeguarding Cultural Heritage list in 2021."
    },
    {
      "category": "history",
      "text": "Two Timorese leaders, Bishop Carlos Filipe Ximenes Belo and José Ramos-Horta, shared the 1996 Nobel Peace Prize for their efforts toward a peaceful resolution in East Timor."
    },
    {
      "category": "culture",
      "text": "Timor-Leste recognizes Portuguese and Tetum as official languages, while over 30 indigenous Austronesian and Papuan languages are spoken across this compact half-island nation."
    },
    {
      "category": "quirky",
      "text": "Timor-Leste uses the United States dollar as its official currency while minting its own local centavo coins pegged one-to-one with US cents."
    },
    {
      "category": "history",
      "text": "Alongside the Philippines, Timor-Leste is one of only two predominantly Roman Catholic countries in Asia, a legacy of more than four centuries of Portuguese colonial presence."
    },
    {
      "category": "science",
      "text": "Excavations at Jerimalai Cave in eastern Timor-Leste uncovered 42,000-year-old tuna bones—among the earliest evidence of open-ocean fishing—plus shell fishhooks dated to 16,000–23,000 years ago."
    }
  ],
  "TM": [
    {
      "category": "quirky",
      "text": "In Turkmenistan's Karakum Desert lies the 70-meter-wide Darvaza gas crater (\"Door to Hell\"), formed by a Soviet-era drilling collapse—often dated to 1971, though disputed—whose decades-long blaze has recently dimmed."
    },
    {
      "category": "records",
      "text": "Ashgabat holds the Guinness World Record for the highest concentration of white marble-clad buildings, boasting more than 500 gleaming white structures along its planned boulevards."
    },
    {
      "category": "nature",
      "text": "Turkmenistan is the ancestral home of the Akhal-Teke, an ancient desert horse breed prized for extraordinary endurance and a rare metallic golden sheen to its coat."
    },
    {
      "category": "geography",
      "text": "Over 70 percent of Turkmenistan is blanketed by the Karakum—meaning \"Black Sand\"—Desert, whose sweeping sand dunes, cracked clay plains (takyrs), and salt flats dominate the landscape."
    },
    {
      "category": "history",
      "text": "The ruins of Ancient Merv in eastern Turkmenistan mark a major Silk Road oasis that ranked among the world's largest cities in the 12th century before its 1221 Mongol destruction."
    },
    {
      "category": "science",
      "text": "On the rocky slopes of Mount Koytendag lies the Dinosaur Plateau, where hundreds of fossilized Jurassic footprints—including massive sauropod tracks—cross a tilted limestone slab."
    },
    {
      "category": "culture",
      "text": "Traditional Turkmen handwoven carpets, famed for deep crimson dyes and tribal medallions called göls, are so central to national identity that five göl motifs adorn the national flag."
    },
    {
      "category": "quirky",
      "text": "Ashgabat's Alem Cultural and Entertainment Center encloses a 47.6-meter Ferris wheel inside a gleaming glass-and-steel shell, making it the world's largest indoor Ferris wheel."
    },
    {
      "category": "geography",
      "text": "Along Turkmenistan's Caspian Sea coast lies Garabogazköl, a shallow hypersaline lagoon whose intense evaporation leaves behind vast deposits of mineral salts."
    },
    {
      "category": "science",
      "text": "Stretching 1,375 kilometers from the Amu Darya River deep into the Karakum Desert, Turkmenistan's Karakum Canal is one of the longest irrigation canals ever engineered."
    }
  ],
  "TN": [
    {
      "category": "geography",
      "text": "Ras ben Sakka on Tunisia's northern coast is the northernmost point on the African mainland, sitting closer to Sicily than to the southern tip of Tunisia itself."
    },
    {
      "category": "history",
      "text": "Ancient Carthage, founded by Phoenician settlers near modern Tunis in the 9th century BCE, grew into a Mediterranean maritime superpower that rivaled Rome in the Punic Wars."
    },
    {
      "category": "records",
      "text": "The Amphitheatre of El Jem in Tunisia is the largest Roman colosseum still standing in North Africa, built in the 3rd century CE to seat around 35,000 spectators."
    },
    {
      "category": "quirky",
      "text": "Tunisia's desert towns of Matmata and Tataouine inspired the planet Tatooine in Star Wars, and several original movie sets—including Luke Skywalker's underground home—still stand today."
    },
    {
      "category": "culture",
      "text": "In southern Tunisia's Matmata plateau, Amazigh communities carved traditional troglodyte homes into soft sandstone around sunken courtyards to stay naturally cool in scorching desert heat."
    },
    {
      "category": "history",
      "text": "Founded in 670 CE, the Great Mosque of Kairouan in Tunisia is the oldest mosque in the Maghreb (Northwest Africa) and a foundational landmark of early Islamic architecture."
    },
    {
      "category": "nature",
      "text": "Chott el Djerid in southern Tunisia is the Sahara's largest endorheic salt lake, a shimmering salt pan famous for vivid mirages and seasonal pink mineral crusts."
    },
    {
      "category": "culture",
      "text": "Tunisia's signature chili paste harissa—made from sun-dried red chili peppers blended with garlic, caraway, and coriander—was inscribed on UNESCO's Intangible Cultural Heritage list in 2022."
    },
    {
      "category": "science",
      "text": "Tunisia's ancient Zaghouan Aqueduct, built under Roman Emperor Hadrian in the 2nd century CE, stretched 132 kilometers to carry mountain spring water to Carthage's vast cisterns."
    },
    {
      "category": "records",
      "text": "Tunisia is home to the Bardo National Museum in Tunis, which houses one of the world's largest and finest collections of ancient Roman mosaics."
    }
  ],
  "TO": [
    {
      "category": "history",
      "text": "Tonga is the only Pacific Island nation that never lost its indigenous sovereignty to formal foreign colonization, maintaining an unbroken monarchy even while a British protectorate from 1900 to 1970."
    },
    {
      "category": "geography",
      "text": "Sitting just west of the International Date Line in the UTC+13 time zone, Tonga is among the very first countries on Earth to greet each new day and New Year."
    },
    {
      "category": "history",
      "text": "Captain James Cook named Tonga the \"Friendly Islands\" in 1774 after warm welcomes—unaware that during his 1777 return visit, local chiefs reportedly plotted to ambush his crew before calling it off."
    },
    {
      "category": "science",
      "text": "In January 2022, Tonga's Hunga Tonga–Hunga Ha'apai submarine volcano unleashed one of the largest eruptions ever recorded, sending a plume over 50 kilometers high and shockwaves rippling around Earth."
    },
    {
      "category": "records",
      "text": "Just east of the archipelago lies the Tonga Trench, whose Horizon Deep plunges roughly 10,800 meters beneath the Pacific—the deepest point in the Southern Hemisphere and Earth's second-deepest ocean trench."
    },
    {
      "category": "history",
      "text": "Built around 1200 CE on Tongatapu, the Ha'amonga 'a Maui is a massive coral-limestone trilithon archway weighing tens of tons, often nicknamed the \"Stonehenge of the Pacific.\""
    },
    {
      "category": "nature",
      "text": "Every winter, Tonga's warm, sheltered waters become a prime breeding nursery for humpback whales—and one of the rare places on Earth where visitors are legally permitted to swim near them."
    },
    {
      "category": "culture",
      "text": "For formal occasions and church, Tongans wrap a woven pandanus mat called a ta'ovala around their waist over everyday clothes, a traditional sign of respect tied with coconut-fiber rope."
    },
    {
      "category": "quirky",
      "text": "Under Tonga's constitution, Sunday is strictly protected as a day of rest, making commercial business, public sports, and even scheduled airline flights generally prohibited on the Sabbath."
    },
    {
      "category": "quirky",
      "text": "In 1963, Tonga issued the world's first circular, gold-foil postage stamps shaped like coins, and later became famous among collectors for self-adhesive stamps cut like bananas, pineapples, and island maps."
    }
  ],
  "TR": [
    {
      "category": "geography",
      "text": "Türkiye's largest city, Istanbul, straddles the Bosphorus Strait across Europe and Asia, making it the only major metropolis on Earth built on two continents."
    },
    {
      "category": "history",
      "text": "Dating back roughly 11,500 years in southeastern Türkiye, Göbekli Tepe features massive carved T-shaped limestone pillars erected by hunter-gatherers millennia before Stonehenge."
    },
    {
      "category": "records",
      "text": "Around 600 BCE, the ancient Kingdom of Lydia in western Anatolia minted the world's first stamped precious-metal coins from electrum, a natural alloy of gold and silver."
    },
    {
      "category": "geography",
      "text": "In Cappadocia, eroded volcanic ash formed towering \"fairy chimneys\" hollowed into homes and churches, while ancient residents dug multi-story underground cities deep into the soft rock below."
    },
    {
      "category": "nature",
      "text": "Pamukkale—meaning \"Cotton Castle\"—consists of dazzling white travertine terraces formed over millennia as calcium-rich thermal springs flowed down a hillside into turquoise pools."
    },
    {
      "category": "culture",
      "text": "Opened in 1461, Istanbul's Grand Bazaar is one of the world's oldest and largest covered markets, spanning more than 60 labyrinthine streets and thousands of shops."
    },
    {
      "category": "quirky",
      "text": "Long before becoming a Dutch icon, tulips were cultivated by Ottoman sultans, who exported the first prized bulbs from Constantinople to Europe in the 16th century."
    },
    {
      "category": "culture",
      "text": "Saint Nicholas, the 4th-century Christian bishop who inspired the legend of Santa Claus, was born in Patara and served as bishop of Myra on Türkiye's Mediterranean coast."
    },
    {
      "category": "science",
      "text": "Opened in 2022 across the Dardanelles Strait, Türkiye's 1915 Çanakkale Bridge boasts a 2,023-meter central span—the world's longest suspension span—honoring the Republic's centennial."
    },
    {
      "category": "quirky",
      "text": "In 2022, the United Nations officially adopted the country's request to change its English name from \"Turkey\" to \"Türkiye\" to match its native spelling and shed avian associations."
    }
  ],
  "TT": [
    {
      "category": "records",
      "text": "Invented in Trinidad in the 1930s from repurposed steel oil drums, the steelpan is celebrated as the only major acoustic musical instrument created in the 20th century."
    },
    {
      "category": "science",
      "text": "Trinidad's Pitch Lake at La Brea is the world's largest natural asphalt deposit, and astrobiologists study extremophile microbes living inside its bitumen as an Earth analog for Saturn's moon Titan."
    },
    {
      "category": "records",
      "text": "Tobago's Main Ridge Forest Reserve, established by British ordinance in 1776 to protect rainfall, is the oldest legally protected rainforest reserve in the Western Hemisphere."
    },
    {
      "category": "culture",
      "text": "Trinidad and Tobago is the birthplace of calypso, soca, and the limbo dance, all bursting to life during Port of Spain's famed pre-Lenten Carnival with feathered costumes and steelbands."
    },
    {
      "category": "geography",
      "text": "Just 11 kilometers from Venezuela, Trinidad sits on the South American continental shelf, hosting mainland wildlife like ocelots, capuchin monkeys, and red howlers rarely seen on Caribbean islands."
    },
    {
      "category": "nature",
      "text": "Each evening at dusk, thousands of crimson scarlet ibises—Trinidad's national bird—glide into Caroni Swamp's mangroves to roost, transforming the dark green treetops into a glowing canopy of red."
    },
    {
      "category": "history",
      "text": "Tobago changed colonial hands more than 30 times among European powers—and in the 1650s even served briefly as a Caribbean colony of the Duchy of Courland, located in modern-day Latvia."
    },
    {
      "category": "nature",
      "text": "Bred from local peppers, the Trinidad Moruga Scorpion ranks among the fiercest chilies on Earth, measured by university researchers at up to two million Scoville Heat Units."
    },
    {
      "category": "culture",
      "text": "Reflecting deep Afro- and Indo-Trinidadian roots, Trinidad and Tobago marks Diwali as a national holiday, when communities illuminate streets and courtyards with thousands of glowing clay oil lamps called deyas."
    },
    {
      "category": "quirky",
      "text": "Tobago's lively annual Goat and Crab Races in Buccoo—held every Easter Tuesday since 1925—feature sprinting goats guided by barefoot jockeys running full speed behind them on leashes."
    }
  ],
  "TV": [
    {
      "category": "quirky",
      "text": "Tuvalu earns millions of dollars—a substantial share of its government revenue—by licensing its \".tv\" internet country code domain to streaming platforms, broadcasters, and media companies worldwide."
    },
    {
      "category": "records",
      "text": "Covering just 26 square kilometers across nine coral atolls and reef islands, Tuvalu is the fourth-smallest sovereign country on Earth by land area—smaller than many major international airports."
    },
    {
      "category": "geography",
      "text": "Tuvalu's highest natural point on Niulakita rises only about 4.6 meters above sea level, making the low-lying atoll nation one of the countries most threatened by rising ocean waters."
    },
    {
      "category": "science",
      "text": "Faced with existential sea-level rise, Tuvalu announced plans in 2022 to build a digital twin of its islands, landmarks, and cultural archives so its statehood and heritage can endure online."
    },
    {
      "category": "quirky",
      "text": "Funafuti's airport runway doubles as Tuvalu's town square: with only a few flights each week, residents play volleyball, soccer, and relax on the tarmac until warning sirens clear the strip."
    },
    {
      "category": "culture",
      "text": "Tuvalu's national sport is te ano, a fast-paced traditional game similar to volleyball played with two heavy woven pandanus-leaf balls that teams must keep airborne simultaneously."
    },
    {
      "category": "history",
      "text": "Before gaining independence from Britain in 1978, Tuvalu was known as the Ellice Islands and was administered jointly with Kiribati's Gilbert Islands until Tuvaluans voted overwhelmingly to separate."
    },
    {
      "category": "geography",
      "text": "Because Tuvalu consists entirely of low-lying porous coral atolls and reef islands, it has no rivers or freshwater lakes and relies largely on rainwater harvesting and desalination for drinking water."
    },
    {
      "category": "nature",
      "text": "The Funafuti Conservation Area protects 33 square kilometers of reefs, lagoons, and six uninhabited islets, providing vital nesting beaches for green sea turtles and breeding grounds for thousands of seabirds."
    },
    {
      "category": "culture",
      "text": "Every island in Tuvalu centers around a communal meeting hall called a maneapa, where elders debate local affairs and communities gather for fatele—energetic traditional dances that accelerate steadily in tempo."
    }
  ],
  "TW": [
    {
      "category": "geography",
      "text": "Despite being roughly the size of the Netherlands, Taiwan packs 268 mountain peaks rising above 3,000 meters—one of the highest densities of lofty peaks on any island."
    },
    {
      "category": "science",
      "text": "Taiwan manufactures the vast majority of the world's most advanced semiconductor chips, anchored by TSMC's fabrication plants in the Hsinchu Science Park and southern tech hubs."
    },
    {
      "category": "science",
      "text": "Suspended near the top of Taipei 101 is a 660-metric-ton golden steel pendulum—a tuned mass damper engineered to counteract swaying during fierce typhoons and earthquakes."
    },
    {
      "category": "quirky",
      "text": "Taiwanese garbage trucks play classical tunes like Beethoven's \"Für Elise\" and \"A Maiden's Prayer\" to alert residents to bring their sorted trash directly to the curb."
    },
    {
      "category": "culture",
      "text": "Bubble tea (boba)—combining brewed tea, milk, and chewy tapioca pearls—was invented in Taiwanese teahouses during the 1980s before spreading into a global beverage craze."
    },
    {
      "category": "history",
      "text": "Linguistic and genetic evidence identifies Taiwan as the ancestral homeland of the Austronesian expansion, from which seafarers fanned out over 4,000 years ago to Madagascar and Polynesia."
    },
    {
      "category": "nature",
      "text": "Taroko Gorge on Taiwan's east coast is a dramatic 19-kilometer canyon carved by the Liwu River through solid marble cliffs thrust upward by colliding tectonic plates."
    },
    {
      "category": "nature",
      "text": "Taiwan shelters the critically endangered Formosan landlocked salmon, a glacial-relict trout species stranded in cold high-mountain streams since the last Ice Age."
    },
    {
      "category": "quirky",
      "text": "Every shop receipt in Taiwan doubles as a free ticket in the bimonthly Uniform Invoice Lottery, launched in 1951 to encourage shoppers to request receipts and curb tax evasion."
    },
    {
      "category": "records",
      "text": "Towering 3,952 meters above sea level, Yushan (Jade Mountain) surpasses Japan's Mount Fuji and makes Taiwan the fourth-highest island on Earth by peak elevation."
    }
  ],
  "TZ": [
    {
      "category": "records",
      "text": "Mount Kilimanjaro in northern Tanzania rises to 5,895 meters, making it both Africa's highest mountain and the world's tallest free-standing volcanic mass above its surrounding plains."
    },
    {
      "category": "nature",
      "text": "Every year, over a million wildebeest and hundreds of thousands of zebras thunder across Tanzania's Serengeti plains in a circular migration timed to seasonal rains."
    },
    {
      "category": "geography",
      "text": "Tanzania's Ngorongoro Crater is the world's largest intact, inactive, and unfilled volcanic caldera, spanning roughly 20 kilometers across and sheltering a dense year-round wildlife ecosystem."
    },
    {
      "category": "science",
      "text": "Olduvai Gorge in northern Tanzania yielded landmark fossils of Paranthropus boisei and Homo habilis, earning the valley renown as a \"Cradle of Mankind\" in paleoanthropology."
    },
    {
      "category": "records",
      "text": "Shared by Tanzania, the Democratic Republic of the Congo, Burundi, and Zambia, Lake Tanganyika is the world's longest freshwater lake and second-deepest after Lake Baikal, plunging to 1,470 meters."
    },
    {
      "category": "history",
      "text": "The 1896 Anglo-Zanzibar War, fought in what is now Tanzania's Zanzibar archipelago, holds the record as the shortest recorded war in history, lasting roughly 38 to 45 minutes."
    },
    {
      "category": "quirky",
      "text": "Tanzania's name is a portmanteau coined in 1964 by combining \"Tanganyika\" and \"Zanzibar\" after the mainland republic and the Indian Ocean archipelago united into one nation."
    },
    {
      "category": "nature",
      "text": "Tanzanite, a striking blue-violet variety of the mineral zoisite discovered in 1967, occurs commercially in only one tiny mining area on Earth—near Mount Kilimanjaro in northern Tanzania."
    },
    {
      "category": "culture",
      "text": "Zanzibar's historic Stone Town blends Swahili, Arab, Persian, Indian, and European architectural styles, famous for its intricately carved wooden doors studded with brass spikes."
    },
    {
      "category": "culture",
      "text": "Tanzania designated inland Dodoma as its national capital in 1973, yet coastal Dar es Salaam remained the administrative center for decades and is still its largest commercial hub."
    }
  ],
  "UA": [
    {
      "category": "geography",
      "text": "Excluding Russia's European portion, Ukraine is the largest country entirely within Europe, covering more than 600,000 square kilometers of plains, steppes, and mountains."
    },
    {
      "category": "records",
      "text": "Kyiv's Arsenalna station on the city's metro network lies 105.5 meters underground, making it one of the deepest subway stations in the world."
    },
    {
      "category": "culture",
      "text": "The iconic Christmas carol \"Carol of the Bells\" is adapted from \"Shchedryk,\" a traditional Ukrainian New Year's folk chant arranged by composer Mykola Leontovych."
    },
    {
      "category": "nature",
      "text": "Ukraine contains a large share of the world's chernozem—deep, nutrient-rich black soil that earned the country its historic nickname as the \"breadbasket of Europe.\""
    },
    {
      "category": "history",
      "text": "Founded in 1051, the Kyiv Pechersk Lavra is an ancient monastery complex famous for its golden-domed churches and labyrinthine underground cave tunnels."
    },
    {
      "category": "science",
      "text": "The Antonov An-225 Mriya, designed and built in Soviet Ukraine in 1988, was the heaviest aircraft ever built before its destruction in 2022."
    },
    {
      "category": "culture",
      "text": "Traditional Ukrainian pysanky are Easter eggs decorated using a beeswax-resist batik method, creating intricate geometric and folk patterns symbolizing renewal and protection."
    },
    {
      "category": "geography",
      "text": "Near the Carpathian town of Rakhiv, the Ukrainian village of Dilove hosts an 1887 stone monument erected by Austro-Hungarian geographers marking one claimed geographic center of Europe."
    },
    {
      "category": "history",
      "text": "Odesa's monumental Potemkin Stairs, completed in 1841, use forced perspective—wider at the bottom than the top—to appear far longer from below than they actually are."
    },
    {
      "category": "quirky",
      "text": "Ukraine's bicolor flag symbolizes a clear blue sky over golden grain fields, a design officially adopted by parliament in January 1992 after independence."
    }
  ],
  "UG": [
    {
      "category": "nature",
      "text": "Roughly half of the world's remaining wild mountain gorillas live in Uganda, primarily within the misty highland rainforests of Bwindi Impenetrable National Park and Mgahinga."
    },
    {
      "category": "geography",
      "text": "The Equator crosses Uganda straight through Lake Victoria and the mainland, allowing visitors at Kayabwe to stand with one foot in each hemisphere at once."
    },
    {
      "category": "nature",
      "text": "Uganda is one of Earth's premier birding destinations, harboring over 1,060 bird species—nearly half of all bird species found in Africa—including the prehistoric-looking shoebill stork."
    },
    {
      "category": "geography",
      "text": "The Rwenzori Mountains along Uganda's western border are non-volcanic block mountains whose highest peaks, like Margherita Peak at 5,109 meters, support equatorial glaciers just north of the Equator."
    },
    {
      "category": "records",
      "text": "Uganda shares Lake Victoria—Africa's largest lake and the world's largest tropical lake by surface area—whose northern outflow at Jinja feeds the White Nile."
    },
    {
      "category": "quirky",
      "text": "Uganda's flag displays the grey crowned crane with one foot raised to symbolize the nation moving forward—chosen because no single traditional kingdom claimed the bird as its emblem."
    },
    {
      "category": "culture",
      "text": "The Kasubi Tombs in Kampala—traditional circular royal burial structures woven from poles, reeds, and grass thatch—are the sacred resting place of four Buganda kings."
    },
    {
      "category": "culture",
      "text": "Uganda's signature street food, the rolex, has nothing to do with luxury watches—its name comes from \"rolled eggs,\" a hot vegetable omelet wrapped inside a freshly fried chapati."
    },
    {
      "category": "history",
      "text": "In 1908, Winston Churchill famously praised Uganda's lush landscapes and rich wildlife in My African Journey, popularizing its enduring nickname, \"the Pearl of Africa.\""
    },
    {
      "category": "science",
      "text": "In 2011, students and researchers at Uganda's Makerere University unveiled the Kiira EV—one of Africa's first domestically built electric cars—leading to the founding of state automaker Kiira Motors in 2014."
    }
  ],
  "US": [
    {
      "category": "geography",
      "text": "Alaska is simultaneously the northernmost, westernmost, and easternmost U.S. state because the Aleutian Islands cross the 180th meridian into the Eastern Hemisphere."
    },
    {
      "category": "records",
      "text": "Mammoth Cave National Park in Kentucky holds the world's longest known cave system, with more than 420 miles (675 kilometers) of mapped underground passages."
    },
    {
      "category": "quirky",
      "text": "Four Corners Monument is the only spot in the United States where four states—Arizona, Colorado, New Mexico, and Utah—meet at a single point."
    },
    {
      "category": "nature",
      "text": "Established in 1872, Yellowstone was the world's first national park and sits atop a giant volcanic caldera containing roughly half of Earth's active geysers."
    },
    {
      "category": "history",
      "text": "The 1803 Louisiana Purchase from France doubled the young nation's territory overnight, adding about 828,000 square miles for $15 million—roughly three cents per acre."
    },
    {
      "category": "science",
      "text": "Between 1969 and 1972, NASA's Apollo program made the United States the first nation to land humans on the Moon, placing twelve astronauts on its surface."
    },
    {
      "category": "geography",
      "text": "Minnesota's Northwest Angle is a tiny U.S. exclave across Lake of the Woods; driving there from the rest of the country requires passing through Canada."
    },
    {
      "category": "culture",
      "text": "Jazz, blues, rock and roll, country, and hip-hop all originated in the United States, deeply shaped by African American and immigrant musical traditions."
    },
    {
      "category": "nature",
      "text": "California's coast redwoods are the tallest trees on Earth, with the tallest known living tree, Hyperion, towering more than 380 feet (115 meters) high."
    },
    {
      "category": "science",
      "text": "The world's first powered, controlled airplane flight took place near Kitty Hawk, North Carolina, in 1903, when Orville Wright stayed airborne for twelve seconds."
    }
  ],
  "UY": [
    {
      "category": "records",
      "text": "Uruguay hosted and won the inaugural FIFA World Cup in 1930, defeating Argentina 4–2 in Montevideo's purpose-built Estadio Centenario."
    },
    {
      "category": "records",
      "text": "Uruguay's national anthem, \"Himno Nacional,\" is the world's longest by duration, running more than five minutes when performed in full."
    },
    {
      "category": "science",
      "text": "Uruguay generates more than 90 percent of its electricity from renewable sources, combining hydroelectric dams with a rapid nationwide expansion of wind and solar power."
    },
    {
      "category": "science",
      "text": "Through Plan Ceibal, launched in 2007, Uruguay became the first country in the world to provide a free laptop to every public primary school student."
    },
    {
      "category": "geography",
      "text": "Uruguay is the only South American country located entirely south of the Tropic of Capricorn, giving it a mild temperate climate with no tropical zones."
    },
    {
      "category": "nature",
      "text": "Isla de Lobos, a rocky island just off Punta del Este, hosts one of the largest colonies of South American sea lions and fur seals on Earth."
    },
    {
      "category": "culture",
      "text": "Candombe, an Afro-Uruguayan drumming and dance tradition rooted in Montevideo's historic barrios, is inscribed on UNESCO's Intangible Cultural Heritage list."
    },
    {
      "category": "culture",
      "text": "Montevideo stages one of the world's longest Carnival celebrations, stretching roughly 40 days each summer with nightly open-air murga satire and drumming parades."
    },
    {
      "category": "history",
      "text": "Founded by Portuguese settlers in 1680 across the Río de la Plata from Buenos Aires, Colonia del Sacramento preserves cobbled colonial streets contested for a century by Spain."
    },
    {
      "category": "quirky",
      "text": "Cattle outnumber people by roughly three to one in Uruguay, making grass-fed beef and slow-cooked open-fire asado central to both the economy and weekend gatherings."
    }
  ],
  "UZ": [
    {
      "category": "geography",
      "text": "Uzbekistan is one of only two doubly landlocked countries on Earth, meaning travelers must cross at least two international borders to reach any open ocean."
    },
    {
      "category": "history",
      "text": "The ancient cities of Samarkand, Bukhara, and Khiva were major Silk Road crossroads where scholars, merchants, and artisans linked China, Persia, and the Mediterranean for over a millennium."
    },
    {
      "category": "science",
      "text": "In the 1420s, ruler-astronomer Ulugh Beg built a giant subterranean marble sextant in Samarkand, calculating the sidereal year to within about a minute of modern measurements."
    },
    {
      "category": "science",
      "text": "The ninth-century mathematician Muhammad ibn Musa al-Khwarizmi, born in the Khwarazm region of modern Uzbekistan, gave the world the term \"algorithm\" and helped formalize algebra."
    },
    {
      "category": "culture",
      "text": "Traditional Uzbek round flatbread called non is stamped with ornate patterns using a wooden tool called a chekich, and custom forbids placing a loaf upside down."
    },
    {
      "category": "nature",
      "text": "The Aral Sea, once the world's fourth-largest lake, shrank drastically after Soviet irrigation projects diverted its feeder rivers, leaving rusted fishing boats stranded in desert sands."
    },
    {
      "category": "culture",
      "text": "Plov, a slow-cooked dish of rice, lamb, yellow carrots, and spices, is Uzbekistan's culinary centerpiece, with traditions so cherished that UNESCO inscribed it as Intangible Cultural Heritage."
    },
    {
      "category": "records",
      "text": "Uzbekistan's Muruntau mine in the Kyzylkum Desert is one of the largest open-pit gold mines on Earth, carving a terraced crater more than three kilometers wide."
    },
    {
      "category": "geography",
      "text": "Uzbekistan's Fergana Valley is a patchwork of borders that includes Sokh, a mountainous Uzbek exclave completely surrounded by Kyrgyzstan yet inhabited largely by ethnic Tajiks."
    },
    {
      "category": "quirky",
      "text": "For decades, photography inside the palatial, chandelier-lit Tashkent Metro was strictly forbidden because the tunnels doubled as Cold War nuclear shelters—a ban finally lifted in 2018."
    }
  ],
  "VA": [
    {
      "category": "records",
      "text": "Covering less than half a square kilometer, Vatican City is the world's smallest internationally recognized independent state by both land area and population."
    },
    {
      "category": "history",
      "text": "Vatican City became a sovereign city-state in 1929 under the Lateran Treaty signed between the Holy See and the Kingdom of Italy."
    },
    {
      "category": "culture",
      "text": "Vatican City is the only country in the world whose entire national territory is inscribed as a single UNESCO World Heritage Site."
    },
    {
      "category": "quirky",
      "text": "Vatican City is home to an ATM operated by the Vatican Bank whose screen interface famously offers Latin as a language option."
    },
    {
      "category": "history",
      "text": "Founded in 1506 by Pope Julius II, the Pontifical Swiss Guard protects the Pope and is one of the world's oldest continuously active military units."
    },
    {
      "category": "geography",
      "text": "Completely landlocked inside the city of Rome, Vatican City's entire international border stretches only about 3.2 kilometers, mostly following historic Renaissance walls."
    },
    {
      "category": "science",
      "text": "The Vatican Observatory is one of the world's oldest active astronomical research institutions, operating telescopes in Italy and atop Mount Graham in Arizona."
    },
    {
      "category": "culture",
      "text": "Michelangelo painted the Sistine Chapel ceiling between 1508 and 1512 while standing on wooden scaffolding he designed himself, rather than lying flat on his back."
    },
    {
      "category": "nature",
      "text": "The Vatican Gardens cover nearly half of Vatican City's total territory, featuring Renaissance fountains, medieval fortifications, and botanical specimens gifted from around the world."
    },
    {
      "category": "records",
      "text": "St. Peter's Basilica in Vatican City is the largest Christian church in the world by interior area, spanning more than 15,000 square meters inside."
    }
  ],
  "VC": [
    {
      "category": "records",
      "text": "Founded in 1765 in Kingstown, the St. Vincent Botanical Gardens is the oldest tropical botanical garden in the Western Hemisphere, created to cultivate medicinal plants and useful colonial crops."
    },
    {
      "category": "history",
      "text": "In 1793, Captain William Bligh—famed survivor of the HMS Bounty mutiny—successfully delivered breadfruit saplings from Tahiti to Saint Vincent, where descendants of his original trees still grow."
    },
    {
      "category": "geography",
      "text": "Saint Vincent and the Grenadines comprises the volcanic main island of Saint Vincent plus 31 smaller islands and cays stretching southward toward Grenada, of which only about nine are inhabited."
    },
    {
      "category": "science",
      "text": "When Saint Vincent's La Soufrière volcano erupted explosively in April 2021, continuous seismic monitoring by Caribbean volcanologists enabled timely mass evacuations that prevented any direct eruption fatalities."
    },
    {
      "category": "culture",
      "text": "Wallilabou Bay on Saint Vincent served as a filming location for the original Pirates of the Caribbean movie, and weathered wooden facades from the Port Royal set still line the shore."
    },
    {
      "category": "quirky",
      "text": "Bequia holds a rare International Whaling Commission subsistence quota allowing islanders to hunt a few humpback whales each year from open wooden sailboats using hand-thrown harpoons."
    },
    {
      "category": "history",
      "text": "Saint Vincent is the ancestral homeland of the Garifuna people, who resisted British colonization under Chief Joseph Chatoyer before thousands were forcibly exiled to Central America in 1797."
    },
    {
      "category": "nature",
      "text": "The Tobago Cays Marine Park in the southern Grenadines protects five uninhabited islets—four sheltered inside a turquoise horseshoe reef—where green and hawksbill sea turtles graze in seagrass beds."
    },
    {
      "category": "quirky",
      "text": "Saint Vincent and the Grenadines' flag is nicknamed 'The Gems' because its three green diamonds form a 'V' shape symbolizing both 'Vincent' and the nation's jewel-like islands."
    },
    {
      "category": "culture",
      "text": "Tiny private island Mustique in the Grenadines became a famed royal and celebrity hideaway after Scottish aristocrat Colin Tennant bought it in 1958 and gifted a beachfront plot to Princess Margaret."
    }
  ],
  "VE": [
    {
      "category": "records",
      "text": "Angel Falls in Canaima National Park is the world's tallest uninterrupted waterfall, with a total height of 979 meters and a record single unbroken drop of 807 meters off Auyán-tepui."
    },
    {
      "category": "nature",
      "text": "Where the Catatumbo River meets Lake Maracaibo, storms ignite lightning on roughly half the nights of the year, giving the region Earth's highest lightning density."
    },
    {
      "category": "geography",
      "text": "Venezuela's Gran Sabana rises into tepuis—ancient sandstone tabletop mountains with isolated summit ecosystems that inspired Arthur Conan Doyle's novel \"The Lost World.\""
    },
    {
      "category": "geography",
      "text": "Connected to the Caribbean Sea by a narrow strait, brackish Lake Maracaibo is often considered South America's largest natural lake and one of the oldest lakes on Earth."
    },
    {
      "category": "history",
      "text": "European explorers named the region \"Little Venice\" (Venezuela) in 1499 after spotting Indigenous stilt houses built above the shallow waters of Lake Maracaibo."
    },
    {
      "category": "history",
      "text": "Caracas-born Simón Bolívar led independence campaigns across northern South America, helping liberate Venezuela, Colombia, Ecuador, Peru, and Bolivia from Spanish rule in the early 1800s."
    },
    {
      "category": "culture",
      "text": "Venezuela's pioneering El Sistema youth orchestra program has offered free classical music training to hundreds of thousands of children and inspired similar initiatives worldwide."
    },
    {
      "category": "culture",
      "text": "Arepas—griddled or fried cornmeal patties stuffed with fillings like cheese, black beans, or shredded beef—are a cornerstone of Venezuelan cuisine eaten at any hour."
    },
    {
      "category": "science",
      "text": "The Mukumbarí cable car in Mérida climbs 12.5 kilometers up the Andes to Pico Espejo at 4,765 meters, ranking among the highest and longest cable cars on Earth."
    },
    {
      "category": "quirky",
      "text": "In 2007, Venezuela turned its clocks back 30 minutes to revive a globally unique UTC-4:30 time zone—previously used from 1912 to 1965—before reverting to UTC-4 in 2016."
    }
  ],
  "VN": [
    {
      "category": "records",
      "text": "Son Doong Cave in Phong Nha-Ke Bang National Park is the world's largest natural cave passage by volume, big enough to hold a subterranean jungle, river, and localized clouds."
    },
    {
      "category": "geography",
      "text": "Vietnam's Ha Long Bay features more than 1,600 limestone islands and sea stacks rising abruptly from emerald waters, sculpted by millions of years of tropical karst erosion."
    },
    {
      "category": "culture",
      "text": "One of the world's largest coffee producers, Vietnam invented ca phe trung—a velvety egg coffee made by whipping egg yolks with sweetened condensed milk over dark roast."
    },
    {
      "category": "culture",
      "text": "Water puppetry, or mua roi nuoc, originated in the flooded rice paddies of the Red River Delta over a thousand years ago, with puppeteers performing waist-deep in water."
    },
    {
      "category": "history",
      "text": "In 1976, after national reunification, Saigon was officially renamed Ho Chi Minh City, though locals still call its center Saigon and its airport retains the code SGN."
    },
    {
      "category": "nature",
      "text": "In 1992, biologists in Vietnam's Truong Son Mountains discovered the saola, a shy forest mammal with long parallel horns so rarely seen it is nicknamed the \"Asian unicorn.\""
    },
    {
      "category": "history",
      "text": "The Imperial City of Hue served as the seat of Vietnam's Nguyen Dynasty from 1802 to 1945, modeled in part on Beijing's Forbidden City along the Perfume River."
    },
    {
      "category": "quirky",
      "text": "Roughly 40 percent of Vietnamese people share the surname Nguyen, largely because overthrown clans repeatedly adopted it to escape persecution and later citizens took the Nguyen dynasty's name."
    },
    {
      "category": "geography",
      "text": "Stretching over 1,600 kilometers north to south yet narrowing to roughly 50 kilometers wide in central Quang Tri province, Vietnam forms a dramatic S-shaped curve along the coast."
    },
    {
      "category": "science",
      "text": "During the Vietnam War, fighters expanded the Cu Chi tunnel network outside Saigon into a multi-level underground complex spanning over 120 kilometers, complete with smoke-dispersing kitchens and air vents."
    }
  ],
  "VU": [
    {
      "category": "culture",
      "text": "Modern bungee jumping was inspired by naghol, a traditional land-diving ritual on Pentecost Island where men leap from tall wooden towers with vines tied to their ankles to bless the yam harvest."
    },
    {
      "category": "quirky",
      "text": "Off Hideaway Island near Port Vila sits an underwater post office three meters below the surface, where snorkeling visitors can mail special waterproof postcards embossed by scuba-diving postal staff."
    },
    {
      "category": "records",
      "text": "Vanuatu holds the highest density of languages per capita on Earth, with over 100 distinct indigenous languages spoken across an archipelago of roughly 300,000 people."
    },
    {
      "category": "history",
      "text": "From 1906 to 1980, Vanuatu—then the New Hebrides—was jointly ruled by Britain and France as a Condominium with two police forces, two currencies, and three court systems (British, French, and a Joint Court)."
    },
    {
      "category": "nature",
      "text": "Mount Yasur on Tanna Island is one of the world's most accessible active volcanoes, erupting almost continuously for centuries—its glowing lava bursts even drew Captain James Cook there in 1774."
    },
    {
      "category": "culture",
      "text": "UNESCO-recognized Vanuatuan sand drawing is an ancient art in which storytellers trace intricate geometric patterns in volcanic ash or sand with a single continuous finger stroke to pass down myths and maps."
    },
    {
      "category": "geography",
      "text": "Vanuatu's Espiritu Santo is famed for its crystal-clear freshwater \"blue holes\"—deep limestone sinkholes fed by underground springs that glow an electric sapphire color inside dense tropical rainforest."
    },
    {
      "category": "history",
      "text": "Off Espiritu Santo lies \"Million Dollar Point,\" where departing U.S. forces after World War II bulldozed mountains of jeeps, cranes, and supplies into the sea rather than ship them back."
    },
    {
      "category": "quirky",
      "text": "On Tanna Island, followers of the John Frum movement—a mid-20th-century spiritual tradition tied to wartime American supplies—gather every February 15 for colorful parades, dances, and flag-raising ceremonies."
    },
    {
      "category": "science",
      "text": "Botanical and genetic research traces the domestication of kava—Piper methysticum—to northern Vanuatu roughly 3,000 years ago, before voyagers carried the calming ceremonial root drink across the Pacific."
    }
  ],
  "WS": [
    {
      "category": "geography",
      "text": "Samoa has crossed the International Date Line twice: it repeated July 4 in 1892 to align with American traders, then skipped December 30, 2011, to match Australia and New Zealand."
    },
    {
      "category": "quirky",
      "text": "In 2009, Samoa became one of the rare nations in modern history to switch driving sides, shifting from right-hand to left-hand traffic to ease used-car imports from Australia and New Zealand."
    },
    {
      "category": "culture",
      "text": "The English word \"tattoo\" traces back to the Polynesian word tatau, an ancient Samoan art still practiced today using hand-tapped bone combs to create intricate waist-to-knee designs like the pe'a."
    },
    {
      "category": "history",
      "text": "In 1962, Samoa—then called Western Samoa—became the first Pacific Island nation in the twentieth century to achieve full independence from colonial administration, following decades under New Zealand trusteeship."
    },
    {
      "category": "history",
      "text": "Scottish author Robert Louis Stevenson spent his final years on Upolu island, where Samoans affectionately called him Tusitala—\"Teller of Tales\"—and buried him atop Mount Vaea overlooking his estate."
    },
    {
      "category": "geography",
      "text": "Mount Matavanu on Savai'i erupted from 1905 to 1911, burying coastal villages in black rock and leaving behind the Saleaula Lava Fields, where molten lava flowed right through a stone church."
    },
    {
      "category": "nature",
      "text": "Samoa's iconic To-Sua Ocean Trench on Upolu is a 30-meter-deep natural swimming hole formed by a collapsed lava tube and fed by the Pacific Ocean through an underwater cave channel."
    },
    {
      "category": "culture",
      "text": "Traditional Samoan meeting houses, called fale, feature soaring domed thatched roofs and open sides without walls, using woven coconut-leaf blinds that roll down only during wind or rain."
    },
    {
      "category": "nature",
      "text": "Samoa's rainforests harbor the critically endangered tooth-billed pigeon, or manumea—the country's national bird and one of the closest living evolutionary relatives of the extinct dodo."
    },
    {
      "category": "records",
      "text": "Samoa's Pulemelei Mound on Savai'i is the largest ancient structure in Polynesia, a stepped basalt platform built centuries ago whose exact ceremonial purpose remains an archaeological mystery."
    }
  ],
  "XK": [
    {
      "category": "quirky",
      "text": "Kosovo is one of only two countries—alongside Cyprus—whose national flag features a map of its own territory, topped by six stars for its major ethnic groups."
    },
    {
      "category": "quirky",
      "text": "Kosovo's national anthem, 'Europe,' is one of the very few national anthems in the world with no official lyrics, composed to remain neutral across its communities."
    },
    {
      "category": "geography",
      "text": "Though completely landlocked, Kosovo sits on a major continental divide whose rivers drain into three separate seas: the Adriatic, the Aegean, and the Black Sea."
    },
    {
      "category": "history",
      "text": "The 1389 Battle of Kosovo on the plain of Kosovo Polje became a defining medieval clash between Balkan forces and the expanding Ottoman Empire."
    },
    {
      "category": "history",
      "text": "Four medieval Orthodox Christian sites in Kosovo—including the 14th-century Visoki Dečani Monastery—are listed together as a UNESCO World Heritage Site for their Byzantine-Romanesque frescoes."
    },
    {
      "category": "culture",
      "text": "Pristina's National Library of Kosovo is famed for its striking Brutalist design by Andrija Mutnjaković, wrapped in a metal mesh lattice and crowned by 74 translucent domes."
    },
    {
      "category": "culture",
      "text": "Unveiled in Pristina on February 17, 2008, to celebrate independence, Kosovo's giant 'Newborn' sculpture is repainted with a fresh artistic theme every anniversary."
    },
    {
      "category": "nature",
      "text": "Carved by ancient glaciers through the Accursed Mountains near Peja, the Rugova Canyon plunges up to 1,000 meters deep as one of Europe's longest and deepest gorges."
    },
    {
      "category": "science",
      "text": "Hidden inside crystallized marble near Lipjan, the Gadime Marble Cave dazzles visitors with rare, fragile aragonite crystals that grow in multiple directions against gravity."
    },
    {
      "category": "records",
      "text": "At its Summer Olympic debut in Rio 2016, judoka Majlinda Kelmendi won Kosovo's first-ever Olympic medal—a gold—launching a string of Olympic judo triumphs for the nation."
    }
  ],
  "YE": [
    {
      "category": "nature",
      "text": "Yemen's remote Socotra Island is so isolated that more than a third of its plant species exist nowhere else on Earth, including the umbrella-shaped dragon's blood tree."
    },
    {
      "category": "history",
      "text": "The walled desert city of Shibam in Hadhramaut is dubbed the \"Manhattan of the Desert\" for its 16th-century mud-brick tower houses rising up to seven stories high."
    },
    {
      "category": "culture",
      "text": "The port city of Mocha gave its name to mocha coffee after Yemen pioneered commercial coffee cultivation in the 15th century and shipped green beans worldwide by the 17th century."
    },
    {
      "category": "history",
      "text": "Ancient Yemen was home to the Sabaean Kingdom—linked to the legendary Queen of Sheba—whose engineers built the Great Dam of Marib around the 8th century BCE to irrigate desert plains."
    },
    {
      "category": "geography",
      "text": "Yemen borders the Bab el-Mandeb strait, a narrow maritime choke point roughly 30 kilometers wide separating the Arabian Peninsula from Africa and linking the Red Sea to the Indian Ocean."
    },
    {
      "category": "culture",
      "text": "In the Old City of Sana'a, multi-story buildings of dark basalt and baked brick are adorned with intricate white gypsum filigree and colorful stained-glass fanlights called qamariya."
    },
    {
      "category": "records",
      "text": "Jabal an-Nabi Shu'ayb near Sana'a rises 3,666 meters above sea level, making it the highest mountain peak on the entire Arabian Peninsula."
    },
    {
      "category": "culture",
      "text": "Many Yemeni men traditionally wear a curved ceremonial dagger called a jambiya tucked into an embroidered belt, with antique hilts passed down as prized family heirlooms."
    },
    {
      "category": "history",
      "text": "Modern Yemen was born in May 1990 when two separate nations—the Yemen Arab Republic in the north and the socialist People's Democratic Republic of Yemen in the south—formally united."
    },
    {
      "category": "quirky",
      "text": "Yemen's historic southern port of Aden was built directly inside the collapsed caldera of an extinct volcano, giving its old downtown district the literal name Crater."
    }
  ],
  "ZA": [
    {
      "category": "quirky",
      "text": "South Africa uniquely divides its government across three traditional capitals—Pretoria (executive), Cape Town (Parliament), and Bloemfontein (Supreme Court of Appeal)—while its highest court sits in Johannesburg."
    },
    {
      "category": "geography",
      "text": "South Africa completely surrounds the independent mountain kingdom of Lesotho, making Lesotho one of only three countries on Earth enclaved entirely within a single neighbor."
    },
    {
      "category": "science",
      "text": "In December 1967, surgeon Christiaan Barnard performed the world's first successful human-to-human heart transplant at Groote Schuur Hospital in Cape Town."
    },
    {
      "category": "history",
      "text": "The Cradle of Humankind near Johannesburg has yielded a vast share of the world's early hominin fossils, including the famous Australopithecus skull nicknamed 'Mrs. Ples.'"
    },
    {
      "category": "records",
      "text": "South Africa's Vredefort Dome is the largest verified impact crater on Earth, formed roughly two billion years ago by a massive asteroid estimated at 15 to 25 kilometers wide."
    },
    {
      "category": "nature",
      "text": "The Cape Floristic Region around Cape Town is the smallest of Earth's six floral kingdoms yet packs roughly 9,000 plant species, nearly 70 percent of which grow nowhere else."
    },
    {
      "category": "culture",
      "text": "South Africa recognizes 12 official languages—including South African Sign Language, added in 2023—and its national anthem seamlessly blends five different languages in a single song."
    },
    {
      "category": "nature",
      "text": "At Boulders Beach near Cape Town, a protected colony of critically endangered African penguins—uplisted by the IUCN in 2024—waddles across granite boulders and swims beside visitors in cool coastal waters."
    },
    {
      "category": "science",
      "text": "In the arid Karoo desert, South Africa's 64-dish MeerKAT radio telescope serves as a powerhouse precursor to the Square Kilometre Array, capturing unprecedented views of the Milky Way's center."
    },
    {
      "category": "records",
      "text": "South Africa is the only nation in history to have voluntarily built nuclear weapons and then completely dismantled its entire arsenal, completing disarmament before its 1994 democratic transition."
    }
  ],
  "ZM": [
    {
      "category": "records",
      "text": "Shared with Zimbabwe, Victoria Falls on the Zambezi River forms the world's largest single sheet of falling water during peak flood, spanning 1,708 meters wide and dropping 108 meters."
    },
    {
      "category": "nature",
      "text": "Every October to December, up to 10 million straw-colored fruit bats descend on Kasanka National Park in Zambia—forming the largest known mammal migration on Earth by sheer numbers."
    },
    {
      "category": "geography",
      "text": "At Kazungula in southern Zambia, four countries—Zambia, Zimbabwe, Botswana, and Namibia—converge at a near-quadripoint on the Zambezi River, the closest such border meeting on Earth."
    },
    {
      "category": "quirky",
      "text": "In 1964, Zambian schoolteacher Edward Makuka Nkoloso founded an informal space program aiming to beat the US and USSR to Mars using a homemade aluminum rocket and a rolling oil drum."
    },
    {
      "category": "culture",
      "text": "During the annual Kuomboka ceremony, the Lozi king sails across the flooded Barotse Plains in a black-and-white striped royal barge paddled by dozens of men in lion-mane headdresses."
    },
    {
      "category": "nature",
      "text": "South Luangwa National Park in eastern Zambia pioneered the modern African walking safari in the 1950s under conservationist Norman Carr and remains famous for its dense leopard population."
    },
    {
      "category": "science",
      "text": "Lake Kariba, impounded by the Kariba Dam on the Zambia–Zimbabwe border in 1959, is the world's largest artificial lake and reservoir by water storage volume."
    },
    {
      "category": "geography",
      "text": "Zambia is one of the world's premier copper producers, anchored by its mineral-rich Copperbelt province, whose mines have shaped the nation's cities and economy for a century."
    },
    {
      "category": "quirky",
      "text": "On the Zambian side of Victoria Falls lies Devil's Pool, a natural rock-rimmed infinity pool at the waterfall's lip where swimmers can peer over the 100-meter drop during low water."
    },
    {
      "category": "history",
      "text": "Zambia takes its name from the mighty Zambezi River, dropping its colonial name \"Northern Rhodesia\" upon gaining independence from Britain on October 24, 1964."
    }
  ],
  "ZW": [
    {
      "category": "history",
      "text": "Great Zimbabwe, built between the 11th and 15th centuries without a drop of mortar, is the largest ancient stone ruin in sub-Saharan Africa and gave the modern nation its name."
    },
    {
      "category": "culture",
      "text": "The soapstone Zimbabwe Bird sculptures carved at Great Zimbabwe centuries ago became the country's national emblem, appearing on its flag, coat of arms, and banknotes."
    },
    {
      "category": "records",
      "text": "Zimbabwe's 2013 constitution recognizes 16 official languages—including Shona, Ndebele, English, and Zimbabwean Sign Language—the highest number of official languages of any country in Africa."
    },
    {
      "category": "quirky",
      "text": "During Zimbabwe's 2008–2009 hyperinflation crisis, its central bank printed a 100-trillion-dollar banknote—one of the highest-denomination bills ever issued—which has since become a prized collector's item."
    },
    {
      "category": "nature",
      "text": "Hwange National Park, Zimbabwe's largest wildlife reserve, is home to one of Africa's largest elephant populations, with tens of thousands gathering at pumped waterholes in the dry season."
    },
    {
      "category": "geography",
      "text": "The Matobo Hills in southern Zimbabwe are strewn with dramatic granite balancing rocks and thousands of ancient San rock paintings dating back up to 13,000 years."
    },
    {
      "category": "culture",
      "text": "The mbira, a handheld wooden instrument fitted with staggered metal keys played with the thumbs, lies at the heart of Shona ceremonial music and inspired modern African pop genres."
    },
    {
      "category": "geography",
      "text": "Zimbabwe's Chiremba Balancing Rocks near Harare—towering granite boulders perched precariously atop one another by millions of years of erosion—have appeared on every series of Zimbabwean banknotes since 1980."
    },
    {
      "category": "nature",
      "text": "Mana Pools National Park along the lower Zambezi River is famous for bull elephants that rear up onto their hind legs to reach high acacia seed pods."
    },
    {
      "category": "science",
      "text": "Constructed across the Zambezi in 1905, the Victoria Falls Bridge was prefabricated in England, shipped in pieces to Mozambique, and cantilevered across the gorge as an early steel-arch engineering feat."
    }
  ]
};

export function getCountryFacts(iso2: string | undefined): readonly CountryFact[] {
  if (!iso2) return [];
  return COUNTRY_FACTS_BY_ISO2[iso2.toUpperCase()] ?? [];
}
