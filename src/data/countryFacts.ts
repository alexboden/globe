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
 * 20 curated, fact-checked interesting facts for each of the 197 sovereign countries
 * in countries.ts (3,940 facts total), keyed by uppercase ISO 3166-1 alpha-2 code.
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
    },
    {
      "category": "quirky",
      "text": "Andorra operates no national postal service of its own; instead, France's La Poste and Spain's Correos run post offices side by side and issue separate Andorran stamps."
    },
    {
      "category": "quirky",
      "text": "In July 1934, Russian adventurer Boris Skossyreff briefly proclaimed himself \"Boris I, King of Andorra\" before Spanish police crossed the border and arrested him less than two weeks later."
    },
    {
      "category": "culture",
      "text": "Despite its compact size, Andorra preserves more than 40 medieval Romanesque churches—including Santa Coloma with its rare circular bell tower—built from local stone bound with lime mortar."
    },
    {
      "category": "culture",
      "text": "Each June, Andorran villages celebrate the summer solstice by whirling blazing torches called falles through the dark streets, a Pyrenean fire festival recognized by UNESCO."
    },
    {
      "category": "geography",
      "text": "Rising 2,942 meters in the northwestern parish of La Massana, Coma Pedrosa is Andorra's highest peak, towering over glacial cirques and crystal-clear alpine tarns."
    },
    {
      "category": "geography",
      "text": "At 2,408 meters, Andorra's Port d'Envalira is the highest year-round paved mountain pass in the Pyrenees and a frequent grueling climb in the Tour de France."
    },
    {
      "category": "records",
      "text": "Straddling Andorra's eastern parishes, Grandvalira links more than 200 kilometers of interconnected pistes across seven sectors, making it the largest ski resort in the Pyrenees."
    },
    {
      "category": "history",
      "text": "From the 17th to 19th centuries, water-powered Catalan iron forges like La Farga Rossell smelted local Pyrenean ore using hydraulic bellows, anchoring Andorra's pre-tourism economy."
    },
    {
      "category": "science",
      "text": "In 2016, Andorra became one of the first countries in the world to completely shut down its legacy copper telephone lines after rolling out nationwide fiber-optic internet."
    },
    {
      "category": "nature",
      "text": "Andorra's cold, fast-flowing mountain streams shelter the Pyrenean desman, a rare semi-aquatic mammal related to moles that probes rocky streambeds with a sensitive trunk-like snout."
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
    },
    {
      "category": "culture",
      "text": "Louvre Abu Dhabi's 180-meter dome, designed by Jean Nouvel and opened in 2017, filters sunlight through nearly 8,000 geometric stars to create a dappled \"rain of light.\""
    },
    {
      "category": "culture",
      "text": "Deeply rooted in Bedouin heritage, Emirati falconry is so prized that registered falcons can receive official UAE passports allowing them to travel on commercial flights with their owners."
    },
    {
      "category": "history",
      "text": "Built in the 15th century from mud brick and stone with four distinctive domes, Al-Badiyah Mosque in Fujairah is the oldest surviving mosque in the United Arab Emirates."
    },
    {
      "category": "history",
      "text": "Between roughly 2600 and 2000 BCE, the Bronze Age Umm al-Nar civilization flourished off Abu Dhabi, smelting inland copper and trading with ancient Mesopotamia and the Indus Valley."
    },
    {
      "category": "science",
      "text": "When Unit 1 of Abu Dhabi's Barakah plant began operating in 2020, the UAE became the first Arab nation to generate commercial nuclear electricity, with all four reactors running by 2024."
    },
    {
      "category": "science",
      "text": "In 2023, Emirati astronaut Sultan AlNeyadi completed a six-month mission aboard the International Space Station and performed the first spacewalk ever conducted by an Arab astronaut."
    },
    {
      "category": "nature",
      "text": "The warm seagrass meadows off Abu Dhabi's coast shelter the world's second-largest population of dugongs—gentle marine mammals related to manatees—trailing only Australia."
    },
    {
      "category": "geography",
      "text": "Constructed from tens of millions of cubic meters of dredged sand and rock, Dubai's artificial Palm Jumeirah archipelago extends the city's coastline in the shape of a stylized date palm."
    },
    {
      "category": "records",
      "text": "Dubai International Airport has ranked as the world's busiest hub for international passenger traffic for over a decade, serving as a global crossroads linking flights across six continents."
    },
    {
      "category": "quirky",
      "text": "Inside Dubai's Mall of the Emirates, Ski Dubai keeps five snow-covered slopes below freezing year-round in the desert and even houses a colony of gentoo and king penguins."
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
    },
    {
      "category": "history",
      "text": "Founded around the late 4th century BCE in northern Afghanistan, the archaeological site of Ai-Khanoum reveals a remarkable Greco-Bactrian city complete with a Greek theater, gymnasium, and Corinthian columns."
    },
    {
      "category": "history",
      "text": "Laid out around 1528 by Babur, founder of the Mughal Empire, Kabul's terraced Gardens of Babur are one of the earliest surviving examples of classic Mughal garden architecture."
    },
    {
      "category": "culture",
      "text": "The celebrated 13th-century Persian poet Rumi—known as Balkhi for his family's roots in historic Balkh in northern Afghanistan—was born in 1207 in Greater Balkh before his family migrated west to Anatolia."
    },
    {
      "category": "culture",
      "text": "Afghanistan's national dish, Kabuli pulao, layers fragrant basmati rice and slow-cooked lamb beneath caramelized julienned carrots, sweet raisins, and toasted pistachios or almonds."
    },
    {
      "category": "geography",
      "text": "Stretching over 1,100 kilometers across southern Afghanistan, the Helmand is the country's longest river, emptying into inland marshlands on the Iranian border rather than ever reaching an ocean."
    },
    {
      "category": "geography",
      "text": "Sweeping across southern Afghanistan, the arid Registan Desert forms a vast sea of shifting red sand dunes where temperatures swing dramatically between scorching days and frigid nights."
    },
    {
      "category": "nature",
      "text": "Native to Afghanistan's highlands, the Afghan hound is one of the world's most ancient dog breeds, prized for centuries as a fleet-footed sighthound bred for coursing in rugged terrain."
    },
    {
      "category": "science",
      "text": "For over two millennia, Afghan communities have sustained arid farmland using karez—gently sloping underground tunnels that channel mountain snowmelt for kilometers without losing water to desert evaporation."
    },
    {
      "category": "records",
      "text": "Excavated in 1978 in northern Afghanistan, the six 1st-century tombs of Tillya Tepe yielded over 20,000 ornate gold artifacts blending Greek, Indian, Chinese, and steppe artistry—one of archaeology's richest hoards."
    },
    {
      "category": "quirky",
      "text": "Kite fighting, known locally as gudiparan bazi, has been a beloved Afghan pastime for over a century, with flyers using glass-coated string to sever rival kites midair."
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
    },
    {
      "category": "geography",
      "text": "On Antigua's windward Atlantic coast, millennia of pounding surf have carved Devil's Bridge, a dramatic natural limestone arch surrounded by foaming ocean blowholes."
    },
    {
      "category": "geography",
      "text": "Barbuda's Darby Sinkhole is a 100-meter-wide collapsed limestone cavern whose sheltered, humid floor nurtures a miniature pocket rainforest of palms and ferns amid dry scrubland."
    },
    {
      "category": "nature",
      "text": "Once down to roughly 50 snakes on tiny Great Bird Island, the critically endangered Antiguan racer has rebounded past 1,000 individuals through predator-free offshore island conservation."
    },
    {
      "category": "science",
      "text": "Rebuilt after the devastating 1843 earthquake, St. John's Cathedral in Antigua hides an interior timber framework inside its stone walls engineered to flex during tremors and hurricanes."
    },
    {
      "category": "history",
      "text": "During his second voyage in 1493, Christopher Columbus sighted Antigua and named it after Santa María la Antigua, a celebrated icon inside Spain's Seville Cathedral."
    },
    {
      "category": "history",
      "text": "Expanded in 1674 into Antigua's first large-scale sugar estate, Betty's Hope now operates as an open-air plantation museum anchored by its twin stone windmill towers, one fully restored with sails."
    },
    {
      "category": "records",
      "text": "In September 2017, Category 5 Hurricane Irma devastated Barbuda so severely that all residents were evacuated, leaving the island uninhabited for the first time in roughly 300 years."
    },
    {
      "category": "culture",
      "text": "Antiguan-American author Jamaica Kincaid drew deeply on her St. John's upbringing for acclaimed works including the novel Annie John and the sharp postcolonial essay A Small Place."
    },
    {
      "category": "culture",
      "text": "Antigua's prized Antigua Black pineapple—grown in the island's southwest volcanic soils—is celebrated across the Caribbean for its exceptionally sweet, low-acid flesh."
    },
    {
      "category": "quirky",
      "text": "In a landmark World Trade Organization dispute over online gambling, tiny Antigua and Barbuda defeated the United States and won authorization in 2013 to suspend $21 million annually in U.S. copyright protections."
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
    },
    {
      "category": "history",
      "text": "In the 15th century, nobleman Gjergj Kastrioti—known as Skanderbeg—led a 25-year Albanian rebellion from Krujë Castle that repeatedly halted Ottoman advances into Europe."
    },
    {
      "category": "culture",
      "text": "Southern Albania's traditional iso-polyphony, in which solo vocal melodies intertwine over a sustained choral drone, is inscribed on UNESCO's Intangible Cultural Heritage list."
    },
    {
      "category": "history",
      "text": "Set on a coastal peninsula opposite Corfu, UNESCO-listed Butrint preserves ruins spanning Greek, Roman, Byzantine, and Venetian eras, including an ancient theater and mosaic-floored baptistery."
    },
    {
      "category": "geography",
      "text": "Near Sarandë, the Blue Eye karst spring surges from an underwater limestone shaft more than 50 meters deep, forming a dark sapphire center ringed by glowing turquoise water."
    },
    {
      "category": "culture",
      "text": "Built from silver-gray limestone beneath a hilltop fortress, UNESCO-listed Gjirokastër is nicknamed the \"City of Stone\" and was the birthplace of acclaimed novelist Ismail Kadare."
    },
    {
      "category": "nature",
      "text": "Karavasta Lagoon, Albania's largest coastal lagoon, is separated from the Adriatic Sea by a narrow pine-covered sandbar and shelters a rare breeding colony of Dalmatian pelicans."
    },
    {
      "category": "quirky",
      "text": "Starting in 2000, Tirana's artist-turned-mayor Edi Rama brightened gray Communist-era apartment blocks by painting their facades in bold geometric patterns of pink, yellow, and turquoise."
    },
    {
      "category": "quirky",
      "text": "Albania's national currency, the lek, introduced in 1926, is named after Alexander the Great—known in Albanian as Leka i Madh—whose portrait graced the earliest coins."
    },
    {
      "category": "science",
      "text": "In 2024, geologists reported that Albania's Bulqizë chromite mine vents at least 200 metric tons of natural hydrogen gas annually, one of the largest geologic hydrogen flows ever measured."
    },
    {
      "category": "records",
      "text": "Shared with Montenegro, Lake Shkodër is the largest lake in the Balkan Peninsula, fluctuating between roughly 370 and 530 square kilometers depending on seasonal rainfall."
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
    },
    {
      "category": "history",
      "text": "Perched atop a cliff above the Azat River Gorge, the 1st-century Temple of Garni—reconstructed in the 1970s after a 1679 earthquake—is the only standing Greco-Roman colonnaded temple in the former Soviet Union."
    },
    {
      "category": "history",
      "text": "Partly hewn directly out of solid mountain cliff rock in the 13th century, Armenia's UNESCO-listed Geghard Monastery is renowned for its acoustics and medieval rock-cut chapels."
    },
    {
      "category": "culture",
      "text": "Scattered across Armenia's monasteries and highlands are thousands of khachkars—intricately carved stone stelae bearing unique lace-like cross motifs, a medieval art form inscribed by UNESCO."
    },
    {
      "category": "culture",
      "text": "Traditional Armenian lavash—a paper-thin flatbread slapped onto the walls of a subterranean clay tonir oven—was inscribed on UNESCO's Intangible Cultural Heritage list in 2014."
    },
    {
      "category": "geography",
      "text": "In Armenia's Azat River Gorge, the \"Symphony of Stones\" forms a dramatic cliffside of symmetrical hexagonal basalt columns resembling giant hanging organ pipes."
    },
    {
      "category": "nature",
      "text": "Armenia's mountainous Khosrov Forest State Reserve traces its origins to a 4th-century CE royal hunting preserve planted by King Khosrov III, and was formally designated a modern state nature reserve in 1958."
    },
    {
      "category": "science",
      "text": "In the 7th century, Armenian polymath Anania Shirakatsi wrote influential scientific textbooks arguing that the Earth is spherical and that the Milky Way consists of countless faint stars."
    },
    {
      "category": "records",
      "text": "A cuneiform foundation stone at Erebuni Fortress proves Yerevan was founded in 782 BCE by Urartian King Argishti I, making it nearly three decades older than Rome."
    },
    {
      "category": "quirky",
      "text": "Cities and villages across Armenia are dotted with thousands of free public stone drinking fountains called pulpulaks, many built as living memorials to honor departed loved ones."
    },
    {
      "category": "quirky",
      "text": "Every summer during the ancient festival of Vardavar—originating in pre-Christian traditions—Armenians of all ages drench friends and complete strangers alike with buckets of water in the streets."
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
    },
    {
      "category": "geography",
      "text": "Angola's central Bié Plateau acts as southern Africa's great \"water tower,\" feeding the headwaters of the Cuanza, Cunene, and Okavango rivers alongside tributaries of the Congo and Zambezi."
    },
    {
      "category": "geography",
      "text": "Rising abruptly from Malanje's flat savanna, the Black Rocks of Pungo Andongo are colossal dark conglomerate monoliths sculpted over millions of years into eerie, fortress-like spires."
    },
    {
      "category": "history",
      "text": "Founded by Portuguese explorer Paulo Dias de Novais in 1576, Luanda is one of sub-Saharan Africa's oldest European-founded colonial cities, long guarded by the hilltop Fortress of São Miguel."
    },
    {
      "category": "history",
      "text": "Historians trace key kicks, rituals, and musical bows of Brazil's Afro-Brazilian martial art capoeira to southern Angola, including the traditional N'golo \"zebra dance\" performed by local youth."
    },
    {
      "category": "culture",
      "text": "Among northeastern Angola's Chokwe people, storytellers trace intricate geometric sona drawings in the sand in one continuous line without lifting a finger—a heritage recognized by UNESCO in 2023."
    },
    {
      "category": "records",
      "text": "Angola stands as Africa's premier men's basketball powerhouse, having captured more FIBA AfroBasket continental championships—over ten titles since 1989—than any other African nation."
    },
    {
      "category": "nature",
      "text": "After decades of war depleted Quiçama National Park, conservationists launched \"Operation Noah's Ark\" in 2000–2001, airlifting elephants, giraffes, and zebras from South Africa and Botswana to repopulate the reserve."
    },
    {
      "category": "science",
      "text": "Built in the early 1970s, southern Angola's dramatic Serra da Leba mountain pass climbs a sheer escarpment through a dizzying stack of engineered hairpin bends celebrated on Angolan banknotes."
    },
    {
      "category": "science",
      "text": "In 2022, Angola launched its high-throughput communications satellite AngoSat-2 into geostationary orbit, expanding broadband and telecommunications coverage across central and southern Africa."
    },
    {
      "category": "quirky",
      "text": "Along Praia do Santiago north of Luanda, dozens of rusted trawlers and cargo hulls lie half-buried in the Atlantic surf, forming an eerie \"Shipwreck Cemetery\" of intentionally beached vessels."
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
    },
    {
      "category": "geography",
      "text": "Perched along the Beagle Channel on Tierra del Fuego, Ushuaia has long been celebrated as the world's southernmost city, though Chile's smaller Puerto Williams—reclassified as a city in 2019—lies slightly farther south."
    },
    {
      "category": "history",
      "text": "In 1974, Isabel Perón succeeded her late husband Juan Perón as Argentina's leader, becoming the world's first female president of a republic."
    },
    {
      "category": "culture",
      "text": "Argentina has more psychologists per capita than almost any other country on Earth, with psychoanalysis deeply woven into Buenos Aires's intellectual and everyday culture."
    },
    {
      "category": "culture",
      "text": "Opened in 1908, Buenos Aires's grand Teatro Colón is celebrated worldwide for its horseshoe-shaped auditorium, whose acoustics rank among the finest of any opera house."
    },
    {
      "category": "nature",
      "text": "From June to December, southern right whales gather in the sheltered bays of Patagonia's Península Valdés to breed and nurse calves alongside vast Magellanic penguin colonies."
    },
    {
      "category": "nature",
      "text": "In northeastern Argentina, the vast Iberá Wetlands have become a landmark rewilding triumph where wild jaguars were successfully reintroduced after an absence of roughly 70 years."
    },
    {
      "category": "science",
      "text": "Hungarian-born inventor László Bíró settled in Argentina in 1940 and patented an improved ballpoint pen there in 1943; Argentines still call ballpoint pens 'biromes' in his honor."
    },
    {
      "category": "science",
      "text": "Argentina has produced three Nobel laureates in the sciences—Bernardo Houssay (1947), Luis Federico Leloir (1970), and César Milstein (1984)—more than any other Latin American nation."
    },
    {
      "category": "records",
      "text": "Measuring roughly 140 meters across, Buenos Aires's Avenida 9 de Julio—named for Argentina's 1816 Independence Day—ranks among the widest avenues in the world."
    },
    {
      "category": "quirky",
      "text": "In Buenos Aires, El Ateneo Grand Splendid—a lavish 1919 theater complete with frescoed dome, velvet curtains, and gilded balconies—now operates as one of Earth's most celebrated bookstores."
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
    },
    {
      "category": "culture",
      "text": "Listed on Austria's national UNESCO Intangible Cultural Heritage inventory, Vienna's historic coffee houses serve as public \"living rooms\" where patrons linger for hours over melange coffee, pastries, and newspapers."
    },
    {
      "category": "culture",
      "text": "Completed in 1985, Vienna's whimsical Hundertwasserhaus features undulating floors, mismatched windows, colorful facades, and more than 200 trees and shrubs growing from its terraces and rooftops."
    },
    {
      "category": "science",
      "text": "Viennese physician Karl Landsteiner discovered the ABO human blood group system in 1900–1901, earning the 1930 Nobel Prize and making safe blood transfusions possible worldwide."
    },
    {
      "category": "science",
      "text": "Born in Vienna, physicist Lise Meitner co-explained nuclear fission in 1938 and later had element 109 on the periodic table, meitnerium, named in her honor."
    },
    {
      "category": "history",
      "text": "Following Napoleon's defeat, European diplomats gathered at the Congress of Vienna in 1814–1815 to redraw the continent's borders and establish a balance of power lasting decades."
    },
    {
      "category": "history",
      "text": "Unearthed along the Danube in Lower Austria in 1908, the palm-sized limestone Venus of Willendorf dates back roughly 25,000 to 30,000 years and is a landmark of Paleolithic art."
    },
    {
      "category": "records",
      "text": "Plunging 380 meters in three dramatic tiers through Hohe Tauern National Park, the Krimml Waterfalls form Austria's highest waterfall and one of the tallest cascading falls in Europe."
    },
    {
      "category": "geography",
      "text": "Shared with Hungary on Austria's eastern plains, Lake Neusiedl is a vast, shallow steppe lake rarely exceeding 1.8 meters deep and ringed by dense reed beds."
    },
    {
      "category": "quirky",
      "text": "In 1900, Viennese surgical-instrument maker Erwin Perzy accidentally developed and patented his own snow globe while testing water-filled globes and semolina to brighten a hospital lamp, founding Vienna's famous snow globe workshop."
    },
    {
      "category": "nature",
      "text": "Each spring, snowmelt from the Hochschwab Mountains swells Styria's Grüner See by up to 10 meters, submerging a meadow park, benches, and footpaths beneath clear emerald water."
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
    },
    {
      "category": "geography",
      "text": "Rising 348 meters above the arid red plains of Australia's Northern Territory, the sandstone monolith Uluru is the exposed tip of a massive rock formation extending kilometers underground."
    },
    {
      "category": "geography",
      "text": "Off Queensland's coast, UNESCO-listed K'gari—formerly Fraser Island—is the world's largest sand island, supporting tall rainforests and clear freshwater perched lakes entirely atop ancient sand dunes."
    },
    {
      "category": "nature",
      "text": "Western Australia's Shark Bay harbors living stromatolites—layered microbial mounds built by cyanobacteria that resemble some of Earth's earliest known life forms from 3.5 billion years ago."
    },
    {
      "category": "records",
      "text": "Crossing the treeless Nullarbor Plain, Australia's Trans-Australian Railway includes a 478-kilometer straight stretch—the longest unbroken straight section of railway track in the world."
    },
    {
      "category": "science",
      "text": "In 1969, Australia's Honeysuckle Creek Tracking Station and Parkes Radio Telescope received Apollo 11's lunar television signals, relaying Neil Armstrong's Moonwalk to hundreds of millions of viewers worldwide."
    },
    {
      "category": "science",
      "text": "Founded in 1928, Australia's Royal Flying Doctor Service pioneered one of the world's first comprehensive aeromedical networks, flying doctors and emergency clinics by light aircraft across the vast Outback."
    },
    {
      "category": "history",
      "text": "Between 1788 and 1868, Britain transported more than 160,000 convicts to Australian penal settlements, whose labor built early colonial roads, bridges, and stone complexes like Tasmania's Port Arthur."
    },
    {
      "category": "culture",
      "text": "Codified in Melbourne in the late 1850s, Australian rules football is played on expansive oval fields by teams of 18 players who score by kicking the ball between tall upright posts."
    },
    {
      "category": "records",
      "text": "In 1988, Australia pioneered the first durable polypropylene polymer banknotes with clear security windows, and by 1996 became the first country to convert its entire currency to plastic."
    },
    {
      "category": "quirky",
      "text": "In South Australia's opal-mining town of Coober Pedy, many residents live, worship, and run hotels inside underground \"dugouts\" carved into cool sandstone hills to escape blistering desert heat."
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
    },
    {
      "category": "history",
      "text": "Completed in 1797, northern Azerbaijan's Palace of Shaki Khans is famed for its stained-glass \"shebeke\" windows, interlocked from thousands of wood and glass pieces without nails or glue."
    },
    {
      "category": "history",
      "text": "Rising 29 meters inside Baku's walled Old City, the 12th-century Maiden Tower has walls up to five meters thick and an enigmatic stone buttress whose original purpose still puzzles historians."
    },
    {
      "category": "culture",
      "text": "Played on swift Karabakh horses, Azerbaijan's ancient stick-and-ball game of chovqan is an early forerunner of modern polo and is inscribed on UNESCO's Intangible Cultural Heritage list."
    },
    {
      "category": "culture",
      "text": "In Azerbaijan, black tea is traditionally poured into pear-shaped glasses called armudu, whose pinched waist keeps the lower half hot while letting the rim cool for sipping."
    },
    {
      "category": "geography",
      "text": "Despite its compact territory, Azerbaijan packs striking climatic diversity, spanning arid Caspian semi-deserts, humid subtropical lowlands, temperate mountain forests, and glaciated peaks in the Greater Caucasus."
    },
    {
      "category": "nature",
      "text": "Bordering the southwestern Caspian coast, Hirkan National Park protects ancient subtropical broadleaf forests filled with rare Tertiary-era relict species such as the Persian ironwood."
    },
    {
      "category": "nature",
      "text": "Azerbaijan's Shirvan National Park protects one of the largest remaining populations of the graceful goitered gazelle across semi-desert coastal plains along the Caspian Sea."
    },
    {
      "category": "science",
      "text": "Born in Baku in 1921, mathematician and computer scientist Lotfi Zadeh founded fuzzy logic in 1965, transforming modern control systems from subway trains to washing machines and cameras."
    },
    {
      "category": "records",
      "text": "Premiered in Baku in 1908, composer Uzeyir Hajibeyov's \"Leyli and Majnun\" is widely recognized as the first opera ever created in the Muslim world."
    },
    {
      "category": "quirky",
      "text": "Perched roughly 2,350 meters high in the Greater Caucasus, the ancient village of Khinalug is home to a community speaking its own distinct language spoken nowhere else on Earth."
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
    },
    {
      "category": "history",
      "text": "Sarajevo's National Museum safeguards the 14th-century Sarajevo Haggadah, an illuminated Jewish manuscript from medieval Spain that survived the Inquisition, the Holocaust, and the 1990s Bosnian War."
    },
    {
      "category": "history",
      "text": "Completed in 1577 by famed Ottoman architect Mimar Sinan, Višegrad's 11-arch Mehmed Paša Sokolović Bridge across the Drina River inspired Ivo Andrić's Nobel Prize-winning novel The Bridge on the Drina."
    },
    {
      "category": "culture",
      "text": "Bosnia's soulful traditional folk music, sevdalinka—blending Ottoman melodic modes with South Slavic poetry of love and longing—earned UNESCO Intangible Cultural Heritage status in 2024."
    },
    {
      "category": "culture",
      "text": "Grilled minced-meat sausages called ćevapi, tucked into warm somun flatbread with chopped raw onions and creamy kajmak, are Bosnia and Herzegovina's most iconic street-food dish."
    },
    {
      "category": "geography",
      "text": "In central Bosnia, the historic walled town of Jajce is famous for a 22-meter waterfall where the Pliva River plunges into the Vrbas River right inside the town center."
    },
    {
      "category": "geography",
      "text": "Near Mostar, the Buna River surges directly from a towering limestone cliff cave beside the 16th-century Blagaj Tekija dervish monastery, forming one of Europe's most powerful karst springs."
    },
    {
      "category": "nature",
      "text": "Hundreds of feral horses descended from freed farm stock roam freely across the windswept Krug Plateau above Livno, forming one of Europe's largest herds of wild-living horses."
    },
    {
      "category": "records",
      "text": "Sarajevo opened a narrow-gauge horse-drawn tram line in 1885 to link its railway station to the city center and electrified it in 1895, making it one of the earliest electric tram networks in Europe."
    },
    {
      "category": "quirky",
      "text": "Carved secretly inside a mountain near Konjic between 1953 and 1979, Yugoslavia's sprawling ARK D-0 nuclear bunker was built to shelter 350 officials and now hosts contemporary art exhibitions."
    },
    {
      "category": "science",
      "text": "Flowing through Herzegovina's porous karst limestone, the Trebišnjica was long one of Europe's largest sinking rivers, vanishing underground through swallow holes before resurfacing miles away near the Adriatic."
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
    },
    {
      "category": "records",
      "text": "First formally described in 2008, the endemic Barbados threadsnake is widely recognized as the world's smallest known snake, with adults measuring around 10 centimeters long and thin as spaghetti."
    },
    {
      "category": "geography",
      "text": "Sitting roughly 160 kilometers east of the main Windward Islands chain, Barbados is the easternmost island in the Caribbean, with its rugged east coast directly facing open Atlantic swells."
    },
    {
      "category": "history",
      "text": "UNESCO-listed Historic Bridgetown and its Garrison preserves an unusual serpentine English medieval street layout rather than the rigid colonial grid plans found across most of the Americas."
    },
    {
      "category": "history",
      "text": "Founded in 1654 by Sephardic Jewish refugees from Brazil, Bridgetown's Nidhe Israel congregation built one of the oldest synagogues in the Americas, where archaeologists uncovered a 17th-century ritual bath in 2008."
    },
    {
      "category": "culture",
      "text": "Barbados's annual Crop Over festival originated in the 1780s to celebrate the end of the sugarcane harvest and today culminates in the vibrant costumed street parade known as Grand Kadooment."
    },
    {
      "category": "culture",
      "text": "A powerhouse of West Indies cricket that produced Sir Garfield Sobers, Barbados is home to Bridgetown's Kensington Oval, which hosted both the 2007 ODI and 2024 Men's T20 World Cup finals."
    },
    {
      "category": "nature",
      "text": "Introduced from West Africa in the 17th century, wild green monkeys thrive across Barbados today and remarkably still react to ancestral African leopard alarm calls after centuries on a predator-free island."
    },
    {
      "category": "nature",
      "text": "Developed on the island, the Barbados Blackbelly is a hardy, hornless hair sheep prized worldwide for thriving in intense tropical heat without ever needing shearing."
    },
    {
      "category": "science",
      "text": "Backed by pioneering government tax incentives since the 1970s, Barbados has become a global leader in residential solar water heating, achieving one of the highest per-capita adoption rates on Earth."
    },
    {
      "category": "quirky",
      "text": "Barbados's name likely stems from the Portuguese 'Os Barbados'—meaning 'the bearded ones'—widely thought to refer to the hanging aerial roots of native bearded fig trees."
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
    },
    {
      "category": "history",
      "text": "Built in the late 8th century under the Pala Empire, Somapura Mahavihara in Paharpur ranks among South Asia's largest ancient Buddhist monastic complexes and is a UNESCO World Heritage Site."
    },
    {
      "category": "history",
      "text": "Starting from an experimental 1976 village loan program in Jobra, economist Muhammad Yunus founded Bangladesh's Grameen Bank, pioneering modern microcredit and winning the 2006 Nobel Peace Prize."
    },
    {
      "category": "culture",
      "text": "Wandering Baul minstrels perform mystical folk songs across rural Bangladesh, accompanying their poetry on the ektara, a resonant single-stringed instrument crafted from a dried gourd and bamboo."
    },
    {
      "category": "culture",
      "text": "In southern wetlands, Bangladeshi farmers weave water hyacinth into buoyant 'baira' floating gardens that rise with monsoon floods—a centuries-old practice recognized by the FAO as global agricultural heritage."
    },
    {
      "category": "geography",
      "text": "Saint Martin's Island, locally called Narikel Jinjira or 'Coconut Island,' is Bangladesh's only coral island, lying in the northeastern Bay of Bengal just kilometers off Myanmar's coast."
    },
    {
      "category": "nature",
      "text": "Sylhet's Ratargul is Bangladesh's largest and most famous freshwater swamp forest, where monsoon rains submerge the forest floor under several meters of water so visitors glide by boat beneath the treetops."
    },
    {
      "category": "science",
      "text": "In the late 1960s, landmark clinical trials in Dhaka—at the center now known as icddr,b—helped prove oral rehydration therapy could save millions worldwide from fatal diarrheal diseases."
    },
    {
      "category": "records",
      "text": "Striking coastal Bangladesh in November 1970, the Bhola cyclone remains the deadliest tropical cyclone in recorded history, claiming an estimated 300,000 to 500,000 lives."
    },
    {
      "category": "quirky",
      "text": "Despite its name, the 15th-century Sixty Dome Mosque in Bagerhat actually carries 77 low domes across its main roof, supported inside by 60 slender stone pillars."
    },
    {
      "category": "quirky",
      "text": "Nobel laureate Rabindranath Tagore wrote the lyrics of Bangladesh's national anthem, 'Amar Shonar Bangla,' adapting a folk melody by Gagan Harkara—making him the rare poet behind two nations' anthems alongside India's."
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
    },
    {
      "category": "culture",
      "text": "Belgium is a world capital of comic art, having birthed global icons like Hergé's Tintin and Peyo's Smurfs, with dozens of comic murals decorating buildings across Brussels."
    },
    {
      "category": "culture",
      "text": "Belgian chocolatier Jean Neuhaus Jr. invented the filled chocolate praline in Brussels in 1912, and his wife Louise Agostini soon designed the signature ballotin gift box to protect them."
    },
    {
      "category": "history",
      "text": "Antwerp's 16th-century Plantin-Moretus printing workshop preserves two of the world's oldest surviving printing presses and became the first museum ever inscribed as a UNESCO World Heritage site."
    },
    {
      "category": "history",
      "text": "Built for the 1958 Brussels World's Fair, the 102-meter-tall Atomium magnifies a single unit cell of an iron crystal 165 billion times into nine gleaming stainless-steel spheres."
    },
    {
      "category": "science",
      "text": "Ghent-born chemist Leo Baekeland invented Bakelite in 1907, creating the world's first fully synthetic plastic and ushering in the modern age of polymer materials."
    },
    {
      "category": "geography",
      "text": "Nestled in the Ardennes hills, the Walloon town of Spa—famed since Roman times for its iron-rich mineral springs—gave the English language the word \"spa\" for health resorts."
    },
    {
      "category": "quirky",
      "text": "Belgium's highest point, Signal de Botrange, stands at 694 meters, so a six-meter artificial mound with a stone staircase—the Butte Baltia—was built on its summit in 1923 to let visitors reach 700 meters."
    },
    {
      "category": "quirky",
      "text": "Along the North Sea beach of Oostduinkerke, Belgian fishermen still ride sturdy Brabant draft horses into chest-deep surf to net gray shrimp, a UNESCO-recognized living tradition."
    },
    {
      "category": "nature",
      "text": "Stretching across eastern Belgium's Ardennes plateau, the High Fens is one of Western Europe's largest remaining highland peat bogs, dotted with Ice Age depressions and wooden boardwalks."
    },
    {
      "category": "records",
      "text": "Completed in 2002 on Belgium's Canal du Centre, the Strépy-Thieu boat lift uses steel cables and counterweights to hoist 1,350-ton barges 73.15 meters vertically, ranking among the world's tallest ship lifts."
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
    },
    {
      "category": "history",
      "text": "For over five centuries, the Mossi Kingdoms resisted conquest across the central plateau, and every Friday morning in Ouagadougou, the Moro Naba still performs a ceremonial mock departure recalling royal history."
    },
    {
      "category": "history",
      "text": "Built in the late 19th century in Sudano-Sahelian style, the Grand Mosque of Bobo-Dioulasso bristles with protruding wooden beams that act as built-in scaffolding for annual mud replastering."
    },
    {
      "category": "culture",
      "text": "Burkina Faso's signature handwoven striped cotton cloth—called Faso Dan Fani (\"woven cloth of the homeland\")—has been championed since the 1980s as an emblem of national pride and women's craftsmanship."
    },
    {
      "category": "culture",
      "text": "Every two years, the western town of Dédougou hosts FESTIMA, West Africa's premier traditional mask festival spotlighting towering Bwa wooden plank masks painted with sacred geometric symbols."
    },
    {
      "category": "records",
      "text": "In 2021, Burkinabe athlete Hugues Fabrice Zango set the men's indoor triple jump world record at 18.07 meters before winning his nation's first Olympic medal and 2023 World Championship gold."
    },
    {
      "category": "geography",
      "text": "Rising just 749 meters near the Malian border, Mount Tenakourou is Burkina Faso's highest peak, underscoring the remarkably flat terrain of this expansive West African plateau nation."
    },
    {
      "category": "nature",
      "text": "Designated a UNESCO Biosphere Reserve in 1986, western Burkina Faso's Mare aux Hippopotames (\"Hippopotamus Pond\") is a seasonal floodplain lake sheltering dozens of hippos and over 250 bird species."
    },
    {
      "category": "science",
      "text": "Opened outside Ouagadougou in 2017 with nearly 130,000 photovoltaic panels, the 33-megawatt Zagtouli solar plant was West Africa's largest solar power station at the time of its launch."
    },
    {
      "category": "quirky",
      "text": "Since 1989, artists from around the globe have carved surreal faces, animals, and abstract forms directly into weathered granite boulders across the open-air Laongo Sculpture Symposium outside Ouagadougou."
    },
    {
      "category": "quirky",
      "text": "Reflecting a nationwide cycling culture that long dubbed Ouagadougou Africa's \"two-wheeled capital,\" Burkina Faso hosts the Tour du Faso, one of the continent's premier multi-stage road cycling races."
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
    },
    {
      "category": "history",
      "text": "Continuously inhabited for over 6,000 years across Thracian, Roman, and Ottoman eras, Plovdiv is one of Europe's oldest living cities and still stages performances in its 2nd-century Roman theater."
    },
    {
      "category": "history",
      "text": "Founded in the 10th century by hermit Saint Ivan of Rila, the brightly frescoed Rila Monastery sheltered Bulgarian art, manuscripts, and identity through centuries of Ottoman rule."
    },
    {
      "category": "culture",
      "text": "Every March 1, Bulgarians exchange red-and-white yarn charms called martenitsi for spring health, wearing them until they spot a returning stork or blossoming tree to tie them onto."
    },
    {
      "category": "culture",
      "text": "Each winter, costumed Bulgarian performers called kukeri march through villages wearing towering sheepskin masks and clanging bronze waist bells to banish evil spirits and bless the coming harvest."
    },
    {
      "category": "geography",
      "text": "In northwestern Bulgaria, erosion over 200 million years sculpted the Belogradchik Rocks into red sandstone spires up to 200 meters tall, framing a fortress built straight into the cliffs."
    },
    {
      "category": "nature",
      "text": "Growing in Pirin National Park, Baikushev's Pine is a towering Bosnian pine estimated to be over 1,300 years old, making it one of the oldest living trees in Europe."
    },
    {
      "category": "records",
      "text": "Carved 23 meters up a sheer cliff near Shumen around 710 CE, the UNESCO-listed Madara Rider depicts a triumphant horseman spearing a lion and is a unique early medieval rock relief in Europe."
    },
    {
      "category": "science",
      "text": "Bulgarian scientists designed the Svet greenhouse installed aboard the Mir space station in 1990, enabling pioneering orbital experiments that grew radishes, lettuce, and wheat in microgravity."
    },
    {
      "category": "quirky",
      "text": "Bulgaria's iconic Shopska salad—combining red tomatoes, green peppers, and grated white sirene cheese to mirror the national flag—was invented in the 1950s by chefs at state tourism agency Balkantourist."
    },
    {
      "category": "quirky",
      "text": "Perched atop a misty central mountain peak, the abandoned 1981 Buzludzha Monument looks like a giant concrete flying saucer built as a ceremonial hall for Bulgaria's Communist Party."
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
    },
    {
      "category": "history",
      "text": "Built atop an artificial archaeological mound spanning over 4,000 years of habitation, the UNESCO-listed Qal'at al-Bahrain fort reflects layers of Kassite, Greek, Islamic, and 16th-century Portuguese rule."
    },
    {
      "category": "history",
      "text": "In 1919, Bahrain opened Al-Hidaya Al-Khalifia in Muharraq—its first modern public school and one of the earliest in the Arabian Gulf—followed in 1928 by the region's first public school for girls."
    },
    {
      "category": "culture",
      "text": "Opened in 1990 in Manama, Bahrain's Beit Al Quran museum houses rare 7th-century Islamic manuscripts alongside miniature Quranic verses inscribed onto single grains of rice and sesame."
    },
    {
      "category": "culture",
      "text": "In the village of A'ali, Bahraini potters still throw terracotta vessels on foot-powered wheels and fire them in earthen mound kilns using clay-crafting techniques passed down for generations."
    },
    {
      "category": "geography",
      "text": "Through decades of coastal engineering, Bahrain has expanded its total land area by more than 15 percent since the 1970s using dredged seabed sand to create new neighborhoods and ports."
    },
    {
      "category": "nature",
      "text": "Protected as a wildlife sanctuary off southern Bahrain, the Hawar Islands host one of the world's largest concentrations of vulnerable dugongs alongside vast breeding colonies of Socotra cormorants."
    },
    {
      "category": "science",
      "text": "Before air conditioning arrived, traditional houses in Muharraq stayed cool using coral-stone and gypsum-plastered windtowers called badgir that funneled prevailing sea breezes down into interior rooms."
    },
    {
      "category": "records",
      "text": "Opened in 1971, Aluminium Bahrain (Alba) became the Middle East's first modern aluminum smelter and has expanded into one of the largest single-site aluminum smelters on Earth."
    },
    {
      "category": "quirky",
      "text": "Bahrain's red-and-white national flag features exactly five white triangles along its serrated border—standardized in 2002 from an earlier eight-point version—to represent the Five Pillars of Islam."
    },
    {
      "category": "quirky",
      "text": "In 2019, Bahrain sank a decommissioned 70-meter Boeing 747 off its northern coast to serve as the centerpiece of an artificial-reef underwater dive park designed to encourage marine life."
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
    },
    {
      "category": "geography",
      "text": "In southeastern Burundi's Burunga province, the scenic Karera Waterfalls cascade down three tiered levels across six separate branches framed by lush gallery forest and mist-shrouded cliffs."
    },
    {
      "category": "nature",
      "text": "Northern Burundi's shallow Lake Rwihinda—known locally as the \"Lake of Birds\"—features floating papyrus islets that provide vital breeding and stopover sanctuaries for migratory storks, herons, and pelicans."
    },
    {
      "category": "nature",
      "text": "Along western Burundi's swampy river delta, Rusizi National Park protects hippopotamuses, elusive sitatunga antelopes, and Nile crocodiles—once including the legendary giant crocodile nicknamed Gustave."
    },
    {
      "category": "history",
      "text": "Colonized within German East Africa in the 1890s and later administered by Belgium under a League of Nations mandate after World War I, Burundi achieved full independence on July 1, 1962."
    },
    {
      "category": "history",
      "text": "Revered as Burundi's national independence hero, Prince Louis Rwagasore united voters across ethnic lines to win 1961 elections before his assassination weeks later; October 13 is observed as Rwagasore Day."
    },
    {
      "category": "culture",
      "text": "Burundian traditional music features inanga chuchotée—haunting whispered poetic ballads accompanied by the inanga, a hollowed-out wooden trough zither with six to eight plucked strings."
    },
    {
      "category": "culture",
      "text": "Grown by hundreds of thousands of smallholder families on volcanic highland slopes between 1,200 and 2,000 meters, Burundi's specialty Bourbon Arabica coffee is prized worldwide for bright floral and citrus notes."
    },
    {
      "category": "records",
      "text": "At the 1996 Atlanta Games—Burundi's very first Olympic appearance—runner Vénuste Niyongabo captured men's 5,000-meter gold, making Burundi one of the rare nations to win gold on its Olympic debut."
    },
    {
      "category": "science",
      "text": "Eastern Burundi's Musongati plateau conceals one of the world's largest undeveloped lateritic nickel reserves, formed over millions of years by tropical weathering of ancient ultramafic rock."
    },
    {
      "category": "quirky",
      "text": "Despite being one of Africa's most densely populated nations, Burundi has remarkably few traditional villages, with most rural citizens living in dispersed family compounds called rugo scattered across terraced hillsides."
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
    },
    {
      "category": "culture",
      "text": "Performed by Benin's Yoruba-Nago communities, the colorful Gelede masquerade pairs intricately carved wooden headpieces with witty satire honoring the spiritual power of mothers, recognized by UNESCO."
    },
    {
      "category": "culture",
      "text": "Beninese singer-songwriter Angélique Kidjo has won five Grammy Awards by weaving West African Afropop and traditional rhythms together with jazz, funk, and global musical collaborations."
    },
    {
      "category": "history",
      "text": "Returning Afro-Brazilian \"Aguda\" communities transformed southern Benin's architecture, building the Great Mosque of Porto-Novo in vibrant Bahia-Baroque church style complete with colorful plaster facades and balconies."
    },
    {
      "category": "history",
      "text": "In February 1990, Benin's landmark ten-day National Conference peacefully ended 17 years of one-party Marxist-Leninist rule, pioneering a model for multiparty democratic transitions across Francophone Africa."
    },
    {
      "category": "records",
      "text": "Benin has surged into the top ranks of African cotton producers—frequently leading the entire continent in annual output—with \"white gold\" driving the largest share of its export earnings."
    },
    {
      "category": "geography",
      "text": "Southern Benin lies within the \"Dahomey Gap,\" a rare dry savanna corridor that breaks West Africa's dense coastal rainforest belt all the way down to the Atlantic Ocean."
    },
    {
      "category": "nature",
      "text": "Benin's southern swamp forests shelter the endangered red-bellied monkey, a shy fruit-eating primate native only to a narrow coastal strip of Benin, Togo, and southwestern Nigeria."
    },
    {
      "category": "science",
      "text": "Founded in 1985 by Father Godfrey Nzamujo, Benin's internationally acclaimed Songhaï Center pioneered a zero-waste organic farming model recycling crop residue, aquaculture water, and biogas across self-sustaining farms."
    },
    {
      "category": "quirky",
      "text": "Beninese city streets buzz with tens of thousands of yellow-shirted motorcycle taxi drivers called zémidjans—a Fon nickname that literally translates to \"take me quickly.\""
    },
    {
      "category": "quirky",
      "text": "Passionately embracing the French-born boules sport, Benin hosted the 2023 Pétanque World Championships and delighted home crowds by capturing its first-ever world championship gold medal."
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
    },
    {
      "category": "geography",
      "text": "Brunei is the only sovereign nation located entirely on Borneo, sharing the world's third-largest island with territories belonging to Malaysia and Indonesia."
    },
    {
      "category": "history",
      "text": "The island of Borneo takes its name from Brunei, after 16th-century European navigators encountered the prosperous coastal sultanate and extended a variation of its name to the whole landmass."
    },
    {
      "category": "history",
      "text": "Discovered 62 meters underwater during a 1997 offshore survey, the late 15th-century Brunei Shipwreck yielded about 13,500 artifacts—nearly 90 percent Chinese, Thai, and Vietnamese trade ceramics, most recovered intact."
    },
    {
      "category": "culture",
      "text": "Brunei's national dish, ambuyat, is a glossy, starchy paste whipped from sago palm pith, twirled onto split bamboo sticks called chandas and dipped into tangy, spicy sauces."
    },
    {
      "category": "culture",
      "text": "Completed in 1958, the Omar Ali Saifuddien Mosque crowns Bandar Seri Begawan with a gold-leafed dome overlooking an artificial lagoon holding a stone replica of a 16th-century royal barge."
    },
    {
      "category": "nature",
      "text": "Brunei's coastal mangrove waterways shelter endangered proboscis monkeys, easily recognized by the males' long, pendulous noses and distinctive potbellied silhouettes."
    },
    {
      "category": "nature",
      "text": "Tasek Merimbun, Brunei's largest natural lake, glows dark tea-black from organic tannins leached out of its surrounding peat swamp forests and forms a protected ASEAN Heritage Park."
    },
    {
      "category": "science",
      "text": "Brunei's peat swamps harbor the fanged pitcher plant, whose hollow tendrils house tiny swimming ants that dive into the plant's digestive fluid to haul out captured insect prey."
    },
    {
      "category": "records",
      "text": "Opened in 1994 at a cost exceeding one billion dollars, Jerudong Park debuted as Southeast Asia's largest and costliest amusement park—and originally admitted visitors for free."
    },
    {
      "category": "quirky",
      "text": "Brunei became one of the first countries in the world to convert its entire banknote series to durable polymer plastic, helping its currency survive year-round equatorial humidity."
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
    },
    {
      "category": "geography",
      "text": "Carved into sheer Andean cliffs, Bolivia's North Yungas Road plunges more than 3,000 meters from highland passes into humid Amazonian foothills, long infamous as the 'Death Road.'"
    },
    {
      "category": "history",
      "text": "Bolivia takes its name from Venezuelan-born independence leader Simón Bolívar, who helped liberate Upper Peru from Spanish rule and became the new republic's first president in 1825."
    },
    {
      "category": "history",
      "text": "Unlike ruined colonial missions elsewhere in South America, six 18th-century Jesuit mission churches in Bolivia's Chiquitania—five timber-and-adobe and one stone—remain active and host renowned Baroque music festivals."
    },
    {
      "category": "culture",
      "text": "Every year in the highland mining city of Oruro, Carnaval de Oruro showcases the dazzling Diablada ('Dance of the Devils'), blending Andean spirituality with Catholic pageantry in a UNESCO-listed festival."
    },
    {
      "category": "culture",
      "text": "Since the early 2000s, self-taught Aymara architect Freddy Mamani has transformed El Alto's skyline with 'cholets'—vibrant, geometric multistory buildings inspired by traditional Andean textiles."
    },
    {
      "category": "nature",
      "text": "In southwestern Bolivia's Eduardo Avaroa Reserve, shallow Laguna Colorada glows brick-red from algae and mineral sediments while sheltering thousands of rare, near-threatened James's flamingos."
    },
    {
      "category": "nature",
      "text": "Inhabiting Bolivia's Amazonian river basins, the genetically distinct Bolivian pink river dolphin was officially declared a protected national natural heritage species in 2012."
    },
    {
      "category": "science",
      "text": "Outside Sucre, the Cal Orck'o limestone cliff preserves more than 5,000 Late Cretaceous dinosaur footprints tilted nearly vertical by tectonic uplift—one of Earth's largest dinosaur tracksites."
    },
    {
      "category": "records",
      "text": "Serving La Paz at 4,061 meters (13,325 feet) above sea level, El Alto International Airport is the world's highest commercial international airport, requiring extra-long runways for thin mountain air."
    },
    {
      "category": "quirky",
      "text": "From 2014 until November 2025, Bolivia ran the clock on its Congressional palace in La Paz counterclockwise with reversed numerals—a 'Clock of the South' celebrating Southern Hemisphere identity before it was reset."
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
    },
    {
      "category": "geography",
      "text": "In northeastern Brazil, Lençóis Maranhenses National Park resembles a white-sand desert, yet heavy seasonal rains fill valleys between its sweeping dunes with thousands of turquoise freshwater lagoons."
    },
    {
      "category": "history",
      "text": "Inaugurated in 1931 atop Rio de Janeiro's Mount Corcovado, the 30-meter Art Deco statue Christ the Redeemer is clad in millions of tiny soapstone tiles chosen to resist weathering."
    },
    {
      "category": "history",
      "text": "At Serra da Capivara National Park in northeastern Brazil, hundreds of sandstone rock shelters preserve thousands of prehistoric red-ochre paintings depicting hunters, wildlife, and ancient rituals."
    },
    {
      "category": "culture",
      "text": "Developed among enslaved Africans in colonial Brazil, capoeira fuses martial arts, acrobatics, dance, and music led by the single-stringed berimbau bow, earning UNESCO cultural heritage recognition."
    },
    {
      "category": "culture",
      "text": "São Paulo is home to the largest Japanese diaspora community outside Japan, rooted in 1908 immigration to coffee plantations and centered today around the lively Liberdade district."
    },
    {
      "category": "nature",
      "text": "Brazil's coastal Atlantic Forest is a global biodiversity hotspot harboring endemic primates like the golden lion tamarin, brought back from the brink of extinction through decades of conservation."
    },
    {
      "category": "science",
      "text": "In 1906 in Paris, Brazilian aviation pioneer Alberto Santos-Dumont flew his 14-bis biplane in Europe's first officially observed powered takeoff without a launch catapult."
    },
    {
      "category": "science",
      "text": "Founded in 1969, Brazilian aerospace manufacturer Embraer grew into the world's third-largest producer of commercial aircraft after Boeing and Airbus, leading global regional-jet aviation."
    },
    {
      "category": "records",
      "text": "Brazil has been the world's largest coffee producer for more than 150 years, supplying roughly a third of the global harvest from plantations across Minas Gerais and São Paulo."
    },
    {
      "category": "quirky",
      "text": "The 27 stars on Brazil's flag depict a stylized, mirror-reversed view from space of the sky over Rio de Janeiro at 8:30 a.m. on November 15, 1889, the moment Brazil proclaimed its republic."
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
    },
    {
      "category": "geography",
      "text": "On Eleuthera Island, the narrow Glass Window Bridge spans a rocky strip barely 10 meters wide where the deep navy Atlantic Ocean collides beside the calm turquoise Bight of Eleuthera."
    },
    {
      "category": "geography",
      "text": "Beneath Grand Bahama's Lucayan National Park stretches one of the world's longest charted underwater limestone cave systems, winding through more than nine kilometers of submerged passages and stalactites."
    },
    {
      "category": "nature",
      "text": "Great Inagua Island shelters the world's largest breeding colony of West Indian flamingos, with tens of thousands of the country's vibrant pink national bird nesting in Inagua National Park."
    },
    {
      "category": "nature",
      "text": "In 2011, the Bahamas created one of the world's largest shark sanctuaries, outlawing commercial shark fishing across roughly 630,000 square kilometers of its national waters."
    },
    {
      "category": "science",
      "text": "Submerged six meters off North Bimini, the Bimini Road is an 800-meter line of rectangular limestone blocks that fueled Atlantis legends before geologists confirmed it as naturally fractured beachrock."
    },
    {
      "category": "history",
      "text": "In 1648, English Puritans known as the Eleutheran Adventurers settled Eleuthera—naming it from the Greek word for \"freedom\"—and drafted an early colonial charter guaranteeing religious liberty."
    },
    {
      "category": "history",
      "text": "Carved from solid limestone by enslaved laborers in the late 18th century, Nassau's steep Queen's Staircase created a direct, sheltered passageway up Bennet's Hill to Fort Fincastle."
    },
    {
      "category": "culture",
      "text": "Raised in the Bahamas, trailblazing actor Sir Sidney Poitier made cinema history in 1964 as the first Black performer to win the Academy Award for Best Actor."
    },
    {
      "category": "records",
      "text": "Powered by sprint stars from its 2000 \"Golden Girls\" relay team to two-time 400-meter champion Shaunae Miller-Uibo, the Bahamas boasts one of the highest ratios of Summer Olympic medals per capita."
    },
    {
      "category": "quirky",
      "text": "From 1939 to 1941, the Bahamas operated the world's first official underwater post office—the \"Sea Floor Post Office\"—stamping mail inside a submerged steel observation chamber off Nassau."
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
    },
    {
      "category": "culture",
      "text": "Bhutan's fiery national dish, ema datshi, simmers whole chili peppers in creamy local cheese, treating chilies as a staple vegetable rather than a mere seasoning."
    },
    {
      "category": "culture",
      "text": "Across Bhutan, annual tshechu festivals gather communities inside monastery courtyards for days of sacred Cham masked dances performed in vibrant silk brocade to honor Buddhist teachings."
    },
    {
      "category": "history",
      "text": "In the 17th century, Zhabdrung Ngawang Namgyal unified Bhutan and built towering fortress-monasteries called dzongs, which still serve simultaneously as regional government offices and monastic centers."
    },
    {
      "category": "history",
      "text": "Never colonized by a European power, Bhutan established its hereditary Wangchuck monarchy in 1907 and secured British recognition of its internal sovereignty through the 1910 Treaty of Punakha."
    },
    {
      "category": "geography",
      "text": "Spanning just roughly 170 kilometers from north to south, Bhutan plunges from glaciated Himalayan peaks above 7,500 meters down to subtropical river valleys under 100 meters in elevation."
    },
    {
      "category": "nature",
      "text": "Bhutan's national animal is the stocky Himalayan takin, which local folklore claims was magically assembled by a 15th-century saint from a goat's head and a cow's body."
    },
    {
      "category": "nature",
      "text": "Every autumn, near-threatened black-necked cranes migrate over the Himalayas from the Tibetan Plateau to winter in Bhutan's glacial Phobjikha Valley, celebrated with an annual crane festival."
    },
    {
      "category": "science",
      "text": "Bhutan entered the space age in 2018 when BHUTAN-1, a nanosatellite built by Bhutanese engineers studying in Japan, was deployed into orbit from the International Space Station."
    },
    {
      "category": "records",
      "text": "Towering 51.5 meters over Thimphu in gilded bronze, the Buddha Dordenma is one of the world's largest sitting Buddha statues and encloses 125,000 smaller bronze Buddhas inside its frame."
    },
    {
      "category": "quirky",
      "text": "In 1973, Bhutan issued miniature vinyl phonograph-record postage stamps that actually played the Bhutanese national anthem and folk songs when placed on a turntable."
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
    },
    {
      "category": "geography",
      "text": "At Kazungula in northern Botswana, the borders of Botswana, Namibia, Zambia, and Zimbabwe converge within roughly 150 meters along the Zambezi River, crossed by a deliberately curved bridge linking Botswana and Zambia."
    },
    {
      "category": "quirky",
      "text": "Until the mid-1960s, colonial Bechuanaland was administered from Mafikeng in South Africa—outside its own borders—until Gaborone was built almost from scratch as Botswana's new capital."
    },
    {
      "category": "history",
      "text": "In 1895, three Tswana chiefs—Khama III, Bathoen I, and Sebele I—sailed to Britain to petition Queen Victoria directly, successfully blocking Cecil Rhodes's company from annexing their territory."
    },
    {
      "category": "history",
      "text": "In 1948, the interracial marriage of future president Seretse Khama and British clerk Ruth Williams triggered British-imposed exile under apartheid pressure before Khama returned to lead Botswana to independence."
    },
    {
      "category": "culture",
      "text": "Botswana's enduring democracy draws strength from the kgotla, a centuries-old open-air village council where any community member may speak freely and leaders seek consensus before acting."
    },
    {
      "category": "culture",
      "text": "Botswana's beloved celebratory dish, seswaa, slow-simmers beef or goat in a three-legged iron pot until tender, then pounds the meat with a wooden pestle into savory shredded fibers."
    },
    {
      "category": "nature",
      "text": "Roaming the vast Central Kalahari Game Reserve, Botswana's iconic black-maned Kalahari lions can survive long dry spells obtaining moisture almost entirely from the prey they hunt."
    },
    {
      "category": "records",
      "text": "Each year, thousands of Burchell's zebras trek roughly 500 kilometers round-trip between northern Botswana's floodplains and Nxai Pan—the longest documented land mammal migration in Africa."
    },
    {
      "category": "records",
      "text": "At the 2024 Paris Olympics, sprinter Letsile Tebogo won the men's 200-meter final in 19.46 seconds, earning Botswana's first Olympic gold medal and becoming the first African to win the event."
    },
    {
      "category": "science",
      "text": "In 2002, Botswana launched Masa (\"New Dawn\"), becoming the first African nation to provide free universal public antiretroviral therapy for HIV and dramatically reversing declining life expectancy."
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
    },
    {
      "category": "culture",
      "text": "Pioneering modernist painter Marc Chagall was born near Vitebsk in 1887, and his dreamy floating villages and fiddlers drew lifelong inspiration from his Belarusian hometown."
    },
    {
      "category": "culture",
      "text": "Potatoes are so central to Belarusian cuisine—with hundreds of traditional recipes—that crispy grated potato pancakes called draniki, served with sour cream, are widely viewed as the national dish."
    },
    {
      "category": "history",
      "text": "In 1517, Polotsk-born scholar Francysk Skaryna printed a Psalter in Old Belarusian in Prague, pioneering East Slavic book printing decades before presses arrived in Moscow."
    },
    {
      "category": "history",
      "text": "Located on Belarus's western frontier, the 19th-century Brest Fortress became a potent symbol of World War II resistance when defenders held out for weeks after the June 1941 invasion."
    },
    {
      "category": "quirky",
      "text": "In 1945, the Byelorussian Soviet Socialist Republic was admitted as a founding member of the United Nations, giving the Soviet Union an extra seat decades before Belarusian independence."
    },
    {
      "category": "quirky",
      "text": "Each January in the village of Semezhava, performers in white uniforms and tall plumed hats enact the UNESCO-listed Rite of the Kalyady Tsars, staging comic folk dramas door to door."
    },
    {
      "category": "science",
      "text": "Belarus preserves five survey stations of the UNESCO-listed Struve Geodetic Arc, a 19th-century triangulation chain spanning ten countries that helped measure Earth's exact size and flattening."
    },
    {
      "category": "nature",
      "text": "Belarus is fondly nicknamed the \"Land Under White Wings\" for hosting one of Europe's largest nesting populations of white storks, which build massive stick nests atop poles and roofs."
    },
    {
      "category": "geography",
      "text": "Belarus sits astride a major European watershed: its northwestern rivers, including the Neman and Western Dvina, drain to the Baltic Sea, while the Dnieper flows south to the Black Sea."
    },
    {
      "category": "records",
      "text": "Beneath the town of Salihorsk lie vast Late Devonian salt deposits that make Belarus one of the world's top potash producers, with underground mining galleries stretching hundreds of kilometers."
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
    },
    {
      "category": "records",
      "text": "With fewer than 20 residents per square kilometer, Belize has the lowest population density of any country in Central America, leaving well over half its territory blanketed in forest."
    },
    {
      "category": "geography",
      "text": "Unlike most of its Central American neighbors, Belize has no volcanoes; its highest peak, 1,124-meter Doyle's Delight in the Maya Mountains, rises from ancient non-volcanic rock."
    },
    {
      "category": "history",
      "text": "In September 1798, outnumbered British settlers and enslaved Africans repelled a Spanish invasion fleet at the Battle of St. George's Caye, a victory still celebrated as a national holiday."
    },
    {
      "category": "history",
      "text": "Along northern Belize's New River Lagoon, the ancient Maya city of Lamanai was continuously inhabited for over 3,000 years—from around 1500 BCE well into the 17th-century Spanish colonial era."
    },
    {
      "category": "culture",
      "text": "Since 1958, traditional Plautdietsch-speaking Mennonite settlers have built thriving agricultural communities like Spanish Lookout, supplying a major share of Belize's dairy, poultry, and timber."
    },
    {
      "category": "culture",
      "text": "Every March, teams paddle roughly 270 kilometers over four days down the Belize River in La Ruta Maya Belize River Challenge, one of Central America's premier endurance canoe races."
    },
    {
      "category": "nature",
      "text": "Belize's national animal is Baird's tapir—locally nicknamed the 'mountain cow'—a forest-dwelling relative of horses and rhinos that is Central America's largest native land mammal."
    },
    {
      "category": "nature",
      "text": "Created in 1985 by local landowners along the Belize River, the Community Baboon Sanctuary protects endangered Yucatán black howler monkeys whose booming calls carry over a kilometer."
    },
    {
      "category": "science",
      "text": "Underwater archaeology in southern Belize's Paynes Creek lagoons uncovered ancient Maya salt-boiling workshops and wooden canoe paddles preserved for over a millennium in oxygen-free mangrove peat."
    },
    {
      "category": "quirky",
      "text": "English-born Baron Bliss never set foot on Belize's mainland—fishing from his yacht until his death in 1926—yet left his fortune to the nation, which still honors him with an annual regatta."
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
    },
    {
      "category": "records",
      "text": "Stretching 8,891 kilometers across two segments—between Canada and the contiguous United States, and along Alaska—the Canada–United States border is the longest international land border on Earth."
    },
    {
      "category": "records",
      "text": "Located just 817 kilometers from the North Pole on Ellesmere Island, Canadian Forces Station Alert in Nunavut is the northernmost continuously inhabited settlement on Earth."
    },
    {
      "category": "geography",
      "text": "Satellite measurements show that Canada's Hudson Bay region has one of Earth's weakest gravitational pulls, partly because the land is still rebounding upward after Ice Age glaciers melted."
    },
    {
      "category": "history",
      "text": "In 1999, Canada redrew its own map by establishing Nunavut, a self-governing Inuit-majority territory encompassing roughly one-fifth of the country's entire land area."
    },
    {
      "category": "culture",
      "text": "Basketball was invented in 1891 by Canadian physical educator James Naismith—born in Almonte, Ontario—using two peach baskets nailed to a gymnasium balcony in Springfield, Massachusetts."
    },
    {
      "category": "culture",
      "text": "Born in rural Quebec diners during the 1950s, poutine—crispy french fries smothered in fresh, squeaky cheese curds and warm gravy—has become Canada's quintessential comfort food."
    },
    {
      "category": "nature",
      "text": "Alberta's UNESCO-listed Dinosaur Provincial Park is one of Earth's richest fossil beds, having yielded more than 50 Late Cretaceous dinosaur species and hundreds of skeletons."
    },
    {
      "category": "nature",
      "text": "Every autumn, hundreds of polar bears gather around Churchill, Manitoba, waiting for Hudson Bay sea ice to freeze so they can hunt ringed seals."
    },
    {
      "category": "science",
      "text": "Two kilometers beneath an Ontario nickel mine, the Sudbury Neutrino Observatory proved that solar neutrinos change flavor, earning Canadian physicist Arthur B. McDonald a share of the 2015 Nobel Prize."
    },
    {
      "category": "quirky",
      "text": "Most winters, Ottawa's UNESCO-listed Rideau Canal freezes into a 7.8-kilometer Skateway—one of the world's largest naturally frozen ice rinks—allowing commuters to glide to work on skates."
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
    },
    {
      "category": "records",
      "text": "Home to more than 17 million residents, Kinshasa has overtaken Paris to become the most populous city in the Francophone world, buzzing with Lingala, French, Swahili, Kikongo, and Tshiluba."
    },
    {
      "category": "records",
      "text": "Thundering through the lower Congo, the Inga Falls are the world's largest waterfall system by water volume, churning more than 40,000 cubic meters of water per second over rugged rapids."
    },
    {
      "category": "geography",
      "text": "Along its eastern rift border, the Democratic Republic of the Congo shares Lake Tanganyika, the world's longest freshwater lake at roughly 673 kilometers and the second deepest on Earth."
    },
    {
      "category": "geography",
      "text": "Spanning nearly 2,000 kilometers from west to east, the Democratic Republic of the Congo is split across two official time zones, placing eastern cities like Lubumbashi an hour ahead of Kinshasa."
    },
    {
      "category": "science",
      "text": "Ornithologist James Chapin spent 23 years hunting the mystery bird behind a single feather from an Ituri headdress before identifying the Congo peafowl in 1936—the only peafowl native to Africa."
    },
    {
      "category": "nature",
      "text": "Accessible almost entirely by water, Salonga National Park is Africa's largest tropical rainforest reserve, protecting over 33,000 square kilometers of remote swamp forest, forest elephants, and African slender-snouted crocodiles."
    },
    {
      "category": "history",
      "text": "Flourishing in central Congo from the 17th century, the Kuba Kingdom became renowned for intricate geometric raffia-velvet textiles and carved wooden portrait statues called ndop honoring individual kings."
    },
    {
      "category": "history",
      "text": "From 1971 to 1997, President Mobutu Sese Seko renamed the nation Zaire under his Authenticité campaign, replacing Western suits and ties with a collarless tunic known as the abacost."
    },
    {
      "category": "culture",
      "text": "Widely regarded as the country's national dish, poulet à la moambe simmers chicken in a rich sauce of pressed palm-nut butter and spices, often paired with cassava-leaf stew called pondu."
    },
    {
      "category": "quirky",
      "text": "At several bustling Kinshasa intersections, towering solar-powered humanoid robots designed by Congolese engineer Thérèse Izay Kirongozi direct traffic with swiveling arms while filming passing vehicles on built-in cameras."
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
    },
    {
      "category": "history",
      "text": "Known in colonial times as Ubangi-Shari after its two major rivers, the nation was renamed by independence visionary Barthélemy Boganda, who dreamed of uniting Central Africa into a single federation."
    },
    {
      "category": "history",
      "text": "Between 1928 and 1931, Gbaya leader Karnou sparked the Kongo-Wara—or 'War of the Hoe Handle'—one of the largest anti-colonial uprisings in French Equatorial Africa against brutal forced-labor conscription."
    },
    {
      "category": "geography",
      "text": "Northwest of Bangui, the Mbali River plunges 50 meters over a 250-meter-wide rocky shelf at Boali Falls, a striking curtain of water that also generates hydroelectricity for the capital."
    },
    {
      "category": "geography",
      "text": "Stretching along much of the country's southern frontier, the Ubangi River is the Congo River's largest northern tributary and swells dramatically each rainy season to carry river barges into Bangui."
    },
    {
      "category": "culture",
      "text": "Artisans in Bangui are celebrated across Central Africa for crafting intricate mosaic paintings from real iridescent butterfly wings, painstakingly trimmed and arranged into village scenes, portraits, and forest wildlife."
    },
    {
      "category": "culture",
      "text": "Central African meals often center on gozo, a smooth cassava-flour dough served with spiced peanut stews, forest greens, or grilled Nile perch caught fresh from the Ubangi River."
    },
    {
      "category": "nature",
      "text": "Spanning the ecological frontier where dense Congo Basin rainforest gives way to dry savanna, the remote Chinko reserve is one of the rare African landscapes hosting chimpanzees and lions side by side."
    },
    {
      "category": "science",
      "text": "Unlike southern Africa's deep volcanic diamond mines, nearly all of the Central African Republic's diamonds are alluvial gems eroded from ancient bedrock over millions of years and concentrated in riverbeds."
    },
    {
      "category": "records",
      "text": "After winning the 1974 African championship on home court in Bangui, the Central African Republic became the first Sub-Saharan African nation ever to qualify for the FIBA Basketball World Cup."
    },
    {
      "category": "quirky",
      "text": "In 2022, the Central African Republic became the first African nation—and second country worldwide after El Salvador—to adopt Bitcoin as legal tender, before repealing the law less than a year later."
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
    },
    {
      "category": "history",
      "text": "Brazzaville is named for Italian-born explorer Pierre Savorgnan de Brazza, who signed an 1880 treaty with Téké King Iloo I and now rests in a grand marble mausoleum overlooking the city."
    },
    {
      "category": "history",
      "text": "In 1969, the country became Africa's first declared Marxist-Leninist state—the People's Republic of the Congo—adopting a red flag emblazoned with a crossed hammer and hoe until democratic reforms in 1991."
    },
    {
      "category": "culture",
      "text": "Brazzaville's landmark Basilica of St. Anne, designed in the 1940s, fuses soaring Gothic-style arches with Central African motifs beneath a striking pitched roof covered in emerald-green diamond-shaped tiles."
    },
    {
      "category": "culture",
      "text": "Founded in Brazzaville in 1951, the Poto-Poto School of Painting sparked a celebrated modernist African art movement famous for vibrant colors, rhythmic brushwork, and gracefully elongated human figures."
    },
    {
      "category": "culture",
      "text": "A signature dish of Congo-Brazzaville is maboké, freshwater river fish seasoned with ginger, chilies, and herbs, wrapped in large forest leaves and slow-steamed over glowing charcoal."
    },
    {
      "category": "geography",
      "text": "Just north of Pointe-Noire, tropical rain and erosion have sculpted towering red laterite cliffs into the Gorges de Diosso, a vivid crimson amphitheater framing coastal jungle near the Atlantic."
    },
    {
      "category": "nature",
      "text": "Along the Atlantic coast, Conkouati-Douli National Park weaves lagoons, beaches, savannas, and rainforest together—allowing vulnerable leatherback sea turtles to nest on sands mere steps from roaming forest elephants."
    },
    {
      "category": "science",
      "text": "North of Brazzaville, the rolling grasslands of the Batéké Plateau rest atop ancient windblown sands—a relic of Ice Age droughts when desert dunes reached deep into equatorial Central Africa."
    },
    {
      "category": "records",
      "text": "In 1965, Brazzaville hosted the inaugural All-Africa Games, gathering around 2,500 athletes from 30 nations for Africa's first continental multisport championship before hosting the 50th-anniversary edition in 2015."
    },
    {
      "category": "quirky",
      "text": "Deep in northern Congo's Likouala swamps lies circular Lake Télé, a remote jungle lake famed in local folklore—and dozens of fruitless expeditions—as the alleged lair of the mythical dinosaur-like Mokele-mbembe."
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
    },
    {
      "category": "history",
      "text": "Inspired by Swiss businessman Henry Dunant, the International Committee of the Red Cross was founded in Geneva in 1863, leading directly to the first Geneva Convention in 1864."
    },
    {
      "category": "history",
      "text": "In 1875, Swiss chocolatier Daniel Peter created the first solid milk chocolate in Vevey by blending cocoa with condensed milk developed by his neighbor Henri Nestlé."
    },
    {
      "category": "culture",
      "text": "From the 16th century onward, Protestant refugees and winter-bound farmers in the Jura Mountains built Switzerland into the world's premier hub of mechanical horology, a craft recognized by UNESCO."
    },
    {
      "category": "culture",
      "text": "Switzerland practices one of the world's most extensive systems of direct democracy, allowing citizens to vote in national referendums several times a year on laws and constitutional changes."
    },
    {
      "category": "geography",
      "text": "Known as the water tower of Europe, the Swiss Alps feed rivers flowing to the North Sea, Black Sea, and both the western Mediterranean and Adriatic basins via the Rhine, Inn, Rhône, and Ticino."
    },
    {
      "category": "nature",
      "text": "Carved by Ice Age glaciers, Switzerland's steep-walled Lauterbrunnen Valley boasts 72 waterfalls cascading down sheer limestone cliffs, inspiring J.R.R. Tolkien's vision of Rivendell."
    },
    {
      "category": "science",
      "text": "While working as a patent clerk in Bern in 1905, Albert Einstein published four revolutionary papers—including special relativity and E=mc²—during his famous \"miracle year.\""
    },
    {
      "category": "science",
      "text": "Swiss physicist Auguste Piccard pioneered both stratospheric balloon flight in 1931 and deep-sea exploration, designing the bathyscaphe Trieste that reached the Challenger Deep in 1960."
    },
    {
      "category": "records",
      "text": "Carved inside the Alps at 3,454 meters above sea level, Switzerland's Jungfraujoch terminal—opened in 1912—is the highest railway station in Europe."
    },
    {
      "category": "quirky",
      "text": "Swiss animal welfare regulations prohibit keeping social species like guinea pigs alone, sparking a niche market of rental companions so bereaved pets are never left solitary."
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
    },
    {
      "category": "records",
      "text": "Beyond chocolate, Côte d'Ivoire has also become the world's top producer of raw cashew nuts, harvesting over a million metric tons annually across its northern savannas."
    },
    {
      "category": "culture",
      "text": "Attiéké, a tangy steamed couscous made from fermented grated cassava pioneered by coastal lagoon communities, is Côte d'Ivoire's everyday staple—and earned UNESCO Intangible Cultural Heritage recognition in 2024."
    },
    {
      "category": "culture",
      "text": "Ivorian diaspora artists in Paris sparked the infectious dance genre coupé-décalé in the early 2000s—from Abidjan slang meaning 'cut and run'—whose pounding percussion and exuberant moves soon swept Côte d'Ivoire and West Africa."
    },
    {
      "category": "history",
      "text": "Moments after qualifying for the 2006 FIFA World Cup, striker Didier Drogba and his teammates knelt on live television to plead for peace during civil conflict, helping spur renewed ceasefire talks."
    },
    {
      "category": "history",
      "text": "Founded in the early 1700s in northeastern Côte d'Ivoire, the Kong Empire flourished as a wealthy savanna crossroads and Islamic center of learning linking Sahara-bound caravan routes to the Atlantic forests."
    },
    {
      "category": "geography",
      "text": "Built around the sheltered Ébrié Lagoon, Abidjan only became a major deepwater Atlantic seaport after engineers sliced the 2.7-kilometer Vridi Canal through its coastal barrier sandbar in 1950."
    },
    {
      "category": "geography",
      "text": "Spanning roughly 11,500 square kilometers in northeastern Côte d'Ivoire, UNESCO-listed Comoé National Park is the country's largest protected area, where riverside gallery forests carry rainforest species deep into dry savanna."
    },
    {
      "category": "nature",
      "text": "Shared with Guinea, 1,752-meter Mount Nimba shelters the rare Nimba toad, one of the few amphibians on Earth that gives birth to fully formed live toadlets rather than laying eggs."
    },
    {
      "category": "science",
      "text": "In western Côte d'Ivoire's misty Tonkpi mountains, Dan artisans weave sturdy suspension bridges across swift rivers using nothing but braided forest vines and wood—employing tension engineering without a single nail."
    },
    {
      "category": "quirky",
      "text": "The Presidential Palace in Yamoussoukro is ringed by an artificial lagoon stocked with dozens of live crocodiles, originally introduced by founding president Félix Houphouët-Boigny as both a totem and living moat."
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
    },
    {
      "category": "geography",
      "text": "Off central Chile's coast lies the Juan Fernández Archipelago, including Robinson Crusoe Island—where Scottish sailor Alexander Selkirk was marooned for over four years, inspiring Daniel Defoe's 1719 novel."
    },
    {
      "category": "history",
      "text": "In 2010, after a collapse trapped 33 miners 700 meters underground in Chile's San José mine, engineers drilled a rescue shaft and lifted every miner safely after 69 days."
    },
    {
      "category": "history",
      "text": "After halting Inca expansion in the late 15th century, southern Chile's Indigenous Mapuche mounted centuries of fierce resistance to Spanish and Chilean rule, keeping autonomy south of the Biobío River until the 1880s."
    },
    {
      "category": "culture",
      "text": "In southern Chile's Chiloé Archipelago, 16 UNESCO-listed wooden churches were constructed from native cypress and larch using wooden pegs instead of iron nails, reflecting local shipwright traditions."
    },
    {
      "category": "culture",
      "text": "The vibrant port of Valparaíso climbs more than 40 steep coastal hills connected by historic wooden funicular elevators called ascensores, built during the late 19th and early 20th centuries."
    },
    {
      "category": "nature",
      "text": "Towering over southern Patagonia, the jagged granite spires of Torres del Paine National Park shelter thriving guanacos, Andean condors, and one of Earth's highest densities of wild pumas."
    },
    {
      "category": "nature",
      "text": "Chile's coastal temperate rainforests harbor the ancient alerce (Patagonian cypress), a conifer living more than 3,600 years—with one giant specimen nicknamed 'Gran Abuelo' among Earth's oldest trees."
    },
    {
      "category": "science",
      "text": "Shielded from 19th-century phylloxera blight by mountains, ocean, and desert, Chile rediscovered the nearly vanished French grape Carménère in 1994 after an ampelographer spotted it mislabeled as Merlot—later confirmed by DNA."
    },
    {
      "category": "records",
      "text": "Chile is the world's largest copper producer, supplying roughly a quarter of the global total from colossal Andean operations such as Escondida and Chuquicamata."
    },
    {
      "category": "quirky",
      "text": "At the San Alfonso del Mar resort in Algarrobo, Chile built one of Earth's largest swimming pools—stretching over a kilometer long and holding 250 million liters of filtered seawater."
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
    },
    {
      "category": "culture",
      "text": "Cameroon birthed makossa music, whose breakout 1972 hit 'Soul Makossa' by saxophonist Manu Dibango supplied the famous vocal chant later interpolated by Michael Jackson and sampled via his track by Rihanna."
    },
    {
      "category": "culture",
      "text": "Cameroon's celebrated national dish, ndolé, pairs washed bitterleaf greens with a rich stew of ground peanuts, spices, and beef or fish, typically served alongside sweet fried plantains."
    },
    {
      "category": "history",
      "text": "Colonized by Germany in 1884 before being split between France and Britain after World War I, modern Cameroon was forged when French Cameroon and British Southern Cameroons unified in 1961."
    },
    {
      "category": "geography",
      "text": "A sweeping bend of the Dja River forms a natural boundary around almost the entire Dja Faunal Reserve, creating a UNESCO-listed rainforest sanctuary sheltering western lowland gorillas and forest elephants."
    },
    {
      "category": "geography",
      "text": "In Cameroon's Far North, ancient eroded volcanic plugs soar abruptly above the Mandara Mountains around Rhumsiki, where dramatic basalt and trachyte spires tower over terraced Kapsiki villages."
    },
    {
      "category": "nature",
      "text": "Cameroon's rugged Takamanda highlands along the Nigerian border shelter the critically endangered Cross River gorilla, the world's rarest great ape subspecies with only around 200 to 300 individuals remaining."
    },
    {
      "category": "science",
      "text": "Traditional Musgum homes in northern Cameroon are sculpted entirely from mud into towering catenary domes—an ideal load-bearing arch—with geometric exterior ridges that shed rain and double as ladders."
    },
    {
      "category": "quirky",
      "text": "Near the coastal town of Kribi, the Lobé Waterfalls plunge over rocky ledges directly into the Atlantic Ocean—one of the rare waterfalls on Earth emptying straight into the sea."
    },
    {
      "category": "history",
      "text": "In Cameroon's Mandara Mountains stand the Diy-Gid-Biy ruins, sixteen dry-stone terraced complexes built between the 12th and 17th centuries whose builders and exact ritual purposes remain an archaeological mystery."
    },
    {
      "category": "records",
      "text": "Triple jumper Françoise Mbango Etone captured Cameroon's first individual Olympic gold in 2004 and successfully defended it in 2008, becoming the first woman to win consecutive Olympic titles in the event."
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
    },
    {
      "category": "records",
      "text": "Stretching roughly 1,776 kilometers between Beijing and Hangzhou, China's Grand Canal is the world's longest artificial waterway and oldest major canal still in use, with earliest sections dating to the 5th century BCE."
    },
    {
      "category": "science",
      "text": "Engineered around 256 BCE in Sichuan without damming the Min River, the Dujiangyan irrigation system still controls floods and waters the fertile Chengdu Plain more than 2,200 years later."
    },
    {
      "category": "science",
      "text": "Inspired by a 4th-century Chinese medical treatise, pharmacologist Tu Youyou led the 1970s discovery of the antimalarial drug artemisinin, earning the 2015 Nobel Prize in Physiology or Medicine."
    },
    {
      "category": "history",
      "text": "Decades before Columbus crossed the Atlantic, Ming dynasty admiral Zheng He led seven vast maritime expeditions between 1405 and 1433 across the Indian Ocean to Arabia and East Africa."
    },
    {
      "category": "geography",
      "text": "Curving around Namcha Barwa peak in Tibet, the Yarlung Tsangpo Grand Canyon plunges more than 5,000 meters deep, ranking among the deepest canyons on Earth."
    },
    {
      "category": "nature",
      "text": "Endemic to China's temperate mountain forests, golden snub-nosed monkeys sport vivid blue faces and thick golden coats that let them thrive in snowy altitudes above 2,500 meters."
    },
    {
      "category": "culture",
      "text": "Performers in traditional Sichuan opera master 'bian lian,' or face-changing, switching brightly painted silk masks in a split second with a flick of a fan or turn of the head."
    },
    {
      "category": "culture",
      "text": "Built by Hakka and Hokkien communities across rural Fujian, monumental circular rammed-earth dwellings called tulou housed entire clans of hundreds of residents inside fortress-like walls."
    },
    {
      "category": "quirky",
      "text": "In mountainous Chongqing, Rail Transit Line 2's Liziba monorail station runs straight through the sixth to eighth floors of a 19-story residential apartment building with specialized noise dampening."
    },
    {
      "category": "quirky",
      "text": "Originally founded over 1,500 years ago on Shanxi's Mount Heng, the Hanging Temple clings to a sheer cliff on timber crossbeams and famously honors Buddhism, Taoism, and Confucianism together under one roof."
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
    },
    {
      "category": "geography",
      "text": "Along Colombia's border with Panama lies the Darién Gap—roughly 100 kilometers of roadless jungle and swampland forming the only break in the entire Pan-American Highway."
    },
    {
      "category": "history",
      "text": "Founded in 1533, the Caribbean port of Cartagena de Indias was encircled by massive stone fortresses, including Castillo San Felipe de Barajas, to defend Spanish treasure fleets from pirates."
    },
    {
      "category": "history",
      "text": "In southern Colombia, San Agustín Archaeological Park preserves more than 500 monumental volcanic-stone statues of deities and guardians carved by a mysterious pre-Columbian culture centuries ago."
    },
    {
      "category": "culture",
      "text": "Every Sunday and public holiday since 1974, Bogotá closes over 120 kilometers of avenues to cars for Ciclovía, inviting more than a million cyclists, runners, and walkers onto the streets."
    },
    {
      "category": "culture",
      "text": "Originating along Colombia's Caribbean coast, cumbia blends African percussion, Indigenous gaita flutes, and Spanish melody, spreading across Latin America as one of its most influential dance genres."
    },
    {
      "category": "nature",
      "text": "High above 3,000 meters in the Colombian Andes, misty páramo ecosystems dotted with fuzzy frailejón plants act like natural sponges supplying freshwater for roughly 70 percent of Colombia's population."
    },
    {
      "category": "science",
      "text": "In 1978, pediatricians Edgar Rey Sanabria and Héctor Martínez in Bogotá pioneered 'Kangaroo Mother Care'—skin-to-skin holding for premature babies—a low-cost method now saving infant lives worldwide."
    },
    {
      "category": "records",
      "text": "Colombia supplies the majority of the world's finest gem-quality emeralds, mined for centuries from verdant Andean deposits around Muzo, Chivor, and Coscuez north of Bogotá."
    },
    {
      "category": "records",
      "text": "Alongside its renowned coffee, Colombia is the world's second-largest exporter of cut flowers after the Netherlands and the primary source of Valentine's Day roses sold in the United States."
    },
    {
      "category": "quirky",
      "text": "Four hippopotamuses smuggled to drug lord Pablo Escobar's estate in the 1980s escaped into the Magdalena River basin, multiplying into the largest wild hippo population outside Africa."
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
    },
    {
      "category": "geography",
      "text": "From the 3,820-meter summit of Cerro Chirripó, Costa Rica's highest peak, hikers on exceptionally clear mornings can spot both the Pacific Ocean and the Caribbean Sea simultaneously."
    },
    {
      "category": "records",
      "text": "Dating back to around 1000 BCE, Guayabo National Monument preserves Costa Rica's largest pre-Columbian archaeological complex, complete with stone causeways and ancient aqueducts that still carry mountain water."
    },
    {
      "category": "history",
      "text": "Costa Rica won independence from Spain in September 1821 without fighting a single battle—and news traveled so slowly from Guatemala that officials in Cartago did not learn of it until October 13."
    },
    {
      "category": "history",
      "text": "In 1987, Costa Rican President Óscar Arias Sánchez received the Nobel Peace Prize for crafting the Esquipulas II accord, a diplomatic framework that helped end regional civil wars."
    },
    {
      "category": "culture",
      "text": "Costa Rica's hand-painted oxcarts—crafted historically in Sarchí to haul coffee over muddy mountain roads—are UNESCO-listed heritage icons engineered so each wheel sings with a distinct rhythmic chime."
    },
    {
      "category": "culture",
      "text": "Costa Rica's staple dish, gallo pinto—meaning 'spotted rooster'—combines rice and black beans seasoned with cilantro and tangy Salsa Lizano, a beloved local condiment invented in 1920."
    },
    {
      "category": "nature",
      "text": "Sitting roughly 550 kilometers off Costa Rica's Pacific coast, uninhabited Cocos Island is a UNESCO marine sanctuary famous for swirling schools of scalloped hammerhead sharks and pirate-treasure lore."
    },
    {
      "category": "nature",
      "text": "During mass-nesting events called arribadas, tens of thousands of olive ridley sea turtles crawl ashore simultaneously to lay eggs along Costa Rica's Ostional and Nancite beaches."
    },
    {
      "category": "science",
      "text": "San José-born physicist Franklin Chang-Díaz flew seven NASA Space Shuttle missions—tying a spaceflight record—and later founded a plasma-rocket propulsion laboratory in Costa Rica's Guanacaste province."
    },
    {
      "category": "quirky",
      "text": "Costa Rica's waterproof polymer banknotes celebrate native wildlife like sloths, capuchin monkeys, and volcano hummingbirds—and come in graduated lengths so visually impaired users can tell denominations apart."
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
    },
    {
      "category": "records",
      "text": "At the 2024 Paris Olympics, Cuban Greco-Roman wrestler Mijaín López became the first athlete in history to win five consecutive Olympic gold medals in the same individual event."
    },
    {
      "category": "geography",
      "text": "Western Cuba's UNESCO-listed Viñales Valley is punctuated by steep, dome-shaped limestone hills called mogotes that tower over red-earth farms growing tobacco for hand-rolled cigars."
    },
    {
      "category": "history",
      "text": "Opened in 1837 between Havana and Bejucal, Cuba's first steam railroad was the earliest railway in Latin America and predated mainland Spain's first rail line by more than a decade."
    },
    {
      "category": "history",
      "text": "In 1961, Cuba mobilized over 100,000 teenage and adult volunteers in a nationwide Literacy Campaign that slashed adult illiteracy from more than 20 percent to under 4 percent within one year."
    },
    {
      "category": "culture",
      "text": "American author Ernest Hemingway lived for roughly two decades at his hillside Cuban estate, Finca Vigía near Havana, where he wrote much of 'The Old Man and the Sea.'"
    },
    {
      "category": "culture",
      "text": "Cuban chess prodigy José Raúl Capablanca held the World Chess Championship from 1921 to 1927 and went unbeaten in serious tournament play for eight consecutive years from 1916 to 1924."
    },
    {
      "category": "nature",
      "text": "Endemic to eastern Cuba's cloud forests, the nocturnal Cuban solenodon belongs to an ancient mammal lineage and is one of the very few mammals on Earth with a venomous bite."
    },
    {
      "category": "nature",
      "text": "Found only in eastern Cuba, the Polymita picta land snail grows dazzling rainbow-banded shells in yellow, crimson, green, and black, earning acclaim as one of the world's most colorful snails."
    },
    {
      "category": "science",
      "text": "After losing Soviet fuel and fertilizer imports in the early 1990s, Cuba pioneered organopónicos—organic raised-bed urban farms using biological pest control to feed cities like Havana."
    },
    {
      "category": "quirky",
      "text": "Beneath the dome of Havana's 1929 El Capitolio, a replica 25-carat diamond marks Kilometer Zero for Cuba's highways, replacing an original gem stolen in 1946 and mysteriously returned in 1947."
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
    },
    {
      "category": "history",
      "text": "Cabo Verde and mainland Guinea-Bissau shared a unified liberation movement founded by Amílcar Cabral and planned a political union after independence in 1975 before parting ways in 1980."
    },
    {
      "category": "geography",
      "text": "On the island of Sal, the Pedra de Lume salt flats sit inside an extinct volcanic crater where evaporating ocean water creates a hyper-saline lake swimmers effortlessly float in."
    },
    {
      "category": "nature",
      "text": "The critically endangered Raso lark survived exclusively on the tiny seven-square-kilometer islet of Raso until conservationists recently established a second safety-net population on nearby uninhabited Santa Luzia."
    },
    {
      "category": "culture",
      "text": "Cachupa, Cabo Verde's beloved national dish, is a slow-simmered stew of hominy corn, beans, cassava, and meat or fish whose leftovers are famously fried with eggs for breakfast as cachupa refogada."
    },
    {
      "category": "history",
      "text": "In the 1800s, New England whaling ships routinely recruited sailors in Cabo Verde, sparking a transatlantic migration that built a global diaspora outnumbering the islands' resident population."
    },
    {
      "category": "science",
      "text": "Santiago Island was the very first stop Charles Darwin explored during his 1832 HMS Beagle voyage, where elevated fossil-shell bands convinced him that landscapes rise gradually over geological time."
    },
    {
      "category": "records",
      "text": "When its national team reached the 2023 FIBA Basketball World Cup, Cabo Verde became the least populous nation ever to qualify for the tournament, led by towering center Edy Tavares."
    },
    {
      "category": "quirky",
      "text": "Because steamships once flocked to Mindelo's deep Porto Grande harbor to refuel with British coal in the 1800s, the arid island of São Vicente unexpectedly developed early golf and football clubs."
    },
    {
      "category": "nature",
      "text": "Every spring, North Atlantic humpback whales migrate thousands of kilometers from frigid Arctic feeding grounds near Iceland and Norway to calve in the warm, sheltered waters off Cabo Verde."
    },
    {
      "category": "geography",
      "text": "Trade winds blowing off the Sahara have piled fine desert sand onto Boa Vista Island for millennia, sculpting the shifting white dunes of the Viana Desert amid dark volcanic rock."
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
    },
    {
      "category": "history",
      "text": "Dating to the 7th millennium BCE, UNESCO-listed Choirokoitia preserves the circular stone and mudbrick house foundations of one of the eastern Mediterranean's best-preserved Neolithic settlements."
    },
    {
      "category": "history",
      "text": "Stoic philosophy was founded around 300 BCE by Zeno of Citium, a merchant born in ancient Kition—modern-day Larnaca—who began teaching in Athens after surviving a shipwreck."
    },
    {
      "category": "culture",
      "text": "Crafted by hand for centuries in the hillside village of Lefkara, intricate geometric linen embroidery known as Lefkaritika earned UNESCO Intangible Cultural Heritage recognition in 2009."
    },
    {
      "category": "culture",
      "text": "Hidden inside humble timber-roofed chapels across Cyprus's central mountains, ten UNESCO-listed Byzantine churches dazzle visitors with vivid wall-to-wall medieval frescoes spanning the 11th to 16th centuries."
    },
    {
      "category": "geography",
      "text": "In winter, Cyprus's 1,952-meter Mount Olympus receives enough snowfall for alpine skiing, letting visitors ski down pine-forested slopes in the morning and swim in the Mediterranean the same afternoon."
    },
    {
      "category": "nature",
      "text": "Each winter, rainwater fills Larnaca Salt Lake into a shallow lagoon visited by thousands of greater flamingos before summer heat evaporates it into a glittering crust of salt."
    },
    {
      "category": "science",
      "text": "Fossil sites on Cyprus reveal that until roughly 11,000 years ago, the island was inhabited by endemic pig-sized pygmy hippopotamuses and dwarf elephants shaped by island dwarfism."
    },
    {
      "category": "quirky",
      "text": "Because Cyprus was under British administration from 1878 to 1960, it is one of only three European Union member states—alongside Ireland and Malta—where motorists still drive on the left."
    },
    {
      "category": "quirky",
      "text": "Cyprus shares its exact national anthem—\"Hymn to Liberty,\" penned by poet Dionýsios Solomós in 1823—with Greece, having adopted it officially in 1966."
    },
    {
      "category": "records",
      "text": "Archaeologists at Pyrgos-Mavrorachi uncovered a 4,000-year-old Bronze Age workshop complete with clay stills and scented oil residues, widely recognized as the oldest known perfume factory in the Mediterranean."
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
    },
    {
      "category": "culture",
      "text": "Czech composers Bedřich Smetana and Antonín Dvořák wove Bohemian folk melodies into symphonic landmarks like Má vlast and the New World Symphony, leaving a lasting mark on Romantic music."
    },
    {
      "category": "culture",
      "text": "For over 700 years, northern Bohemia has been renowned for hand-cut Bohemian crystal, and in 2023 Czech handmade glassmaking craft earned UNESCO Intangible Cultural Heritage recognition."
    },
    {
      "category": "history",
      "text": "Prague popularized the term \"defenestration\" after Protestant nobles hurled royal governors from a high Bohemian Chancellery window in 1618, an act that helped trigger Europe's Thirty Years' War."
    },
    {
      "category": "history",
      "text": "In November 1989, peaceful crowds in Prague jingled keys to symbolize unlocking freedom, toppling Czechoslovakia's Communist regime in the bloodless Velvet Revolution led by playwright Václav Havel."
    },
    {
      "category": "science",
      "text": "Around 1600 at Emperor Rudolf II's court in Prague, astronomers Tycho Brahe and Johannes Kepler collaborated using Brahe's observations to uncover Kepler's foundational laws of planetary motion."
    },
    {
      "category": "records",
      "text": "Established in 1888, the Czech Tourist Club maintains more than 44,000 kilometers of color-coded hiking trails—widely regarded as one of the densest, best-marked trail networks in the world."
    },
    {
      "category": "geography",
      "text": "Western Bohemia's UNESCO-listed spa town of Karlovy Vary features over a dozen mineral hot springs, led by the Vřídlo geyser shooting 72-degree-Celsius water 12 meters into the air."
    },
    {
      "category": "nature",
      "text": "In eastern Czechia, the Moravian Karst contains more than 1,100 limestone caverns and the 138-meter-deep Macocha Abyss, through whose subterranean Punkva River visitors glide by boat."
    },
    {
      "category": "quirky",
      "text": "The sugar cube was invented in the Moravian town of Dačice by refinery director Jakub Kryštof Rad after his wife cut her finger chopping a sugar loaf, earning a patent in 1843."
    },
    {
      "category": "quirky",
      "text": "The English word \"dollar\" traces its origin to 16th-century silver coins called Joachimsthalers—shortened to \"thalers\"—minted in the Bohemian mining town of Jáchymov."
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
    },
    {
      "category": "history",
      "text": "Erected in August 1961 to halt mass emigration from East Germany, the Berlin Wall divided the city for 28 years until joyful crowds breached it on November 9, 1989."
    },
    {
      "category": "culture",
      "text": "Germany's baking tradition encompasses more than 3,000 officially registered varieties of bread and rolls—from dense Westphalian pumpernickel to lye-dipped pretzels—recognized on Germany's national intangible cultural heritage register."
    },
    {
      "category": "culture",
      "text": "Founded in Weimar in 1919 by architect Walter Gropius, the Bauhaus school united fine arts, crafts, and industrial design, reshaping modern architecture and typography worldwide despite operating for only 14 years."
    },
    {
      "category": "science",
      "text": "In 1897, chemist Felix Hoffmann at Bayer's laboratory in Elberfeld synthesized pure acetylsalicylic acid, which the company trademarked as Aspirin in 1899—creating one of history's most widely used medicines."
    },
    {
      "category": "science",
      "text": "Ulm-born physicist Albert Einstein formulated his general theory of relativity while working in Berlin in 1915, transforming humanity's understanding of gravity, space, and time."
    },
    {
      "category": "nature",
      "text": "On the Baltic island of Rügen, Jasmund National Park protects ancient beech forests perched atop gleaming white chalk cliffs—including the 118-meter Königsstuhl—immortalized by Romantic painter Caspar David Friedrich."
    },
    {
      "category": "geography",
      "text": "Rising in Germany's Black Forest, the Danube flows roughly 2,850 kilometers eastward to the Black Sea, passing through or bordering ten countries—more than any other river on Earth."
    },
    {
      "category": "quirky",
      "text": "Founded in Augsburg in 1521 by banker Jakob Fugger, the Fuggerei is the world's oldest continuously operating social housing complex, where residents still pay an annual base rent equivalent to just €0.88."
    },
    {
      "category": "records",
      "text": "Completed in Saxony in 1851 using more than 26 million bricks, the 78-meter-tall Göltzsch Viaduct remains the largest brick-built bridge in the world and still carries active railway traffic."
    },
    {
      "category": "quirky",
      "text": "The medieval Bavarian town of Nördlingen sits inside a 24-kilometer meteorite crater formed about 14.5 million years ago, and its stone buildings contain millions of microscopic diamonds forged by the impact."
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
    },
    {
      "category": "history",
      "text": "Built between 1897 and 1917 to link landlocked Ethiopia to the sea, the Addis Ababa–Djibouti railway shaped the port's growth and was replaced in 2018 by Africa's first electrified cross-border railway."
    },
    {
      "category": "history",
      "text": "Carved into basalt boulders across three kilometers of northern Djibouti's Makarassou mountains, the Abourma rock art site preserves thousands of prehistoric engravings of giraffes, ostriches, and hunters."
    },
    {
      "category": "geography",
      "text": "Rising 2,028 meters in the north, the dormant volcano Moussa Ali is both Djibouti's highest mountain and the rugged tripoint where the borders of Djibouti, Ethiopia, and Eritrea converge."
    },
    {
      "category": "geography",
      "text": "In southern Djibouti, the Grand Bara is a vast, sun-baked clay plain left behind by an ancient vanished lake, so flat that wind-powered sand yachts race across its shimmering floor."
    },
    {
      "category": "science",
      "text": "Djibouti serves as a vital digital crossroads for East Africa, where roughly a dozen major intercontinental submarine fiber-optic cables linking Europe, the Middle East, and Asia come ashore."
    },
    {
      "category": "science",
      "text": "In November 1978, a dramatic week-long fissure eruption in central Djibouti built Ardoukôba, a brand-new volcanic cone whose glassy basalt flows gave geologists a rare live glimpse of fresh crust forming."
    },
    {
      "category": "nature",
      "text": "The rugged rocky hills of southern Djibouti's Ali-Sabieh region shelter the rare beira antelope, a vulnerable Horn of Africa dwarf antelope that can survive without drinking water by getting moisture solely from desert plants."
    },
    {
      "category": "culture",
      "text": "Nicknamed the 'White City' for its sun-bleached walls and historic mosques, coastal Tadjoura is one of the Horn of Africa's oldest towns and the ancestral seat of an Afar sultanate."
    },
    {
      "category": "records",
      "text": "Marathoner Hussein Ahmed Salah won bronze at the 1988 Seoul Olympics, securing tiny Djibouti's first—and still only—Olympic medal between back-to-back World Championship marathon silvers in 1987 and 1991."
    },
    {
      "category": "quirky",
      "text": "Despite sitting beside the Red Sea, arid Djibouti has no permanent rivers anywhere within its borders, relying instead on seasonal dry streambeds called wadis and deep underground aquifers."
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
    },
    {
      "category": "history",
      "text": "In October 1943, Danish civilians and resistance networks secretly ferried over 7,000 Jews across the strait to neutral Sweden, saving nearly the entire community from Nazi deportation."
    },
    {
      "category": "science",
      "text": "In 1676, Danish astronomer Ole Rømer made the first quantitative demonstration that light travels at a finite speed by timing eclipses of Jupiter's moon Io."
    },
    {
      "category": "culture",
      "text": "Born in Odense in 1805, Hans Christian Andersen wrote more than 150 fairy tales—including \"The Little Mermaid\" and \"The Ugly Duckling\"—translated into over 125 languages."
    },
    {
      "category": "geography",
      "text": "At Grenen, Denmark's northernmost sandbar near Skagen, visitors can watch the turbulent waves of the Skagerrak and Kattegat seas visibly collide from opposite directions."
    },
    {
      "category": "nature",
      "text": "On the island of Møn, the gleaming white chalk cliffs of Møns Klint rise up to 128 meters above the Baltic Sea, exposing fossil-rich seabed layers formed roughly 70 million years ago."
    },
    {
      "category": "quirky",
      "text": "Wireless Bluetooth technology is named after 10th-century Danish king Harald \"Bluetooth\" Gormsson, and its logo merges the Nordic runes for his initials, H and B."
    },
    {
      "category": "culture",
      "text": "Danish architect Jørn Utzon won the 1957 international competition to design Australia's iconic Sydney Opera House, later solving its sweeping precast concrete roof shells by cutting uniform segments from a single sphere."
    },
    {
      "category": "records",
      "text": "A pioneer in renewable power, Denmark opened the world's first offshore wind farm at Vindeby in 1991 and regularly generates more than half its annual electricity from wind."
    },
    {
      "category": "nature",
      "text": "Råbjerg Mile in northern Jutland is one of Europe's largest migrating coastal sand dunes, creeping roughly 15 meters northeast each year as strong winds reshape the landscape."
    },
    {
      "category": "history",
      "text": "Completed in 1642, Copenhagen's Rundetaarn is one of Europe's oldest functioning astronomical observatories and uses a wide spiral ramp so horse-drawn carts could haul books and instruments nearly to the top."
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
    },
    {
      "category": "records",
      "text": "Rising 1,447 meters, Morne Diablotins is Dominica's highest peak and the second-tallest mountain in the Lesser Antilles, named after the nocturnal black-capped petrel known locally as the diablotin."
    },
    {
      "category": "geography",
      "text": "Nicknamed the 'Nature Island,' Dominica is crisscrossed by roughly 365 rivers and streams—popularly said to offer one for every day of the year—fed by heavy rainfall over steep volcanic ridges."
    },
    {
      "category": "history",
      "text": "In 1980, Dame Eugenia Charles became the Caribbean's first female prime minister and the first elected female head of government in the Americas, serving 15 years in office."
    },
    {
      "category": "history",
      "text": "At Fort Shirley in Cabrits National Park, an 1802 mutiny by enslaved soldiers of the 8th West India Regiment helped push Britain to emancipate all West India Regiment troops in 1807."
    },
    {
      "category": "culture",
      "text": "Dominica pioneered cadence-lypso in the 1970s and bouyon music in the late 1980s, energetic Caribbean dance genres celebrated each October at Roseau's World Creole Music Festival."
    },
    {
      "category": "culture",
      "text": "Novelist Jean Rhys—author of 'Wide Sargasso Sea,' the celebrated prequel to 'Jane Eyre'—was born in Roseau in 1890 and drew deeply on Dominica's landscapes and colonial history."
    },
    {
      "category": "nature",
      "text": "Lined with towering buttress-rooted bloodwood trees, Dominica's calm Indian River provided the misty swamp backdrop for Tia Dalma's river shack in 'Pirates of the Caribbean: Dead Man's Chest.'"
    },
    {
      "category": "nature",
      "text": "Dominica's mountain rainforests shelter the Hercules beetle, one of Earth's longest beetles, whose horned males can reach up to 17 centimeters from pincer tip to tail."
    },
    {
      "category": "science",
      "text": "After Hurricane Maria devastated the island in 2017, Dominica pledged to become the world's first climate-resilient nation, burying power lines underground and launching its 10-megawatt Roseau Valley geothermal plant in 2026."
    },
    {
      "category": "quirky",
      "text": "Dominica's 'mountain chicken' is not a bird at all, but one of the world's largest frogs—a critically endangered amphibian once eaten as a delicacy that is now strictly protected."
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
    },
    {
      "category": "records",
      "text": "At the 2024 Paris Olympics, Dominican sprinter Marileidy Paulino shattered the women's 400-meter Olympic record in 48.17 seconds, becoming the first Dominican woman to win Olympic gold."
    },
    {
      "category": "geography",
      "text": "Inside Jaragua National Park on the southwestern peninsula, Bahía de las Águilas stretches roughly eight kilometers of undeveloped white-sand coastline framed by arid karst cliffs and turquoise reefs."
    },
    {
      "category": "history",
      "text": "After dictator Rafael Trujillo's regime assassinated the activist Mirabal sisters on November 25, 1960, the UN designated that date the International Day for the Elimination of Violence against Women."
    },
    {
      "category": "history",
      "text": "At the 1938 Évian Conference, the Dominican Republic was the sole country offering wide refuge to Jews fleeing Nazi Europe, leading hundreds of settlers to establish the coastal town of Sosúa."
    },
    {
      "category": "culture",
      "text": "Dominican home cooking centers on La Bandera Dominicana—'the Dominican flag'—a lunchtime plate of white rice, stewed red beans, and braised meat whose colors echo the national banner."
    },
    {
      "category": "culture",
      "text": "Inaugurated in 1992, Santo Domingo's monumental cross-shaped Columbus Lighthouse beams light high into the night sky and houses remains long claimed to belong to Christopher Columbus."
    },
    {
      "category": "nature",
      "text": "Endemic to Hispaniola and the sole member of its own bird family, the Dominican Republic's national bird—the palmchat—builds giant, apartment-style communal stick nests atop royal palms."
    },
    {
      "category": "nature",
      "text": "Los Haitises National Park blends emerald karst islands and mangrove channels with coastal caves adorned by hundreds of pre-Columbian Taíno pictographs and stone carvings."
    },
    {
      "category": "science",
      "text": "Santo Domingo opened the first metro system in an independent Caribbean nation in 2009 and integrated it in 2018 with an aerial cable-car transit line bridging steep urban valleys."
    },
    {
      "category": "quirky",
      "text": "The Dominican Republic's national flower, the pink Bayahíbe rose, is not a rose at all—it is a rare leafy cactus discovered in 1977 and native only to one southeastern coastal area."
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
    },
    {
      "category": "history",
      "text": "Born in Tagaste (modern Souk Ahras) in 354 CE, philosopher and theologian St. Augustine served as Bishop of Hippo Regius—today's Annaba—writing Confessions and City of God on Algerian soil."
    },
    {
      "category": "history",
      "text": "In 202 BCE, King Massinissa united Berber tribes across northern Algeria into the Kingdom of Numidia, whose renowned light cavalry helped Rome defeat Hannibal at the Battle of Zama."
    },
    {
      "category": "culture",
      "text": "Born in northeastern Algeria in 1913, author Albert Camus drew vividly on the country's sun-drenched coastal cities in novels like The Stranger before winning the 1957 Nobel Prize in Literature."
    },
    {
      "category": "culture",
      "text": "Prized worldwide as \"Fingers of Light\" for their translucent golden flesh, Deglet Nour dates originated in Algeria's Tolga and Ziban oases along the northern edge of the Sahara."
    },
    {
      "category": "science",
      "text": "Excavations at Ain Boucherit in northeastern Algeria uncovered stone tools and cut-marked animal bones roughly 2.4 million years old, among the earliest known signs of human ancestors in North Africa."
    },
    {
      "category": "science",
      "text": "Supplied by the giant Saharan Hassi R'Mel gas field, Algeria's Arzew facility opened in 1964 as the world's first commercial liquefied natural gas export plant."
    },
    {
      "category": "records",
      "text": "Algiers's Djamaa El Djazair mosque boasts a 265-meter-tall minaret—the tallest minaret in the world—engineered with seismic isolators to withstand powerful Mediterranean earthquakes."
    },
    {
      "category": "geography",
      "text": "Rising from southern Algeria's Sahara, the ancient volcanic Hoggar Mountains culminate in 2,908-meter Mount Tahat, sculpted into stark basalt spires around the high plateau of Assekrem."
    },
    {
      "category": "nature",
      "text": "Algeria's northern cedar and oak mountain forests shelter wild Barbary macaques, the only wild monkey species native to Africa north of the Sahara Desert."
    },
    {
      "category": "quirky",
      "text": "Known as the \"City of a Thousand Domes,\" the Saharan oasis town of El Oued tops almost every house with vaulted mud-brick domes to deflect fierce sunlight and shed blowing desert sand."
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
    },
    {
      "category": "geography",
      "text": "Rising 5,897 meters in the Andes south of Quito, symmetrical snowcapped Cotopaxi ranks among Earth's highest active volcanoes and has erupted more than 50 times since 1738."
    },
    {
      "category": "geography",
      "text": "Carved into a steep Andean cliff near Alausí, the Devil's Nose (Nariz del Diablo) railway—completed in 1902—uses dramatic zigzag switchbacks to descend hundreds of meters down sheer rock."
    },
    {
      "category": "history",
      "text": "In southern Ecuador's Cañar Province, the mountain-top stone ruins of Ingapirca form the country's largest known Inca archaeological complex, built atop an earlier Cañari ceremonial center."
    },
    {
      "category": "history",
      "text": "After physician Matilde Hidalgo cast a groundbreaking ballot in 1924, Ecuador's 1929 constitution made it the first Latin American country to formally grant women the right to vote."
    },
    {
      "category": "culture",
      "text": "Every Saturday for generations, the Andean town of Otavalo hosts one of South America's most famous Indigenous markets, where Kichwa artisans sell handwoven ponchos, tapestries, and textiles."
    },
    {
      "category": "culture",
      "text": "On New Year's Eve, Ecuadorians burn handmade papier-mâché effigies called años viejos in lively street bonfires to symbolically torch the outgoing year's troubles and welcome good fortune."
    },
    {
      "category": "nature",
      "text": "Spanning Andean cloud forests like Mindo to Amazonian lowlands, Ecuador harbors more than 130 hummingbird species—over a third of all hummingbird species known on Earth."
    },
    {
      "category": "science",
      "text": "Native to southern Ecuador's Loja forests, cinchona tree bark yielded quinine—the world's first effective malaria treatment—earning the cinchona a place as Ecuador's national tree."
    },
    {
      "category": "records",
      "text": "Ecuador is the world's largest exporter of bananas, shipping millions of metric tons annually from fertile coastal plantations around Guayaquil to supermarkets across the globe."
    },
    {
      "category": "quirky",
      "text": "Instead of medieval monsters, Quito's neo-Gothic Basílica del Voto Nacional is adorned with stone gargoyles carved as native Ecuadorian wildlife—including armadillos, caimans, condors, and giant tortoises."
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
    },
    {
      "category": "history",
      "text": "On Estonia's eastern frontier, Narva's medieval Hermann Castle faces Russia's Ivangorod Fortress just 130 meters away across the Narva River, forming one of Europe's closest opposing castle pairs."
    },
    {
      "category": "quirky",
      "text": "In 2013, Tallinn became the first European Union capital to offer fare-free public buses, trams, and trolleybuses to its registered residents following a citywide referendum."
    },
    {
      "category": "records",
      "text": "Before a 1625 lightning fire, Tallinn's Gothic St. Olaf's Church bore a towering wooden spire chronicled at 84 fathoms—often cited as 159 meters, though modern historians estimate 115 to 125 meters; today it stands 124 meters tall."
    },
    {
      "category": "geography",
      "text": "Straddling Estonia's eastern border with Russia, Lake Peipus is Europe's fifth-largest lake and the largest transboundary lake on the entire continent."
    },
    {
      "category": "culture",
      "text": "On tiny Kihnu Island, a UNESCO-recognized cultural tradition developed as women managed farms, folk music, and village affairs while men spent months at sea fishing and hunting seals."
    },
    {
      "category": "culture",
      "text": "Estonian composer Arvo Pärt pioneered the spare, bell-inspired \"tintinnabuli\" musical style, becoming one of the most frequently performed contemporary classical composers worldwide."
    },
    {
      "category": "science",
      "text": "Estonian-born Baltic German biologist Karl Ernst von Baer, a graduate of the University of Tartu, published his discovery of the mammalian egg cell in 1827 while working at Königsberg, founding modern comparative embryology."
    },
    {
      "category": "nature",
      "text": "Along Estonia's northern coast, the Baltic Klint exposes a dramatic limestone escarpment formed over 450 million years ago, plunging up to 55 meters into the Gulf of Finland at Ontika."
    },
    {
      "category": "nature",
      "text": "Matsalu National Park on Estonia's western coast is one of Europe's most important birdwatching wetlands, welcoming up to two million migrating waterfowl each spring and autumn."
    },
    {
      "category": "quirky",
      "text": "Estonia is the birthplace of \"kiiking,\" an extreme sport in which athletes strap themselves onto rigid steel swings up to seven meters long and pump until they spin a full 360 degrees overhead."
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
    },
    {
      "category": "culture",
      "text": "Egypt's beloved national street dish, koshary, stacks rice, brown lentils, macaroni, and chickpeas beneath spiced tomato sauce, garlic vinegar, and crisp fried onions in a hearty, naturally vegan bowl."
    },
    {
      "category": "culture",
      "text": "In 1988, Cairo-born author Naguib Mahfouz became the first Arabic-language writer ever to win the Nobel Prize in Literature, celebrated for vivid novels capturing everyday life in Old Cairo's alleyways."
    },
    {
      "category": "history",
      "text": "Built in the 6th century at the foot of Mount Sinai, Saint Catherine's Monastery is one of the world's oldest continuously operating Christian monasteries and houses an extraordinary library of ancient manuscripts."
    },
    {
      "category": "science",
      "text": "Around 240 BCE, Alexandria's chief librarian Eratosthenes calculated Earth's circumference with stunning accuracy by comparing midday solstice shadows in Alexandria against a sunlit vertical well in southern Egypt's Aswan."
    },
    {
      "category": "records",
      "text": "Signed around 1259 BCE between Pharaoh Ramesses II and the Hittite Empire, the Treaty of Kadesh is the oldest surviving written international peace treaty, honored with a replica at UN headquarters."
    },
    {
      "category": "geography",
      "text": "Near Egypt's Farafra Oasis, millennia of desert sandstorms have carved an ancient chalk seabed into the White Desert, a surreal landscape of gleaming white mushroom rocks and towering limestone monoliths."
    },
    {
      "category": "geography",
      "text": "Deep in northwestern Egypt, isolated Siwa Oasis is home to Egypt's only indigenous Amazigh-speaking community and the ruined medieval fortress of Shali, constructed from salt-rich mud bricks called kershef."
    },
    {
      "category": "nature",
      "text": "Egypt's Red Sea reefs, including Ras Mohammed National Park, harbor unusually heat-tolerant corals that scientists study as vital climate refuges because they withstand temperatures that bleach reefs elsewhere."
    },
    {
      "category": "science",
      "text": "Egyptian-born chemist Ahmed Zewail won the 1999 Nobel Prize for pioneering femtochemistry, using ultrafast laser pulses to photograph chemical reactions unfolding in femtoseconds—millionths of a billionth of a second."
    },
    {
      "category": "quirky",
      "text": "Around 1152 BCE, frustrated royal tomb builders at Deir el-Medina walked off the job when their grain wages arrived late, staging the oldest documented labor strike in human history."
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
    },
    {
      "category": "history",
      "text": "Eritrea takes its name from Mare Erythraeum, the Latinized ancient Greek name for the Red Sea, bestowed when Italy formally established its colony in 1890."
    },
    {
      "category": "history",
      "text": "Perched on a highland plateau at 2,600 meters, the ancient ruins of Qohaito preserve a stone-built dam, carved temple pillars, and rock art dating back over 2,500 years."
    },
    {
      "category": "history",
      "text": "Massawa's Mosque of the Companions (Al-Sahaba) is revered in local tradition as one of Africa's oldest mosques, linked to early followers of Prophet Muhammad who fled Mecca in 615 CE."
    },
    {
      "category": "nature",
      "text": "Eritrea's arid coastal plains and eastern lowlands hold the world's largest surviving wild population of the critically endangered African wild ass, the ancestor of the domestic donkey."
    },
    {
      "category": "geography",
      "text": "Long thought extinct, the 2,218-meter Nabro Volcano near Eritrea's southern border erupted dramatically in June 2011, sending an ash plume 15 kilometers high across East Africa."
    },
    {
      "category": "science",
      "text": "In the early 2000s, biologist Gordon Sato's Manzanar Project planted hundreds of thousands of mangroves along Eritrea's barren coast at Hargigo using slow-release fertilizer bags to nourish marine life."
    },
    {
      "category": "culture",
      "text": "Eritrean cuisine blends fiery highland stews like zigni served atop spongy sourdough injera with an enduring Italian café culture of espresso, macchiatos, and pasta dishes."
    },
    {
      "category": "culture",
      "text": "Traditional Eritrean music pairs the five- or six-stringed krar bowl lyre with rhythmic kebero drums, driving lively circular community dances such as the guayla at weddings and festivals."
    },
    {
      "category": "quirky",
      "text": "On the outskirts of Asmara sits the eerie \"Tank Graveyard,\" an open-air scrapyard of rusted Soviet-era tanks, trucks, and artillery left behind from Eritrea's thirty-year independence war."
    },
    {
      "category": "records",
      "text": "Distance runner Zersenay Tadese won Eritrea's first-ever Olympic medal with 10,000-meter bronze in Athens in 2004, later holding the men's half-marathon world record for eight years."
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
    },
    {
      "category": "history",
      "text": "Built primarily in the 13th and 14th centuries by the Nasrid dynasty, Granada's Alhambra palace complex is famed for its geometric tilework, stucco calligraphy, and gravity-fed courtyard fountains."
    },
    {
      "category": "history",
      "text": "Discovered in 1879 in northern Spain—and authenticated in 1902 after decades of skepticism—the Cave of Altamira preserves vivid Paleolithic polychrome paintings of bison and horses created more than 14,000 years ago."
    },
    {
      "category": "culture",
      "text": "Published in two parts in 1605 and 1615, Miguel de Cervantes's \"Don Quixote\" is widely regarded as one of the earliest modern novels and among the world's most translated books."
    },
    {
      "category": "culture",
      "text": "In Catalonia, teams build towering human pyramids called castells—some reaching ten tiers high—crowned by a helmeted young child climbing to the summit, a UNESCO-recognized tradition."
    },
    {
      "category": "geography",
      "text": "Set in a rain shadow in Andalusia, Spain's arid Tabernas Desert is widely considered Western Europe's only true desert, and its stark canyons served as the filming backdrop for classic Spaghetti Westerns."
    },
    {
      "category": "nature",
      "text": "Once the world's most endangered wild cat, the Iberian lynx rebounded from under 100 individuals in 2002 to over 2,000 across Spain and Portugal through intensive conservation."
    },
    {
      "category": "nature",
      "text": "In southern Spain, the Río Tinto flows deep rusty red from naturally acidic, iron-rich waters and harbors extremophile microbes studied by astrobiologists as an analog for Mars."
    },
    {
      "category": "science",
      "text": "Spanish neuroscientist Santiago Ramón y Cajal won the 1906 Nobel Prize in Physiology or Medicine for establishing the neuron doctrine, proving the brain consists of individual cells."
    },
    {
      "category": "records",
      "text": "Spain operates Europe's longest high-speed rail network—and the second longest in the world after China—spanning roughly 4,000 kilometers of dedicated standard-gauge track."
    },
    {
      "category": "quirky",
      "text": "Every New Year's Eve, Spaniards try to eat twelve grapes—one on each chime of midnight—a tradition popularized in the late 19th and early 20th centuries for good luck."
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
    },
    {
      "category": "culture",
      "text": "Ethiopia is one of very few African nations with an indigenous writing system in widespread daily use: the ancient Ge'ez (Fidel) syllabary of more than 200 characters."
    },
    {
      "category": "culture",
      "text": "Ethiopian cuisine centers on injera, a spongy sourdough flatbread made from tiny, gluten-free teff grains domesticated in Ethiopia thousands of years ago, serving as both plate and utensil."
    },
    {
      "category": "culture",
      "text": "In the late 1960s, vibraphonist and arranger Mulatu Astatke fused traditional Ethiopian pentatonic scales with American jazz and Afro-Latin rhythms, pioneering the hypnotic genre known as Ethio-jazz."
    },
    {
      "category": "history",
      "text": "Over 1,600 years ago, artisans of the Kingdom of Aksum carved towering granite obelisks—including the 24-meter Obelisk of Axum—designed to resemble multi-story buildings with sculpted doors and windows."
    },
    {
      "category": "history",
      "text": "Often nicknamed the \"Camelot of Africa,\" the 17th-century walled fortress-city of Fasil Ghebbi in Gondar showcases stone royal castles blending Ethiopian, Portuguese, Indian, and Moorish architectural styles."
    },
    {
      "category": "records",
      "text": "At the 1960 Rome Olympics, Ethiopian runner Abebe Bikila famously won the marathon completely barefoot, becoming the first Black African athlete to claim Olympic gold."
    },
    {
      "category": "geography",
      "text": "Rising from the Afar Rift, the shield volcano Erta Ale—meaning 'Smoking Mountain'—hosted one of Earth's longest-lived active lava lakes for decades until its continuous eruption ended in 2025."
    },
    {
      "category": "nature",
      "text": "Carved by the Weyib River in southeastern Ethiopia, the Sof Omar limestone cavern system stretches over 15 kilometers underground, forming one of Africa's longest and grandest cave networks."
    },
    {
      "category": "science",
      "text": "Perched atop 3,200-meter Mount Entoto, Ethiopia opened East Africa's first modern astronomical observatory in 2014 and launched its inaugural Earth-observation satellite, ETRSS-1, into orbit in 2019."
    },
    {
      "category": "quirky",
      "text": "Inside the centuries-old walled Islamic city of Harar—home to more than 80 mosques—local \"hyena men\" have for generations hand-fed wild spotted hyenas nightly outside the city gates."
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
    },
    {
      "category": "history",
      "text": "Built by Sweden starting in 1748 across six islands off Helsinki, the UNESCO-listed sea fortress of Suomenlinna helped defend the Baltic coast for centuries."
    },
    {
      "category": "culture",
      "text": "Finland's national epic, the \"Kalevala,\" was compiled in 1835 by physician Elias Lönnrot from oral Karelian and Finnish folk poetry and later inspired J. R. R. Tolkien's Middle-earth languages."
    },
    {
      "category": "culture",
      "text": "Finnish-Swedish writer Tove Jansson created the beloved Moomins—white, hippo-like trolls living in Moominvalley—starting with her 1945 book, sparking a global phenomenon of comics and animation."
    },
    {
      "category": "science",
      "text": "Finnish chemist Artturi Ilmari Virtanen won the 1945 Nobel Prize in Chemistry for inventing the AIV fodder preservation method, which transformed winter dairy farming across northern climates."
    },
    {
      "category": "records",
      "text": "Finland boasts more heavy metal bands per capita than virtually any other country on Earth—over 50 per 100,000 residents—and even has a dinosaur-costumed children's metal band called Hevisaurus."
    },
    {
      "category": "geography",
      "text": "Still rebounding after Ice Age glaciers melted, Finland's Kvarken coast rises roughly 8 to 9 millimeters each year, steadily turning shallow Baltic seafloor into new dry land."
    },
    {
      "category": "nature",
      "text": "Every summer, Finland's legal \"Everyman's Right\" (jokaisenoikeus) lets anyone roam peatlands and woodlands—even private forests—to forage wild cloudberries, bilberries, and chanterelles."
    },
    {
      "category": "quirky",
      "text": "Launched in 1938 and made universal in 1949, Finland's state maternity box supplies expectant parents with baby essentials inside a sturdy cardboard box that doubles as an infant's first crib."
    },
    {
      "category": "science",
      "text": "Originally founded as a Finnish wood-pulp mill in 1865, Nokia evolved through rubber boots and electrical cables over the next century before becoming the world's leading mobile phone maker in the late 1990s."
    },
    {
      "category": "quirky",
      "text": "Invented in the 1920s by Lauri Pihkala, Finland's national sport, pesäpallo, puts a strategic twist on baseball with vertical upward pitches and a zigzag base path."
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
    },
    {
      "category": "geography",
      "text": "Fiji encompasses more than 330 volcanic and coral islands—only about 110 of them permanently inhabited—along with over 500 smaller islets scattered across the South Pacific."
    },
    {
      "category": "geography",
      "text": "Stretching roughly 200 kilometers off northern Vanua Levu, the Great Sea Reef—known locally as Cakaulevu—forms one of the longest continuous barrier reef systems on Earth."
    },
    {
      "category": "nature",
      "text": "Fiji's national flower, the rare tagimoucia vine, thrives almost exclusively in misty highland cloud forests, producing hanging clusters of crimson bracts tipped with tiny white blooms."
    },
    {
      "category": "history",
      "text": "After the 1789 mutiny on HMS Bounty, Captain William Bligh navigated an open 7-meter boat straight through Fiji's treacherous reefs without landing, leaving his name on the channel called Bligh Water."
    },
    {
      "category": "history",
      "text": "Between 1879 and 1916, British colonial authorities brought roughly 60,000 indentured Indian laborers known as Girmitiyas to Fiji's sugarcane plantations, profoundly shaping the nation's languages, faiths, and cuisine."
    },
    {
      "category": "culture",
      "text": "Traditional Fijian artisans craft masi barkcloth by soaking, beating, and stenciling the inner bark of paper mulberry trees into bold geometric textiles prized for weddings and state ceremonies."
    },
    {
      "category": "culture",
      "text": "A centerpiece of Fijian celebratory feasts is the lovo, an underground earth oven where leaf-wrapped taro, cassava, fish, and meats slow-roast for hours over fire-heated volcanic stones."
    },
    {
      "category": "science",
      "text": "Sitting along the active tectonic boundary between the Pacific and Australian plates, Fiji's volcanic islands feature geothermal hot springs—including Savusavu's steaming coastal pools hot enough to boil food."
    },
    {
      "category": "records",
      "text": "Fiji-born golfer Vijay Singh won three major championships, including the 2000 Masters, and climbed to World No. 1 in 2004, ending Tiger Woods's 264-week streak atop the rankings."
    },
    {
      "category": "quirky",
      "text": "In Fiji, formal men's attire—even for soldiers, police officers, and lawmakers—includes the sulu, a tailored wraparound skirt whose ceremonial versions feature a distinctive jagged, scalloped hem."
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
    },
    {
      "category": "geography",
      "text": "In 1989, Micronesia moved its federal capital from coastal Kolonia to Palikir, an inland valley on Pohnpei whose government complex mirrors the open layout of traditional village meeting compounds."
    },
    {
      "category": "geography",
      "text": "Rising abruptly beside Pohnpei's northern harbor, Sokehs Rock is a steep volcanic basalt cliff—nearly 200 meters tall—that stands as one of the archipelago's most recognizable landmarks."
    },
    {
      "category": "history",
      "text": "Long before European contact, Kosrae's rulers built Leluh, a walled coastal stone capital of stacked basalt compounds, canals, and royal tombs that flourished from roughly the 13th to 18th centuries."
    },
    {
      "category": "history",
      "text": "Claimed by Spain in the 16th century, Micronesia came under sequential Spanish, German, Japanese, and U.S.-administered United Nations rule starting in the late 1800s before gaining independence in 1986."
    },
    {
      "category": "nature",
      "text": "Kosrae's Yela Valley protects the world's largest remaining intact forest of giant ka trees (Terminalia carolinensis), whose sweeping buttress roots anchor them inside rare freshwater swamps."
    },
    {
      "category": "science",
      "text": "Farmers on Pohnpei cultivate more than 130 locally named varieties of breadfruit that ripen across different months, creating a living genetic archive studied by food-security scientists worldwide."
    },
    {
      "category": "records",
      "text": "Etched into a broad basalt outcrop in Pohnpei's interior, the Pohnpaid site preserves more than 700 ancient carvings of footprints, paddles, and figures—the largest known petroglyph complex in Micronesia."
    },
    {
      "category": "culture",
      "text": "On Pohnpei, ceremonial gatherings center on sakau, a potent kava drink prepared by pounding pepper roots on resonant basalt slabs and straining the liquid through silky hibiscus bark."
    },
    {
      "category": "culture",
      "text": "Although located in Micronesia, the country's two southernmost atolls—Kapingamarangi and Nukuoro—are Polynesian outliers whose residents speak Polynesian languages and craft iconic minimalist wooden sculptures."
    },
    {
      "category": "quirky",
      "text": "The Federated States of Micronesia maintains no standing military of its own; instead, under its Compact of Free Association, the United States assumes responsibility for the nation's armed defense."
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
    },
    {
      "category": "records",
      "text": "Completed in 2004 over the Tarn River gorge in southern France, the Millau Viaduct remains Europe's tallest bridge by structural height, with its highest pier and mast soaring 343 meters above the valley floor."
    },
    {
      "category": "science",
      "text": "In 1885, French microbiologist Louis Pasteur successfully administered the first effective human rabies vaccine in Paris, building on his breakthroughs in germ theory and pasteurization."
    },
    {
      "category": "history",
      "text": "Crowned by a medieval abbey atop a rocky Normandy islet, Mont-Saint-Michel shifts dramatically between an island and a sandbank-ringed peninsula during some of Europe's largest tidal swings."
    },
    {
      "category": "culture",
      "text": "First staged in 1903 to boost sales of the sports newspaper L'Auto, the Tour de France introduced its iconic yellow leader's jersey in 1919 to match the paper's yellow pages."
    },
    {
      "category": "science",
      "text": "In 1783, French paper-making brothers Joseph-Michel and Jacques-Étienne Montgolfier launched the first untethered hot-air balloon flight carrying human passengers over Paris."
    },
    {
      "category": "nature",
      "text": "Rising over 100 meters along France's southwestern Atlantic coast near Arcachon, the Dune of Pilat is Europe's tallest sand dune and slowly migrates inland over an adjacent pine forest."
    },
    {
      "category": "history",
      "text": "Adopted in 1789 during the French Revolution, the Declaration of the Rights of Man and of the Citizen enshrined principles of popular sovereignty and individual liberty that reshaped constitutions worldwide."
    },
    {
      "category": "culture",
      "text": "In 1824, a 15-year-old French student named Louis Braille devised his raised six-dot tactile writing system in Paris, revolutionizing literacy for blind and visually impaired readers across the globe."
    },
    {
      "category": "quirky",
      "text": "Beneath Paris lie the Catacombs, former limestone quarries where the bones of roughly six million residents were transferred starting in 1786 to relieve overflowing cemeteries before being neatly stacked into walls from 1810."
    },
    {
      "category": "geography",
      "text": "Stretching across central France's Auvergne region, the UNESCO-listed Chaîne des Puys forms a striking chain of roughly 80 dormant volcanic domes and cinder cones, topped by the Puy de Dôme."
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
    },
    {
      "category": "science",
      "text": "In 2008, paleontologists near Franceville uncovered 2.1-billion-year-old disc-shaped fossils—the Francevillian biota—widely studied as potential evidence of Earth's earliest macroscopic multicellular organisms."
    },
    {
      "category": "quirky",
      "text": "Inside the flooded Abanda Caves of southwestern Gabon, scientists discovered a genetically distinct population of dwarf crocodiles that turned bright orange from swimming in bat-guano-rich alkaline water."
    },
    {
      "category": "nature",
      "text": "Deep inside UNESCO-listed Ivindo National Park, the Ivindo River plunges over Kongou Falls—a dramatic multi-tiered cascade more than three kilometers wide surrounded by untouched rainforest."
    },
    {
      "category": "nature",
      "text": "Gabon's Atlantic coast hosts one of the world's largest nesting populations of giant leatherback sea turtles, alongside seasonal humpback whales migrating into a vast network of marine reserves."
    },
    {
      "category": "history",
      "text": "A UNESCO World Heritage Site, the Lopé-Okanda landscape preserves Stone Age tools up to 400,000 years old alongside roughly 1,800 Iron Age rock engravings charting ancient Bantu migrations."
    },
    {
      "category": "culture",
      "text": "Traditional Gabonese sculpture—especially serene white-faced Punu Okuyi masks and stylized Fang Byeri ancestor figures—profoundly inspired early 20th-century European modernists like Pablo Picasso and Amedeo Modigliani."
    },
    {
      "category": "culture",
      "text": "Completed in the 1960s in Libreville, Saint-Michel de Nkembo Church is celebrated for its 31 towering hardwood columns hand-carved with Africanized biblical scenes by Gabonese master sculptor Zéphyrin Lendogno."
    },
    {
      "category": "culture",
      "text": "Gabon's beloved national dish, poulet nyembwe, simmers smoked or roasted chicken in a rich, velvety sauce pressed from oil-palm nuts, traditionally served alongside fried plantains or rice."
    },
    {
      "category": "records",
      "text": "Beneath the plateaus of Moanda in southeastern Gabon lies one of the world's largest high-grade manganese deposits, making the nation a top global supplier of the essential steelmaking metal."
    },
    {
      "category": "geography",
      "text": "Completed in 1986 after thirteen years of hacking through dense equatorial jungle and swamps, the 670-kilometer Trans-Gabon Railway links coastal Owendo to Franceville across dozens of bridges."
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
    },
    {
      "category": "history",
      "text": "Constructed starting in 122 CE under Roman Emperor Hadrian, the 117-kilometer fortification of Hadrian's Wall stretched coast to coast across northern England to mark the empire's frontier."
    },
    {
      "category": "culture",
      "text": "Modern association football, rugby, cricket, and tennis all had their rules formally codified in Britain during the 18th and 19th centuries before spreading across the globe."
    },
    {
      "category": "culture",
      "text": "Launched in 1947 when uninvited theater troupes showed up alongside Edinburgh's official arts festival, the Edinburgh Festival Fringe has grown into the world's largest performing arts festival."
    },
    {
      "category": "geography",
      "text": "Thanks to Britain's deeply indented coastline and thousands of islands, no point anywhere in the United Kingdom lies more than about 113 kilometers from the sea."
    },
    {
      "category": "nature",
      "text": "Spanning 155 kilometers along southern England's shore, the UNESCO-listed Jurassic Coast exposes a nearly continuous 185-million-year geological record of Triassic, Jurassic, and Cretaceous fossils."
    },
    {
      "category": "science",
      "text": "During World War II, Bletchley Park codebreakers—including Alan Turing—cracked Axis ciphers, aided by Post Office engineer Tommy Flowers, who built Colossus, the first programmable electronic digital computer."
    },
    {
      "category": "science",
      "text": "In 1843, English mathematician Ada Lovelace published notes on Charles Babbage's Analytical Engine containing what is widely recognized as the first algorithm intended for a computing machine."
    },
    {
      "category": "records",
      "text": "With evidence of teaching dating back to 1096, England's University of Oxford is the oldest university in the English-speaking world and the second-oldest continuously operating university in Europe."
    },
    {
      "category": "quirky",
      "text": "Every spring in Gloucestershire, daredevils sprint and tumble down the steep Cooper's Hill chasing a rolling wheel of Double Gloucester cheese in a centuries-old local tradition."
    },
    {
      "category": "quirky",
      "text": "To earn a license driving London's iconic black cabs, candidates must pass \"The Knowledge,\" memorizing roughly 25,000 streets and thousands of landmarks within six miles of Charing Cross."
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
    },
    {
      "category": "records",
      "text": "After an engine-room fire sank the 180-meter Italian cruise liner Bianca C. off St. George's in 1961—with locals rescuing hundreds aboard—it became the Caribbean's largest shipwreck dive site."
    },
    {
      "category": "geography",
      "text": "St. George's picturesque Carenage harbor sits inside the flooded, horseshoe-shaped crater of an extinct volcano, ringed by steep hillside streets and pastel Georgian townhouses."
    },
    {
      "category": "history",
      "text": "In October 1983, following a violent coup that killed Prime Minister Maurice Bishop, U.S. and Caribbean forces launched Operation Urgent Fury, a military intervention that restored parliamentary elections."
    },
    {
      "category": "history",
      "text": "In Windward village on Grenada's sister island of Carriacou, shipwrights still hand-build wooden sailing sloops using 19th-century Scottish boatbuilding techniques celebrated at the annual Carriacou Regatta."
    },
    {
      "category": "culture",
      "text": "During Grenada's August Spicemas carnival, Jab Jab revelers coat themselves in black oil or molasses, don horned helmets, and clank chains in a fierce pre-dawn celebration of emancipation."
    },
    {
      "category": "culture",
      "text": "Operating since 1785, Grenada's River Antoine Rum Distillery still crushes sugarcane with one of the Caribbean's oldest working waterwheels, producing fiery overproof rum by traditional methods."
    },
    {
      "category": "nature",
      "text": "Endemic solely to Grenada's dwindling dry scrub forests, the critically endangered Grenada dove is the island's national bird, with fewer than 200 individuals estimated remaining in the wild."
    },
    {
      "category": "nature",
      "text": "Found only across Grenada and the Grenadines, the non-venomous Grenada bank tree boa is celebrated by biologists for its dazzling color morphs ranging from bright yellow to fiery crimson."
    },
    {
      "category": "science",
      "text": "Recognized as a 100-percent 'fine or flavor' cocoa producer, Grenada grows prized Trinitario beans—a natural hybrid of Criollo and Forastero—that fueled a pioneering tree-to-bar craft chocolate movement."
    },
    {
      "category": "quirky",
      "text": "Begun by France in 1779 after taking St. George's by surprise from land and finished by Britain, Fort Frederick is nicknamed the 'Backward-Facing Fort' because its cannons point inland rather than out to sea."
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
    },
    {
      "category": "science",
      "text": "Founded in Tbilisi in 1923, the Eliava Institute is the world's pioneering center for bacteriophage therapy, using bacteria-targeting viruses to treat stubborn antibiotic-resistant infections."
    },
    {
      "category": "records",
      "text": "Nona Gaprindashvili became the first woman awarded the chess Grandmaster title in 1978, leading a Georgian dynasty alongside Maia Chiburdanidze that dominated women's world chess for decades."
    },
    {
      "category": "history",
      "text": "Georgia's first female monarch, Queen Tamar (1184–1213), was formally titled 'mepe' (king) and presided over a medieval Golden Age that produced Shota Rustaveli's national epic poem."
    },
    {
      "category": "history",
      "text": "Western Georgia was ancient Colchis, destination of the Greek myth of the Golden Fleece—a legend historians link to the real local practice of trapping river gold dust in submerged sheepskins."
    },
    {
      "category": "culture",
      "text": "Georgia's iconic cheese-filled bread, khachapuri, varies wildly by region—most famously the boat-shaped Adjarian version loaded with molten sulguni cheese, butter, and a runny egg yolk."
    },
    {
      "category": "culture",
      "text": "Traditional Georgian banquets, called supras, are guided by a ceremonial toastmaster known as the tamada, who weaves hours of dining together with poetic, philosophical toasts."
    },
    {
      "category": "geography",
      "text": "Tbilisi takes its name from the old Georgian word 'tbili,' meaning 'warm,' celebrating the natural geothermal sulfur springs in its historic bathhouse quarter that inspired the city's founding."
    },
    {
      "category": "nature",
      "text": "Every autumn, more than one million birds of prey funnel past Batumi along a narrow corridor between the Black Sea and Caucasus foothills, forming one of Earth's largest raptor migrations."
    },
    {
      "category": "quirky",
      "text": "Rising 40 meters straight out of a western Georgian valley, the sheer limestone Katskhi Pillar is crowned by a tiny medieval church accessible only by climbing a vertical iron ladder."
    },
    {
      "category": "quirky",
      "text": "Modern Georgian counts numbers from 20 to 99 using a base-20 (vigesimal) system—for example, the Georgian word for 55 literally translates to 'two-twenties-and-fifteen.'"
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
    },
    {
      "category": "culture",
      "text": "Originating among the Akan peoples, Ghana's rich Adinkra system features dozens of stamped geometric symbols—such as Sankofa, a bird looking backward—encoding proverbs about wisdom, humility, and history."
    },
    {
      "category": "culture",
      "text": "In Ghana's Akan naming tradition, babies receive a \"day name\" matching the weekday of their birth—meaning former UN Secretary-General Kofi Annan's first name literally signifies a boy born on Friday."
    },
    {
      "category": "culture",
      "text": "Born along Ghana's coast in the early 20th century, highlife music fused traditional Akan rhythms with brass bands and jazz guitars, profoundly shaping modern West African pop and Afrobeat."
    },
    {
      "category": "history",
      "text": "Whitewashed in classic Sudano-Sahelian mud-and-stick style, northern Ghana's Larabanga Mosque is widely regarded as the country's oldest surviving mosque, with local tradition tracing its founding to 1421."
    },
    {
      "category": "history",
      "text": "In 1957, artist Theodosia Okoh designed Ghana's red-gold-green flag with a black star, adapting Ethiopia's colors and popularizing the pan-African palette across more than a dozen newly independent African nations."
    },
    {
      "category": "records",
      "text": "Ghana is one of the world's leading cocoa producers, an industry famously sparked after blacksmith Tetteh Quarshie brought cocoa pods from Fernando Po in 1876 and established a thriving farm by 1879."
    },
    {
      "category": "science",
      "text": "In 2017, students and engineers at Ghana's All Nations University deployed GhanaSat-1 from the International Space Station, making Ghana one of the first sub-Saharan African nations to build a CubeSat."
    },
    {
      "category": "nature",
      "text": "In northern Ghana's savanna, Mole National Park is the country's largest wildlife refuge, uniquely famed for guided on-foot safaris that let visitors observe wild African savanna elephants at close range."
    },
    {
      "category": "quirky",
      "text": "In central Ghana's Boabeng-Fiema Monkey Sanctuary, black-and-white colobus and mona monkeys roam freely through village streets, protected by centuries-old local taboos and even buried in their own cemetery."
    },
    {
      "category": "geography",
      "text": "Built entirely on wooden stilts above Lake Tadane in western Ghana, the 400-year-old village of Nzulezo—meaning \"water surface\"—is accessible only by dugout canoe through raffia-palm wetlands."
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
    },
    {
      "category": "history",
      "text": "In 1651, the Baltic Duchy of Courland—in modern-day Latvia—established a brief colony along the Gambia River, making the tiny European duchy an unlikely participant in West African maritime trade."
    },
    {
      "category": "history",
      "text": "From 1982 to 1989, The Gambia and Senegal formed the loose Senegambia Confederation, integrating parts of their militaries and economies before dissolving over disagreements about deeper political union."
    },
    {
      "category": "history",
      "text": "Founded by Britain in 1816 as Bathurst, the capital was renamed Banjul in 1973 after the Mandinka word Bangjulo, referring to fibrous plants local residents harvested to weave ropes."
    },
    {
      "category": "science",
      "text": "Founded in 1947 near Banjul, the Medical Research Council Unit The Gambia is one of Africa's oldest biomedical centers, pioneering breakthroughs in malaria prevention, pneumococcal vaccines, and child nutrition."
    },
    {
      "category": "quirky",
      "text": "During the Space Shuttle era, NASA helped upgrade Banjul International Airport's runway to 3.6 kilometers, designating it as an official emergency Transoceanic Abort Landing site for returning orbiters."
    },
    {
      "category": "records",
      "text": "At roughly 53 meters above sea level, The Gambia's highest natural point gives the country the lowest maximum elevation of any nation on the African mainland."
    },
    {
      "category": "geography",
      "text": "Opened in 2019, the nearly two-kilometer Senegambia Bridge finally spanned the Gambia River near Farafenni, ending decades of hours-long ferry queues and linking northern and southern Senegal."
    },
    {
      "category": "nature",
      "text": "On three forested islets in River Gambia National Park, the Chimpanzee Rehabilitation Project has safeguarded rescued western chimpanzees since 1979, with visitors prohibited from ever stepping ashore."
    },
    {
      "category": "culture",
      "text": "Gambian cuisine shines with domoda, a savory groundnut stew thickened with crushed peanuts, and benachin—meaning \"one pot\" in Wolof—a fragrant spiced rice dish sharing roots with jollof rice."
    },
    {
      "category": "culture",
      "text": "Traditional wrestling—known locally as boreh—is a cherished Gambian spectator sport featuring pre-match drumming, ceremonial dances, and fierce bare-handed bouts held in packed sandy arenas."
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
    },
    {
      "category": "history",
      "text": "In the late 19th century, military strategist Samori Touré built the Wassoulou Empire across eastern Guinea, resisting French colonial expansion for nearly two decades with locally manufactured firearms."
    },
    {
      "category": "history",
      "text": "Just off Conakry sit the volcanic Îles de Los—named Ilhas dos Ídolos by Portuguese mariners—which Britain ceded to France in the landmark 1904 Entente Cordiale agreement."
    },
    {
      "category": "culture",
      "text": "In 1949, Guinean scholar Solomana Kante invented the right-to-left N'Ko alphabet complete with tone marks, creating a thriving indigenous script now used across West Africa for Manding languages."
    },
    {
      "category": "culture",
      "text": "Guinean novelist Camara Laye's acclaimed 1953 memoir The African Child (L'Enfant noir), set in Kouroussa, became one of the defining early classics of Francophone African literature."
    },
    {
      "category": "culture",
      "text": "Born into a Guinean griot family, kora virtuoso Mory Kanté fused Mandinka melodies with electronic dance beats on his 1987 hit \"Yé Ké Yé Ké,\" topping charts across Europe."
    },
    {
      "category": "quirky",
      "text": "High on Mount Loura in northern Guinea's Fouta Djallon highlands, wind and rain have sculpted a sheer sandstone cliff face into La Dame de Mali, a lifelike natural profile resembling a woman's face."
    },
    {
      "category": "nature",
      "text": "Southeastern Guinea's Ziama Massif Biosphere Reserve safeguards dense Upper Guinean rainforest harboring elusive pygmy hippopotamuses, forest elephants, and more than 1,300 recorded plant species."
    },
    {
      "category": "nature",
      "text": "Along Guinea's northwestern coast, the Ramsar-protected Tristao Islands and tiny rocky Alcatraz Island host huge breeding colonies of brown boobies alongside endangered West African manatees."
    },
    {
      "category": "science",
      "text": "During West Africa's 2014–2016 Ebola epidemic, a landmark \"ring vaccination\" trial in Guinea proved the rVSV-ZEBOV vaccine highly effective, yielding the world's first licensed Ebola vaccine."
    },
    {
      "category": "records",
      "text": "Inaugurated in 1982, Conakry's Grand Mosque ranks among sub-Saharan Africa's largest mosques, accommodating more than 20,000 worshippers across its domed prayer hall and expansive courtyard."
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
    },
    {
      "category": "history",
      "text": "In 1827, Britain leased northern Bioko from Spain to build Port Clarence as a Royal Navy anti-slavery base, shaping the heritage of the English-speaking Fernandino community."
    },
    {
      "category": "history",
      "text": "Before offshore petroleum transformed its economy, Bioko's rich volcanic soils made the territory one of the world's premier exporters of fine-flavor cocoa in the mid-20th century."
    },
    {
      "category": "culture",
      "text": "Equatorial Guinea's coat of arms centers on a towering silk-cotton (ceiba) tree, honoring the sacred tree beneath which Spanish envoys signed an 1843 treaty with coastal ruler King Bonkoro I."
    },
    {
      "category": "culture",
      "text": "Published in 1985, María Nsue Angüe's Ekomo became the first novel published by an Equatoguinean woman and a foundational classic of Spanish-language African literature."
    },
    {
      "category": "nature",
      "text": "Bioko Island's Gran Caldera de Luba harbors one of Africa's densest concentrations of threatened primates, including the endangered drill monkey and the endemic Pennant's red colobus."
    },
    {
      "category": "nature",
      "text": "Mainland Monte Alén National Park protects dense Guineo-Congolian rainforest across rugged granite hills, sheltering western lowland gorillas, chimpanzees, forest elephants, and giant pangolins."
    },
    {
      "category": "geography",
      "text": "Formed along the 1,600-kilometer Cameroon Volcanic Line, Bioko's misty Moka highlands cradle scenic volcanic crater lakes such as Lake Biao and Lake Loreto."
    },
    {
      "category": "science",
      "text": "Launched in 2004 as a malaria control initiative and expanded into the Bioko Island Malaria Elimination Project in 2019, the program slashed malaria cases and hosted pioneering vaccine trials."
    },
    {
      "category": "quirky",
      "text": "Replacing its national ekwele currency in 1985, Equatorial Guinea joined the Central African CFA franc zone—the only formerly Spanish colony to adopt France's former colonial monetary union."
    },
    {
      "category": "records",
      "text": "After the 1995 discovery of the offshore Zafiro oil field, Equatorial Guinea posted one of modern history's sharpest economic surges, briefly achieving Africa's highest GDP per capita."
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
    },
    {
      "category": "history",
      "text": "Completed in 438 BCE atop the Acropolis of Athens, the marble Parthenon incorporates subtle optical illusions—such as slightly curved floors and inward-leaning columns—to appear perfectly straight to the human eye."
    },
    {
      "category": "science",
      "text": "Born on the Greek island of Kos around 460 BCE, physician Hippocrates separated medicine from supernatural superstition, earning recognition as the \"Father of Medicine\" and inspiring the Hippocratic Oath."
    },
    {
      "category": "culture",
      "text": "Perched atop sheer sandstone pillars in central Greece, the monasteries of Meteora were established in the 14th century and supplied for centuries using rope ladders and pulley-hoisted nets."
    },
    {
      "category": "geography",
      "text": "Completed in 1893 across the Isthmus of Corinth, the 6.4-kilometer Corinth Canal cuts through steep sedimentary rock walls, turning the Peloponnese into an artificial island and saving ships hundreds of kilometers."
    },
    {
      "category": "nature",
      "text": "The Greek island of Zakynthos hosts one of the Mediterranean's most vital nesting grounds for vulnerable loggerhead sea turtles, which return each summer to lay eggs along the protected sands of Laganas Bay."
    },
    {
      "category": "nature",
      "text": "In southern Chios, evergreen lentisk shrubs yield aromatic mastiha resin in commercial quantities—a UNESCO-recognized traditional harvest unique to the island's volcanic soil and microclimate."
    },
    {
      "category": "culture",
      "text": "Built in the 4th century BCE, the ancient Theatre of Epidaurus seats up to 14,000 spectators and is famed for stepped limestone acoustics that carry a strongly projected unamplified voice clearly to the highest rows."
    },
    {
      "category": "records",
      "text": "Greek shipowners control the world's largest merchant fleet by deadweight tonnage, accounting for roughly one-sixth to one-fifth of global commercial shipping capacity."
    },
    {
      "category": "quirky",
      "text": "Each traditional white cotton fustanella skirt worn by Athens's Evzones presidential guards features 400 hand-ironed pleats—symbolizing roughly 400 years of Ottoman rule—paired with heavy leather shoes tipped with pom-poms."
    },
    {
      "category": "history",
      "text": "The sunken ruins of Pavlopetri off southern Laconia date back around 5,000 years, making it one of the oldest known submerged prehistoric towns in the Mediterranean, complete with preserved street grids and courtyards."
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
    },
    {
      "category": "records",
      "text": "Erected in 771 CE at UNESCO-listed Quiriguá, Stela E stands 10.6 meters tall and weighs roughly 65 tons—the largest known freestanding carved stone monument in the Maya world."
    },
    {
      "category": "geography",
      "text": "Guatemala's Motagua River Valley holds Mesoamerica's primary geological source of true jadeite jade, a hard gemstone prized above gold by ancient Olmec and Maya artisans."
    },
    {
      "category": "geography",
      "text": "Lake Izabal, Guatemala's largest lake, drains through the lush limestone gorge of the Río Dulce to the Caribbean, guarded since 1652 by the stone Castillo de San Felipe against pirates."
    },
    {
      "category": "history",
      "text": "Transcribed in the 16th century and preserved in Chichicastenango, the K'iche' Maya Popol Vuh is one of the Americas' most significant pre-Columbian literary epics, recounting humanity's creation from maize."
    },
    {
      "category": "history",
      "text": "Guatemala has produced two Nobel laureates: novelist Miguel Ángel Asturias, who won the 1967 Literature Prize, and K'iche' Maya activist Rigoberta Menchú, awarded the 1992 Peace Prize."
    },
    {
      "category": "culture",
      "text": "Every November 1, residents of Sumpango and Santiago Sacatepéquez fly colossal, hand-painted tissue-paper kites—some over 15 meters wide—above cemeteries to honor ancestors, a tradition inscribed by UNESCO in 2024."
    },
    {
      "category": "culture",
      "text": "Declared Guatemala's national instrument in 1978, the marimba reached its modern orchestral form in 1894 when Guatemalan craftsman Sebastián Hurtado built the first double-keyboard chromatic marimba."
    },
    {
      "category": "nature",
      "text": "Declared Guatemala's national flower in 1934, the Monja Blanca—or 'White Nun'—is a rare, pure-white cloud-forest orchid whose central column resembles a kneeling figure in prayer."
    },
    {
      "category": "science",
      "text": "Guatemalan computer scientist Luis von Ahn co-invented CAPTCHA and reCAPTCHA—harnessing web verification to digitize millions of books—before co-founding the global language-learning platform Duolingo."
    },
    {
      "category": "quirky",
      "text": "Across Guatemala's highlands, retired yellow U.S. school buses are stripped down, turbo-tuned, and hand-painted in dazzling chrome and neon murals to operate as bustling public 'chicken buses.'"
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
    },
    {
      "category": "quirky",
      "text": "In 1870, U.S. President Ulysses S. Grant arbitrated an Anglo-Portuguese territorial dispute over Bolama Island in Portugal's favor, leading Bolama to serve as colonial capital until 1941."
    },
    {
      "category": "history",
      "text": "Founded by Portuguese traders in 1588 beside the Cacheu River, the walled outpost of Cacheu became one of Upper Guinea's earliest European forts and coastal trading hubs."
    },
    {
      "category": "science",
      "text": "Established in Bissau in 1978, the Bandim Health Project is one of Africa's longest-running health surveillance sites, pioneering global research into how childhood vaccines confer broader immune protection."
    },
    {
      "category": "geography",
      "text": "Across coastal floodplains, Balanta farmers engineer earthen-dike polders called bolanhas, using hand-dug wooden sluices and monsoon rain to flush saltwater from tidal estuaries for wet-rice farming."
    },
    {
      "category": "records",
      "text": "Spanning nearly 90,000 hectares, Cacheu River Mangroves Natural Park protects one of West Africa's largest continuous mangrove forests, sheltering Atlantic bottlenose dolphins and West African manatees."
    },
    {
      "category": "nature",
      "text": "In southern Guinea-Bissau, Cantanhez National Park protects rare coastal rainforest patches where western chimpanzees survive alongside rural villages thanks to centuries-old sacred forest taboos."
    },
    {
      "category": "nature",
      "text": "Encompassing Guinea-Bissau's largest freshwater lake system, Cufada Lagoons Natural Park is a Ramsar-protected wetland sheltering migratory European waterbirds, West African dwarf crocodiles, and bushbuck."
    },
    {
      "category": "culture",
      "text": "Popularized in the 1970s by bands such as Super Mama Djombo, gumbé is Guinea-Bissau's signature dance music, blending polyrhythmic hand-drum grooves with lively acoustic and electric guitar melodies."
    },
    {
      "category": "culture",
      "text": "Pioneering director Flora Gomes released Mortu Nega in 1988, Guinea-Bissau's first feature-length fiction film, earning international acclaim at the Venice Film Festival."
    },
    {
      "category": "culture",
      "text": "A centerpiece of Bissau-Guinean cuisine is caldo de mancarra, a comforting stew of chicken or fish simmered in savory roasted-peanut sauce with fresh lime and served over local rice."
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
    },
    {
      "category": "geography",
      "text": "Guyana's longest waterway, the Essequibo River, widens to roughly 20 kilometers at its Atlantic estuary, dotted with more than 300 islands including historic Fort Island, a former Dutch colonial capital."
    },
    {
      "category": "history",
      "text": "In 1763, enslaved Africans led by Cuffy launched a months-long uprising in Dutch Berbice against colonial rule; today Cuffy is honored as Guyana's national hero on Republic Day."
    },
    {
      "category": "history",
      "text": "Following slavery's abolition, more than 230,000 indentured laborers arrived in British Guiana from India between 1838 and 1917, deeply shaping Guyana's modern demographics, festivals, and cuisine."
    },
    {
      "category": "culture",
      "text": "Guyana's national dish is pepperpot—a slow-simmered meat stew of Indigenous origin flavored with cassareep, a thick, dark preservative sauce boiled down from bitter cassava root."
    },
    {
      "category": "culture",
      "text": "Every February 23, Guyana celebrates Mashramani—an Indigenous Arawak word meaning 'celebration after hard work'—with steelpan music, calypso contests, and parades marking its 1970 transition to a republic."
    },
    {
      "category": "nature",
      "text": "Guyana's remote Rupununi savannas and forest rivers shelter extraordinary wildlife, including giant river otters, harpy eagles, and the arapaima—one of Earth's largest freshwater fish, exceeding two meters long."
    },
    {
      "category": "science",
      "text": "Collected along Guyana's Berbice River in 1837 and named for Queen Victoria, the giant water lily Victoria amazonica—Guyana's national flower—has ribbed leaves that inspired London's 1851 Crystal Palace."
    },
    {
      "category": "records",
      "text": "Opened in 1892 and consecrated in 1894, Georgetown's St. George's Cathedral—built from native greenheart timber—rises 43.5 meters high, ranking among Earth's tallest free-standing wooden buildings."
    },
    {
      "category": "records",
      "text": "Vast deepwater oil reserves discovered offshore in Guyana's Stabroek Block in 2015 triggered one of the fastest GDP growth surges in modern economic history after production began in late 2019."
    },
    {
      "category": "quirky",
      "text": "The crunchy brown Demerara sugar stocked in coffee shops worldwide takes its name from Guyana's Demerara region, where 18th-century estates first produced the large-grained, molasses-rich cane crystals."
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
    },
    {
      "category": "nature",
      "text": "The Honduran emerald, a glittering turquoise hummingbird confined to a handful of dry interior thorn valleys, is the only bird species found exclusively in Honduras."
    },
    {
      "category": "culture",
      "text": "Honduras's iconic street food, the baleada, wraps a warm, thick handmade flour tortilla around refried red beans, rich local crema, and crumbled cheese, often topped with avocado or eggs."
    },
    {
      "category": "history",
      "text": "Built by Spain between 1759 and 1775 out of coral stone and brick, Omoa's Fortaleza de San Fernando is one of the largest colonial fortresses in Central America."
    },
    {
      "category": "geography",
      "text": "Lake Yojoa, Honduras's largest natural lake, fills an ancient volcanic basin surrounded by cloud forests and marshes that attract more than 400 bird species."
    },
    {
      "category": "science",
      "text": "Founded near Tela in 1926 by botanist Wilson Popenoe to test Asian crops in Central America, Lancetilla Botanical Garden is now one of the largest tropical arboretums in the Americas."
    },
    {
      "category": "quirky",
      "text": "When Hurricane Mitch struck in 1998, it washed away approach roads and rerouted the river in southern Honduras, leaving a brand-new Japanese-built bridge standing intact over dry land."
    },
    {
      "category": "records",
      "text": "Honduras is Central America's largest coffee producer and one of the world's top exporters, cultivating high-altitude Arabica beans across cloud-wrapped mountain slopes nationwide."
    },
    {
      "category": "history",
      "text": "Honduras's currency, the lempira, honors a 16th-century Lenca chief who led an organized indigenous resistance against Spanish conquistadors across the country's rugged western highlands."
    },
    {
      "category": "geography",
      "text": "On its short Pacific coast, Honduras shares the Gulf of Fonseca with El Salvador and Nicaragua, including volcanic El Tigre Island, which long served as the nation's primary Pacific port."
    },
    {
      "category": "science",
      "text": "Discovered in 1994 in Olancho, the Talgua Caves hold a 3,000-year-old pre-Columbian burial chamber where dripping mineral water coated ancient human bones in glittering calcite crystals."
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
    },
    {
      "category": "history",
      "text": "Built in the 1st century CE from Istrian limestone, the Pula Arena is one of the largest surviving Roman amphitheaters and the only one with all four side towers intact."
    },
    {
      "category": "records",
      "text": "Constructed in the 14th and 15th centuries to guard valuable salt pans on the Pelješac Peninsula, the stone Walls of Ston stretch roughly 5.5 kilometers—among Europe's longest surviving fortifications."
    },
    {
      "category": "science",
      "text": "Analyzing a 1909 earthquake near Zagreb, Croatian seismologist Andrija Mohorovičić discovered the boundary between Earth's crust and mantle, now known worldwide as the Mohorovičić discontinuity, or \"Moho.\""
    },
    {
      "category": "science",
      "text": "In his 1615–1616 engineering book Machinae Novae, Šibenik-born polymath Faust Vrančić published Homo Volans, a square framed-sail canopy recognized as the earliest published technical design of a parachute."
    },
    {
      "category": "culture",
      "text": "Originating along Croatia's southern coast, traditional a cappella klapa groups harmonize without instruments on themes of love, wine, and the sea, earning UNESCO Intangible Cultural Heritage recognition."
    },
    {
      "category": "culture",
      "text": "Held every August since 1715 in the town of Sinj, the UNESCO-listed Sinjska Alka sees horsemen gallop at full speed to spear a small iron ring with a three-meter lance."
    },
    {
      "category": "geography",
      "text": "On the island of Brač, the pebble spit of Zlatni Rat stretches nearly half a kilometer into the Adriatic, constantly shifting its pointed tip with changing winds and currents."
    },
    {
      "category": "nature",
      "text": "The damp oak woods of Istria's Motovun Forest are one of Europe's richest habitats for prized white truffles, hunted with trained dogs each autumn along the Mirna River valley."
    },
    {
      "category": "quirky",
      "text": "Zagreb is home to the world's first Museum of Broken Relationships, an acclaimed collection of everyday objects—from wedding dresses to an axe—donated anonymously alongside stories of ended love."
    },
    {
      "category": "quirky",
      "text": "Every day at exactly noon since 1877, the Grič Cannon fires from Zagreb's medieval Lotrščak Tower so loudly that clocks across the city were historically synchronized to its boom."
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
    },
    {
      "category": "culture",
      "text": "Every New Year's Day, Haitians share soup joumou, a spiced squash stew once forbidden to enslaved people that UNESCO inscribed as Intangible Cultural Heritage in 2021."
    },
    {
      "category": "history",
      "text": "In 1816, Haitian President Alexandre Pétion sheltered exiled liberator Simón Bolívar, supplying weapons, ships, and troops on the condition that Bolívar abolish slavery in liberated South American lands."
    },
    {
      "category": "records",
      "text": "At the 1974 FIFA World Cup, Haitian striker Emmanuel Sanon scored against Italy to end goalkeeper Dino Zoff's record 1,142-minute international clean-sheet streak."
    },
    {
      "category": "culture",
      "text": "In the 1950s, saxophonist Nemours Jean-Baptiste pioneered kompa, a buoyant dance music blending meringue rhythms with jazz horns that remains hugely popular across the French Caribbean."
    },
    {
      "category": "geography",
      "text": "Étang Saumâtre, Haiti's largest lake, is a landlocked brackish basin near the Dominican border whose mineral-rich waters shelter American crocodiles and flocks of Caribbean flamingos."
    },
    {
      "category": "nature",
      "text": "Southern Haiti is a leading global source of vetiver essential oil, distilled from deep, soil-anchoring grass roots and prized as a woody base note in luxury perfumes."
    },
    {
      "category": "history",
      "text": "Off Haiti's northern coast, turtle-shaped Tortuga Island served as a major 17th-century stronghold for Caribbean buccaneers, who smoked wild meat over wooden frames called boucans."
    },
    {
      "category": "science",
      "text": "Southern Haiti straddles the Enriquillo–Plantain Garden fault system, a major tectonic boundary between the Caribbean and North American plates that generated destructive earthquakes in 2010 and 2021."
    },
    {
      "category": "quirky",
      "text": "The English word 'zombie' stems from Haitian folklore's 'zonbi,' rooted in Central African Kongo spiritual traditions and popularized globally by 20th-century travel writers and filmmakers."
    },
    {
      "category": "nature",
      "text": "The endangered black-capped petrel—locally called the diablotin—nests in high misty cliff burrows in Haiti's Massif de la Selle, returning from open-ocean foraging only under cover of darkness."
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
    },
    {
      "category": "science",
      "text": "In 1847, Hungarian physician Ignaz Semmelweis discovered that handwashing with chlorinated lime drastically cut fatal childbed fever in Vienna's maternity wards, pioneering antiseptic medicine decades before germ theory took hold."
    },
    {
      "category": "science",
      "text": "Hungarian-born biochemist Katalin Karikó shared the 2023 Nobel Prize in Physiology or Medicine for nucleoside modifications that enabled safe, effective mRNA vaccines against COVID-19."
    },
    {
      "category": "nature",
      "text": "Hortobágy National Park in eastern Hungary preserves Europe's largest continuous natural alkaline grassland—the Puszta—where traditional csikós horsemen tend horses alongside gulyás herding long-horned Hungarian Grey cattle."
    },
    {
      "category": "geography",
      "text": "The Caves of Aggtelek Karst along Hungary's northern border with Slovakia include the 25-kilometer Baradla–Domica cave system, adorned with colossal limestone stalactites and subterranean streams."
    },
    {
      "category": "history",
      "text": "Completed in 1904 along the Danube, Hungary's Gothic Revival Parliament Building contains nearly 40 kilograms of gold leaf and houses the medieval Holy Crown of Hungary with its famously tilted cross."
    },
    {
      "category": "records",
      "text": "In 1946, Hungary suffered the worst hyperinflation ever recorded in history, with prices doubling roughly every 15 hours and the central bank issuing a 100-quintillion pengő banknote before introducing the forint."
    },
    {
      "category": "culture",
      "text": "Each winter in February or early March, the southern town of Mohács hosts Busójárás—a UNESCO-listed six-day carnival before Lent where participants parade in carved wooden masks and sheepskin cloaks to frighten away winter."
    },
    {
      "category": "culture",
      "text": "Composers Béla Bartók and Zoltán Kodály traveled rural villages with early wax-cylinder phonographs to record thousands of Hungarian folk melodies, revolutionizing both ethnomusicology and 20th-century classical music."
    },
    {
      "category": "quirky",
      "text": "Hungary maintains an official state-approved list of several thousand given names; parents wishing to register a new name must petition for government approval, a role shifted from linguists to the culture minister in 2025."
    },
    {
      "category": "history",
      "text": "During the 1456 Ottoman siege of Belgrade defended by Hungarian commander János Hunyadi, Pope Callixtus III ordered church bells rung at noon to pray for victory—a daily tradition still echoed worldwide."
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
    },
    {
      "category": "history",
      "text": "Under the 1667 Treaty of Breda, England ceded tiny nutmeg-rich Run Island in Indonesia's Banda archipelago to the Dutch while securing control of New Amsterdam—modern-day Manhattan."
    },
    {
      "category": "history",
      "text": "Limestone caves in Sulawesi preserve some of the world's oldest known figurative art, including a narrative painting of human-like figures and a wild pig dated to over 51,000 years ago."
    },
    {
      "category": "science",
      "text": "In 2003, excavations on Flores island revealed fossils of Homo floresiensis, an extinct, meter-tall human species nicknamed 'the Hobbit' that lived until roughly 50,000 years ago."
    },
    {
      "category": "geography",
      "text": "Rising to 4,884 meters in Papua, Puncak Jaya (Carstensz Pyramid) is the highest mountain on any island on Earth and still holds vanishing remnants of equatorial glaciers."
    },
    {
      "category": "nature",
      "text": "Located in Indonesia's Southwest Papua province at the heart of the Coral Triangle, the Raja Ampat archipelago shelters the richest documented reef biodiversity on Earth, with roughly three-quarters of all known coral species."
    },
    {
      "category": "nature",
      "text": "Identified as a distinct species only in 2017, northern Sumatra's critically endangered Tapanuli orangutan is the rarest great ape on Earth, numbering fewer than 800 wild individuals."
    },
    {
      "category": "records",
      "text": "West Sumatra's Minangkabau people form the world's largest matrilineal society, tracing clan lineage through mothers and passing ancestral curved-roof homes and farmland down to daughters."
    },
    {
      "category": "culture",
      "text": "Traditional Javanese and Balinese gamelan orchestras weave intricate bronze gong and metallophone melodies, often accompanying all-night wayang kulit shadow-puppet epics."
    },
    {
      "category": "culture",
      "text": "Dating back to the 9th century, Bali's cooperative subak irrigation network coordinates terraced rice paddies through water temples that synchronize flooding to nourish crops and control pests."
    },
    {
      "category": "quirky",
      "text": "Indonesia's prized kopi luwak coffee is crafted from ripe coffee cherries eaten and passed by Asian palm civets, whose digestive enzymes subtly alter the beans before cleaning and roasting."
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
    },
    {
      "category": "history",
      "text": "Triggered by potato blight from 1845 to 1852, the Great Famine killed roughly one million people and sparked mass emigration—leaving the island's population still below its 1841 peak."
    },
    {
      "category": "culture",
      "text": "Played with curved ash-wood sticks called hurleys and a stitched leather sliotar, Ireland's ancient sport of hurling is UNESCO-recognized and ranks among the world's fastest field games."
    },
    {
      "category": "science",
      "text": "In 1843, Irish mathematician William Rowan Hamilton carved his formula for quaternions into Dublin's Broom Bridge—algebraic numbers now essential to 3D graphics and spacecraft orientation."
    },
    {
      "category": "science",
      "text": "County Clare-born inventor John Philip Holland built the first submarine formally commissioned by the U.S. Navy in 1900, pioneering the dual internal-combustion and electric-motor design used for decades."
    },
    {
      "category": "geography",
      "text": "Stretching roughly 360 kilometers across the island, the River Shannon is the longest river in Ireland and Great Britain combined, widening into broad loughs before reaching the Atlantic near Limerick."
    },
    {
      "category": "nature",
      "text": "Off County Kerry, the jagged Skellig Islands pair a 6th-century cliffside stone monastery on Skellig Michael with one of the world's largest northern gannet colonies on neighboring Little Skellig."
    },
    {
      "category": "culture",
      "text": "Designed by Irish-born architect James Hoban of County Kilkenny, the White House in Washington, D.C. drew inspiration from Georgian mansions in Ireland—most notably Dublin's Leinster House."
    },
    {
      "category": "history",
      "text": "In 1858, the first transatlantic telegraph cable linked Ireland's Valentia Island to Newfoundland, briefly cutting Europe-to-North America message times from over a week to hours before failing three weeks later."
    },
    {
      "category": "records",
      "text": "In 2002, Ireland became the first country in the world to introduce a nationwide point-of-sale consumer levy on single-use plastic shopping bags, cutting plastic bag consumption by roughly 90 percent within months."
    },
    {
      "category": "quirky",
      "text": "Opened in Dublin in 1707 as Ireland's oldest public library, Marsh's Library still preserves three original wire-and-oak reading \"cages\" where scholars were once locked inside to prevent the theft of rare books."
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
    },
    {
      "category": "history",
      "text": "Beneath the Ottoman-era walls of Acre, archaeologists excavated intact 12th- and 13th-century Crusader halls built by the Knights Hospitaller; the coastal fortress later halted Napoleon's 1799 Middle Eastern campaign."
    },
    {
      "category": "history",
      "text": "Deep in the Arava Valley, Timna Park preserves ancient copper-mining shafts and smelting camps dating back roughly 6,000 years, making it one of the world's oldest known copper mines."
    },
    {
      "category": "culture",
      "text": "Krav Maga, the pragmatic self-defense system now taught to militaries and civilians worldwide, was developed in Israel in the late 1940s and 1950s by wrestler and boxer Imi Lichtenfeld."
    },
    {
      "category": "culture",
      "text": "Cascading down Mount Carmel's northern slope in Haifa, nineteen symmetrical terraces of the UNESCO-listed Bahá'í Gardens frame the golden-domed Shrine of the Báb at the heart of the Bahá'í World Centre."
    },
    {
      "category": "records",
      "text": "Known in Hebrew as Lake Kinneret—after an ancient Bronze Age city on its shore, though often poetically linked to a harp's shape—the Sea of Galilee sits roughly 210 meters below sea level, Earth's lowest freshwater lake."
    },
    {
      "category": "science",
      "text": "Israeli engineers led by Gavriel Iddan pioneered the PillCam—cleared for clinical use in 2001—a swallowable camera capsule that photographs the digestive tract without invasive surgery."
    },
    {
      "category": "nature",
      "text": "Coral reefs in the Gulf of Eilat have evolved extraordinary heat tolerance, surviving ocean temperatures several degrees above normal and offering marine biologists a rare refuge against coral bleaching."
    },
    {
      "category": "geography",
      "text": "At Israel's northwestern tip, Mediterranean waves have sculpted the white chalk cliffs of Rosh HaNikra into turquoise sea grottoes reached by a short cable car descending a steep 60-degree incline."
    },
    {
      "category": "quirky",
      "text": "Under a municipal rule first enacted in 1918, every new building in Jerusalem must be faced with pale local limestone known as Jerusalem stone, giving the city its uniform golden glow."
    },
    {
      "category": "quirky",
      "text": "Stretching over 1,000 kilometers from Kibbutz Dan to Eilat, the Israel National Trail is supported by hundreds of volunteer 'Trail Angels' who offer passing hikers free beds, water, and meals."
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
    },
    {
      "category": "history",
      "text": "Flourishing from the 5th to the 12th century in Bihar, the ancient Buddhist monastic university of Nalanda drew thousands of scholars from across Asia to study astronomy, medicine, and philosophy."
    },
    {
      "category": "history",
      "text": "Over 4,000 years ago, Indus Valley cities in western India like Dholavira and Lothal already featured grid-planned streets, sophisticated rainwater reservoirs, and covered brick drainage systems."
    },
    {
      "category": "nature",
      "text": "Gujarat's Saurashtra region—anchored by Gir Forest National Park and a newly established second stronghold in Barda Wildlife Sanctuary—is the only wild home left on Earth for the rebounding Asiatic lion."
    },
    {
      "category": "geography",
      "text": "Maharashtra's Lonar Lake fills a rare saline-alkaline impact crater blasted into volcanic Deccan basalt by a hypervelocity meteorite strike during the Pleistocene, dated by modern argon-argon studies to roughly 570,000 years ago."
    },
    {
      "category": "science",
      "text": "In 1930, physicist C. V. Raman became the first Asian to win a science Nobel Prize for discovering how light changes wavelength when scattered by molecules—the Raman effect."
    },
    {
      "category": "science",
      "text": "Jaipur's 18th-century Jantar Mantar astronomical observatory houses the 27-meter-high Samrat Yantra, the world's largest stone sundial, capable of telling local solar time within a few seconds."
    },
    {
      "category": "records",
      "text": "Towering 359 meters above a Himalayan gorge—higher than the Eiffel Tower—India's Chenab Rail Bridge stands as the highest railway bridge in the world."
    },
    {
      "category": "culture",
      "text": "Centuries-old subterranean stepwells like Rajasthan's Chand Baori descend thousands of symmetrical stone steps to harvest monsoon water and offer cool, shaded gathering spaces in arid heat."
    },
    {
      "category": "quirky",
      "text": "Using a color-coded symbol system with remarkably few errors, Mumbai's dabbawalas have long relayed tens of thousands—and at their peak roughly 200,000—home-cooked lunches in metal tiffin tins across trains and streets each workday."
    },
    {
      "category": "quirky",
      "text": "Under India's rule placing a polling booth within two kilometers of every citizen, election crews regularly trek into remote jungles and Himalayan peaks to staff stations for a single voter."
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
    },
    {
      "category": "history",
      "text": "Rising atop an ancient mound in northern Iraq, the fortified Citadel of Erbil is one of Earth's oldest continuously inhabited urban sites, with settlement layers spanning at least 6,000 years."
    },
    {
      "category": "history",
      "text": "Founded in 762 CE by Abbasid Caliph al-Mansur, medieval Baghdad was engineered as a perfectly circular walled 'Round City' with four symmetrical gates radiating from its central palace."
    },
    {
      "category": "records",
      "text": "Built during the Sasanian era near modern Baghdad, Taq Kasra (the Arch of Ctesiphon) stands as the world's largest single-span vault of unreinforced brickwork, rising roughly 37 meters high."
    },
    {
      "category": "science",
      "text": "Born in Basra around 965 CE, polymath Ibn al-Haytham revolutionized the science of optics and championed controlled experimentation, laying vital foundations for the modern scientific method."
    },
    {
      "category": "science",
      "text": "Excavations in northern Iraq's Shanidar Cave unearthed Neanderthal remains—including an elderly man with severe healed injuries—providing landmark evidence that Neanderthals cared for injured group members."
    },
    {
      "category": "geography",
      "text": "Despite stretching across vast deserts and snow-dusted Zagros peaks exceeding 3,600 meters in the north, Iraq has a coastline of only about 58 kilometers along the Persian Gulf."
    },
    {
      "category": "nature",
      "text": "Near Kirkuk, a natural gas seep called Baba Gurgur—the 'Eternal Fire'—has burned continuously for millennia, matching ancient accounts such as Plutarch's description of perpetual flames in northern Mesopotamia."
    },
    {
      "category": "culture",
      "text": "Considered Iraq's national dish, masgouf butterflies fresh river carp and slow-roasts it upright on stakes around an open wood fire, brushed with tangy tamarind, olive oil, and spices."
    },
    {
      "category": "culture",
      "text": "Born in Baghdad in 1950, visionary Iraqi-British architect Zaha Hadid became the first woman to win the Pritzker Architecture Prize in 2004, famed for sweeping, futuristic curves."
    },
    {
      "category": "quirky",
      "text": "Along Baghdad's historic Mutanabbi Street book market, vendors traditionally leave stacks of books outdoors overnight under the local proverb that 'a reader does not steal, and a thief does not read.'"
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
    },
    {
      "category": "history",
      "text": "Founded around 518 BCE by Darius the Great, the ceremonial Achaemenid capital of Persepolis greeted imperial envoys with monumental stone staircases carved with tribute processions."
    },
    {
      "category": "history",
      "text": "Mounted couriers along ancient Persia's 2,700-kilometer Royal Road inspired Greek historian Herodotus's praise of tireless messengers—lines later adapted as the unofficial motto of the US Postal Service."
    },
    {
      "category": "records",
      "text": "Iran grows roughly 85 to 90 percent of the world's saffron, hand-harvested each autumn from the delicate crimson stigmas of purple crocus blossoms across Khorasan's dry highlands."
    },
    {
      "category": "science",
      "text": "Tehran-born mathematician Maryam Mirzakhani became the first woman in history to win the Fields Medal in 2014, honored for groundbreaking work on curved surfaces and dynamical systems."
    },
    {
      "category": "science",
      "text": "Vertical-axis windmills called asbad emerged in eastern Persia by the 9th century—among the earliest documented windmills in history—and centuries-old mud-brick examples still turn in the town of Nashtifan."
    },
    {
      "category": "geography",
      "text": "Hormuz Island in the Persian Gulf is a vibrant geological salt dome striped with crimson iron-oxide hills—including a mineral-rich red soil locals actually use as a savory spice."
    },
    {
      "category": "nature",
      "text": "Presumed extinct by the 1940s, the rare Persian fallow deer was rediscovered in southwestern Iran's riverine woodlands in the 1950s and steadily brought back through conservation breeding."
    },
    {
      "category": "culture",
      "text": "Inside sunken octagonal arenas called zurkhaneh ('houses of strength'), Iranian athletes swing heavy wooden clubs in rhythm to drums and chanted verses from the epic Shahnameh."
    },
    {
      "category": "culture",
      "text": "Despite tight domestic censorship, Iran built a globally celebrated art-house film tradition, earning Cannes's Palme d'Or for Abbas Kiarostami and two Academy Awards for director Asghar Farhadi."
    },
    {
      "category": "quirky",
      "text": "The English word 'paradise' traces back to the ancient Iranian root seen in Avestan 'pairidaēza' and Old Persian 'paridaida,' meaning a walled garden—a tradition still preserved in sites like Kashan's Fin Garden."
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
    },
    {
      "category": "quirky",
      "text": "Iceland is the only NATO member country with no standing military, relying instead on its Coast Guard and bilateral defense agreements for national security."
    },
    {
      "category": "culture",
      "text": "Written mostly in the 13th and 14th centuries, the Icelandic Sagas chronicle Viking-age voyages and feuds in Old Norse so close to modern Icelandic that locals can still read them today."
    },
    {
      "category": "records",
      "text": "In 1980, Vigdís Finnbogadóttir was elected President of Iceland, becoming the world's first democratically elected female head of state and serving four consecutive terms until 1996."
    },
    {
      "category": "nature",
      "text": "Every spring and summer, more than half of the world's Atlantic puffin population—millions of colorful seabirds—nests in burrows along Iceland's dramatic sea cliffs and offshore islets like the Westman Islands."
    },
    {
      "category": "geography",
      "text": "The English word \"geyser\" derives directly from Geysir, a boiling geothermal hot spring in southwestern Iceland whose eruptions were documented as early as the 13th century."
    },
    {
      "category": "history",
      "text": "Between 1958 and 1976, Iceland and the United Kingdom clashed in the \"Cod Wars\"—tense North Atlantic fishing standoffs that helped establish modern 200-nautical-mile exclusive economic zones."
    },
    {
      "category": "science",
      "text": "In 1965 and 1967, NASA sent Apollo astronauts—including Neil Armstrong—to train in Iceland's barren basalt highlands around Askja, whose craters and lava fields closely mimicked the lunar surface."
    },
    {
      "category": "geography",
      "text": "Dettifoss in northeastern Iceland is one of Europe's most powerful waterfalls by flow volume, thundering 44 meters into Jökulsárgljúfur canyon with sediment-darkened glacial meltwater."
    },
    {
      "category": "culture",
      "text": "Designed by Guðjón Samúelsson and completed in 1986, Reykjavík's towering concrete church Hallgrímskirkja takes its stepped silhouette from the hexagonal basalt lava columns formed across Iceland's volcanic landscapes."
    },
    {
      "category": "science",
      "text": "Iceland's Carbfix project pioneered a carbon-capture technique that pumps dissolved carbon dioxide into deep basalt rock, mineralizing the gas into solid carbonate stone within about two years."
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
    },
    {
      "category": "history",
      "text": "Completed around 125 CE in Rome, the Pantheon still boasts the world's largest unreinforced solid concrete dome, featuring a 9-meter open oculus at its crown that lets in sunlight and rain."
    },
    {
      "category": "science",
      "text": "Italian inventor Guglielmo Marconi pioneered long-distance radio telegraphy, sending the first wireless signal across the Atlantic Ocean in December 1901 and sharing the 1909 Nobel Prize in Physics."
    },
    {
      "category": "science",
      "text": "Barred from universities by 1938 racial laws, Turin-born neurobiologist Rita Levi-Montalcini set up a secret bedroom laboratory—sparking research that earned her the 1986 Nobel Prize for nerve growth factor."
    },
    {
      "category": "culture",
      "text": "Venetian glassmakers were relocated to the island of Murano in 1291 both to reduce fire hazards in wooden Venice and to guard their prized glassblowing secrets from foreign rivals."
    },
    {
      "category": "culture",
      "text": "In the late 13th century, northern Italian glassworkers invented wearable eyeglasses—estimated around 1286 and first documented in early 1300s Venetian records and a 1306 Florentine sermon—before spreading spectacles across Europe."
    },
    {
      "category": "nature",
      "text": "Towering across northeastern Italy, the jagged pale peaks of the Dolomites are formed from ancient fossilized coral reefs that grew in a tropical sea roughly 250 million years ago."
    },
    {
      "category": "geography",
      "text": "Italy's longest river, the 652-kilometer Po, flows eastward from the Cottian Alps across the fertile Po Valley before fanning into a vast Adriatic delta that has extended kilometers seaward since antiquity."
    },
    {
      "category": "records",
      "text": "Founded in Siena in 1472 to offer low-interest loans to local citizens, Banca Monte dei Paschi di Siena is widely recognized as the world's oldest surviving bank still in operation."
    },
    {
      "category": "history",
      "text": "Across Sardinia stand more than 7,000 Bronze Age stone towers called nuraghi, built without mortar between roughly 1900 and 730 BCE by the enigmatic Nuragic civilization."
    },
    {
      "category": "quirky",
      "text": "The soft clay soil that caused the Leaning Tower of Pisa to tilt has paradoxically protected it from collapsing during at least four strong earthquakes since 1280 by dampening seismic vibrations."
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
    },
    {
      "category": "history",
      "text": "Opened in November 1845 between Kingston and Angels, Jamaica's railway was the first in the British Caribbean and one of the earliest steam rail lines anywhere in the Americas."
    },
    {
      "category": "culture",
      "text": "Jamaica's signature jerk cuisine coats meat in native allspice and fiery Scotch bonnet peppers before slow-smoking it over aromatic green pimento wood, a technique rooted in indigenous Taíno traditions."
    },
    {
      "category": "records",
      "text": "Endemic to Jamaica's forested highlands, the endangered Homerus swallowtail is the largest butterfly in the Western Hemisphere, boasting striking black-and-yellow wings spanning up to 15 centimeters."
    },
    {
      "category": "culture",
      "text": "Author Ian Fleming wrote all his James Bond books at his clifftop villa GoldenEye on Jamaica's north coast, borrowing the spy's name from the ornithologist who wrote Birds of the West Indies."
    },
    {
      "category": "geography",
      "text": "Near Ocho Rios, Dunn's River Falls tumbles roughly 55 meters down naturally terraced travertine steps directly into the Caribbean Sea, constantly regenerating its limestone ledges from mineral-rich spring water."
    },
    {
      "category": "science",
      "text": "Weathered from ancient limestone plateaus, Jamaica's rust-red bauxite deposits turned the island into the world's top supplier of aluminum ore during the mid-20th century."
    },
    {
      "category": "records",
      "text": "Erected across the Rio Cobre in Spanish Town in 1801 from British-forged arches, Jamaica's Iron Bridge is the oldest surviving cast-iron bridge in the Western Hemisphere."
    },
    {
      "category": "geography",
      "text": "The name Jamaica comes from the indigenous Taíno word Xaymaca, meaning 'land of wood and water,' a nod to the island's lush forests and more than 120 rivers."
    },
    {
      "category": "nature",
      "text": "Presumed extinct for nearly fifty years, the endemic Jamaican rock iguana was dramatically rediscovered in 1990 when a local hunter's dog tracked down a live specimen in the dry Hellshire Hills."
    },
    {
      "category": "quirky",
      "text": "Bamboo rafts on Jamaica's Rio Grande originally carried heavy banana harvests to coastal ports until Hollywood star Errol Flynn popularized floating down the river for leisure in the 1950s."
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
    },
    {
      "category": "history",
      "text": "Built in the early 8th century, the UNESCO-listed Umayyad desert bathhouse of Qusayr 'Amra preserves rare early Islamic frescoes, including a painted dome depicting northern constellations and zodiac signs."
    },
    {
      "category": "geography",
      "text": "Across Jordan's volcanic Black Desert, aerial surveys have mapped hundreds of prehistoric 'desert kites'—stone-walled funnel traps up to several kilometers long used to herd wild gazelles millennia ago."
    },
    {
      "category": "nature",
      "text": "Jordan's national flower, the velvety black iris (Iris nigricans), is endemic to the country and blooms briefly each spring in dramatic dark purple-black petals across rocky hills and steppe."
    },
    {
      "category": "nature",
      "text": "Spanning elevations from rugged highlands down to arid valleys, Dana Biosphere Reserve encompasses four distinct biogeographical zones and shelters over 800 plant species alongside rare Syrian serins and sand cats."
    },
    {
      "category": "culture",
      "text": "In traditional Jordanian coffee etiquette, gently shaking your small finjan cup from side to side signals you are finished; handing it back silently invites your host to keep pouring cardamom-spiced coffee."
    },
    {
      "category": "culture",
      "text": "Inscribed by UNESCO in 2021, the hillside town of As-Salt is celebrated for its honey-colored limestone mansions and a centuries-old tradition of shared hospitality between Muslim and Christian neighbors."
    },
    {
      "category": "science",
      "text": "In northeastern Jordan's basalt desert, the Bronze Age settlement of Jawa built a stone-and-earth gravity dam around 3000 BCE, making it one of the world's oldest known engineered dams."
    },
    {
      "category": "records",
      "text": "At the Natufian site of Shubayqa 1 in northeastern Jordan, archaeologists uncovered charred flatbread crumbs roughly 14,400 years old—the oldest known evidence of bread-making, predating settled agriculture by millennia."
    },
    {
      "category": "quirky",
      "text": "A seven-pointed white star on Jordan's flag represents the seven verses of the Quran's opening chapter, Al-Fatiha, visually distinguishing the banner from the otherwise nearly identical Palestinian flag."
    },
    {
      "category": "quirky",
      "text": "Long before Pennsylvania's city existed, Jordan's capital Amman was known in antiquity as Philadelphia—named for Egyptian ruler Ptolemy II Philadelphus—and still hosts concerts in its downtown 2nd-century Roman theater."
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
    },
    {
      "category": "records",
      "text": "Built in the late 7th and early 8th centuries in Nara Prefecture, the pagoda and main hall of Hōryū-ji Temple are recognized as the world's oldest surviving wooden structures."
    },
    {
      "category": "records",
      "text": "Completed in 2012 at 634 meters tall, Tokyo Skytree is the world's tallest tower, engineered with a hollow central concrete pillar inspired by traditional five-story pagodas to dampen earthquake sway."
    },
    {
      "category": "science",
      "text": "Three Japanese-born physicists—Isamu Akasaki, Hiroshi Amano, and Shuji Nakamura—won the 2014 Nobel Prize in Physics for inventing efficient blue LEDs in Japan, unlocking modern energy-saving white LED lighting worldwide."
    },
    {
      "category": "history",
      "text": "During over two centuries of Tokugawa isolation from the 1630s to 1853, the tiny fan-shaped artificial island of Dejima in Nagasaki served as Japan's sole trading outpost with European merchants."
    },
    {
      "category": "culture",
      "text": "Rooted in Shinto ritual, professional sumo wrestlers toss handfuls of salt into the clay ring to purify it before bouts and stomp their feet to drive away evil spirits."
    },
    {
      "category": "culture",
      "text": "Edo-period ukiyo-e woodblock prints—including Katsushika Hokusai's The Great Wave off Kanagawa—sparked a 19th-century European craze called Japonisme that deeply influenced Vincent van Gogh and Claude Monet."
    },
    {
      "category": "geography",
      "text": "Along the Sea of Japan coast, the Tottori Sand Dunes stretch roughly 16 kilometers with wind-sculpted ridges reaching 50 meters high, shaped over millennia by sediment from the Sendai River."
    },
    {
      "category": "nature",
      "text": "Subtropical Yakushima Island off southern Kyushu is so drenched by Pacific storms that locals joke it rains 35 days a month, nourishing ancient yakusugi cedars over 2,000 years old."
    },
    {
      "category": "quirky",
      "text": "Farmers in Zentsuji, Kagawa Prefecture, grow cube-shaped watermelons inside transparent square boxes—originally designed to fit neatly in small refrigerators, though today they are prized mostly as ornamental gifts."
    },
    {
      "category": "quirky",
      "text": "Japan's hyper-realistic restaurant display dishes, called sampuru, grew into a specialized craft in the 1920s and 1930s, with the mountain town of Gujō Hachiman still producing much of the country's supply."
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
    },
    {
      "category": "history",
      "text": "Built by Portugal in 1593 overlooking Mombasa's harbor, coral-stone Fort Jesus is a UNESCO-listed fortress shaped from above like a human figure that changed hands nine times over centuries."
    },
    {
      "category": "history",
      "text": "Constructed between 1896 and 1901 from Mombasa to Lake Victoria, the railway dubbed the \"Lunatic Express\" sparked Nairobi's founding and became infamous for two maneless lions that stalked workers at Tsavo."
    },
    {
      "category": "history",
      "text": "Enveloped by coastal Arabuko-Sokoke Forest, the UNESCO-listed ruins of Gedi preserve a 12th-to-17th-century Swahili stone town complete with palaces, mosques, and water drains before its mysterious abandonment."
    },
    {
      "category": "science",
      "text": "Off Kenya's coast near Malindi sits Italy's Luigi Broglio Space Centre, whose San Marco ocean platform launched NASA's Uhuru satellite in 1970—the world's first dedicated X-ray astronomy spacecraft."
    },
    {
      "category": "records",
      "text": "Kenya is the world's largest exporter of black tea, whose highland plantations around Kericho and the Nandi Hills thrive in rich volcanic soils and steady equatorial afternoon rains."
    },
    {
      "category": "nature",
      "text": "Kenya's alkaline Rift Valley soda lakes—especially Lakes Bogoria and Nakuru—periodically turn vivid pink when hundreds of thousands of lesser flamingos gather to filter-feed on microscopic cyanobacteria."
    },
    {
      "category": "nature",
      "text": "Kenya's Ol Pejeta Conservancy is home to Najin and Fatu, the world's last two surviving northern white rhinoceroses, guarded round-the-clock as scientists pursue IVF rescue efforts."
    },
    {
      "category": "geography",
      "text": "Winding roughly 1,000 kilometers from Kenya's central highlands to the Indian Ocean, the Tana is the country's longest river, supporting endangered Tana River red colobus monkeys in its riverside forests."
    },
    {
      "category": "culture",
      "text": "Acclaimed Kenyan novelist Ngũgĩ wa Thiong'o reshaped world literature by famously abandoning English in the late 1970s to write his fiction and plays primarily in his native Gikuyu language."
    },
    {
      "category": "quirky",
      "text": "Kenya's iconic privately owned matatu minibuses double as rolling street-art galleries, decked out with airbrushed pop-culture murals, neon LEDs, and booming sound systems across Nairobi."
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
    },
    {
      "category": "history",
      "text": "Standing amid open fields in the Chüy Valley, the 11th-century Burana Tower is the surviving minaret of the vanished Karakhanid Silk Road capital of Balasagun, shortened to 25 meters by a medieval earthquake."
    },
    {
      "category": "history",
      "text": "Hidden at over 3,000 meters in the Fergana Range, Saimaluu-Tash preserves tens of thousands of Bronze and Iron Age rock carvings—reachable on foot for only a brief summer window when snow melts."
    },
    {
      "category": "culture",
      "text": "Traditional Kyrgyz shyrdak carpets are crafted by cutting dyed sheep-wool felt into interlocking positive-and-negative patterns so no scrap goes to waste, creating durable rugs that insulate mountain yurts for decades."
    },
    {
      "category": "culture",
      "text": "Kyrgyz author Chingiz Aitmatov—whose novella Jamilia was hailed by Louis Aragon as the world's most beautiful love story—saw his works translated into over 150 languages, shaping modern Central Asian literature."
    },
    {
      "category": "geography",
      "text": "Rising abruptly from the center of Osh, five-peaked Sulaiman-Too is a limestone mountain covered in ancient petroglyphs and shrines that became Kyrgyzstan's first UNESCO World Heritage site in 2009."
    },
    {
      "category": "records",
      "text": "Soaring to 7,439 meters on the Kyrgyz–Chinese border, Jengish Chokusu—also called Victory Peak—is the highest peak in the Tian Shan range, sitting just south of Khan Tengri, Earth's northernmost 7,000-meter mountain."
    },
    {
      "category": "nature",
      "text": "Kyrgyzstan's high-altitude pastures are home to Marco Polo sheep, a giant wild argali subspecies famous for massive spiraling horns that can measure more than 1.5 meters along the curve."
    },
    {
      "category": "science",
      "text": "Towering 215 meters across a steep Naryn River gorge, the Toktogul Dam forms Kyrgyzstan's largest reservoir, supplying most of the nation's hydropower while regulating vital irrigation flows downstream across Central Asia."
    },
    {
      "category": "quirky",
      "text": "Built in 1910 in the lakeside town of Karakol, the colorful wooden Dungan Mosque was crafted by Chinese Muslim artisans in the sweeping style of a pagoda without using a single metal nail."
    },
    {
      "category": "quirky",
      "text": "Shaped like snow-capped peaks, the tall white felt ak-kalpak hat is a prized emblem of Kyrgyz identity, honored with an annual National Ak-Kalpak Day every March 5 and UNESCO heritage status."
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
    },
    {
      "category": "history",
      "text": "Built in the 7th century as the capital of the pre-Angkorian Chenla Kingdom, Sambor Prei Kuk preserves over a hundred brick temples—including ten rare octagonal towers—dramatically entwined with giant strangler figs."
    },
    {
      "category": "history",
      "text": "In the 1950s and 1960s, Paris-trained architect Vann Molyvann pioneered 'New Khmer Architecture,' blending Corbusian modernism with Khmer traditions in Phnom Penh landmarks like the naturally ventilated National Olympic Stadium."
    },
    {
      "category": "culture",
      "text": "During the 1960s and early 1970s, Phnom Penh birthed a celebrated psychedelic and surf-rock golden age, blending Western electric guitars with Khmer vocals through stars like Sinn Sisamouth and Ros Serey Sothea."
    },
    {
      "category": "culture",
      "text": "Cambodia's traditional Sbek Thom shadow theater animates intricate two-meter-tall leather puppets carved from single cowhides behind firelit screens, an art recognized by UNESCO as Intangible Cultural Heritage."
    },
    {
      "category": "nature",
      "text": "Southwestern Cambodia's Cardamom Mountains protect one of mainland Southeast Asia's last vast rainforest tracts and serve as a vital sanctuary helping critically endangered Siamese crocodiles rebound in the wild."
    },
    {
      "category": "geography",
      "text": "Cambodia's heartland forms a broad, saucer-shaped alluvial plain ringed by the Cardamom Mountains to the southwest and the sheer sandstone Dângrêk escarpment along its northern frontier."
    },
    {
      "category": "science",
      "text": "Trained African giant pouched rats help clear legacy landmines across Cambodia by sniffing out TNT explosives while remaining far too lightweight to detonate the buried devices."
    },
    {
      "category": "records",
      "text": "In June 2022, researchers in Cambodia's Stung Treng province documented and released a 300-kilogram giant freshwater stingray, setting the record as the largest freshwater fish ever reliably recorded."
    },
    {
      "category": "quirky",
      "text": "In Battambang province, locals famously devised the 'norry,' a motorized bamboo-slat flatbed railcart light enough for crews to lift right off the tracks whenever two carts meet head-on."
    },
    {
      "category": "quirky",
      "text": "Cambodia's longtime monarch and independence leader, Norodom Sihanouk, was also a prolific filmmaker and jazz musician who wrote, directed, and often starred in dozens of feature films."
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
    },
    {
      "category": "geography",
      "text": "Unlike Kiribati's typical saltwater-lagoon atolls, lush Teraina Island encloses a rare freshwater lake ringed by peat bogs—the only natural freshwater lake in the entire country."
    },
    {
      "category": "quirky",
      "text": "After heavy 20th-century phosphate mining prompted Britain to relocate most Banabans to Fiji's Rabi Island in 1945, Kiribati's 1979 constitution reserved a parliamentary seat for a representative chosen from Fiji."
    },
    {
      "category": "history",
      "text": "Between 1957 and 1962, Britain and the United States carried out dozens of atmospheric nuclear tests—including Britain's first hydrogen bomb—near remote Kiritimati and Malden islands."
    },
    {
      "category": "history",
      "text": "Scottish novelist Robert Louis Stevenson visited Kiribati's Gilbert Islands in 1889, spending six weeks on Abemama as a guest of ruler Tem Binoka and chronicling island life in \"In the South Seas.\""
    },
    {
      "category": "nature",
      "text": "Known locally as the bokikokiko, the endangered Kiritimati reed warbler is Kiribati's only endemic land bird, surviving solely on the Northern Line Islands of Kiritimati and Teraina."
    },
    {
      "category": "nature",
      "text": "Kiribati's outer atolls shelter giant coconut crabs—the largest land-dwelling arthropods on Earth—capable of spanning nearly a meter across and splitting fallen coconuts with their powerful claws."
    },
    {
      "category": "culture",
      "text": "Historic I-Kiribati warriors wore full-body armor woven tightly from coconut-husk fiber, topped with spiky dried pufferfish helmets and paired with wooden weapons edged in shark teeth."
    },
    {
      "category": "culture",
      "text": "Traditional I-Kiribati dance highlights crisp, sudden head turns and outstretched arm poses modeled on the soaring frigatebird—the golden seabird depicted flying across the national flag."
    },
    {
      "category": "science",
      "text": "Lacking rivers or streams, Kiribati's sandy coral atolls trap drinking water in thin underground rainwater \"lenses\" that float naturally atop denser saltwater beneath the surface."
    },
    {
      "category": "records",
      "text": "At the 2014 Commonwealth Games in Glasgow, weightlifter David Katoatau won Kiribati's first-ever medal—gold in the 105-kilogram class—before earning global fame for his joyful Olympic dances."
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
    },
    {
      "category": "geography",
      "text": "Because Grande Comore's young volcanic basalt is extremely porous, rainwater vanishes rapidly underground, leaving the archipelago's largest island without permanent rivers and reliant on rainwater cisterns."
    },
    {
      "category": "geography",
      "text": "On Grande Comore's northern tip, the volcanic crater of Lac Salé holds saline water linked underground to the Indian Ocean, causing the tranquil lake to rise and fall subtly with the tides."
    },
    {
      "category": "nature",
      "text": "Mohéli National Park safeguards rich Indian Ocean coral reefs, rare dugongs, and Itsamia's dark volcanic sands—one of the western Indian Ocean's premier nesting beaches for endangered green sea turtles."
    },
    {
      "category": "science",
      "text": "In a textbook case of island evolution, each of the three Comorian islands has its own endemic scops owl, including the Anjouan scops owl, rediscovered in 1992 after a century presumed extinct."
    },
    {
      "category": "history",
      "text": "Perched on a black-lava promontory above Moroni's old harbor, the whitewashed Old Friday Mosque was originally built in 1427 from carved coral stone, showcasing centuries-old Swahili maritime architecture."
    },
    {
      "category": "history",
      "text": "Before French colonial rule, Comoros was divided among rival trading sultanates whose rulers fortified towns like Mutsamudu with an imposing 1786 hilltop citadel to repel raiders from neighboring Madagascar."
    },
    {
      "category": "culture",
      "text": "Many Comorian women adorn their faces with delicate patterns of m'sindzano, a cooling yellow paste made by grinding sandalwood bark with water on rough coral to protect skin from the sun."
    },
    {
      "category": "culture",
      "text": "Blending Swahili, Arab, and French culinary traditions, Comorian island cuisine famously pairs freshly caught Indian Ocean spiny lobster with creamy sauces infused with locally grown Bourbon vanilla."
    },
    {
      "category": "quirky",
      "text": "At the 2021 Africa Cup of Nations (held in January 2022), injury and COVID-19 rules left Comoros without a goalkeeper against Cameroon, forcing defender Chaker Alhadhur into goal with medical tape forming his number."
    },
    {
      "category": "quirky",
      "text": "To ease separatist tensions among Grande Comore, Anjouan, and Mohéli, Comoros operated a rare constitutional system from 2001 to 2018 that rotated the national presidency among the three islands each term."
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
    },
    {
      "category": "history",
      "text": "In 1787, British naval commander Horatio Nelson married local widow Fanny Nisbet on Nevis, with Prince William Henry—the future King William IV—giving the bride away."
    },
    {
      "category": "records",
      "text": "Built on Nevis in the early 1800s atop natural volcanic hot mineral springs, the stone Bath Hotel is widely recognized as the Caribbean's oldest surviving purpose-built luxury resort and thermal spa."
    },
    {
      "category": "history",
      "text": "Under a 1627 treaty, English and French colonists divided tiny Saint Kitts into three bands—England holding the center and France both ends—until the 1713 Treaty of Utrecht gave Britain full control."
    },
    {
      "category": "culture",
      "text": "Sprinter Kim Collins stunned the athletics world by winning 100-meter gold at the 2003 World Championships in Paris, inspiring Saint Kitts and Nevis to declare August 25 Kim Collins Day."
    },
    {
      "category": "geography",
      "text": "Mount Liamuiga, Saint Kitts's 1,156-meter dormant volcano, preserves the indigenous Kalinago name for the island—meaning 'fertile land'—and hides a wide summit crater with a seasonal rainforest lake."
    },
    {
      "category": "culture",
      "text": "Unlike most pre-Lenten Caribbean carnivals, Saint Kitts and Nevis celebrates its Sugar Mas Carnival across Christmas and New Year's, filling Basseterre's streets with towering Mocko Jumbie stilt-walkers and feathered masqueraders."
    },
    {
      "category": "nature",
      "text": "Designated in 2011, Saint Kitts's St. Mary's Biosphere Reserve stretches from misty volcanic ridges to coral reefs, safeguarding coastal mangroves and nesting beaches for endangered leatherback and hawksbill sea turtles."
    },
    {
      "category": "science",
      "text": "Beneath Nevis lies a high-temperature volcanic geothermal reservoir heated by underground magma, making the tiny island a prime Caribbean testbed for developing renewable geothermal electricity."
    },
    {
      "category": "quirky",
      "text": "At the heart of Basseterre's Circus—modeled on London's Piccadilly Circus—stands the 1883 Berkeley Memorial, an ornate green Victorian cast-iron clock tower that doubles as a public drinking fountain."
    },
    {
      "category": "geography",
      "text": "At Timothy Hill on Saint Kitts's narrow Southeast Peninsula, a thin spine of land separates the surging Atlantic Ocean from the tranquil Caribbean Sea just a few hundred meters apart."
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
    },
    {
      "category": "geography",
      "text": "Flowing roughly 790 kilometers to the Yellow Sea, the Yalu River—known locally as the Amnok—forms the majority of North Korea's northern border with China."
    },
    {
      "category": "geography",
      "text": "Mount Kumgang, the \"Diamond Mountain\" near North Korea's eastern coast, is renowned for thousands of jagged granite spires and waterfalls celebrated in classical Korean landscape painting."
    },
    {
      "category": "history",
      "text": "Dating from the 4th to 7th centuries CE, North Korea's UNESCO-listed Koguryo Tombs preserve vibrant subterranean wall murals illustrating medieval court life, astronomy, and mythology."
    },
    {
      "category": "history",
      "text": "At the 1966 FIFA World Cup in England, North Korea stunned Italy 1–0 to become the first Asian national team ever to reach the tournament's quarterfinals."
    },
    {
      "category": "records",
      "text": "Crowned by sixteen arched ribs resembling a magnolia blossom, Pyongyang's Rungrado 1st of May Stadium ranks among Earth's largest stadiums, seating over 114,000 spectators."
    },
    {
      "category": "science",
      "text": "North Korea's signature textile, vinalon—a tough synthetic fiber synthesized from limestone and anthracite coal—was pioneered by chemist Ri Sung-gi and promoted as a symbol of self-reliance."
    },
    {
      "category": "science",
      "text": "Rather than open global internet access, most North Koreans with computers use Kwangmyong, a closed domestic intranet launched around 2000 for state news, email, and academic libraries."
    },
    {
      "category": "culture",
      "text": "Pyongyang naengmyeon—chewy chilled buckwheat noodles served in a crisp beef or radish broth—is North Korea's signature dish and was famously served at the 2018 inter-Korean summit."
    },
    {
      "category": "nature",
      "text": "Along North Korea's Yellow Sea coast, tidal mudflats like Mundok Wetland provide vital migratory refueling stopovers for threatened birds such as the swan goose and black-faced spoonbill."
    },
    {
      "category": "quirky",
      "text": "In 1974, North Korea imported 1,000 Swedish Volvo 144 sedans without ever paying for them; decades later, Sweden still tracks the mounting debt while vintage Volvos still drive Pyongyang's streets."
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
    },
    {
      "category": "history",
      "text": "The Korean Peninsula holds roughly 40 percent of Earth's prehistoric megalithic dolmens—the majority in South Korea, including UNESCO-listed burial clusters at Gochang, Hwasun, and Ganghwa."
    },
    {
      "category": "history",
      "text": "Kept daily from 1392 to 1863 by independent royal historians whom even kings could not censor, the Veritable Records of the Joseon Dynasty span 472 unbroken years."
    },
    {
      "category": "geography",
      "text": "More than 3,300 islands dot South Korea's waters, concentrated along the intricate southwestern ria coastline of Dadohae where drowned river valleys form a labyrinth of sheltered coves."
    },
    {
      "category": "nature",
      "text": "South Korea's UNESCO-listed Getbol tidal mudflats stretch along its western and southern coasts, providing vital feeding grounds for millions of migratory shorebirds along the East Asian–Australasian Flyway."
    },
    {
      "category": "science",
      "text": "For over two millennia, Korean architecture has relied on ondol underfloor heating—originally routing kitchen hearth smoke through stone flues and evolving into modern hot-water radiant floors."
    },
    {
      "category": "science",
      "text": "In Daejeon, South Korea's KSTAR superconducting tokamak fusion reactor—nicknamed the \"Korean artificial sun\"—sustained plasma at 100 million degrees Celsius for 48 seconds in 2024."
    },
    {
      "category": "culture",
      "text": "Kimjang, the UNESCO-recognized communal autumn tradition of preparing winter batches of kimchi, is so central to Korean life that specialized kimchi refrigerators are standard household appliances."
    },
    {
      "category": "culture",
      "text": "South Korea pioneered organized professional esports in 2000 with the Korea e-Sports Association, broadcasting packed stadium StarCraft tournaments on dedicated cable channels long before the global boom."
    },
    {
      "category": "records",
      "text": "In 2020, South Korean director Bong Joon-ho's dark satire Parasite made Academy Awards history as the first non-English-language film ever to win Best Picture."
    },
    {
      "category": "quirky",
      "text": "During South Korea's nationwide Suneung university entrance exam each November, flights briefly pause nationwide for the English listening test while police offer siren-blaring rides to late students."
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
    },
    {
      "category": "records",
      "text": "Founded in 1953—eight years before independence—the Kuwait Investment Authority is widely recognized as the world's oldest sovereign wealth fund, established to invest oil revenues for future generations."
    },
    {
      "category": "culture",
      "text": "Traditional Al-Sadu weaving, practiced by Bedouin women using wool and camel hair on ground looms, produces bold geometric tent dividers and cushions recognized by UNESCO as Intangible Cultural Heritage."
    },
    {
      "category": "culture",
      "text": "Since launching the pan-Arab magazine Al-Arabi in 1958 and pioneering regional television dramas in the 1960s, Kuwait has long served as a creative hub for theater and satirical comedy across the Gulf."
    },
    {
      "category": "science",
      "text": "Opened in 2019 across Kuwait Bay, the 36-kilometer Sheikh Jaber Al-Ahmad Al-Sabah Causeway ranks among the world's longest sea bridges, engineered with two artificial service islands to link Kuwait City with Subiya."
    },
    {
      "category": "geography",
      "text": "Low-lying Bubiyan Island in northeastern Kuwait is the nation's largest island—covering nearly five percent of its territory—and its northern tidal mudflats and salt marshes are protected as a Ramsar marine reserve."
    },
    {
      "category": "nature",
      "text": "Around Kuwait's tiny southern islands of Kubbar, Qaruh, and Umm Al-Maradim lie some of the northernmost coral reefs in the Persian Gulf, providing nesting beaches for endangered green and hawksbill sea turtles."
    },
    {
      "category": "history",
      "text": "After gaining independence in 1961, Kuwait adopted a written constitution in 1962 and elected its National Assembly in 1963—becoming the first Gulf Cooperation Council country to establish a parliamentary legislature."
    },
    {
      "category": "history",
      "text": "After over 600 Kuwaiti oil wells were torched in 1991, international teams doused them in eight months—including a Hungarian machine nicknamed Big Wind that mounted twin MiG-21 jet engines onto a tank."
    },
    {
      "category": "quirky",
      "text": "The name Kuwait is the Arabic diminutive of kut—a word for a fortress built near water—meaning 'little fort,' a nod to the modest 17th-century coastal fort around which the city first grew."
    },
    {
      "category": "quirky",
      "text": "In Kuwait City stands the Mirror House, a home-turned-museum whose walls, ceilings, and furniture were painstakingly covered over decades in vibrant mirror mosaics by artist Lidia Al-Qattan."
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
    },
    {
      "category": "nature",
      "text": "Kazakhstan's steppe shelters most of the world's saiga antelopes, recognizable by their bulbous, flexible noses that filter summer dust and warm frigid winter air before it reaches their lungs."
    },
    {
      "category": "nature",
      "text": "Long before the Netherlands became synonymous with the flower, wild tulips such as Tulipa greigii originated across Kazakhstan's southern mountains and steppes before spreading via the Ottoman Empire to Europe."
    },
    {
      "category": "geography",
      "text": "Inside Altyn-Emel National Park, a 150-meter-tall ridge called the Singing Dune emits a deep, organ-like hum in dry, windy weather as millions of quartz grains cascade down its slope."
    },
    {
      "category": "geography",
      "text": "Carved by the Charyn River in southeastern Kazakhstan, Charyn Canyon cuts up to 300 meters deep through crimson sedimentary rock, sculpting dramatic towers nicknamed the Valley of Castles."
    },
    {
      "category": "history",
      "text": "Unearthed from the Issyk burial mound in 1969, the 'Golden Man'—a Saka noble buried in armor stitched with roughly 4,000 gold plaques—became a defining national emblem of Kazakhstan."
    },
    {
      "category": "history",
      "text": "Commissioned by Timur in 1389 in Turkistan, the turquoise-domed Mausoleum of Khoja Ahmed Yasawi showcases pioneering Timurid vaulting—with its grand entrance portal left famously unfinished after Timur's death in 1405."
    },
    {
      "category": "culture",
      "text": "Kazakh musical heritage centers on the dombra, a long-necked two-stringed lute used to perform expressive kuy compositions—so beloved that Kazakhstan celebrates an official National Dombra Day every July."
    },
    {
      "category": "quirky",
      "text": "Designed by Norman Foster in Astana, the 150-meter-tall Khan Shatyr—shaped like a giant tilted tent—houses an indoor tropical beach club with warm sand even when steppe winters plunge below -30°C."
    },
    {
      "category": "records",
      "text": "Perched at 1,691 meters above sea level outside Almaty, the Medeu outdoor speed-skating rink's thin alpine air and mineral-free mountain ice helped athletes break more than 120 world records."
    },
    {
      "category": "science",
      "text": "Completed in 2005, Kazakhstan's 13-kilometer Kokaral Dam successfully separated the North Aral Sea from the shrinking southern basin, raising water levels, lowering salinity, and reviving commercial fishing in once-stranded ports."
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
    },
    {
      "category": "history",
      "text": "Nestled beneath Mount Phou Khao in southern Laos, UNESCO-listed Vat Phou preserves 11th- to 13th-century Khmer stone sanctuaries built atop a sacred temple site dating back to the 5th century—centuries before Angkor Wat."
    },
    {
      "category": "history",
      "text": "Over two million tons of ordnance fell on Laos between 1964 and 1973, making it the most heavily bombed country per capita in history; some rural artisans now melt salvaged aluminum scrap into spoons."
    },
    {
      "category": "culture",
      "text": "Standing 45 meters tall in Vientiane, the gold-covered Buddhist stupa of Pha That Luang—rebuilt in 1566—serves as Laos's foremost national symbol, appearing on its official seal and kip banknotes."
    },
    {
      "category": "culture",
      "text": "The khene, a free-reed bamboo mouth organ played in Laos for millennia, drives traditional mor lam folk performances and earned recognition on UNESCO's Intangible Cultural Heritage list in 2017."
    },
    {
      "category": "science",
      "text": "Opened in December 2021, the 414-kilometer Boten–Vientiane railway transformed transport across mountainous northern Laos, with more than 60 percent of its track running through 75 tunnels and across 167 bridges."
    },
    {
      "category": "geography",
      "text": "Rising over 1,000 meters in southern Laos, the volcanic Bolaven Plateau combines cool mountain air, rich basalt soils, and towering waterfalls like Tad Fane, making it the country's premier coffee-growing region."
    },
    {
      "category": "nature",
      "text": "First spotted by scientists at a Lao food market in 1996, the squirrel-like Laotian rock rat turned out to be the sole living member of a rodent family thought extinct for 11 million years."
    },
    {
      "category": "records",
      "text": "Discovered in limestone caves of Laos in 2001, the giant huntsman spider (Heteropoda maxima) has a leg span reaching up to 30 centimeters—making it the world's largest spider by leg span."
    },
    {
      "category": "quirky",
      "text": "Vientiane's Patuxai victory arch—blending Parisian triumphal design with Lao motifs—is playfully nicknamed 'the Vertical Runway' because it was built in the 1960s using American concrete meant for an airport."
    },
    {
      "category": "quirky",
      "text": "Created in 1958 near Vientiane by mystic sculptor Bunleua Sulilat, Buddha Park houses over 200 surreal concrete statues, including a giant pumpkin-shaped dome entered through a three-meter demon mouth."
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
    },
    {
      "category": "history",
      "text": "Ancient Tyre grew fabulously wealthy producing Tyrian purple—a colorfast dye extracted from thousands of sea snails per gram—so precious that Roman emperors reserved purple-dyed robes as a symbol of imperial rank."
    },
    {
      "category": "history",
      "text": "From the 3rd to 6th centuries CE, ancient Beirut—then called Berytus—hosted one of the Roman Empire's most prestigious law schools, whose scholars helped shape Emperor Justinian's foundational legal code."
    },
    {
      "category": "geography",
      "text": "Near the mountain village of Tannourine, the Baatara Gorge Waterfall plunges roughly 255 meters into a Jurassic limestone sinkhole, dropping cleanly behind three naturally stacked stone bridges."
    },
    {
      "category": "culture",
      "text": "Cradled between the Mount Lebanon and Anti-Lebanon ranges, the fertile Bekaa Valley has been cultivated for winemaking since antiquity, with historic estates like Château Ksara still aging vintages in Roman-era limestone caves."
    },
    {
      "category": "culture",
      "text": "Revered across the Arab world for over six decades, Lebanese singer Fairuz became such a daily ritual that countless cafés and households still begin every morning with her music."
    },
    {
      "category": "science",
      "text": "Limestone quarries at Haqel and Hajoula in Mount Lebanon preserve 95-million-year-old Cretaceous marine fossils in stunning detail, including rare soft-bodied octopuses and prehistoric sea snakes with tiny hind limbs."
    },
    {
      "category": "nature",
      "text": "Despite covering barely 10,452 square kilometers, Lebanon's varied mountain and coastal microclimates harbor roughly 2,600 wild plant species—including more than 90 endemic plants found nowhere else on Earth."
    },
    {
      "category": "records",
      "text": "Rising to 3,088 meters in northern Lebanon, Qurnat as-Sawda—whose Arabic name means 'the Black Peak'—stands as the highest mountain in the entire Levant region."
    },
    {
      "category": "quirky",
      "text": "Built in 1954 during a bitter sibling feud to block a brother's sea view, Beirut's inhabited building nicknamed 'The Grudge' narrows to just 60 centimeters wide at one end."
    },
    {
      "category": "quirky",
      "text": "Into the limestone cliffs of Nahr el-Kalb north of Beirut, over twenty rulers and armies—from Ramesses II and Nebuchadnezzar II to Roman Emperor Caracalla—carved commemorative stelae spanning three millennia."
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
    },
    {
      "category": "records",
      "text": "At the 2024 Paris Olympics, sprinter Julien Alfred captured gold in the women's 100 meters and silver in the 200, winning Saint Lucia's first-ever Olympic medals."
    },
    {
      "category": "culture",
      "text": "Saint Lucia's national dish, green fig and saltfish, pairs flaked salted cod sautéed with herbs and peppers alongside boiled unripe green bananas, which islanders traditionally call 'figs.'"
    },
    {
      "category": "history",
      "text": "In 1795, liberated enslaved fighters known as the Brigands temporarily drove British troops from Saint Lucia in a fierce guerrilla uprising sparked by the French Republic's decree abolishing slavery."
    },
    {
      "category": "geography",
      "text": "Though less famous than the coastal peaks, 950-meter Mount Gimie in the misty central rainforest is Saint Lucia's highest mountain, feeding rivers that radiate toward both coasts."
    },
    {
      "category": "nature",
      "text": "Saint Lucia is home to the endemic Saint Lucia lancehead, or fer-de-lance—one of only two venomous lancehead pit vipers, alongside Martinique's, native to the Windward Islands."
    },
    {
      "category": "science",
      "text": "Saint Lucia's Diamond Falls shifts between yellow, purple, and emerald hues as dissolved volcanic minerals stain the cliffside, feeding stone bathhouses originally commissioned in 1784 for French colonial troops."
    },
    {
      "category": "geography",
      "text": "Tucked behind a palm-fringed sandspit on Saint Lucia's west coast, deep, steep-sided Marigot Bay is one of the Caribbean's most sheltered natural hurricane holes and hosted filming for 1967's Doctor Dolittle."
    },
    {
      "category": "culture",
      "text": "Held every week since the late 1960s, Gros Islet's Friday Night Street Party is one of the Caribbean's longest-running street festivals, filling the fishing village with grilled seafood and music."
    },
    {
      "category": "quirky",
      "text": "During the Christmas season, Saint Lucians have long practiced 'bamboo bursting,' firing thunderous, cannon-like blasts from hollowed green bamboo stalks ignited with kerosene vapors across village hillsides."
    },
    {
      "category": "history",
      "text": "French colonists introduced cacao to Saint Lucia in the early 1700s, establishing volcanic-soil estates like Rabot—dating to 1745—that still produce prized single-origin Caribbean chocolate today."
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
    },
    {
      "category": "history",
      "text": "At the close of World War II in 1945, Prince Franz Joseph II evacuated his family's vast Renaissance and Baroque art collection from Vienna to safety inside Vaduz Castle."
    },
    {
      "category": "history",
      "text": "In 1984, Liechtenstein became the last country in Europe to grant women national voting rights, passing the measure by a razor-thin 51.3 percent in a male-only referendum."
    },
    {
      "category": "culture",
      "text": "Liechtenstein's finely engraved postage stamps are prized by collectors worldwide—and so iconic locally that oversized metal replicas of historic stamps are inlaid directly into Vaduz's main pedestrian street."
    },
    {
      "category": "culture",
      "text": "On sunny slopes above Vaduz, the Prince of Liechtenstein's historic Hofkellerei winery produces acclaimed Pinot Noir and Chardonnay from vineyards tended by the royal house for centuries."
    },
    {
      "category": "geography",
      "text": "Liechtenstein has no airport and no motorway; its single 9.5-kilometer railway line is operated by Austrian Federal Railways, linking Feldkirch across the principality to Buchs in Switzerland."
    },
    {
      "category": "nature",
      "text": "In northern Liechtenstein, the Ruggeller Riet nature reserve protects a rare wetland moorland that bursts into violet each May and June as thousands of wild Siberian irises bloom."
    },
    {
      "category": "science",
      "text": "Headquartered in Liechtenstein, audio-engineering pioneer Neutrik invented the locking SpeakON loudspeaker connector and manufactures a huge share of the rugged XLR plugs used on concert stages worldwide."
    },
    {
      "category": "records",
      "text": "Liechtenstein is the only UEFA member nation without its own domestic football league; its clubs play in the Swiss league system while contesting the Liechtenstein Cup for a European tournament spot."
    },
    {
      "category": "quirky",
      "text": "Liechtenstein's national anthem, 'Oben am jungen Rhein,' uses the exact same melody as Britain's 'God Save the King,' occasionally causing double takes at international football matches."
    },
    {
      "category": "quirky",
      "text": "Liechtenstein's sole prison in Vaduz holds only a handful of cells, so inmates serving sentences longer than two years are routinely transferred to neighboring Austria under a bilateral treaty."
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
    },
    {
      "category": "geography",
      "text": "Inside Horton Plains National Park, Sri Lanka's central plateau ends abruptly at \"World's End,\" a sheer cliff plunging roughly 870 meters toward the southern lowlands."
    },
    {
      "category": "history",
      "text": "Founded by the Portuguese in 1588 and fortified by the Dutch in the 17th century, UNESCO-listed Galle Fort is one of Asia's best-preserved colonial walled sea fortresses."
    },
    {
      "category": "history",
      "text": "Dating back to the 1st century BCE, Sri Lanka's Dambulla Cave Temple shelters over 150 Buddha statues and roughly 2,100 square meters of vivid murals across five rock caverns."
    },
    {
      "category": "culture",
      "text": "Rising 2,243 meters in the central highlands, sacred Sri Pada (Adam's Peak) features a summit rock hollow revered as a holy footprint across Buddhist, Hindu, Islamic, and Christian traditions."
    },
    {
      "category": "culture",
      "text": "Developed in the mid-20th century along Sri Lanka's southern shore, stilt fishermen balance on narrow crossbars lashed to wooden poles planted directly in shallow surf to cast lines."
    },
    {
      "category": "nature",
      "text": "Yala National Park boasts one of Earth's highest densities of wild leopards, inhabited by the endemic Sri Lankan leopard—the island's apex predator in the absence of tigers."
    },
    {
      "category": "nature",
      "text": "Sri Lanka is the native homeland of true Ceylon cinnamon (Cinnamomum verum), peeled from the delicate inner bark of an evergreen tree coveted by overseas spice traders for millennia."
    },
    {
      "category": "science",
      "text": "First-millennium CE hilltop furnaces excavated at Samanalawewa reveal that ancient Sri Lankan metallurgists harnessed fierce monsoon winds—without bellows—to smelt prized high-carbon steel directly."
    },
    {
      "category": "records",
      "text": "Sri Lanka's Ratnapura (\"City of Gems\") district has yielded several of history's most celebrated sapphires, including the 563-carat Star of India and the 423-carat Logan Sapphire."
    },
    {
      "category": "quirky",
      "text": "The English word \"serendipity\" was coined in 1754 by Horace Walpole after a Persian tale set in Serendib—an ancient Arabic and Persian name for Sri Lanka."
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
    },
    {
      "category": "geography",
      "text": "Tucked beneath the forested Cape Mount peninsula, the coastal town of Robertsport features multiple long, consistent left-hand point breaks that make it one of West Africa's premier surfing destinations."
    },
    {
      "category": "records",
      "text": "Established at Harbel in 1926, the Firestone plantation grew into the world's largest single contiguous natural rubber operation, supplying vital tire rubber for Allied forces during World War II."
    },
    {
      "category": "history",
      "text": "Before joining Liberia in 1857, southeastern Liberia existed for three years as the independent Republic of Maryland, founded by American colonizationists with its capital at Harper."
    },
    {
      "category": "nature",
      "text": "Covering roughly 103 square kilometers near Liberia's northwestern coast, Lake Piso is the country's largest lake—a brackish, mangrove-fringed lagoon sheltering West African manatees and nesting sea turtles."
    },
    {
      "category": "quirky",
      "text": "On six mangrove islands in Liberia's Farmington River, dozens of retired biomedical chimpanzees that helped advance hepatitis vaccine research now live out their lives in a boat-supplied sanctuary."
    },
    {
      "category": "science",
      "text": "First described scientifically from Liberia in the 1870s, Coffea liberica produces unusually large, asymmetrical beans and helped revive Asian coffee estates after a devastating 1890s leaf-rust epidemic."
    },
    {
      "category": "culture",
      "text": "Across western Liberia, women of the traditional Sande society commission male carvers to craft sleek, blackened wooden sowei helmet masks—one of Africa's very few masking traditions performed exclusively by women."
    },
    {
      "category": "history",
      "text": "Long before it was named Liberia, European mariners dubbed its shoreline the \"Grain Coast\" after pungent melegueta pepper seeds—known as grains of paradise—once prized across Europe as a spice."
    },
    {
      "category": "quirky",
      "text": "First introduced for nine counties in 1965 and later expanded to 15, Liberia's county flags enjoy cult vexillological fame for quilt-inspired scenes—including River Gee's floating trees—paired with national-flag cantons."
    },
    {
      "category": "culture",
      "text": "For centuries before modern ports, coastal Kru sailors from southeastern Liberia were famed across the Atlantic for mastering fierce ocean surf in dugout canoes and crewing international merchant ships."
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
    },
    {
      "category": "science",
      "text": "Early Jurassic sandstone slabs across Lesotho preserve abundant dinosaur trackways—including sites at Subeng and Moyeni—and inspired the name of the agile, plant-eating dinosaur Lesothosaurus."
    },
    {
      "category": "records",
      "text": "Perched at 3,100 meters in the Maluti Mountains, Letšeng is the world's highest diamond mine and has yielded several giant gem-quality stones, including the 910-carat Lesotho Legend."
    },
    {
      "category": "geography",
      "text": "Rising to 3,482 meters in the Drakensberg range, Thabana Ntlenyana—meaning \"beautiful little mountain\" in Sesotho—is the highest peak anywhere in southern Africa."
    },
    {
      "category": "geography",
      "text": "Known locally as the Senqu, the Orange River—South Africa's longest waterway—originates high in Lesotho's northeastern mountains before flowing over 2,000 kilometers west to the Atlantic Ocean."
    },
    {
      "category": "culture",
      "text": "Bred over generations from horses acquired in the early 1800s, the sure-footed Basotho pony adapted to steep rocky trails and remains an enduring emblem of highland horsemanship."
    },
    {
      "category": "nature",
      "text": "Once feared extinct after vanishing from South Africa, the endangered Maluti minnow was dramatically rediscovered in Lesotho's cold highland streams in 1970, where most of its surviving wild population still lives."
    },
    {
      "category": "culture",
      "text": "Traditional Basotho herders play the lesiba, a unique mouth-resonated string-and-quill instrument whose eerie, breath-driven drones carry across valleys and help calm grazing cattle."
    },
    {
      "category": "history",
      "text": "Built from mud and clay beneath a natural sandstone overhang during the early 19th-century Lifaqane wars, the Kome Cave Houses remain continuously inhabited by descendants of the original Basia clan."
    },
    {
      "category": "quirky",
      "text": "Perched on a highland plateau at 2,300 meters, Lesotho's short Matekane Air Strip ends abruptly at a sheer 600-meter cliff drop, forcing departing planes to plunge downward to gain airspeed."
    },
    {
      "category": "history",
      "text": "Published in Sesotho in 1925, Basotho author Thomas Mofolo's historical masterpiece \"Chaka\" is widely celebrated as one of the earliest modern novels written in an indigenous African language."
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
    },
    {
      "category": "history",
      "text": "When Tsarist Russia banned Lithuanian books printed in the Latin alphabet from 1864 to 1904, underground 'book smugglers' called knygnešiai risked Siberian exile to carry forbidden literature across the border."
    },
    {
      "category": "history",
      "text": "In 1940 in Kaunas, Japanese consul Chiune Sugihara defied his government by handwriting thousands of transit visas that helped save roughly 6,000 Jewish refugees from the Holocaust."
    },
    {
      "category": "culture",
      "text": "Lithuania's beloved summer cold soup, šaltibarščiai, glows electric pink from pickled beets blended with kefir, cucumbers, and dill—and Vilnius even hosts an annual Pink Soup Fest in its honor."
    },
    {
      "category": "culture",
      "text": "Sutartinės, Lithuania's UNESCO-listed traditional polyphonic songs, are performed almost exclusively by women who weave sharp, dissonant harmonies into hypnotic interlocking canons."
    },
    {
      "category": "geography",
      "text": "Spanning wetlands, pine woods, and winding channels in western Lithuania, the Nemunas Delta floods dramatically each spring, turning low-lying villages into seasonal islands navigated by boat."
    },
    {
      "category": "nature",
      "text": "Established in 1929 on the Curonian Lagoon, the Ventė Cape ornithological station sits on a major flyway where hundreds of thousands of migrating birds pass daily, using giant traps to band 60,000 to 100,000 birds each year."
    },
    {
      "category": "science",
      "text": "Lithuanian biochemist Virginijus Šikšnys at Vilnius University independently demonstrated programmable CRISPR-Cas9 DNA cutting in 2012, earning the 2018 Kavli Prize in Nanoscience alongside Jennifer Doudna and Emmanuelle Charpentier."
    },
    {
      "category": "records",
      "text": "The white stork is Lithuania's national bird, and the country boasts one of Europe's highest breeding densities of white storks, with roughly 20,000 nesting pairs returning each spring."
    },
    {
      "category": "quirky",
      "text": "In 2011, Lithuanian entrepreneurs created 'The Scent of Lithuania,' a national home fragrance blending wildflowers, moss, ginger, sandalwood, and wood smoke that embassies and officials adopted as a signature diplomatic gift."
    },
    {
      "category": "quirky",
      "text": "Lithuania's celebratory spit cake, šakotis, resembles a spiky golden pine tree—sculpted by dripping rich egg-heavy batter onto a rotating horizontal spit over an open fire."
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
    },
    {
      "category": "history",
      "text": "Clervaux Castle permanently houses Edward Steichen's landmark 1955 photography exhibition 'The Family of Man,' gifted to the photographer's native Luxembourg and inscribed in UNESCO's Memory of the World Register."
    },
    {
      "category": "history",
      "text": "Perched on a rocky spur above the Our River, medieval Vianden Castle—celebrated as a dramatic ruin in sketches and prose by exiled writer Victor Hugo in 1871—was finally acquired and fully restored by Luxembourg starting in 1977."
    },
    {
      "category": "culture",
      "text": "From the 1930s through the 1960s, high-powered Radio Luxembourg beamed rock, jazz, and pop music across Britain and Western Europe, bypassing state broadcasting monopolies from transmitters in the tiny duchy."
    },
    {
      "category": "culture",
      "text": "Every late August, Luxembourg City hosts Schueberfouer, a bustling fairground festival founded in 1340 by Count John the Blind that blends medieval market traditions with towering modern rides."
    },
    {
      "category": "culture",
      "text": "On Luxembourg's Pretzel Sunday during Lent, suitors gift a sweet, almond-topped pretzel; if their feelings are returned, the recipient answers with a decorated chocolate egg at Easter."
    },
    {
      "category": "geography",
      "text": "Northern Luxembourg's Oesling region rises into the forested Ardennes highlands, where the winding Sûre River feeds the artificial Upper Sûre Lake—the country's main drinking-water reservoir."
    },
    {
      "category": "nature",
      "text": "The Minett UNESCO Biosphere Reserve in southern Luxembourg protects the 'Land of the Red Rocks,' where abandoned iron-ore opencast mines have rewilded into rusty canyons sheltering rare orchids and amphibians."
    },
    {
      "category": "science",
      "text": "Headquartered in Betzdorf, Luxembourg-based satellite operator SES launched Astra 1A in 1988 and grew into one of the world's largest commercial satellite fleets, beaming television and connectivity globally."
    },
    {
      "category": "records",
      "text": "Despite its tiny population, Luxembourg has won the Eurovision Song Contest five times—among the contest's most successful nations—before returning in 2024 after a 31-year absence."
    },
    {
      "category": "quirky",
      "text": "Many Luxembourgers wave the country's 'Red Lion' civil banner at sporting events because the official red-white-and-light-blue tricolor looks almost identical to the flag of the Netherlands."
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
    },
    {
      "category": "history",
      "text": "On August 23, 1989, roughly two million people across Latvia, Estonia, and Lithuania joined hands in the Baltic Way, forming a 675-kilometer human chain demanding independence from Soviet rule."
    },
    {
      "category": "history",
      "text": "During the 17th century, the tiny Duchy of Courland in western Latvia built an improbable overseas empire, briefly establishing colonies on Tobago in the Caribbean and in The Gambia."
    },
    {
      "category": "culture",
      "text": "Every summer solstice, Latvians celebrate Jāņi by weaving oak-leaf and wildflower wreaths, leaping over bonfires, eating caraway cheese, and staying awake until sunrise to seek a mythical fern flower."
    },
    {
      "category": "culture",
      "text": "Latvia's traditional folk songs, known as dainas, total over a million lyrical verses; Krišjānis Barons' 70-drawer Cabinet of Folksongs, holding nearly 218,000 texts, is inscribed in UNESCO's Memory of the World Register."
    },
    {
      "category": "geography",
      "text": "At Cape Kolka, where the open Baltic Sea collides with the Gulf of Riga, opposing currents clash visibly in foaming waves over a submerged sandbar stretching kilometers offshore."
    },
    {
      "category": "nature",
      "text": "Ķemeri National Park preserves an 8,000-year-old raised peat bog threaded with wooden boardwalks, sulfur springs, and dark mirror-like pools shaped since the last Ice Age."
    },
    {
      "category": "science",
      "text": "In 1974, the Soviet military built the 32-meter RT-32 dish at Irbene in western Latvia to intercept Western satellites; today Latvian astronomers use it for peaceful deep-space radio research."
    },
    {
      "category": "records",
      "text": "Rising 368.5 meters on three splayed steel legs on Zaķusala Island, the Riga Radio and TV Tower edges out Berlin's TV Tower as the European Union's tallest freestanding tower."
    },
    {
      "category": "quirky",
      "text": "In the coastal port of Liepāja, the former Tsarist and Soviet naval jail Karosta Prison invites visitors to spend the night as mock inmates in a stark historical theater experience."
    },
    {
      "category": "quirky",
      "text": "Latvia's signature herbal liqueur, Riga Black Balsam, has been crafted since 1752 from 24 natural ingredients—including wormwood, valerian, and birch buds—and is traditionally sold in dark ceramic bottles."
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
    },
    {
      "category": "history",
      "text": "Founded by Greek settlers around 630 BCE in eastern Libya, ancient Cyrene was the birthplace of Eratosthenes, the polymath who calculated Earth's circumference with astonishing precision."
    },
    {
      "category": "geography",
      "text": "Rising from southern Libya's Fezzan desert, Waw an Namus is a 4-kilometer-wide volcanic caldera blanketed in black basalt ash and holding three multicolored saline lakes ringed by green reeds."
    },
    {
      "category": "quirky",
      "text": "Libya's El Azizia held the world heat record at 58°C from 1922 until 2012, when the World Meteorological Organization invalidated the reading over faulty equipment and an inexperienced observer."
    },
    {
      "category": "nature",
      "text": "Growing exclusively along ancient Cyrenaica's coast in eastern Libya, the prized medicinal herb silphium was stamped onto Cyrene's coins before overharvesting drove it to apparent extinction in Roman times."
    },
    {
      "category": "history",
      "text": "The U.S. Marines' Hymn line \"to the shores of Tripoli\" commemorates the 1805 Battle of Derna during the First Barbary War, when Marines and allies marched across the Libyan desert to seize the port."
    },
    {
      "category": "culture",
      "text": "Built in the 12th century in Libya's Nafusa Mountains, the circular earthen granary of Qasr al-Hajj originally held 114 storage vaults—echoing the 114 chapters of the Quran—for Amazigh families' grain and olive oil."
    },
    {
      "category": "culture",
      "text": "Served at Libyan weddings and religious feasts, bazin is a smooth, dense dome of boiled unleavened barley dough nestled inside spiced lamb-and-tomato stew and eaten communally by hand."
    },
    {
      "category": "geography",
      "text": "Defying the image of an all-desert Libya, northeastern Cyrenaica's Jebel Akhdar—\"Green Mountain\"—receives enough Mediterranean winter rain to sustain lush pine, juniper, and wild olive woodlands."
    },
    {
      "category": "science",
      "text": "Northeastern Libya's 6-to-7-million-year-old As-Sahabi fossil beds preserve four-tusked elephants, saber-toothed cats, and ancient Old World monkeys from an era when lush rivers crossed today's Sahara."
    },
    {
      "category": "records",
      "text": "On November 1, 1911, near Tripoli during the Italo-Turkish War, Italian pilot Giulio Gavotti dropped grenades by hand from a monoplane in the first recorded aerial bombardment from an airplane."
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
    },
    {
      "category": "history",
      "text": "Born in Tangier in 1304, Moroccan scholar Ibn Battuta spent nearly 30 years traveling roughly 117,000 kilometers across Africa, the Middle East, India, and China—nearly five times Marco Polo's estimated distance."
    },
    {
      "category": "history",
      "text": "Once a royal capital of the pre-Roman Kingdom of Mauretania and later a major Roman municipal hub in Mauretania Tingitana, UNESCO-listed Volubilis near Meknes preserves vibrant mosaics in its original villas."
    },
    {
      "category": "records",
      "text": "Inaugurated in 2018 between Tangier and Kenitra along the Casablanca corridor, Morocco's Al Boraq became Africa's first high-speed railway, whisking passengers at speeds of up to 320 kilometers per hour."
    },
    {
      "category": "science",
      "text": "Southeastern Morocco's Kem Kem beds and Anti-Atlas mountains are a world-famous paleontological trove, yielding spectacular 400-million-year-old trilobites alongside giant Cretaceous predators like Spinosaurus."
    },
    {
      "category": "culture",
      "text": "Rooted in sub-Saharan African traditions brought to Morocco centuries ago, UNESCO-recognized Gnawa music pairs the deep bass of the three-stringed guembri lute with clattering iron qraqeb castanets in spiritual ceremonies."
    },
    {
      "category": "culture",
      "text": "Named after the conical earthenware vessel in which it simmers, Moroccan tagine uses its tall, pointed lid to trap and condense rising steam back into the stew, tenderizing ingredients while conserving water."
    },
    {
      "category": "geography",
      "text": "Carved by mountain rivers slicing through the eastern High Atlas, the sheer limestone cliffs of Todra Gorge soar up to 300 meters high while narrowing to just 10 meters wide at its tightest passage."
    },
    {
      "category": "geography",
      "text": "Along Morocco's northern Mediterranean coast sit the autonomous Spanish cities of Ceuta and Melilla, giving Morocco the unusual distinction of sharing Europe's only land borders on the African continent."
    },
    {
      "category": "nature",
      "text": "The cedar forests around Azrou and Ifrane in Morocco's Middle Atlas Mountains shelter the largest remaining wild populations of Barbary macaques—the only wild macaque species native outside Asia."
    },
    {
      "category": "quirky",
      "text": "Built with steep red-tiled Alpine chalets in the Middle Atlas, the town of Ifrane is nicknamed \"Little Switzerland\"—and recorded Africa's coldest temperature at -23.9°C in February 1935."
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
    },
    {
      "category": "history",
      "text": "Monaco was once roughly ten times larger until the towns of Menton and Roquebrune broke away and were ceded to France in 1861, leaving the principality with its tiny modern footprint."
    },
    {
      "category": "history",
      "text": "In April 1956, Oscar-winning actress Grace Kelly married Prince Rainier III in Monaco's Saint Nicholas Cathedral in a televised 'Wedding of the Century' watched by an estimated 30 million viewers."
    },
    {
      "category": "culture",
      "text": "Every January, the Monte-Carlo International Circus Festival—founded by Prince Rainier III in 1974—awards the coveted Golden Clown trophies, widely regarded as the Oscars of the circus world."
    },
    {
      "category": "culture",
      "text": "Monaco's signature savory snack, barbajuan, is a crisp fried fritter stuffed with Swiss chard, ricotta, leek, and herbs—eaten eagerly every November 19 on Monaco's National Day."
    },
    {
      "category": "geography",
      "text": "Because steep cliffs rise straight from the Mediterranean, Monaco weaves a network of free public elevators, escalators, and subterranean walkways through its hillsides to help pedestrians climb between districts."
    },
    {
      "category": "geography",
      "text": "Monaco's sole railway station, Gare de Monaco-Monte-Carlo, sits entirely underground inside a curved cavern carved into the limestone mountainside in 1999 to free up precious surface land."
    },
    {
      "category": "nature",
      "text": "Clinging to a sun-baked cliffside above the sea, Monaco's Exotic Garden (Jardin Exotique) nurtures thousands of towering cacti and succulents from Mexico and Africa in its frost-free Mediterranean microclimate."
    },
    {
      "category": "science",
      "text": "Since 1961, Monaco has hosted the International Atomic Energy Agency's Marine Environment Laboratories—the United Nations' only marine laboratory—using nuclear techniques to monitor ocean acidification and pollution."
    },
    {
      "category": "records",
      "text": "With roughly one in three residents estimated to be a millionaire—and native Monégasques making up less than a quarter of its population—Monaco boasts one of the highest concentrations of wealth on Earth."
    },
    {
      "category": "quirky",
      "text": "Monaco's ceremonial Palace Guard, the Compagnie des Carabiniers du Prince, numbers roughly 120 soldiers who perform a daily changing-of-the-guard at 11:55 a.m., while France formally guarantees the principality's defense."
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
    },
    {
      "category": "history",
      "text": "Between roughly 7,000 and 5,000 years ago, the prehistoric Cucuteni–Trypillia culture thrived across northern Moldova, building huge planned clay-house settlements and crafting intricately painted spiral pottery."
    },
    {
      "category": "history",
      "text": "Russian poet Alexander Pushkin spent nearly three years in exile in Chișinău from 1820 to 1823, where he began writing his verse novel 'Eugene Onegin'; the modest cottage where he first lodged now houses a Pushkin museum."
    },
    {
      "category": "culture",
      "text": "Moldovan hospitality centers on plăcintă—flaky rolled or folded pastries filled with tangy sheep's cheese, sour cherries, or pumpkin—often served alongside golden mămăligă cornmeal porridge."
    },
    {
      "category": "culture",
      "text": "Traditional Moldovan wool carpets called scoarțe—woven with stylized Tree of Life motifs and inscribed by UNESCO—were historically hung on cottage walls for warmth and gifted as prized wedding dowries."
    },
    {
      "category": "geography",
      "text": "Across Moldova's gently rolling hills, the country's highest point—Bălănești Hill in the forested Codru uplands—rises just 430 meters above sea level, one of Europe's lowest national summits."
    },
    {
      "category": "nature",
      "text": "Along the Prut River, Moldova's Pădurea Domnească Nature Reserve safeguards centuries-old floodplain oaks, a sprawling heron nesting colony called 'Heron Country,' and reintroduced European bison."
    },
    {
      "category": "science",
      "text": "Chișinău's skyline is punctuated by 'Romanița,' a striking 22-story cylindrical Soviet modernist tower completed in 1986 with a daisy-shaped floor plan engineered to withstand Carpathian earthquakes."
    },
    {
      "category": "records",
      "text": "Beneath the northern border village of Criva lies Emil Racoviță Cave, one of the world's largest gypsum caves, stretching over 90 kilometers of mapped crystal-lined galleries and underground lakes."
    },
    {
      "category": "quirky",
      "text": "Moldovan pop trio O-Zone recorded the 2003 Eurodance smash 'Dragostea Din Tei'—famed globally as the 'Numa Numa' song—which topped European charts and became an early viral internet anthem."
    },
    {
      "category": "quirky",
      "text": "On a hillside above the northern town of Soroca, wealthy Roma families built an extravagant neighborhood of miniature palaces modeled after the U.S. Capitol, the Bolshoi Theater, and St. Peter's Basilica."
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
    },
    {
      "category": "history",
      "text": "In 1494, the Crnojević printing house in Cetinje published the 'Oktoih,' the first book printed in Cyrillic in the South Slavic lands—just four decades after Gutenberg's Bible."
    },
    {
      "category": "history",
      "text": "Perched on a rocky islet linked to the Adriatic shore by a narrow sandy causeway, 15th-century Sveti Stefan began as a fortified fishing village before becoming a glamorous mid-century jet-set resort."
    },
    {
      "category": "culture",
      "text": "Montenegro's signature mountain delicacy, Njeguški pršut, is pork ham salted, pressed, and slow-smoked over beechwood in the high village of Njeguši, where crisp Alpine and salty Adriatic breezes meet."
    },
    {
      "category": "culture",
      "text": "Traditional Montenegrin epic ballads are still sung to the haunting, single-string drone of the gusle—a carved maple fiddle whose neck is often topped with a horse head or mountain goat."
    },
    {
      "category": "geography",
      "text": "Near the southern town of Ulcinj stretches Velika Plaža ('Long Beach'), a roughly 12-kilometer ribbon of dark, mineral-rich fine sand that ranks as the longest sandy beach on the eastern Adriatic coast."
    },
    {
      "category": "nature",
      "text": "Biogradska Gora National Park safeguards one of Europe's very few remaining primeval forests, where untouched beech and maple trees tower up to 45 meters and exceed 500 years in age."
    },
    {
      "category": "science",
      "text": "Opened in 1973 on the dramatic Belgrade–Bar Railway, Montenegro's Mala Rijeka Viaduct soars 198 meters above a rugged canyon and stood for decades as the world's highest railway viaduct."
    },
    {
      "category": "records",
      "text": "Despite a population barely above 600,000, Montenegro is a global water polo powerhouse, capturing the European Championship gold medal in 2008 just two years after regaining independence."
    },
    {
      "category": "quirky",
      "text": "In 2009, Montenegro added two brand-new letters—Ś and Ź—to its official alphabet to represent soft consonant sounds distinctive to local Montenegrin speech."
    },
    {
      "category": "quirky",
      "text": "Every summer in the village of Brezna, Montenegro holds a tongue-in-cheek 'Lying-Down Championship' where contestants recline on mats for weeks—reaching 50 days in 2023—to playfully mock stereotypes of Montenegrin leisure."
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
    },
    {
      "category": "nature",
      "text": "Madagascar's largest native mammalian predator, the agile, puma-like fossa is actually a close relative of mongooses that hunts through treetops using a long balancing tail and flexible ankles."
    },
    {
      "category": "science",
      "text": "Native to Madagascar, the rosy periwinkle (Catharanthus roseus) yielded the compounds vinblastine and vincristine, breakthroughs that dramatically raised survival rates for childhood leukemia worldwide."
    },
    {
      "category": "records",
      "text": "Until roughly a thousand years ago, Madagascar was roamed by towering flightless elephant birds—the heaviest birds ever known to live—whose enormous eggs held the volume of over 150 chicken eggs."
    },
    {
      "category": "quirky",
      "text": "During the late 17th and early 18th centuries, Madagascar's offshore island of Île Sainte-Marie served as a notorious buccaneer haven and still preserves one of the world's only dedicated pirate cemeteries."
    },
    {
      "category": "culture",
      "text": "Madagascar's national instrument, the valiha, is a cylindrical bamboo tube zither descended from Southeast Asian musical traditions whose plucked strings produce delicate, harp-like melodies."
    },
    {
      "category": "history",
      "text": "Crowned by wooden palaces and sacred pools, the UNESCO-listed Royal Hill of Ambohimanga served as the spiritual cradle of the Merina monarchy, guarded by gateways sealed with massive rolling stone discs."
    },
    {
      "category": "culture",
      "text": "Across Madagascar's central highlands, troupes in bright red coats and ruffled dresses perform hira gasy—all-day open-air folk operas blending brass music, acrobatic dance, and witty moralizing speeches."
    },
    {
      "category": "geography",
      "text": "Stretching roughly 645 kilometers along Madagascar's cyclone-swept eastern coast, the Canal des Pangalanes connects natural lagoons and man-made channels into one of the world's longest sheltered coastal waterways."
    },
    {
      "category": "nature",
      "text": "Named for its extraordinarily elongated neck, the endemic Madagascar giraffe weevil uses its jointed red-and-black body for male combat while females neatly roll single leaves into cradle tubes for their eggs."
    },
    {
      "category": "geography",
      "text": "After vast alluvial sapphire deposits were discovered in 1998, the tiny southwestern hamlet of Ilakaka exploded into a frontier boomtown, turning Madagascar into one of the world's leading sources of fine sapphires."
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
    },
    {
      "category": "history",
      "text": "The archipelago takes its English name from British sea captain John Marshall, who charted several of its eastern atolls in 1788 while sailing from Australia's early Sydney settlement to China."
    },
    {
      "category": "geography",
      "text": "Stretching roughly 48 kilometers along a narrow curving ribbon of coral sand, Majuro's main paved road connects the bustling capital district to the quiet farming village of Laura between ocean and lagoon."
    },
    {
      "category": "geography",
      "text": "With its highest natural elevation reaching just 10 meters above sea level on Likiep Atoll, the Marshall Islands ranks among the lowest-lying sovereign countries on Earth."
    },
    {
      "category": "science",
      "text": "In 1952, deep core drilling on Enewetak Atoll struck volcanic basalt more than 1,200 meters beneath coral limestone, providing decisive geological proof for Charles Darwin's theory of coral atoll formation."
    },
    {
      "category": "nature",
      "text": "The uninhabited northern atolls of Bikar and Bokak serve as protected marine sanctuaries where thousands of seabirds and Micronesia's largest nesting population of green sea turtles gather each year."
    },
    {
      "category": "nature",
      "text": "Giant clams—the largest living bivalve mollusks on Earth—thrive in warm Marshallese lagoons and are raised in local marine hatcheries to help replenish wild Pacific coral reefs."
    },
    {
      "category": "culture",
      "text": "Traditional Marshallese society follows a matrilineal system in which family clan identity, chiefly titles, and ancestral land rights pass down through the mother's lineage."
    },
    {
      "category": "culture",
      "text": "To survive droughts and typhoons, Marshallese cooks traditionally fermented ripe breadfruit inside leaf-lined earth pits to create bwiro, a preserved starchy paste capable of lasting for months."
    },
    {
      "category": "records",
      "text": "Packing more than 8,400 residents onto just 0.36 square kilometers of coral sand, Ebeye Island in the Marshall Islands is one of the most densely populated islands in the entire Pacific."
    },
    {
      "category": "quirky",
      "text": "Although an independent republic, the Marshall Islands uses the U.S. dollar and operates inside the U.S. Postal Service network, complete with domestic ZIP codes 96960 and 96970."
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
    },
    {
      "category": "history",
      "text": "Founded by Philip II of Macedon in the 4th century BCE near Bitola, the ancient city of Heraclea Lyncestis preserves a Roman theater and intricate early Christian floor mosaics."
    },
    {
      "category": "culture",
      "text": "Tetovo's Šarena Džamija, or Painted Mosque, dates to 1438 and was lavishly redecorated in 1833 with vivid floral and geometric murals covering both its interior and exterior walls."
    },
    {
      "category": "nature",
      "text": "In Lake Prespa, North Macedonia's uninhabited island of Golem Grad—nicknamed Snake Island—harbors ancient ruins, nesting great cormorants, Hermann's tortoises, and abundant harmless dice snakes."
    },
    {
      "category": "science",
      "text": "Southern North Macedonia's Alšar mine is the type locality of the rare mineral lorandite, which physicists have studied as a natural geochemical detector of ancient solar neutrinos."
    },
    {
      "category": "culture",
      "text": "Every July, the nearly deserted mountain village of Galičnik revives centuries-old rituals during its famed wedding festival, uniting one chosen couple amid traditional costumes, tapan drums, and folk dances."
    },
    {
      "category": "history",
      "text": "During the 1903 Ilinden Uprising against Ottoman rule, rebels briefly proclaimed the ten-day Kruševo Republic, issuing a manifesto calling for solidarity across all local ethnic and religious communities."
    },
    {
      "category": "records",
      "text": "Founded in 1961 in Struga, the Struga Poetry Evenings is one of the world's oldest international poetry festivals, having awarded its Golden Wreath to poets including Pablo Neruda and Seamus Heaney."
    },
    {
      "category": "quirky",
      "text": "Near Kratovo, natural erosion of volcanic tuff sculpted more than 120 towering rock pillars called Kuklica, or \"Stone Dolls,\" which local folklore imagines as a wedding party turned to stone."
    },
    {
      "category": "geography",
      "text": "Quarries at Sivec near Prilep yield pure-white dolomitic marble prized since antiquity and exported globally for modern landmarks, including the exterior cladding of Abu Dhabi's Sheikh Zayed Grand Mosque."
    },
    {
      "category": "nature",
      "text": "Rising above Bitola, Pelister National Park—the country's first, established in 1948—protects the rare five-needle Macedonian pine, a botanical relic from the Tertiary period, and twin glacial lakes called Pelister's Eyes."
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
    },
    {
      "category": "history",
      "text": "Proclaimed around 1236 by Mali Empire founder Sundiata Keita, the oral Manden Charter laid out principles of social peace and human dignity and is recognized by UNESCO as one of the world's oldest charters."
    },
    {
      "category": "history",
      "text": "Built in 1495 in Gao by Songhai ruler Askia Mohammad I, the UNESCO-listed Tomb of Askia rises 17 meters as a stepped earthen pyramid reflecting the wealth of the Songhai Empire."
    },
    {
      "category": "geography",
      "text": "Rising abruptly to 1,155 meters above the Sahel plains, the flat-topped sandstone mesa of Hombori Tondo is Mali's highest peak, standing beside the dramatic \"Hand of Fatima\" climbing spires."
    },
    {
      "category": "science",
      "text": "In 1987, water-well drillers in the Malian village of Bourakébougou accidentally tapped nearly pure underground hydrogen—later becoming the world's first producing natural hydrogen field powering a village with zero carbon emissions."
    },
    {
      "category": "records",
      "text": "Malian filmmaker Souleymane Cissé's Bambara-language masterpiece \"Yeelen\" won the 1987 Cannes Jury Prize, becoming the first sub-Saharan African film to capture a major competition award at Cannes."
    },
    {
      "category": "nature",
      "text": "Mali sits at the heart of West Africa's savanna shea belt, where wild karité trees—taking up to 15 to 20 years to bear fruit—are traditionally harvested by women to craft shea butter."
    },
    {
      "category": "quirky",
      "text": "Across Mali, an ancient social custom called sinankuya pairs specific families and ethnic groups in playful \"joking alliances,\" encouraging strangers to trade lighthearted insults that defuse tension and foster unity."
    },
    {
      "category": "science",
      "text": "Excavations at Djenné-Djenno uncovered a thriving walled settlement dating back to around 250 BCE, proving that complex, clustered urban societies flourished in West Africa centuries before Arab or European contact."
    },
    {
      "category": "culture",
      "text": "Cultivated across Mali for roughly 5,000 years, fonio is one of Africa's oldest domesticated grains—a tiny, fast-cooking millet that thrives in dry, sandy soils where most other cereals fail."
    },
    {
      "category": "culture",
      "text": "From the 1940s through the 1970s, portrait photographers Seydou Keïta and Malick Sidibé made Bamako a global beacon of black-and-white studio photography, capturing exuberant post-independence Malian style."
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
    },
    {
      "category": "records",
      "text": "Spanning 1.2 kilometers across Taungthaman Lake near Mandalay, U Bein Bridge—built around 1850 from salvaged palace timber—is widely recognized as the world's oldest and longest teakwood bridge."
    },
    {
      "category": "history",
      "text": "In 1961, Burmese diplomat U Thant became the first non-European Secretary-General of the United Nations, serving for a decade that included the Cuban Missile Crisis."
    },
    {
      "category": "history",
      "text": "Rising nearly 100 meters above Yangon, the gilded Shwedagon Pagoda is Myanmar's holiest Buddhist stupa, topped with a ceremonial spire encrusted with thousands of diamonds and rubies."
    },
    {
      "category": "geography",
      "text": "Myanmar's Myeik Archipelago scatters more than 800 mostly uninhabited limestone and granite islands across the Andaman Sea, traditionally navigated by the seafaring Moken people."
    },
    {
      "category": "geography",
      "text": "Extending into the eastern Himalayas, northern Myanmar's Kachin State contains Southeast Asia's highest peaks, led by snowcapped Hkakabo Razi near 5,881 meters."
    },
    {
      "category": "science",
      "text": "Geologists prize northern Myanmar's Mogok Valley for producing rare \"pigeon's blood\" rubies, formed where chromium-rich marble crystallized under intense tectonic heat and pressure."
    },
    {
      "category": "nature",
      "text": "Formally identified as a new species in 2020, the critically endangered Popa langur—a leaf-eating monkey with bright white eye rings—takes its name from the extinct volcano Mount Popa."
    },
    {
      "category": "culture",
      "text": "Myanmar is one of the few places on Earth where tea leaves are eaten as food: fermented lahpet leaves are tossed with nuts, sesame, and garlic into a beloved savory salad."
    },
    {
      "category": "culture",
      "text": "Chinlone, Myanmar's traditional cane-ball game, has no opposing teams; six players stand in a circle keeping a woven rattan ball aloft through continuous acrobatic kicks."
    },
    {
      "category": "quirky",
      "text": "Traditional Burmese names do not include inherited family surnames; instead, children are commonly given names beginning with letters linked to the weekday of their birth."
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
    },
    {
      "category": "geography",
      "text": "Lake Khövsgöl in northern Mongolia holds nearly 70 percent of the country's fresh water and lies in a tectonic valley linked to Siberia's Baikal Rift Zone."
    },
    {
      "category": "history",
      "text": "Northern and central Mongolia preserve over 1,000 Bronze Age \"deer stones\"—tall granite megaliths carved with stylized soaring reindeer dating back roughly 3,000 years."
    },
    {
      "category": "history",
      "text": "In 1924, Mongolia established the Mongolian People's Republic, becoming one of the world's earliest communist states before a peaceful 1990 revolution ushered in multiparty democracy."
    },
    {
      "category": "science",
      "text": "In 1981, cosmonaut Jügderdemidiin Gürragchaa flew aboard Soyuz 39 to Salyut 6, making Mongolia the second Asian nation—after Vietnam—to send a citizen into space."
    },
    {
      "category": "science",
      "text": "Dry sand avalanching down the towering slopes of Mongolia's Khongoryn Els dunes generates a deep, rumbling acoustic boom, earning them the nickname \"Singing Sands.\""
    },
    {
      "category": "nature",
      "text": "Mongolia's Gobi shelters the critically endangered wild Bactrian camel, a genetically distinct two-humped species able to drink brackish salt water to survive arid summers."
    },
    {
      "category": "culture",
      "text": "Traditional Mongolian felt tents, called gers, use a collapsible wooden lattice frame that nomadic families can dismantle, transport, and rebuild in just a few hours."
    },
    {
      "category": "culture",
      "text": "In western Mongolia's Altai Mountains, ethnic Kazakh hunters preserve a centuries-old tradition of hunting foxes on horseback alongside trained golden eagles."
    },
    {
      "category": "records",
      "text": "Mongolia ranks alongside China as one of the world's top two producers of raw cashmere, combed each spring from tens of millions of cold-adapted goats."
    },
    {
      "category": "quirky",
      "text": "Traditional Mongolian script, adapted from the Old Uyghur alphabet in the 13th century, is written vertically from top to bottom with columns reading from left to right."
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
    },
    {
      "category": "nature",
      "text": "Isolated rock pools like Matmata in Mauritania's Tagant Plateau shelter relict desert-adapted West African crocodiles, descendants of reptiles stranded when the Sahara dried thousands of years ago."
    },
    {
      "category": "history",
      "text": "During the 11th century, Sanhaja Amazigh nomads from present-day Mauritania launched the Almoravid Empire, expanding northward to found Marrakesh and rule across both Morocco and Muslim Spain."
    },
    {
      "category": "history",
      "text": "Excavated in southeastern Mauritania near the Malian border, the extensive stone ruins of Koumbi Saleh are widely thought by archaeologists to mark the capital of the medieval Ghana (Wagadou) Empire."
    },
    {
      "category": "geography",
      "text": "Rising to 915 meters near Zouérat, Mauritania's highest peak—Kediet ej Jill—is a dark massif so rich in magnetic iron-oxide ore that its slopes noticeably deflect handheld compass needles."
    },
    {
      "category": "geography",
      "text": "Bordering Senegal along Mauritania's southern edge, the Senegal River estuary sustains Diawling National Park, a restored delta wetland teeming with pelicans and flamingos right beside the Sahara."
    },
    {
      "category": "culture",
      "text": "In traditional Mauritanian griot music, strict gendered instrument roles prevail: women exclusively play the multi-stringed calabash harp called the ardin, while men accompany them on the four-string tidinit lute."
    },
    {
      "category": "culture",
      "text": "The remote Saharan oasis town of Oualata is renowned for its courtyard walls adorned with swirling crimson-and-white geometric clay frescoes painted exclusively by local women for weddings and festivals."
    },
    {
      "category": "quirky",
      "text": "For decades, shallow Nouadhibou Bay held one of the world's largest ship graveyards, cluttered with over 300 rusting trawlers and freighters abandoned by foreign owners before major salvage operations began."
    },
    {
      "category": "science",
      "text": "Perched along sandstone escarpments in south-central Mauritania, the 4,000-year-old dry-stone villages of Dhar Tichitt preserve some of the earliest archaeological evidence of pearl millet domestication in West Africa."
    },
    {
      "category": "records",
      "text": "Founded in Nouakchott in 1989, Mauritania's Tiviski became Africa's first commercial camel-milk dairy, pioneering a soft camel-milk cheese nicknamed \"Caravane\" that earned international culinary acclaim."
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
    },
    {
      "category": "history",
      "text": "In 1608, fugitive Italian master Caravaggio painted his monumental 'The Beheading of Saint John the Baptist'—the only artwork he ever signed—for St. John's Co-Cathedral in Valletta."
    },
    {
      "category": "history",
      "text": "Perched on an inland plateau, the walled city of Mdina—nicknamed the 'Silent City'—served as Malta's capital from antiquity through the medieval era and today bars almost all non-resident cars."
    },
    {
      "category": "culture",
      "text": "Malta's iconic street pastry, pastizzi, wraps crisp diamond-shaped phyllo around savory ricotta or curried mushy peas and is sold piping hot from tiny neighborhood bakeries called pastizzeriji."
    },
    {
      "category": "culture",
      "text": "With its golden limestone forts and colossal ocean-horizon water tanks at Malta Film Studios, Malta has doubled for ancient Rome and Westeros in blockbusters from 'Gladiator' to 'Game of Thrones.'"
    },
    {
      "category": "geography",
      "text": "Malta's archipelago has three inhabited islands—Malta, Gozo, and tiny Comino, whose crystal-clear Blue Lagoon draws thousands of summer swimmers despite the island having only a handful of permanent residents."
    },
    {
      "category": "nature",
      "text": "On a sheer rock stack off Gozo grows the rare 'Malta fungus'—actually a parasitic flowering plant once guarded under threat of death by the Knights of Malta for its supposed healing powers."
    },
    {
      "category": "nature",
      "text": "Fossil layers in Malta's Għar Dalam cave reveal that during the Ice Age, when lower sea levels linked the islands to Sicily, pygmy elephants and dwarf hippopotamuses roamed the archipelago."
    },
    {
      "category": "science",
      "text": "Scored into limestone at Misraħ Għar il-Kbir, mysterious prehistoric 'cart ruts' crisscross Malta in parallel grooves up to 60 centimeters deep, baffling archaeologists over their exact age and purpose."
    },
    {
      "category": "records",
      "text": "Opened in 1732 in Valletta, the gilded Teatru Manoel is one of Europe's oldest surviving working theaters—commissioned by the Knights of Malta to keep young knights out of mischief and restored as the national theater in 1960."
    },
    {
      "category": "quirky",
      "text": "Many Maltese Baroque churches feature twin facade dials for symmetry—often pairing a working clock with a calendar dial or static painted face—sparking playful local folklore that a mismatched clock is meant to confuse the devil."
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
    },
    {
      "category": "history",
      "text": "Fought off southeastern Mauritius in August 1810, the Battle of Grand Port was the French Navy's sole major victory over Britain during the Napoleonic Wars—a triumph still inscribed on Paris's Arc de Triomphe."
    },
    {
      "category": "nature",
      "text": "Reduced by habitat loss and pesticides to just four known wild birds in 1974, the endemic Mauritius kestrel rebounded to several hundred birds through one of wildlife conservation's most celebrated rescue programs."
    },
    {
      "category": "nature",
      "text": "Expanded into a botanical showcase by French naturalist Pierre Poivre in 1770, Mauritius's Sir Seewoosagur Ramgoolam Botanical Garden is one of the Southern Hemisphere's oldest, famous for giant Victoria amazonica water lilies."
    },
    {
      "category": "culture",
      "text": "Sold from bustling street stalls across the island, dholl puri—paper-thin flatbreads filled with spiced yellow split peas and rolled around bean curry and tomato rougaille—reigns as Mauritius's beloved national snack."
    },
    {
      "category": "geography",
      "text": "Sitting quietly inside the highland town of Curepipe, Trou aux Cerfs is a forest-lined dormant volcanic crater roughly 300 meters wide, preserving dramatic evidence of the hotspot volcanism that built Mauritius."
    },
    {
      "category": "records",
      "text": "Founded in Port Louis in 1812 to foster camaraderie between British governors and French settlers, the Mauritius Turf Club at Champ de Mars is the oldest horse-racing club in the Southern Hemisphere."
    },
    {
      "category": "culture",
      "text": "After visiting Mauritius in 1896, Mark Twain famously immortalized the island in \"Following the Equator,\" quoting a local boast that \"Mauritius was made first, and then heaven; and that heaven was copied after Mauritius.\""
    },
    {
      "category": "science",
      "text": "In a landmark rewilding experiment on Mauritius's offshore Île aux Aigrettes, conservationists introduced giant Aldabra tortoises to replace extinct native tortoises, successfully reviving seed dispersal for endangered ebony trees."
    },
    {
      "category": "geography",
      "text": "Towering 820 meters above northern Mauritius, the jagged peak of Pieter Both is famously crowned by a massive, precariously balanced boulder resembling a human head, named after a 17th-century Dutch governor-general."
    },
    {
      "category": "quirky",
      "text": "Since gaining independence in 1968, Mauritius has been one of a select handful of sovereign nations without a standing military, relying instead on its police force and a specialized paramilitary wing."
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
    },
    {
      "category": "history",
      "text": "Built in 1658 without mortar, Malé's Old Friday Mosque (Hukuru Miskiy) was constructed from interlocking blocks of reef coral intricately carved with Arabic calligraphy and floral motifs."
    },
    {
      "category": "history",
      "text": "In 1343, Moroccan traveler Ibn Battuta spent over a year in the Maldives as chief judge, recording his surprise that the Islamic sultanate was then ruled by a woman, Sultana Khadijah."
    },
    {
      "category": "culture",
      "text": "Bodu Beru—meaning 'big drum'—is the Maldives' signature traditional music and dance, driven by hollowed coconut-wood drums and rhythmic chanting that reflects centuries of cultural exchange with East Africa."
    },
    {
      "category": "culture",
      "text": "For centuries, Maldivian fishers have caught skipjack tuna one by one using pole-and-line gear rather than vast drift nets, making the archipelago's fishery a global model for low-bycatch sustainability."
    },
    {
      "category": "geography",
      "text": "Stretching roughly 820 kilometers north to south across the Indian Ocean, the Maldives straddles the Equator, placing Fuvahmulah and its southernmost Addu Atoll in the Southern Hemisphere."
    },
    {
      "category": "nature",
      "text": "Unlike the archipelago's classic ring-shaped multi-island atolls, southern Fuvahmulah is a single-island atoll harboring rare freshwater lakes, wetlands, and one of the world's most reliable year-round gatherings of tiger sharks."
    },
    {
      "category": "nature",
      "text": "Marine studies in the Maldives show that coral-grazing parrotfish generate most of the islands' powdery white sand, crunching dead reef rock with beak-like teeth and excreting tons of fine sediment each year."
    },
    {
      "category": "science",
      "text": "Opened in 2018 across deep, swift-flowing coral channels, the two-kilometer Sinamalé Bridge became the Maldives' first inter-island sea bridge, linking Malé directly to its international airport island by road."
    },
    {
      "category": "records",
      "text": "With islands scattered across hundreds of kilometers of ocean, the Maldives operates the world's largest commercial seaplane network, using floating wooden pontoons as everyday boarding terminals between resort lagoons."
    },
    {
      "category": "quirky",
      "text": "When tourism began in 1972 with the opening of Kurumba, the Maldives pioneered a 'one island, one resort' model that kept visitors on uninhabited islets until local-island guesthouses were legalized in 2009."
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
    },
    {
      "category": "science",
      "text": "Unearthed from Early Cretaceous sandstone in northern Malawi's Karonga district, the long-necked titanosaur Malawisaurus provided paleontology with some of the first well-preserved skull bones ever found for its giant group."
    },
    {
      "category": "history",
      "text": "Baptist minister John Chilembwe led a 1915 uprising against British colonial rule and forced labor in Nyasaland; today Malawi honors him as a national hero on banknotes and a January public holiday."
    },
    {
      "category": "culture",
      "text": "Played across Malawi on carved wooden boards or rows of holes scooped into the ground, bawo is an intricate seed-sowing strategy game whose shifting capture rules rival chess in tactical depth."
    },
    {
      "category": "records",
      "text": "Home to Africa's oldest continuously thriving commercial tea industry—launched in Mulanje in 1891 and expanded to Thyolo in 1908—Malawi's misty southern estates still produce brisk leaves prized in global blends."
    },
    {
      "category": "geography",
      "text": "Rising above 2,000 meters in northern Malawi, the Nyika Plateau is central Africa's largest montane grassland, rolling across mist-draped hills carpeted with over 200 species of wild orchids."
    },
    {
      "category": "nature",
      "text": "In 2016 and 2017, conservationists in Malawi executed one of history's largest elephant translocations, safely moving over 500 elephants from Liwonde and Majete reserves to repopulate Nkhotakota Wildlife Reserve."
    },
    {
      "category": "quirky",
      "text": "Malawi's commercial hub, Blantyre, was founded by Scottish missionaries in 1876 and named after the small Scottish mill town where explorer David Livingstone was born in 1813."
    },
    {
      "category": "quirky",
      "text": "Periodically, billions of tiny non-biting midges rise in towering, smoke-like clouds over Malawi's waters; local communities sweep the swarms into baskets and press them into dense, protein-rich kunga cakes."
    },
    {
      "category": "geography",
      "text": "Flowing roughly 400 kilometers south to join the Zambezi in Mozambique, the Shire River plunges through rocky gorges and rapids like Kapichira Falls, generating the majority of Malawi's hydroelectric power."
    },
    {
      "category": "science",
      "text": "In 1991, excavations at Uraha in northern Malawi yielded a 2.4-million-year-old lower jawbone—one of the oldest fossils ever attributed to the genus Homo, bridging East and South African hominin sites."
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
    },
    {
      "category": "science",
      "text": "Critically endangered in the wild, the smiling axolotl salamander of Xochimilco stays permanently aquatic and can regenerate lost limbs, spinal cord tissue, and even parts of its heart and brain."
    },
    {
      "category": "records",
      "text": "Discovered 300 meters beneath Naica in Chihuahua in 2000, the superheated Cave of the Crystals holds translucent selenite beams stretching over 11 meters—some of the largest natural crystals ever found."
    },
    {
      "category": "history",
      "text": "Over 3,000 years ago, the Olmec civilization along Mexico's Gulf Coast carved towering basalt heads—hauling boulders up to 25 tons dozens of kilometers without wheels or pack animals."
    },
    {
      "category": "culture",
      "text": "Mexico's acrobatic wrestling tradition, lucha libre, elevates colorful cloth masks into sacred symbols of a wrestler's identity—losing a 'mask versus mask' match means revealing one's face permanently."
    },
    {
      "category": "geography",
      "text": "Carved by six rivers in Chihuahua's Sierra Madre Occidental, the Copper Canyon network is larger and in places deeper than the Grand Canyon, spanned by the scenic El Chepe mountain railway."
    },
    {
      "category": "nature",
      "text": "The northern Gulf of California is the sole habitat of the vaquita, the world's smallest cetacean and most endangered marine mammal, recognizable by the dark rings around its eyes and lips."
    },
    {
      "category": "science",
      "text": "In 1940, 23-year-old Mexican engineer Guillermo González Camarena patented one of the world's earliest color television transmission systems, launching Mexico's first regular color broadcasts in 1963."
    },
    {
      "category": "quirky",
      "text": "Despite its Roman-sounding name, the Caesar salad was invented in Tijuana, Mexico, in 1924 by Italian-born restaurateur Caesar Cardini, who tossed available kitchen staples tableside during a holiday rush."
    },
    {
      "category": "nature",
      "text": "Standing in an Oaxaca churchyard, the ancient Tree of Tule is a Montezuma cypress with the stoutest trunk of any tree on Earth, confirmed by DNA testing to be a single organism."
    },
    {
      "category": "history",
      "text": "Spearheaded by Nobel Peace laureate Alfonso García Robles, the 1967 Treaty of Tlatelolco established Latin America and the Caribbean as the world's first populated nuclear-weapon-free zone."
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
    },
    {
      "category": "geography",
      "text": "Rising 4,095 meters in Sabah, granite-crowned Mount Kinabalu is Borneo's highest peak—still pushed skyward by roughly five millimeters a year—and shelters over 5,000 plant species, including more than 800 orchids."
    },
    {
      "category": "nature",
      "text": "Endemic to Borneo, Malaysia's riverside proboscis monkeys are unmistakable for the males' long pendulous noses—which amplify honking mating calls—and are agile swimmers equipped with partially webbed feet to cross rivers."
    },
    {
      "category": "nature",
      "text": "Off Sabah's coast, tiny Sipadan—Malaysia's only oceanic island—sits atop an extinct undersea volcano rising 600 meters from the seafloor, creating drop-offs frequented by sea turtles and swirling tornadoes of barracuda."
    },
    {
      "category": "records",
      "text": "In Malaysia's planned administrative capital of Putrajaya, Persiaran Sultan Salahuddin Abdul Aziz Shah loops for 3.4 kilometers around forested hills, making it the largest traffic roundabout in the world."
    },
    {
      "category": "culture",
      "text": "Just north of Kuala Lumpur, 272 vividly painted steps climb into the 400-million-year-old limestone caverns of Batu Caves, a major Hindu shrine guarded by a 42.7-meter golden statue of Lord Murugan."
    },
    {
      "category": "culture",
      "text": "Crafted along Peninsular Malaysia's east coast—especially in Kelantan—traditional wau bulan moon kites feature crescent-shaped tails and taut bamboo bows that hum in flight, inspiring Malaysia Airlines' winged kite emblem."
    },
    {
      "category": "history",
      "text": "Inside Sarawak's vast Niah Caves, archaeologists discovered a roughly 40,000-year-old human skull—among the earliest modern human remains in Southeast Asia—while locals still scale high bamboo poles there to harvest swiftlet nests."
    },
    {
      "category": "history",
      "text": "From 1841 to 1946—interrupted by World War II—Sarawak on Borneo was ruled as a dynastic realm, and from 1888 a British protectorate, by three generations of the British Brooke family, known as the 'White Rajahs.'"
    },
    {
      "category": "science",
      "text": "Opened in 2007 in Kuala Lumpur, the 9.7-kilometer SMART Tunnel doubles as a two-level commuter expressway in dry weather and seals off traffic to divert raging flash floods during tropical storms."
    },
    {
      "category": "quirky",
      "text": "Sarawak's capital, Kuching, sounds like the Malay word for cat, inspiring giant feline statues and a dedicated Cat Museum—even though historians suspect its name actually stemmed from a local fruit or creek."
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
    },
    {
      "category": "nature",
      "text": "Spotted by botanists on Google Earth in 2005, northern Mozambique's Mount Mabu protects southern Africa's largest mid-altitude rainforest and quickly yielded previously unknown species including a forest viper and pygmy chameleon."
    },
    {
      "category": "science",
      "text": "Too light to trigger buried explosives, trained African giant pouched rats known as HeroRATs sniffed out thousands of landmines in Mozambique, helping the nation declare itself officially mine-free in 2015."
    },
    {
      "category": "quirky",
      "text": "Prefabricated in Belgium in 1892 as a colonial governor's residence, Maputo's quirky Casa de Ferro was built entirely from sheet iron—only to prove far too hot in the tropical sun to ever house a governor."
    },
    {
      "category": "culture",
      "text": "Master sculptors of northern Mozambique's Makonde people carve dense African blackwood into dreamlike shetani spirit figures and intricate ujamaa \"trees of life\" uniting dozens of human forms in a single trunk."
    },
    {
      "category": "culture",
      "text": "Born in Maputo's neighborhoods in the mid-20th century, Mozambique's upbeat national dance music marrabenta takes its name from the Portuguese word for \"to break,\" recalling guitarists playing until their strings snapped."
    },
    {
      "category": "records",
      "text": "Opened across Maputo Bay in 2018 with a 680-meter main span, the Maputo–Katembe Bridge is Africa's longest suspension bridge, turning an hours-long coastal detour into a five-minute drive."
    },
    {
      "category": "history",
      "text": "In southern Mozambique's Inhambane province, the 12th-to-17th-century dry-stone walls of Manyikeni mark a coastal outpost of the medieval Great Zimbabwe network, linking inland goldfields with Indian Ocean dhow trade."
    },
    {
      "category": "geography",
      "text": "Rising to 2,436 meters along the rugged border with Zimbabwe, Mount Binga is Mozambique's highest peak—a towering quartzite massif in the Chimanimani range carved with waterfalls, caves, and rare highland flora."
    },
    {
      "category": "nature",
      "text": "Nutrient-rich ocean upwelling along Mozambique's southern Inhambane coast turns the waters off Praia do Tofo into one of the world's premier year-round gathering hotspots for gentle whale sharks and giant manta rays."
    },
    {
      "category": "history",
      "text": "Mozambique produced two towering icons of global sport: Maputo-born football legend Eusébio, winner of the 1965 Ballon d'Or for Portugal, and 800-meter champion Maria Mutola, who won Mozambique's first Olympic gold in 2000."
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
    },
    {
      "category": "geography",
      "text": "In Sossusvlei's Deadvlei clay pan, blackened camel thorn trees that died centuries ago still stand upright because the bone-dry desert air prevents their wood from decaying."
    },
    {
      "category": "science",
      "text": "High in Namibia's Khomas Highland, the High Energy Stereoscopic System uses five giant mirror telescopes to capture faint blue light flashes triggered by cosmic gamma rays hitting Earth's atmosphere."
    },
    {
      "category": "nature",
      "text": "Namibia harbors the world's largest free-roaming cheetah population, where local conservationists pioneered livestock-guarding dogs to help farmers protect herds and coexist peacefully with the swift cats."
    },
    {
      "category": "geography",
      "text": "Discovered in 1986 after cavers traced warm mist rising from a rocky fissure, northern Namibia's Dragon's Breath Cave conceals the world's largest known non-subglacial underground lake."
    },
    {
      "category": "culture",
      "text": "In northwestern Namibia, Himba women traditionally coat their skin and braided hair with otjize—a striking reddish paste of butterfat and ground ochre that shields against harsh sun and insects."
    },
    {
      "category": "history",
      "text": "Although Namibia gained independence from South Africa in 1990, the deep-water port of Walvis Bay and the offshore Penguin Islands remained a South African enclave until their peaceful handover in 1994."
    },
    {
      "category": "records",
      "text": "In 2012, southern Namibia's NamibRand Nature Reserve became Africa's first International Dark Sky Reserve, safeguarding some of the clearest, least light-polluted stargazing skies on Earth."
    },
    {
      "category": "culture",
      "text": "Many Herero women wear voluminous Victorian-style dresses paired with cow-horn-shaped headdresses called otjikaiva, transforming 19th-century missionary attire into a proud emblem of identity and resilience."
    },
    {
      "category": "quirky",
      "text": "Namibia's dollar is pegged one-to-one with the South African rand, meaning South African banknotes are legal tender across Namibia even though Namibian dollars cannot be spent in South Africa."
    },
    {
      "category": "nature",
      "text": "Across western Namibia's arid grasslands, millions of barren circular patches ringed by taller grass—called 'fairy circles'—have long sparked scientific debate between sand-termite engineering and plant self-organization."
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
    },
    {
      "category": "history",
      "text": "Before French colonial administrators moved the capital to Niamey in 1926, the historic walled city of Zinder—seat of the Sultanate of Damagaram—served as Niger's first colonial capital."
    },
    {
      "category": "culture",
      "text": "Nigerien Tuareg guitarists, including acclaimed artists Bombino and Mdou Moctar, have carried 'desert blues' (assouf) onto global stages by fusing traditional Saharan pentatonic rhythms with electric rock riffs."
    },
    {
      "category": "nature",
      "text": "Spanning roughly 86,200 square kilometers of dunes and desert steppe in eastern Niger, the Termit and Tin-Toumma National Nature Reserve is one of Africa's largest protected areas and a last refuge for wild addax antelope."
    },
    {
      "category": "science",
      "text": "Beneath northern Niger's desert plains lie some of the world's richest uranium ore deposits, mined around the town of Arlit since 1971 to supply fuel for nuclear reactors abroad."
    },
    {
      "category": "geography",
      "text": "Southeastern Niger shares the shallow, shifting basin of Lake Chad, whose seasonal marshes and mud islands expand and contract dramatically across the meeting point of four African nations."
    },
    {
      "category": "culture",
      "text": "Opened in 1959, Niamey's Boubou Hama National Museum breaks the traditional gallery mold by combining Hausa-inspired exhibition pavilions, a live artisan village, a botanical garden, and a zoo on one hillside campus."
    },
    {
      "category": "quirky",
      "text": "Niger's orange, white, and green tricolor flag with a central orange disc closely mirrors India's banner, though its orange stands for the northern Sahara and its green honors the fertile south."
    },
    {
      "category": "history",
      "text": "In March 1970, Niamey hosted the founding treaty conference of the international Francophonie's precursor agency, making Niger a historic birthplace of the global alliance of French-speaking nations."
    },
    {
      "category": "geography",
      "text": "Southwestern Niger's Dallol Bosso is a broad, fertile fossil river valley carved during wetter prehistoric eras, today sustaining groundwater-fed palm groves and farmland across an otherwise dry landscape."
    },
    {
      "category": "records",
      "text": "When taekwondo athlete Abdoul Razak Issoufou claimed silver at the 2016 Rio Olympics, he earned Niger only its second Olympic medal ever—ending a 44-year wait since boxer Issaka Daborg's 1972 bronze."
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
    },
    {
      "category": "history",
      "text": "Operating since 1498 in northern Nigeria, Kano's Kofar Mata indigo dye pits rank among Africa's oldest surviving craft centers, using deep clay-lined wells fed with wood ash and natural indigo."
    },
    {
      "category": "culture",
      "text": "In 1986, Nigerian playwright and poet Wole Soyinka became the first sub-Saharan African to win the Nobel Prize in Literature, honored for works blending Yoruba mythology with biting political satire."
    },
    {
      "category": "nature",
      "text": "Inside Bauchi State's Yankari Game Reserve, the crystal-clear Wikki Warm Spring gushes from a sandstone cliff at a steady 31 degrees Celsius year-round, forming a natural emerald swimming lagoon."
    },
    {
      "category": "culture",
      "text": "Along the Osun River, the UNESCO-listed Osun-Osogbo Sacred Grove preserves a remnant primary rainforest filled with Yoruba shrines and monumental modern sculptures created by local artisans and artist Susanne Wenger."
    },
    {
      "category": "geography",
      "text": "Built on wooden stilts over the Lagos Lagoon, the historic fishing neighborhood of Makoko navigates daily life by hand-paddled canoes along bustling watery alleys beside the Third Mainland Bridge."
    },
    {
      "category": "records",
      "text": "Nigeria is a global powerhouse in competitive English-language Scrabble, highlighted in 2015 when Wellington Jighere became the first African player ever to win the World Scrabble Championship."
    },
    {
      "category": "nature",
      "text": "Tucked inside bustling Lagos, the Lekki Conservation Centre boasts a 401-meter suspended canopy walkway—one of Africa's longest—winding above coastal swamp forest inhabited by mona monkeys and crocodiles."
    },
    {
      "category": "science",
      "text": "In 2002, Nigerian-born neuropathologist Dr. Bennet Omalu examined a former NFL player's brain and became the first to diagnose chronic traumatic encephalopathy (CTE) in American football, transforming global concussion research."
    },
    {
      "category": "geography",
      "text": "Rising roughly 1,600 meters above sea level near the Cameroon border, Nigeria's Mambilla Plateau enjoys a cool highland climate where sweeping grasslands and tea estates replace lowland tropical heat."
    },
    {
      "category": "quirky",
      "text": "During northern Nigeria's UNESCO-recognized Argungu Fishing Festival, thousands of fishermen dash simultaneously into the Matan Fada River using only traditional hand nets and floating gourds to catch the heaviest fish."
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
    },
    {
      "category": "science",
      "text": "In the late 1970s and 1980s, deaf children in Managua spontaneously created Nicaraguan Sign Language from scratch, giving linguists a rare real-time glimpse into how human languages evolve."
    },
    {
      "category": "history",
      "text": "Preserved in hardened volcanic mud in Managua, the roughly 2,100-year-old Footprints of Acahualinca capture ancient residents and animals striding across freshly fallen ash."
    },
    {
      "category": "culture",
      "text": "El Güegüense, a satirical colonial-era street drama mixing Spanish and Nahuatl with vibrant wooden masks and music, is recognized by UNESCO as a masterpiece of intangible cultural heritage."
    },
    {
      "category": "nature",
      "text": "Spanning northern Nicaragua's misty highlands, Bosawás is Central America's largest biosphere reserve, forming the heart of a vast rainforest sheltering harpy eagles and indigenous Mayangna and Miskito communities."
    },
    {
      "category": "quirky",
      "text": "After a devastating 1972 earthquake flattened central Managua, residents adopted an address system using vanished landmarks—giving directions like 'two blocks north of where the little tree used to be.'"
    },
    {
      "category": "records",
      "text": "Constructed between 1747 and 1814 with thick earthquake-resistant domes, León's brilliant white Basilica Cathedral is the largest cathedral in Central America and lets visitors walk across its sculpted roof."
    },
    {
      "category": "nature",
      "text": "Filling a volcanic caldera formed around 23,000 years ago, deep, spring-fed Apoyo Lagoon is a natural evolutionary laboratory where several endemic cichlid fish species evolved nowhere else on Earth."
    },
    {
      "category": "history",
      "text": "In 1856, American mercenary William Walker briefly seized Nicaragua's presidency and attempted to reinstate slavery before a coalition of Central American armies defeated and expelled his forces in 1857."
    },
    {
      "category": "geography",
      "text": "Lying 70 kilometers off Nicaragua's Caribbean coast, the English-Creole-speaking Corn Islands include Little Corn Island—a tranquil, reef-ringed getaway with no cars, paved roads, or motorbikes."
    },
    {
      "category": "culture",
      "text": "Every December 7, Nicaraguans celebrate La Gritería by strolling between candlelit home altars, shouting 'Who causes so much joy?' in exchange for traditional sweets, sugarcane, and handmade treats."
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
    },
    {
      "category": "history",
      "text": "Under the 1667 Treaty of Breda, the Dutch Republic relinquished its claim to New Amsterdam—modern New York City—while securing English recognition of Dutch control over Suriname and the tiny nutmeg-rich island of Run."
    },
    {
      "category": "history",
      "text": "Built between 1774 and 1781 across the living-room ceiling of a wool comber's house in Franeker, the UNESCO-listed Eise Eisinga Planetarium is the world's oldest continuously operating mechanical planetarium."
    },
    {
      "category": "culture",
      "text": "Dutch breakfast tables are famously topped with hagelslag—chocolate sprinkles shaken generously onto buttered bread—with the Netherlands consuming millions of kilograms of the sweet topping every year."
    },
    {
      "category": "geography",
      "text": "Because the Caribbean islands of Bonaire, Saba, and Sint Eustatius are special municipalities of the Netherlands, the famously flat European country's highest peak is actually Mount Scenery, an 870-meter volcano on Saba."
    },
    {
      "category": "nature",
      "text": "Despite being one of Europe's most densely populated countries, the Netherlands has built more than 60 vegetated wildlife overpasses—called ecoducts—letting red deer, badgers, and boars safely cross busy motorways."
    },
    {
      "category": "science",
      "text": "Headquartered in Veldhoven, Dutch tech giant ASML is the world's sole manufacturer of extreme ultraviolet (EUV) lithography machines, making the Netherlands indispensable to producing the planet's most advanced microchips."
    },
    {
      "category": "science",
      "text": "Dutch engineers at Philips helped reshape modern home media, introducing the compact audio cassette in 1963 and teaming up with Sony to launch the Compact Disc (CD) in 1982."
    },
    {
      "category": "records",
      "text": "In 2001, the Netherlands became the first country in the world to legalize same-sex marriage, with Amsterdam's mayor officiating four historic weddings just after midnight on April 1."
    },
    {
      "category": "records",
      "text": "Packed with high-tech, climate-controlled greenhouses—especially in the Westland region nicknamed the 'Glass City'—the tiny Netherlands ranks among the world's top agricultural exporters by value despite its small landmass."
    },
    {
      "category": "quirky",
      "text": "In the historic center of the Dutch village of Giethoorn, canals replace streets altogether, leaving residents to travel between thatched cottages by quiet electric boat and over 170 wooden footbridges."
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
    },
    {
      "category": "records",
      "text": "Despite having fewer than six million residents, Norway has won more medals—and more gold medals—at the Winter Olympic Games than any other nation in history."
    },
    {
      "category": "history",
      "text": "In December 1911, Norwegian explorer Roald Amundsen led the first expedition to reach the South Pole, arriving 34 days ahead of Robert Falcon Scott's British team using skis and sled dogs."
    },
    {
      "category": "history",
      "text": "Excavated in 1904 from a clay burial mound in Vestfold, the 9th-century Oseberg Ship is one of the finest surviving Viking vessels, originally interred as an ornate grave for two women."
    },
    {
      "category": "science",
      "text": "Around 1900, Norwegian physicist Kristian Birkeland used a magnetized sphere in a vacuum chamber to simulate how solar charged particles guided by Earth's magnetic field generate auroras, a theory confirmed by satellites decades later."
    },
    {
      "category": "geography",
      "text": "Norway administers Bouvet Island in the South Atlantic, a glacier-capped volcanic speck over 1,600 kilometers from Antarctica that is widely considered the most remote uninhabited island on Earth."
    },
    {
      "category": "nature",
      "text": "Near Bodø, the narrow Saltstraumen strait produces one of the world's strongest tidal currents, rushing roughly 400 million cubic meters of seawater through a 150-meter-wide channel every six hours."
    },
    {
      "category": "nature",
      "text": "Across the windswept plateau of Dovrefjell, wild herds of shaggy musk oxen roam free—descendants of animals brought from Greenland in the mid-20th century to restore a species vanished since the Ice Age."
    },
    {
      "category": "culture",
      "text": "Norway's beloved brunost (\"brown cheese\") is not a traditional cheese at all, but caramelized whey slow-boiled with milk and cream until it turns fudgy, sweet, and faintly tangy."
    },
    {
      "category": "quirky",
      "text": "In 1925, Norwegian carpenter Thor Bjørklund patented the flat-blade cheese slicer (ostehøvel), adapting the design of a carpenter's wood plane after growing frustrated with ragged knife-cut slices."
    },
    {
      "category": "records",
      "text": "Built on North Sea oil and gas revenues since the 1990s, Norway's Government Pension Fund Global is the world's largest sovereign wealth fund, holding shares in thousands of companies worldwide."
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
    },
    {
      "category": "geography",
      "text": "Sitting at 4,919 meters in Nepal's northern Manang district, glacial Tilicho Lake ranks among the highest large natural lakes on Earth."
    },
    {
      "category": "records",
      "text": "Lukla's Tenzing-Hillary Airport, the gateway to Nepal's Khumbu region, features a 527-meter runway pitched at nearly a 12 percent slope between a mountain wall and a cliff drop."
    },
    {
      "category": "history",
      "text": "Before King Prithvi Narayan Shah unified Nepal in 1768–1769, three rival Malla kingdoms built the richly carved brick-and-timber Durbar Squares of Kathmandu, Patan, and Bhaktapur."
    },
    {
      "category": "history",
      "text": "Recruited into British military service since 1815—first by the East India Company and later the British Army—Nepalese Gurkha soldiers became renowned worldwide for their endurance and curved kukri knives."
    },
    {
      "category": "culture",
      "text": "During Nepal's five-day Tihar festival, an entire day called Kukur Tihar honors dogs with marigold garlands, crimson forehead blessings, and festive meals."
    },
    {
      "category": "culture",
      "text": "In central Nepal, traditional Gurung honey hunters descend sheer cliffs on handmade bamboo rope ladders to harvest wild honey from giant Himalayan honeybee hives."
    },
    {
      "category": "nature",
      "text": "Chitwan National Park in Nepal's southern lowlands shelters a vital wild population of greater one-horned rhinoceroses alongside the critically endangered, narrow-snouted gharial crocodile."
    },
    {
      "category": "nature",
      "text": "More than 30 species of wild rhododendron bloom across Nepal's mountain slopes each spring, led by the crimson tree rhododendron, the country's national flower."
    },
    {
      "category": "science",
      "text": "Genetic studies show Nepal's high-altitude Sherpa communities carry adaptations—including variants in the EPAS1 gene—that optimize oxygen use without dangerously thickening blood."
    },
    {
      "category": "quirky",
      "text": "Nepal's Himalayas popularized the legend of the Yeti worldwide, yet modern DNA analyses of alleged Yeti hair and bone relics have traced them to regional bears and a domestic dog."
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
    },
    {
      "category": "history",
      "text": "British whaling captain John Fearn became the first European to sight Nauru in 1798, naming it \"Pleasant Island\" for its lush palm groves and welcoming canoes offshore."
    },
    {
      "category": "history",
      "text": "During World War II, Japanese forces occupied Nauru from 1942 to 1945, building its airstrip and deporting roughly 1,200 Nauruans to Chuuk—whose January 31, 1946 return date later inspired Independence Day."
    },
    {
      "category": "geography",
      "text": "Command Ridge, the highest natural point on Nauru, still preserves rusted Japanese coastal artillery guns and a weathered concrete communications bunker overlooking the Pacific Ocean."
    },
    {
      "category": "nature",
      "text": "Along Nauru's eastern shore, Anibare Bay curves into a wide crescent of white coral sand framed by jagged limestone sea stacks sculpted over millennia by pounding Pacific surf."
    },
    {
      "category": "science",
      "text": "Perched atop an extinct volcanic seamount rising more than 4,000 meters from the abyssal seafloor, Nauru is ringed by a narrow coral reef that plunges steeply into deep ocean water."
    },
    {
      "category": "science",
      "text": "For generations, Nauruans practiced a rare traditional form of Pacific aquaculture, gathering tiny wild milkfish fry from coastal reef pools to raise inside sheltered inland ponds."
    },
    {
      "category": "culture",
      "text": "Nauruans long practiced the traditional sport of capturing wild frigatebirds mid-air using weighted lassos called abio, then taming the prized seabirds to perch on wooden coastal roosts."
    },
    {
      "category": "culture",
      "text": "Every October 26, Nauru celebrates Angam Day, marking the 1932 milestone when the indigenous population climbed back to 1,500—the survival threshold once deemed essential for the nation's future."
    },
    {
      "category": "records",
      "text": "Completed in 1977, Nauru's state investment trust built the 52-story Nauru House in Melbourne, which briefly stood as the tallest skyscraper in Australia's second-largest city."
    },
    {
      "category": "quirky",
      "text": "Because flat land on Nauru is so scarce, traffic lights and barriers halt cars along the island's coastal highway whenever aircraft land or take off from Nauru International Airport's runway."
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
    },
    {
      "category": "records",
      "text": "On May 29, 1953, New Zealand beekeeper and mountaineer Edmund Hillary and Sherpa Tenzing Norgay became the first climbers confirmed to reach the summit of Mount Everest."
    },
    {
      "category": "geography",
      "text": "Carved by Ice Age glaciers along the South Island's Fiordland coast, Milford Sound is actually a saltwater fjord whose sheer gneiss and diorite cliffs plunge hundreds of meters beneath the surface."
    },
    {
      "category": "nature",
      "text": "Endemic to New Zealand's protected sanctuaries, the tuatara resembles a spiky lizard but is the sole surviving member of a reptile order that thrived alongside dinosaurs over 200 million years ago."
    },
    {
      "category": "nature",
      "text": "Standing in Northland's Waipoua Forest, the giant kauri tree Tāne Mahuta—estimated at 1,250 to 2,500 years old—boasts a massive trunk measuring nearly 14 meters in circumference."
    },
    {
      "category": "history",
      "text": "First signed on February 6, 1840 in the Bay of Islands between the British Crown and Māori chiefs, the Treaty of Waitangi is widely regarded as New Zealand's founding document."
    },
    {
      "category": "science",
      "text": "Spanning more than 4,300 square kilometers of South Island high country, the Aoraki Mackenzie International Dark Sky Reserve shields pristine night skies around the Mount John astronomical observatory."
    },
    {
      "category": "culture",
      "text": "Prized by Māori for centuries as a sacred treasure, pounamu—green jade from South Island rivers—is carved into heirloom pendants and inspires the island's Māori name, Te Waipounamu."
    },
    {
      "category": "culture",
      "text": "Filmmaker Peter Jackson shot \"The Lord of the Rings\" across more than 150 New Zealand locations, and later rebuilt his temporary Waikato sheep-farm set for \"The Hobbit\" into the permanent Hobbiton village."
    },
    {
      "category": "records",
      "text": "In 1988, New Zealand entrepreneur A. J. Hackett opened the world's first permanent commercial bungee-jumping site at the historic Kawarau Gorge Suspension Bridge near Queenstown."
    },
    {
      "category": "quirky",
      "text": "In 2017, New Zealand passed landmark legislation granting legal personhood to the Whanganui River, recognizing the waterway as a living entity represented by joint Māori and Crown guardians."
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
    },
    {
      "category": "geography",
      "text": "Rising roughly 3,000 meters in northern Oman, Jebel Shams—\"Mountain of the Sun\"—overlooks Wadi Ghul, a sheer rocky gorge nicknamed the \"Grand Canyon of Arabia.\""
    },
    {
      "category": "history",
      "text": "Built mainly between the 12th and 17th centuries from sun-dried mudbrick, Oman's UNESCO-listed Bahla Fort is encircled by a defensive wall stretching roughly 12 kilometers around its oasis."
    },
    {
      "category": "history",
      "text": "From the 11th to 15th centuries, the Omani coastal city of Qalhat prospered as a major Indian Ocean trading port praised in the travel accounts of both Marco Polo and Ibn Battuta."
    },
    {
      "category": "culture",
      "text": "Opened in 2011, Muscat's Royal Opera House was the Arabian Peninsula's first dedicated opera house, pairing gleaming Omani marble craftsmanship with world-class stage acoustics."
    },
    {
      "category": "culture",
      "text": "For centuries, shipwrights in the coastal town of Sur have handcrafted wooden dhows without blueprints, shaping imported Indian teak into ocean-going trading vessels."
    },
    {
      "category": "nature",
      "text": "Off Oman's coast lives a genetically isolated pod of Arabian Sea humpback whales—the only humpback whales on Earth that never migrate to polar feeding grounds."
    },
    {
      "category": "nature",
      "text": "After the Arabian oryx vanished from the wild in 1972, Oman's Jiddat al-Harasis desert hosted the landmark 1982 reintroduction that returned the striking white antelope to Arabia."
    },
    {
      "category": "science",
      "text": "Oman's arid gravel plains rank among Earth's most productive hunting grounds for desert meteorites, yielding rare specimens blasted off both the Moon and Mars."
    },
    {
      "category": "records",
      "text": "Muscat's Sultan Qaboos Grand Mosque houses a 21-ton handwoven Persian carpet of 1.7 billion knots that held the record as the world's largest single-piece carpet from 2001 to 2007."
    },
    {
      "category": "quirky",
      "text": "Unlike its skyscraper-studded Gulf neighbors, Muscat restricts building heights and encourages whitewashed facades with traditional arches, keeping Oman's capital famously low-rise."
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
    },
    {
      "category": "history",
      "text": "In 1698, Scotland attempted to establish a trading colony called New Caledonia on Panama's Caribbean coast; its catastrophic failure nearly bankrupted Scotland and helped trigger the 1707 union with England."
    },
    {
      "category": "records",
      "text": "Cultivated on the misty volcanic slopes of Boquete, Panama's floral Gesha coffee—descended from Ethiopian seedlings—regularly shatters global auction records, fetching thousands of dollars per kilogram."
    },
    {
      "category": "nature",
      "text": "Panama's national symbol, the vibrant Panamanian golden frog, waves its front feet in semaphore signals to communicate beside loud mountain streams, though chytrid fungus has driven it into captive-breeding arks."
    },
    {
      "category": "geography",
      "text": "Rising 3,474 meters in western Panama, dormant Volcán Barú is the country's highest mountain—and on clear mornings, hikers at its summit can glimpse both the Pacific Ocean and the Caribbean Sea."
    },
    {
      "category": "culture",
      "text": "Panama's prized national dress, the pollera, requires months of intricate hand-stitching and lacework and is crowned with shimmering hair ornaments called tembleques traditionally crafted from pearls or fish scales."
    },
    {
      "category": "history",
      "text": "Founded in 1519 as the first permanent European city on the Pacific coast of the Americas, Panamá Viejo was sacked by privateer Henry Morgan in 1671, prompting survivors to build walled Casco Viejo."
    },
    {
      "category": "quirky",
      "text": "Serving as an isolated penal colony from 1919 to 2004 inadvertently shielded Panama's Pacific island of Coiba from logging, leaving pristine rainforests and coral reefs now protected as a UNESCO site."
    },
    {
      "category": "culture",
      "text": "Panama City native Mariano Rivera, baseball's all-time leader with 652 career saves, became the first player ever unanimously elected to the U.S. Baseball Hall of Fame in 2019."
    },
    {
      "category": "geography",
      "text": "Panama City's Metropolitan Natural Park is one of the few protected tropical dry forests inside a national capital's limits, sheltering sloths, toucans, and Geoffroy's tamarins beside skyscrapers."
    },
    {
      "category": "science",
      "text": "With tropical forests carpeting more than half its territory, Panama is one of the world's very few carbon-negative countries, absorbing more atmospheric carbon dioxide than it emits."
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
    },
    {
      "category": "geography",
      "text": "Deep in Peru's Amazon rainforest, the Shanay-Timpishka ('Boiling River') flows for several kilometers at temperatures approaching boiling, heated by deep geothermal faults far from any active volcano."
    },
    {
      "category": "history",
      "text": "Founded in 1551 by royal charter in Lima, the National University of San Marcos is the oldest continuously operating university in the Americas."
    },
    {
      "category": "history",
      "text": "Built along Peru's northern coast by the pre-Inca Chimú Empire, the vast walled metropolis of Chan Chan remains the largest ancient adobe brick city in the Americas."
    },
    {
      "category": "culture",
      "text": "Every year in Cusco's Apurímac gorge, Quechua communities hand-braid fresh mountain grass to rebuild Q'eswachaka—the last surviving Inca-style woven suspension bridge—in a UNESCO-listed communal ritual."
    },
    {
      "category": "culture",
      "text": "Nicknamed the 'White City,' southern Peru's Arequipa was built largely from pale volcanic ash stone called sillar, giving its colonial plazas a luminous glow beneath volcano El Misti."
    },
    {
      "category": "nature",
      "text": "Stretching from Andean cloud forests into lowland Amazon jungle, Peru's Manú National Park shelters over 1,000 bird species—making it one of Earth's most biodiverse protected reserves."
    },
    {
      "category": "science",
      "text": "Built roughly 2,300 years ago in Peru's coastal desert, the 13 stone towers of Chankillo form the oldest known solar observatory in the Americas, marking solstices across the horizon."
    },
    {
      "category": "science",
      "text": "At Maras in Peru's Sacred Valley, more than 3,000 terraced evaporation ponds fed by a salty mountain spring have harvested pink Andean salt using pre-Inca hydraulic engineering for over a millennium."
    },
    {
      "category": "records",
      "text": "Peru's northern coast at Puerto Chicama boasts the world's longest rideable left-hand surfing wave, and Peru became the first country to legally protect surf breaks under national law."
    },
    {
      "category": "quirky",
      "text": "Created in Lima in 1935, bright-yellow, lemon-verbena-flavored Inca Kola became such a national obsession that it outsold Coca-Cola in Peru for decades until Coca-Cola bought a half-stake in 1999."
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
    },
    {
      "category": "geography",
      "text": "Rising 4,509 meters, Mount Wilhelm is Papua New Guinea's highest peak and occasionally receives light dustings of snow despite sitting just a few degrees south of the equator."
    },
    {
      "category": "geography",
      "text": "In 1994, simultaneous eruptions of the Tavurvur and Vulcan vents inside Rabaul's flooded caldera buried the town of Rabaul in volcanic ash, forcing East New Britain's capital to relocate to Kokopo."
    },
    {
      "category": "history",
      "text": "In 1942, Australian troops and Indigenous Papuan carriers fought a grueling World War II campaign along the steep, jungle-cloaked Kokoda Track to halt Japan's overland advance toward Port Moresby."
    },
    {
      "category": "culture",
      "text": "Across Milne Bay's Trobriand Islands, seafaring communities maintain the Kula ring, a ceremonial exchange network where red shell necklaces and white shell armbands circulate in opposite directions."
    },
    {
      "category": "culture",
      "text": "Papua New Guinea is the only country on Earth where rugby league reigns as the undisputed national sport, inspiring passionate nationwide devotion for its national squad, the Kumuls."
    },
    {
      "category": "nature",
      "text": "Papua New Guinea's rugged cloud forests harbor most of the world's tree-kangaroo species—agile marsupials that evolved to climb high into rainforest canopies rather than hop across open plains."
    },
    {
      "category": "records",
      "text": "Discovered in Papua New Guinea's rainforests in 2009, the tiny frog Paedophryne amauensis averages just 7.7 millimeters in length, ranking among the smallest known vertebrate species on Earth."
    },
    {
      "category": "science",
      "text": "Genomic studies reveal that Indigenous Papua New Guineans carry some of the highest proportions of Denisovan ancestry in the world—up to roughly five percent—preserving clues to ancient hominin encounters."
    },
    {
      "category": "quirky",
      "text": "In the Trobriand Islands, British-introduced cricket was reinvented into an exuberant local spectacle featuring unlimited players per team, intricate body paint, rhythmic chanting, and dances after wickets."
    },
    {
      "category": "quirky",
      "text": "For half a century after independence, rugged mountains left Port Moresby with no overland road link to Lae or the main highway network until Connect PNG crews punched through a rough corridor in 2026."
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
    },
    {
      "category": "geography",
      "text": "Bohol's Chocolate Hills consist of more than 1,200 strikingly uniform, grass-covered limestone cones that turn deep cocoa-brown during the dry season."
    },
    {
      "category": "geography",
      "text": "Rising in southeastern Luzon, Mount Mayon is celebrated by volcanologists for its near-perfect conical silhouette, sculpted by frequent explosive and lava-flow eruptions."
    },
    {
      "category": "records",
      "text": "Founded in 1975, the Philippine Basketball Association is Asia's oldest professional basketball league—and the second-oldest continuously operating pro league in the world after the NBA."
    },
    {
      "category": "history",
      "text": "Founded in Manila in 1611, the University of Santo Tomas holds the oldest extant university charter in Asia, predating Harvard University by a quarter century."
    },
    {
      "category": "history",
      "text": "Hand-carved into steep northern Luzon mountainsides by the Ifugao people, the UNESCO-listed Rice Terraces of the Cordilleras have been fed by highland forest irrigation systems for centuries."
    },
    {
      "category": "science",
      "text": "Established in Los Baños in 1960, the International Rice Research Institute released the high-yield \"IR8\" dwarf rice variety in 1966, helping spark Asia's Green Revolution."
    },
    {
      "category": "nature",
      "text": "The critically endangered Philippine eagle, one of Earth's largest forest raptors with a two-meter wingspan, lives exclusively on four Philippine islands—chiefly Mindanao."
    },
    {
      "category": "culture",
      "text": "The Philippines celebrates one of the world's longest Christmas seasons, with star-shaped parol lanterns and festive carols appearing as early as September 1—the first of the \"ber\" months."
    },
    {
      "category": "culture",
      "text": "Completed in 1824 in Las Piñas near Manila, the historic Bamboo Organ is a rare working pipe organ built with more than 900 sounding pipes crafted from cured bamboo."
    },
    {
      "category": "quirky",
      "text": "Filipino entrepreneur Roberto del Rosario developed the Sing-Along System in 1975 and patented it in 1983 and 1986, helping cement karaoke as a staple of Filipino social life."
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
    },
    {
      "category": "geography",
      "text": "Sitting above 4,000 meters in northern Pakistan, the Deosai Plains form one of Earth's highest plateaus, turning into a wildflower-strewn summer haven for Himalayan brown bears."
    },
    {
      "category": "science",
      "text": "Along Balochistan's Makran coast, tectonic pressure fuels active mud volcanoes in Hingol National Park—including Chandragup, which periodically burps cool gray mud and methane gas."
    },
    {
      "category": "history",
      "text": "Dating from the 5th century BCE to the 5th century CE, the ancient ruins of Taxila flourished as a renowned crossroads of Buddhist scholarship and Greco-Buddhist Gandharan art."
    },
    {
      "category": "history",
      "text": "In 2014, Pakistani education advocate Malala Yousafzai became the youngest Nobel Prize laureate in history, sharing the Nobel Peace Prize at age 17."
    },
    {
      "category": "records",
      "text": "Completed in 1976 across the Indus River, Pakistan's Tarbela Dam is the world's largest conventional earth-filled water dam by structural volume, supplying vital hydropower and irrigation."
    },
    {
      "category": "records",
      "text": "Pakistani squash legend Jahangir Khan compiled one of top-level sport's greatest unbeaten streaks, winning 555 consecutive professional matches between 1981 and 1986."
    },
    {
      "category": "culture",
      "text": "Each July, teams from Chitral and Gilgit-Baltistan clash in freestyle polo at Shandur Pass—at roughly 3,700 meters, widely celebrated as the world's highest polo ground."
    },
    {
      "category": "culture",
      "text": "Qawwali, a centuries-old South Asian tradition of hypnotic Sufi devotional music, reached global audiences largely through the soaring voice of Pakistani master Nusrat Fateh Ali Khan."
    },
    {
      "category": "nature",
      "text": "The murky waters of Pakistan's Indus River harbor the endangered Indus River dolphin, a functionally blind freshwater mammal that hunts and navigates using echolocation."
    },
    {
      "category": "quirky",
      "text": "In 1986, two brothers in Lahore created \"Brain,\" widely recognized as the first computer virus for IBM-compatible PCs—and embedded their real shop address and phone number inside its code."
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
    },
    {
      "category": "science",
      "text": "Polish mathematician Marian Rejewski first cracked Germany's Enigma cipher in late 1932, before joining Jerzy Różycki and Henryk Zygalski to build decryption tools they shared with Allied intelligence in 1939."
    },
    {
      "category": "science",
      "text": "In 1853, Polish pharmacist Ignacy Łukasiewicz refined kerosene from crude oil to create a practical kerosene lamp, then helped establish one of the world's earliest commercial oil fields at Bóbrka in 1854."
    },
    {
      "category": "history",
      "text": "Born from a 1980 strike led by electrician Lech Wałęsa at the Gdańsk Shipyard, Solidarity became the first independent trade union recognized in a Soviet-bloc nation, helping catalyze the end of communist rule in Europe."
    },
    {
      "category": "history",
      "text": "Preserved in waterlogged peat in north-central Poland, the 2,700-year-old fortified settlement of Biskupin reveals neatly aligned Iron Age timber houses built on a marshy lake island along parallel log-paved streets."
    },
    {
      "category": "culture",
      "text": "Although composer Frédéric Chopin died and was buried in Paris in 1849, his elder sister smuggled his preserved heart back to Warsaw, where it remains sealed inside a pillar of Holy Cross Church."
    },
    {
      "category": "culture",
      "text": "In the southern village of Zalipie, residents adorn cottages, barns, wells, and even doghouses with vibrant hand-painted floral motifs—a folk tradition originally begun to cover soot stains from wood-burning stoves."
    },
    {
      "category": "quirky",
      "text": "During World War II, Polish soldiers adopted an orphaned Syrian brown bear named Wojtek and formally enlisted him as a private so he could sail to Italy, where he helped haul artillery crates at Monte Cassino."
    },
    {
      "category": "geography",
      "text": "Stretching across southern Poland between Kraków and Katowice, the Błędów Desert is Central Europe's largest expanse of loose sand, formed largely after medieval forest clearing for local mining exposed glacial deposits."
    },
    {
      "category": "nature",
      "text": "Poland shelters one of the world's largest breeding populations of white storks, with tens of thousands of pairs migrating from Africa each spring to build massive twig nests atop barns, chimneys, and utility poles."
    },
    {
      "category": "records",
      "text": "Completed in 1913 in Wrocław, the UNESCO-listed Centennial Hall featured a 65-meter reinforced concrete dome—the largest of its kind in the world when built—pioneering modern concrete engineering."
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
    },
    {
      "category": "geography",
      "text": "Rising 1,030 meters in the town of Halhul near Hebron, Mount Nabi Yunis is the highest peak in the West Bank, crowning its terraced limestone highlands."
    },
    {
      "category": "history",
      "text": "Completed in 691 CE in East Jerusalem's Old City, the octagonal Dome of the Rock is one of the oldest surviving monuments of Islamic architecture, famed for its gilded dome and mosaics."
    },
    {
      "category": "history",
      "text": "In Hebron's Old City, the monumental stone enclosure of the Ibrahimi Mosque—also known as the Cave of the Patriarchs—was built under Herod the Great in the 1st century BCE."
    },
    {
      "category": "records",
      "text": "At the 8th-century Umayyad estate of Hisham's Palace in the Jordan Valley, a restored bathhouse floor mosaic spanning over 820 square meters ranks among the largest intact ancient mosaics in the Levant."
    },
    {
      "category": "science",
      "text": "In 1947, Bedouin shepherds exploring dry limestone caves at Qumran uncovered the first Dead Sea Scrolls—2,000-year-old parchment and papyrus manuscripts preserved by arid desert air."
    },
    {
      "category": "nature",
      "text": "The Palestine sunbird, a tiny nectar-feeding songbird whose males flash iridescent emerald and metallic-blue plumage, is Palestine's national bird and thrives in gardens and scrubland."
    },
    {
      "category": "nature",
      "text": "Terraced hills across the West Bank sustain ancient olive groves, including the monumental Al-Badawi tree in Al-Walaja, traditionally believed to be several thousand years old though its exact age remains unverified."
    },
    {
      "category": "culture",
      "text": "Artisans in Hebron have practiced hand-blown glassmaking since Roman times, melting recycled glass in clay furnaces into distinctive cobalt-blue, turquoise, and amber vessels."
    },
    {
      "category": "culture",
      "text": "Musakhan—sumac-roasted chicken layered over taboon flatbread soaked in olive oil, caramelized onions, and toasted pine nuts—is widely cherished as Palestine's national dish."
    },
    {
      "category": "quirky",
      "text": "Founded in 1994 in the West Bank village of Taybeh, Taybeh Brewing Company became the Middle East's first modern microbrewery and launched an annual Palestinian Oktoberfest in 2005."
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
    },
    {
      "category": "culture",
      "text": "Born in Lisbon's working-class quarters in the early 19th century, fado music pairs the pear-shaped Portuguese guitar with soulful vocals steeped in saudade, a bittersweet longing with no exact English equivalent."
    },
    {
      "category": "culture",
      "text": "Portugal's famed custard tarts, pastéis de nata, trace back to Lisbon's Jerónimos Monastery, where monks used egg whites to starch their habits and turned the surplus yolks into golden pastries."
    },
    {
      "category": "history",
      "text": "On April 25, 1974, military officers ended Western Europe's longest-running dictatorship in the nearly bloodless Carnation Revolution, named after the red carnations civilians slipped into soldiers' rifle barrels."
    },
    {
      "category": "geography",
      "text": "Far out in the Atlantic, Portugal's volcanic Azores archipelago straddles the junction of three tectonic plates and includes Mount Pico, the nation's highest summit at 2,351 meters."
    },
    {
      "category": "nature",
      "text": "On the Atlantic island of Madeira, the UNESCO-listed Laurisilva is the world's largest surviving laurel forest, a misty subtropical ecosystem that blanketed much of southern Europe millions of years ago."
    },
    {
      "category": "records",
      "text": "Opened in 1998 across the Tagus River outside Lisbon, the Vasco da Gama Bridge spans 12.3 kilometers of cable-stayed roadway and viaducts, making it the longest bridge in the European Union."
    },
    {
      "category": "science",
      "text": "Starting in the 15th century, engineers on mountainous Madeira carved over 2,000 kilometers of narrow stone aqueducts called levadas along sheer cliffs to channel rainwater from the lush north to arid southern slopes."
    },
    {
      "category": "history",
      "text": "Demarcated in 1756 to safeguard port wine production, northern Portugal's Douro Valley is one of the world's oldest officially regulated wine regions, lined with centuries-old schist terraces."
    },
    {
      "category": "quirky",
      "text": "In the hilltop village of Monsanto near the Spanish border, centuries-old cottages are squeezed directly beneath and between colossal granite boulders that serve as ready-made roofs, walls, and doorways."
    },
    {
      "category": "science",
      "text": "In the 15th century, Portuguese shipwrights developed the agile, lateen-rigged caravel, whose triangular sails let mariners tack into headwinds and pioneer open-ocean routes down Africa's coast."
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
    },
    {
      "category": "history",
      "text": "During World War II, the coral island of Peleliu endured one of the Pacific's fiercest battles, leaving rusted tanks, bunkers, and sunken aircraft scattered across its jungles and reefs."
    },
    {
      "category": "history",
      "text": "In 1979, Palauans approved one of the world's first nuclear-free national constitutions, prohibiting nuclear weapons and radioactive materials unless cleared by a 75 percent referendum supermajority."
    },
    {
      "category": "geography",
      "text": "Despite having fewer than 20,000 residents, Palau is divided into 16 self-governing states—each with its own constitution and governor—spanning more than 300 islands across the western Pacific."
    },
    {
      "category": "culture",
      "text": "Traditional Palauan wealth centers on udoud, prized ancient beads of imported glass and fired ceramic whose lineages are carefully tracked and still exchanged at weddings and funerals."
    },
    {
      "category": "culture",
      "text": "In Palau's traditional ngasech ceremony, a first-time mother undergoes herbal steam baths and is anointed with golden turmeric and coconut oil before being formally presented to her clan."
    },
    {
      "category": "nature",
      "text": "Palau's national bird, the endemic biib—or Palau fruit dove—flashes vivid green, magenta, and golden plumage while sounding its resonant booming call across the archipelago's forests."
    },
    {
      "category": "nature",
      "text": "Palau's coastal seagrass meadows shelter one of the Pacific's most isolated populations of dugongs, gentle plant-eating marine mammals strictly protected throughout the nation's waters."
    },
    {
      "category": "records",
      "text": "Covering roughly five hectares on Babeldaob, Lake Ngardok is the largest natural freshwater lake in Micronesia and forms a Ramsar-listed wetland refuge for Palau's small, locally vulnerable population of saltwater crocodiles."
    },
    {
      "category": "science",
      "text": "Marine biologists study corals in Palau's naturally warm, low-pH bays, where hardy reefs thrive in acidic waters similar to global ocean conditions projected for the coming century."
    },
    {
      "category": "quirky",
      "text": "Palau's tiny Angaur State lists Japanese alongside Palauan and English as an official language in its constitution, a lingering legacy of early-twentieth-century Japanese administration."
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
    },
    {
      "category": "geography",
      "text": "Where the Paraná and Iguazú rivers converge at the Triple Frontier, Paraguay meets Brazil and Argentina across the water, turning border city Ciudad del Este into a bustling commercial hub."
    },
    {
      "category": "history",
      "text": "From 1864 to 1870, Paraguay fought Argentina, Brazil, and Uruguay simultaneously in the War of the Triple Alliance—the deadliest interstate conflict in South American history."
    },
    {
      "category": "history",
      "text": "In 1861, Paraguay opened one of South America's earliest steam railways linking Asunción to Trinidad; Asunción's historic central station still stands today as a railway museum."
    },
    {
      "category": "culture",
      "text": "The lightweight, 36-string Paraguayan harp—played without pedals—anchors the nation's folk music, famous for rippling melodies like 'Pájaro Campana' mimicking the bare-throated bellbird."
    },
    {
      "category": "culture",
      "text": "In the town of Itauguá near Asunción, artisans weave ñandutí—delicate, colorful radial lace whose Guaraní name means 'spiderweb,' inspired by orb-weaving spiders."
    },
    {
      "category": "culture",
      "text": "Despite its name, sopa paraguaya ('Paraguayan soup') is not a liquid broth at all—it is a savory, golden cornbread baked with cheese, onions, and milk."
    },
    {
      "category": "nature",
      "text": "Paraguay's western Gran Chaco is home to the Chacoan peccary, a pig-like mammal known only from Ice Age fossils until scientists confirmed living herds there in the early 1970s."
    },
    {
      "category": "science",
      "text": "In 2021, Paraguay entered the space age by deploying GuaraníSat-1—its first satellite, built with Japanese partners—from the International Space Station to track insect vectors of Chagas disease."
    },
    {
      "category": "records",
      "text": "Introduced in 1943, Paraguay's national currency—the guaraní—is one of the oldest continuously circulating currencies in South America never to have been replaced or redenominated."
    },
    {
      "category": "quirky",
      "text": "In Cateura beside Asunción's main landfill, young musicians formed the Recycled Orchestra, touring globally with violins, cellos, and flutes hand-built from tin cans and scrap metal."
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
    },
    {
      "category": "geography",
      "text": "Despite Qatar's arid terrain, the northeastern coast around Al Thakira and Purple Island sustains lush forests of salt-tolerant gray mangroves interlaced with tidal channels."
    },
    {
      "category": "geography",
      "text": "On western Qatar's Zekreet Peninsula, wind-carved limestone mesas and mushroom-shaped rock formations rise abruptly above flat coastal salt pans known as sabkhas."
    },
    {
      "category": "history",
      "text": "Scattered across low limestone ridges at Al Jassasiya, nearly 900 rock carvings of debated age—many dating to the past few centuries—depict traditional boats, animals, and mysterious rows of cup-shaped hollows."
    },
    {
      "category": "history",
      "text": "Launched from Doha in 1996 with funding from Qatar's emir, Al Jazeera expanded to 24-hour broadcasting in 1999 as the Arab world's pioneering pan-Arab satellite news channel, reshaping regional journalism."
    },
    {
      "category": "culture",
      "text": "Opened in 2008 on a man-made island in Doha Bay when architect I. M. Pei was 91, the Museum of Islamic Art—which he came out of retirement in his 80s to design—draws inspiration from medieval Cairo geometry."
    },
    {
      "category": "culture",
      "text": "At the Tokyo Olympics in 2021, Qatari high jumper Mutaz Essa Barshim famously agreed to share the gold medal with rival Gianmarco Tamberi rather than force a jump-off."
    },
    {
      "category": "nature",
      "text": "The shallow seagrass beds off Qatar's coast shelter some of the largest herds of dugongs on Earth, with hundreds of the gentle marine mammals gathering together in winter."
    },
    {
      "category": "science",
      "text": "To counter summer highs past 45°C, Doha has engineered outdoor air-conditioned plazas and shaded pedestrian streets cooled by chilled-water vents built into walkways and benches."
    },
    {
      "category": "records",
      "text": "With more than 99 percent of its residents living in cities—overwhelmingly greater Doha—Qatar ranks among the most urbanized sovereign nations outside pure city-states."
    },
    {
      "category": "quirky",
      "text": "At Qatar's Al Shahaniya racetrack, traditional camel races are steered by tiny remote-controlled robot jockeys operated by trainers driving SUVs beside the course."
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
    },
    {
      "category": "history",
      "text": "Built during the 15th and 16th centuries, the UNESCO-listed Painted Monasteries of Bucovina—including Voroneț, famed for its luminous blue pigment—are covered inside and out with intricate biblical frescoes."
    },
    {
      "category": "culture",
      "text": "Pioneering modernist sculptor Constantin Brâncuși was born in southern Romania, and his monumental 1938 outdoor ensemble in Târgu Jiu—anchored by the 29-meter cast-iron Endless Column—earned UNESCO World Heritage status in 2024."
    },
    {
      "category": "geography",
      "text": "Built in the 1970s as a strategic military road across the Făgăraș Mountains, Romania's Transfăgărășan highway climbs past 2,000 meters through more than 90 kilometers of dramatic hairpin turns, viaducts, and tunnels."
    },
    {
      "category": "science",
      "text": "In 1921, Romanian physiologist Nicolae Paulescu published findings on a pancreatic extract he named pancreine that reduced blood sugar in diabetic dogs, months before researchers in Toronto purified insulin for human use."
    },
    {
      "category": "quirky",
      "text": "Deep beneath Transylvania, the medieval Turda Salt Mine—worked for centuries until 1932—has been transformed into an underground theme park complete with a Ferris wheel, bowling alley, and subterranean boating lake."
    },
    {
      "category": "nature",
      "text": "In eastern Romania's Buzău County, natural gas rising from roughly 3,000 meters underground forces cold, salty mud through surface vents, sculpting the barren, moonlike cones of the Berca Mud Volcanoes."
    },
    {
      "category": "records",
      "text": "In November 1884, the western city of Timișoara switched on 731 electric streetlamps across 59 kilometers of roads, becoming the first city in mainland Europe with a city-wide electric street-lighting network."
    },
    {
      "category": "history",
      "text": "Between the 13th and 16th centuries, Transylvanian Saxon communities fortified more than 150 village churches with thick walls, watchtowers, and food stores so residents could survive sieges inside their sanctuaries."
    },
    {
      "category": "nature",
      "text": "Tucked inside the Apuseni Mountains, Scărișoara Cave preserves one of Europe's largest subterranean glaciers—a sprawling underground ice block estimated to have been forming for more than 3,000 years."
    },
    {
      "category": "culture",
      "text": "Every March 1, Romanians welcome spring with Mărțișor, gifting small talismans tied with braided red-and-white cords in a centuries-old folk custom recognized by UNESCO as Intangible Cultural Heritage."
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
    },
    {
      "category": "records",
      "text": "Belgrade-born tennis champion Novak Djokovic holds the men's singles records for 24 Grand Slam titles and 428 weeks at world number one, completing a career Golden Slam with Olympic gold in 2024."
    },
    {
      "category": "history",
      "text": "Centered near Belgrade between roughly 5700 and 4500 BCE, the Neolithic Vinča culture produced some of the earliest known copper smelting in human history at archaeological sites such as Belovode."
    },
    {
      "category": "science",
      "text": "Born in the Banat village of Idvor, Serbian-American physicist Mihajlo Pupin invented loading coils that revolutionized long-distance telephone transmission and helped found NACA, the predecessor to NASA."
    },
    {
      "category": "culture",
      "text": "Every Serbian Orthodox family inherits a patron saint celebrated during Slava, a distinctive UNESCO-listed feast featuring blessed ceremonial bread, boiled wheat, and lit candles."
    },
    {
      "category": "culture",
      "text": "Each August since 1961, the quiet town of Guča transforms from a settlement of around 2,000 people into a booming brass-band arena drawing hundreds of thousands of fans for the Guča Trumpet Festival."
    },
    {
      "category": "nature",
      "text": "Discovered by botanist Josif Pančić in 1875 in the Tara Mountains, the slender Serbian spruce is an endangered Ice Age relict conifer surviving naturally only along a tiny stretch of the Drina River gorge."
    },
    {
      "category": "geography",
      "text": "Where the Sava River meets the Danube in central Belgrade, the uninhabited Great War Island forms a lush, protected wetland bird sanctuary just across the water from the historic Kalemegdan Fortress."
    },
    {
      "category": "quirky",
      "text": "Balanced atop a lone rock midstream in the Drina River near Bajina Bašta, a tiny wooden cabin first erected by local swimmers in 1968 has been washed away by floods and faithfully rebuilt seven times."
    },
    {
      "category": "quirky",
      "text": "Built in 1925 through the Mokra Gora mountains, the narrow-gauge Šargan Eight heritage railway winds through 22 tunnels in an ingenious figure-eight loop to climb 300 vertical meters in under 16 kilometers."
    },
    {
      "category": "history",
      "text": "Crafted around 1180, the lavishly gilded Miroslav Gospel is the oldest surviving illuminated Serbian Cyrillic manuscript and is preserved on UNESCO's Memory of the World Register."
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
    },
    {
      "category": "records",
      "text": "Drilled on the Kola Peninsula between 1970 and 1989, the Kola Superdeep Borehole reached 12,262 meters underground—still the deepest vertical artificial hole ever bored into Earth's crust."
    },
    {
      "category": "nature",
      "text": "On remote Wrangel Island in the Russian Arctic, the planet's last known woolly mammoths survived until roughly 4,000 years ago—long after Egypt's Great Pyramid of Giza was already built."
    },
    {
      "category": "records",
      "text": "In northeastern Siberia's Sakha Republic, the village of Oymyakon is widely considered Earth's coldest permanently inhabited settlement, where winter temperatures regularly plunge below -50°C and reached -67.7°C in 1933."
    },
    {
      "category": "science",
      "text": "Between 1970 and 1982, the Soviet Venera probes achieved humanity's first soft landing on another planet and sent back the first surface photographs and audio recordings from Venus."
    },
    {
      "category": "geography",
      "text": "Rising to 5,642 meters in Russia's Caucasus Mountains, the twin-peaked dormant volcano Mount Elbrus is Europe's highest mountain, towering more than 800 meters above Mont Blanc."
    },
    {
      "category": "history",
      "text": "In 1867, the Russian Empire sold its Alaskan territory—spanning roughly 1.5 million square kilometers—to the United States for $7.2 million, working out to about two cents per acre."
    },
    {
      "category": "culture",
      "text": "Despite seeming centuries old, Russia's iconic nesting matryoshka dolls were first crafted in 1890 by artisans Vasily Zvyozdochkin and Sergey Malyutin, partly inspired by Japanese wooden nesting figures."
    },
    {
      "category": "quirky",
      "text": "In 1984, Moscow computer engineer Alexey Pajitnov invented Tetris on an Elektronika 60 terminal, coining its name by combining the Greek prefix tetra- with his favorite sport, tennis."
    },
    {
      "category": "history",
      "text": "On an island in Lake Onega, the 1714 Church of the Transfiguration at Kizhi Pogost rises 37 meters with 22 aspen-shingled domes, built from interlocking pine logs without iron nails in its main frame."
    },
    {
      "category": "culture",
      "text": "Constructed in the early 1700s near St. Petersburg, Peterhof Palace's gardens—anchored by the 64-fountain Grand Cascade—power roughly 150 fountains purely through gravity-fed pressure from elevated natural springs, using no pumps."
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
    },
    {
      "category": "geography",
      "text": "Towering 4,507 meters along Rwanda's border with the Democratic Republic of the Congo, the dormant volcano Mount Karisimbi is Rwanda's highest peak and occasionally wears a brief cap of sleet or hail."
    },
    {
      "category": "nature",
      "text": "After lions and black rhinos disappeared from eastern Rwanda's Akagera National Park, ambitious wildlife reintroductions beginning in 2015 restored all of Africa's 'Big Five' mammals to the savannah reserve."
    },
    {
      "category": "culture",
      "text": "Rwanda's celebrated Intore dance—once performed for royal courts—features dancers wearing flowing sisal-fiber headdresses called umugara who leap high in unison to the pulse of ingoma drums."
    },
    {
      "category": "history",
      "text": "At the reconstructed King's Palace in Nyanza, traditional keepers still tend sacred Inyambo cattle—prized for their colossal, lyre-shaped horns—calming the royal herd with sung poetry."
    },
    {
      "category": "quirky",
      "text": "Twice each month, Kigali closes major boulevards for Car-Free Day, transforming city streets into lively open-air fitness corridors complete with mass aerobics, cycling, and free health screenings."
    },
    {
      "category": "records",
      "text": "In September 2025, Kigali hosted the UCI Road World Championships, making Rwanda the first African nation ever to stage cycling's premier global road racing competition."
    },
    {
      "category": "science",
      "text": "In October 2016, nearly 200 nations met in Rwanda's capital to adopt the Kigali Amendment to the Montreal Protocol, agreeing to phase down climate-warming hydrofluorocarbon (HFC) refrigerants worldwide."
    },
    {
      "category": "culture",
      "text": "Grown across steep, mineral-rich volcanic hillsides at high altitude, Rwanda's washed Red Bourbon arabica beans have earned the country acclaim as one of East Africa's premier specialty coffee origins."
    },
    {
      "category": "geography",
      "text": "In northern Rwanda, ancient lava flows dammed river valleys to form the scenic Twin Lakes of Burera and Ruhondo, leaving Burera perched roughly 100 meters higher than its sister lake."
    },
    {
      "category": "history",
      "text": "Following the 1994 genocide, Rwanda revived a grassroots tradition called gacaca—meaning 'justice on the grass'—convening thousands of open-air community courts to process nearly two million cases from 2002 to 2012."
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
    },
    {
      "category": "geography",
      "text": "Stretching roughly 800 kilometers across central Saudi Arabia, the limestone Tuwaiq Escarpment culminates near Riyadh in a sheer desert promontory nicknamed the \"Edge of the World.\""
    },
    {
      "category": "geography",
      "text": "Western Saudi Arabia's vast black basalt lava fields, including Harrat Khaybar, are punctuated by striking pale rhyolite domes often called \"white volcanoes.\""
    },
    {
      "category": "history",
      "text": "In 1985, Saudi astronaut Prince Sultan bin Salman Al Saud flew aboard Space Shuttle Discovery, becoming the first Arab, first Muslim, and first royal to journey into space."
    },
    {
      "category": "history",
      "text": "Historic Jeddah's Al-Balad quarter preserves centuries-old multistory merchant houses built from Red Sea coral limestone and shaded by ornate wooden lattice balconies called roshan."
    },
    {
      "category": "records",
      "text": "Nourished by natural artesian springs in eastern Saudi Arabia, UNESCO-listed Al-Ahsa is recognized as the world's largest self-contained oasis, home to more than 2.5 million date palms."
    },
    {
      "category": "records",
      "text": "Rising from a sandstone valley in northwestern Saudi Arabia, the Maraya concert hall is sheathed in 9,740 square meters of mirrors, making it the world's largest mirrored building."
    },
    {
      "category": "science",
      "text": "Neolithic rock carvings at Jubbah and Shuwaymis in northern Saudi Arabia—dating back roughly 8,000 to 9,000 years—include some of humanity's earliest depictions of hunters with leashed dogs."
    },
    {
      "category": "nature",
      "text": "In the mist-cooled southwestern highlands around Jabal Sawda, troops of hamadryas baboons roam terraced villages and rare Arabian juniper forests over 2,500 meters high."
    },
    {
      "category": "culture",
      "text": "Al-Qatt Al-Asiri, a UNESCO-recognized folk art traditionally painted by women of the Asir region, transforms whitewashed interior house walls with bold, colorful geometric murals."
    },
    {
      "category": "quirky",
      "text": "Saudi Arabia's annual King Abdulaziz Camel Festival awards tens of millions of dollars in camel beauty pageants—and uses veterinary X-rays to disqualify entries enhanced with Botox or fillers."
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
    },
    {
      "category": "culture",
      "text": "Musicians of Malaita's 'Are'are people craft bamboo panpipe ensembles—with bass pipes exceeding a meter long—producing shimmering, interlocking polyphonic harmonies admired by ethnomusicologists worldwide."
    },
    {
      "category": "culture",
      "text": "Traditional tomoko plank-built war canoes of the Western Solomon Islands carry carved nguzunguzu prow figureheads inlaid with gleaming mother-of-pearl to protect voyagers from ocean spirits."
    },
    {
      "category": "geography",
      "text": "The Solomon Islands comprises nearly 1,000 islands arranged in a dramatic double chain stretching over 1,400 kilometers across the South Pacific, spanning volcanic peaks and coral atolls."
    },
    {
      "category": "geography",
      "text": "Although the Solomon Islands lies mainly in Melanesia, remote outer islands like Tikopia and Ontong Java are \"Polynesian outliers\" whose residents preserve Polynesian languages and customs."
    },
    {
      "category": "history",
      "text": "Following World War II, islanders on Malaita launched Maasina Ruru—\"Brotherhood Rule\"—a sweeping anticolonial movement advocating self-governance, unified customary law, and resistance to British taxation."
    },
    {
      "category": "history",
      "text": "During the late nineteenth century, tens of thousands of Solomon Islanders were taken—often through deception or coercion known as \"blackbirding\"—to work on sugarcane plantations in Queensland and Fiji."
    },
    {
      "category": "nature",
      "text": "The Arnavon Community Marine Park safeguards the South Pacific's largest nesting rookery for critically endangered hawksbill sea turtles, where local rangers helped turtle numbers rebound dramatically."
    },
    {
      "category": "records",
      "text": "The Solomon Islands shelters the prehensile-tailed skink, the world's largest living skink species—a leaf-eating arboreal lizard that grips branches with its tail and raises young in family groups."
    },
    {
      "category": "science",
      "text": "In April 2007, a magnitude-8.1 earthquake violently uplifted Ranongga Island by up to three meters in seconds, hoisting living coral reefs dry above the tide line and expanding its coast."
    },
    {
      "category": "quirky",
      "text": "Despite long lacking a proper indoor stadium, the Solomon Islands futsal team—the Kurukuru—dominated Oceania and qualified for four consecutive FIFA Futsal World Cups between 2008 and 2021."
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
    },
    {
      "category": "nature",
      "text": "Found nowhere on Earth except Mahé Island, the critically endangered jellyfish tree—named for seed pods resembling tiny medusas—was presumed extinct until botanists rediscovered a handful in 1970."
    },
    {
      "category": "geography",
      "text": "Rising 905 meters above Mahé, Morne Seychellois is Seychelles' highest peak, crowned by misty cloud forests where rare endemic carnivorous pitcher plants cling to steep granite ridges."
    },
    {
      "category": "geography",
      "text": "On tranquil La Digue Island, bicycles and traditional ox-carts long eclipsed motor cars, winding past colossal wave-sculpted granite boulders to Anse Source d'Argent, one of the world's most photographed beaches."
    },
    {
      "category": "history",
      "text": "During British colonial rule, Seychelles' remote islands served as a place of exile for deposed foreign leaders, including Ashanti king Prempeh I, Buganda's Kabaka Mwanga II, and Cyprus's Archbishop Makarios III."
    },
    {
      "category": "science",
      "text": "From 1963 to 1996, a hilltop U.S. Air Force tracking station on Mahé monitored polar-orbiting satellites and spaceflights from a prime vantage point in the middle of the Indian Ocean."
    },
    {
      "category": "nature",
      "text": "Once down to fewer than 30 birds on Cousin Island in the late 1960s, the endemic Seychelles warbler rebounded into the thousands after native forest restoration allowed relocations to neighboring islands."
    },
    {
      "category": "records",
      "text": "Measuring barely 11 millimeters long, Gardiner's Seychelles frog ranks among Earth's tiniest amphibians—and scientists found it detects sound through its mouth cavity because it completely lacks a middle ear."
    },
    {
      "category": "culture",
      "text": "Every October since 1985, Seychelles has hosted the week-long Festival Kreol, bringing together musicians, writers, and chefs from across the global Creole world to celebrate island heritage."
    },
    {
      "category": "culture",
      "text": "Seychellois cuisine fuses French, African, and Indian traditions in beloved dishes like kari zourit—a fragrant coconut octopus curry—and ladob, plantains and sweet potatoes simmered in coconut milk and nutmeg."
    },
    {
      "category": "quirky",
      "text": "Bought in 1962 by former British journalist Brendon Grimshaw for £8,000, tiny Moyenne Island was painstakingly reforested with roughly 16,000 trees and designated one of the world's smallest national parks."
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
    },
    {
      "category": "history",
      "text": "On Sudan's Red Sea coast, the ruined coral-stone island port of Suakin flourished for centuries as a major trading hub and gateway for African pilgrims traveling to Mecca."
    },
    {
      "category": "history",
      "text": "From the 6th to 14th centuries, Christian Nubian kingdoms such as Makuria and Alodia thrived along the Sudanese Nile, leaving vibrant cathedral murals at Old Dongola and Faras."
    },
    {
      "category": "geography",
      "text": "Cradled inside the great S-shaped loop of the Nile north of Khartoum, the Bayuda Desert is studded with dormant Holocene volcanic craters, cinder cones, and dark basalt lava fields."
    },
    {
      "category": "geography",
      "text": "Jebel Barkal, a dramatic 98-meter sandstone butte rising abruptly from northern Sudan's desert plain, was revered by ancient Nubians and Egyptians as the sacred mountain of the god Amun."
    },
    {
      "category": "records",
      "text": "Sudan is the world's largest producer of gum arabic, harvesting sap from wild hashab acacia trees to supply most of the global emulsifier used in sodas, inks, and confections."
    },
    {
      "category": "nature",
      "text": "Dinder National Park in southeastern Sudan protects seasonal floodplain wetlands called mayas that sustain lions, Cape buffalo, reedbucks, and migratory storks along the Ethiopian borderlands."
    },
    {
      "category": "culture",
      "text": "At the tomb of Sheikh Hamed al-Nil in Omdurman, Sufi devotees have gathered for generations on Friday afternoons for rhythmic drumming, chanting, and whirling dhikr ceremonies."
    },
    {
      "category": "culture",
      "text": "Sudanese author Tayeb Salih's 1966 masterpiece Season of Migration to the North is widely celebrated by critics as one of the greatest Arabic novels of the 20th century."
    },
    {
      "category": "science",
      "text": "In October 2008, asteroid 2008 TC3 became the first space rock ever tracked before entering Earth's atmosphere, exploding over Sudan's Nubian Desert and scattering rare recovered meteorites."
    },
    {
      "category": "quirky",
      "text": "In 1957, Khartoum hosted the very first Africa Cup of Nations football tournament, which featured only three teams—Egypt, Ethiopia, and Sudan—after South Africa was disqualified over apartheid."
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
    },
    {
      "category": "history",
      "text": "Established by the 1895 will of Swedish dynamite inventor Alfred Nobel, the Nobel Prizes have been awarded annually since 1901, with all categories except Peace presented in Stockholm."
    },
    {
      "category": "culture",
      "text": "Sweden's cherished daily ritual of \"fika\" goes beyond a simple coffee break, serving as an unhurried social pause to share freshly brewed coffee and pastries like cardamom buns."
    },
    {
      "category": "geography",
      "text": "Covering roughly 5,650 square kilometers, Sweden's Lake Vänern is the largest lake in the European Union and the third-largest lake in all of Europe."
    },
    {
      "category": "geography",
      "text": "Because underground iron-ore mining is causing the ground beneath it to subside, the Arctic town of Kiruna is gradually relocating its city center—including historic buildings—several kilometers east."
    },
    {
      "category": "nature",
      "text": "Along Sweden's UNESCO-listed High Coast, land freed from Ice Age glaciers has risen nearly 300 meters over 10,000 years and still climbs roughly eight millimeters annually."
    },
    {
      "category": "science",
      "text": "In the 18th century, Swedish botanist Carl Linnaeus developed binomial nomenclature, the two-part Latin naming system still used worldwide to classify every living species."
    },
    {
      "category": "science",
      "text": "In 1958, Swedish physician Rune Elmqvist and surgeon Åke Senning implanted the world's first fully internal cardiac pacemaker in a patient at Karolinska Hospital in Stockholm."
    },
    {
      "category": "records",
      "text": "First held in 1922, Sweden's 90-kilometer Vasaloppet is one of the world's oldest and largest cross-country ski races, attracting tens of thousands of skiers each winter."
    },
    {
      "category": "quirky",
      "text": "Traditional Swedish wooden cottages owe their signature deep red hue to Falu rödfärg, a protective pigment originally made from copper-mining tailings at the historic Falun Mine."
    },
    {
      "category": "quirky",
      "text": "Every December since 1966, the Swedish city of Gävle erects a giant straw Yule goat that has become famous worldwide for repeatedly surviving—or falling to—unauthorized arson attempts."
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
    },
    {
      "category": "geography",
      "text": "Singapore's highest natural point, Bukit Timah Hill, rises just 163.63 meters above sea level—shorter than dozens of the city-state's downtown skyscrapers."
    },
    {
      "category": "history",
      "text": "In August 1965, Singapore became a rare modern nation to gain independence reluctantly after Malaysia's parliament voted 126–0 to expel it from the federation."
    },
    {
      "category": "history",
      "text": "An ancient sandstone slab inscribed with an undeciphered script—the Singapore Stone—stood at the Singapore River mouth until British engineers blasted it in 1843, leaving a museum fragment."
    },
    {
      "category": "culture",
      "text": "Singapore's Peranakan (Straits Chinese) heritage blends Chinese and Malay traditions in pastel-tiled shophouses, intricate beaded slippers, and richly spiced Nyonya cuisine."
    },
    {
      "category": "culture",
      "text": "Over three-quarters of Singapore's resident population live in government-built Housing and Development Board flats, mostly owner-occupied on 99-year leases under ethnic integration quotas."
    },
    {
      "category": "nature",
      "text": "Singapore's central forest reserves harbor the critically endangered Raffles' banded langur, a shy leaf-eating primate surviving in a local population of fewer than 100 individuals."
    },
    {
      "category": "science",
      "text": "In 1975, Singapore launched the world's first urban congestion pricing system, upgrading in 1998 to automated Electronic Road Pricing gantries that dynamically adjust commuter tolls."
    },
    {
      "category": "science",
      "text": "Opened in 2014, Jurong Rock Caverns is Southeast Asia's first commercial underground hydrocarbon storage facility, excavated 130 meters beneath the seabed (150 meters below ground) to conserve scarce land."
    },
    {
      "category": "records",
      "text": "In 2008, Singapore's Marina Bay Street Circuit hosted Formula One's first-ever night race, illuminating downtown roads with roughly 1,600 custom floodlights."
    },
    {
      "category": "quirky",
      "text": "Since 1995, Singapore's six-digit postal system has assigned a unique code to nearly every individual building, pinpointing exact structures without needing long street addresses."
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
    },
    {
      "category": "history",
      "text": "Unearthed in 2002 from the peat bogs of the Ljubljana Marshes, a roughly 5,200-year-old ash-wood wheel with an oak axle is widely recognized as the oldest wooden wheel and axle ever discovered."
    },
    {
      "category": "history",
      "text": "Opened around 1490, western Slovenia's UNESCO-listed Idrija mine operated for five centuries as the world's second-largest mercury mine, supplying liquid mercury essential for silver extraction in the Spanish Americas."
    },
    {
      "category": "science",
      "text": "In 1929, Slovenian engineer Herman Potočnik published the first detailed technical blueprint for a rotating, wheel-shaped space station in geostationary orbit, inspiring later space pioneers and science fiction alike."
    },
    {
      "category": "culture",
      "text": "Between the 1920s and 1950s, visionary architect Jože Plečnik transformed central Ljubljana with its Triple Bridge, riverside promenades, and Central Market—an urban masterpiece named a UNESCO World Heritage site in 2021."
    },
    {
      "category": "culture",
      "text": "Every winter before Lent, Slovenia's oldest town, Ptuj, celebrates UNESCO-listed Kurentovanje, where performers in bulky sheepskin suits, feathered masks, and jangling cowbells parade to banish winter and welcome spring."
    },
    {
      "category": "quirky",
      "text": "Written in 1844 by poet France Prešeren as a wineglass-shaped drinking poem, Slovenia's national anthem, Zdravljica (\"A Toast\"), celebrates peace and friendship among all nations rather than military glory."
    },
    {
      "category": "quirky",
      "text": "In 2016, the hop-growing town of Žalec opened Europe's first public beer fountain, letting visitors use microchipped mugs to sample local Slovenian craft beers poured from bronze taps in a town park."
    },
    {
      "category": "geography",
      "text": "Cradled by the Julian Alps, glacial Lake Bled surrounds Slovenia's only natural island, topped by a hilltop church whose 99 stone steps grooms traditionally climb carrying their brides on wedding days."
    },
    {
      "category": "nature",
      "text": "Along Slovenia's compact 46-kilometer Adriatic coast, the Sečovlje Salt Pans combine 700-year-old hand-harvested salt basins—lined with living microbial mats called petola—with a coastal wetland hosting nearly 300 bird species."
    },
    {
      "category": "records",
      "text": "In 1936, Slovenia's Planica valley witnessed the first ski jump past 100 meters, and its ski-flying hills have since hosted dozens of world-record leaps in the sport."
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
    },
    {
      "category": "records",
      "text": "First run in October 1924, the Košice Peace Marathon in eastern Slovakia is Europe's oldest marathon and the third-oldest annual marathon in the world, behind only Boston and Yonkers."
    },
    {
      "category": "records",
      "text": "Completed around 1517 inside St. James's Basilica in Levoča, Master Paul's carved limewood altarpiece rises 18.62 meters high, making it the tallest Gothic wooden altar in the world."
    },
    {
      "category": "geography",
      "text": "Framed by the Danube and Little Danube rivers, southwestern Slovakia's Žitný ostrov (\"Rye Island\") is Europe's largest river island and conceals Central Europe's largest natural underground reservoir of drinking water."
    },
    {
      "category": "science",
      "text": "In 1914, Slovak immigrant inventor Štefan Banič received a U.S. patent for an early body-strapped, umbrella-style parachute inspired by a fatal 1912 air crash, later donating his patent to the U.S. Army."
    },
    {
      "category": "quirky",
      "text": "Created accidentally by 19th-century spa drilling in 1870, eastern Slovakia's Herľany Geyser erupts roughly every 32 to 36 hours, blasting a cold column of carbon-dioxide-rich mineral water up to 20 meters high."
    },
    {
      "category": "culture",
      "text": "Pop art pioneer Andy Warhol's parents emigrated from the northeastern Slovak village of Miková, and nearby Medzilaborce opened the world's first museum dedicated to Warhol's art in 1991."
    },
    {
      "category": "culture",
      "text": "Stretching up to two meters long, Slovakia's traditional fujara is a three-holed vertical bass flute originally played by mountain shepherds and inscribed by UNESCO as Intangible Cultural Heritage."
    },
    {
      "category": "history",
      "text": "Following a restrictive 1681 Habsburg decree, Slovak Protestants erected remarkable \"articular\" churches—such as at Hronsek and Kežmarok—built within a year entirely of wood, without stone foundations, towers, or iron nails."
    },
    {
      "category": "history",
      "text": "Launched from Banská Bystrica in August 1944, the Slovak National Uprising mobilized tens of thousands of soldiers and partisans against Nazi occupation in one of Central Europe's largest wartime rebellions."
    },
    {
      "category": "nature",
      "text": "Eastern Slovakia's Poloniny and Vihorlat mountains preserve UNESCO-listed primeval European beech forests, ancient old-growth woodlands that shelter wild wolves, lynx, brown bears, and reintroduced European bison."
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
    },
    {
      "category": "history",
      "text": "In the Sierra Leone River estuary, the ruined 17th-century British fort of Bunce Island shipped thousands of rice-growing West Africans to South Carolina and Georgia, deeply shaping Gullah Geechee heritage."
    },
    {
      "category": "history",
      "text": "Mende farmer Sengbe Pieh—known abroad as Joseph Cinqué—led the 1839 revolt aboard the slave ship La Amistad, winning a landmark 1841 U.S. Supreme Court ruling that freed the captives before abolitionists funded their return home."
    },
    {
      "category": "geography",
      "text": "Rising 1,945 meters in northeastern Sierra Leone's Loma Mountains, Mount Bintumani—also known as Loma Mansa—is Sierra Leone's highest peak and the tallest summit in the Guinean Highlands of coastal West Africa."
    },
    {
      "category": "nature",
      "text": "Along the Liberian border, Gola Rainforest National Park protects Sierra Leone's largest remaining stretch of Upper Guinean lowland rainforest, harboring forest elephants, zebra duikers, and over 300 bird species."
    },
    {
      "category": "culture",
      "text": "Among Sierra Leone's Mende and neighboring communities, the women's Sande society commissions gleaming black wooden helmet masks called sowei—one of Africa's rare traditions where women themselves wear masquerade masks."
    },
    {
      "category": "culture",
      "text": "Sierra Leonean guitarist S.E. Rogie helped introduce gentle acoustic 'palm-wine music' to international audiences from the 1960s onward, blending West African rhythms with velvety vocals in classics like 'My Lovely Elizabeth.'"
    },
    {
      "category": "geography",
      "text": "Just off the Freetown Peninsula, the tranquil, car-free Banana Islands—two of them linked by an old stone causeway—draw divers and hikers to forested trails and offshore historic shipwrecks."
    },
    {
      "category": "quirky",
      "text": "Freetown's Sierra Leone National Railway Museum displays vintage narrow-gauge locomotives and a royal coach built for Queen Elizabeth II's 1961 visit—hidden from scrappers in 1974 by rail workers and surviving the civil war intact."
    },
    {
      "category": "science",
      "text": "Southwestern Sierra Leone holds some of the world's largest natural deposits of rutile, a heavy titanium-rich mineral vital for aerospace alloys, white pigments, and sunscreens."
    },
    {
      "category": "records",
      "text": "In 1966, educator and activist Constance Cummings-John became mayor of Freetown, making history as the first Black African woman to lead a capital city on the continent after earlier winning a 1938 municipal council seat."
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
    },
    {
      "category": "history",
      "text": "When Napoleon Bonaparte invaded northern Italy in 1797, he respected San Marino's independence and even offered to expand its borders—an offer the tiny republic prudently declined to avoid future conflicts."
    },
    {
      "category": "history",
      "text": "In 1849, Italian unification leader Giuseppe Garibaldi took sanctuary in neutral San Marino while fleeing Austrian armies; in gratitude, the newly unified Kingdom of Italy formally guaranteed the republic's independence in 1862."
    },
    {
      "category": "history",
      "text": "Between 1945 and 1957, San Marino became the first Western European state to democratically elect a Communist–Socialist coalition government, which held power until a 1957 constitutional standoff."
    },
    {
      "category": "science",
      "text": "Proposed at a 2005 symposium in the microstate and formally adopted in 2007, the astronomical \"San Marino Scale\" ranks from 1 to 10 the potential significance and risk of deliberate radio messages beamed toward extraterrestrials."
    },
    {
      "category": "records",
      "text": "In September 2024, San Marino's men's national football team defeated Liechtenstein 1–0 for its first-ever competitive victory, snapping a record 20-year, 140-match winless streak in international play."
    },
    {
      "category": "quirky",
      "text": "From 1981 to 2006, Formula One hosted 26 editions of the San Marino Grand Prix—yet because the microstate lacked space for a racetrack, every race took place across the Italian border in Imola."
    },
    {
      "category": "quirky",
      "text": "Opened in 1932, an electric narrow-gauge railway once climbed through 17 tunnels from Rimini to San Marino until World War II bombing closed it in 1944; today only a short heritage stretch operates."
    },
    {
      "category": "culture",
      "text": "San Marino's historic Crossbow Corps, rooted in medieval town defense, still competes in costumed tournaments every September 3 during the Feast of Saint Marinus, the republic's national foundation day."
    },
    {
      "category": "geography",
      "text": "Rather than provinces, San Marino is divided into nine historic municipalities called castelli, with lowland Serravalle housing nearly a third of the nation's population—more than double the hilltop capital's residents."
    },
    {
      "category": "nature",
      "text": "Despite spanning just 61 square kilometers, San Marino's hilly Apennine woodlands and protected valleys shelter surprising wildlife, including wild roe deer, red foxes, Eurasian badgers, and crested porcupines."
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
    },
    {
      "category": "history",
      "text": "Founded on a river island in 1659, Saint-Louis served as French West Africa's capital until 1902 and connects to the mainland via the 506-meter iron Faidherbe Bridge, opened in 1897."
    },
    {
      "category": "culture",
      "text": "In the late 1970s, Dakar's clubs gave rise to mbalax—an electrifying genre driven by rapid sabar drum and tama talking-drum rhythms, carried to worldwide fame by Grammy-winning singer Youssou N'Dour."
    },
    {
      "category": "history",
      "text": "Across central Senegal and neighboring Gambia stand more than 1,000 laterite stone circles marking ancient burial mounds—some erected over a millennium ago—together forming a UNESCO World Heritage site."
    },
    {
      "category": "quirky",
      "text": "Linked to the mainland by a wooden footbridge, the island town of Fadiouth sits almost entirely atop centuries of clam and oyster shells—including its famous shared Christian and Muslim cemetery."
    },
    {
      "category": "geography",
      "text": "In southern Senegal, the lush Casamance region weaves together mangrove-lined river creeks and traditional Diola impluvium houses whose inward-sloping roofs funnel rainwater into central courtyards."
    },
    {
      "category": "nature",
      "text": "Covering over 9,000 square kilometers in southeastern Senegal, UNESCO-listed Niokolo-Koba National Park shelters one of West Africa's last surviving populations of critically endangered West African lions alongside giant elands."
    },
    {
      "category": "culture",
      "text": "Senegalese filmmaker Ousmane Sembène, widely hailed as the 'Father of African Cinema,' broke barriers in 1966 with 'Black Girl' (La Noire de...), one of the earliest internationally acclaimed sub-Saharan African feature films."
    },
    {
      "category": "records",
      "text": "At the 2002 FIFA World Cup, Senegal stunned defending champions France 1–0 in the opening match and became only the second African nation ever to reach the tournament's quarterfinals."
    },
    {
      "category": "science",
      "text": "Founded in 1924, the Institut Pasteur de Dakar is one of only a handful of laboratories worldwide prequalified by the World Health Organization to manufacture yellow fever vaccines."
    },
    {
      "category": "geography",
      "text": "Roughly halfway between Dakar and Saint-Louis lies the compact Lompoul Desert, a striking pocket of sweeping orange sand dunes sculpted by Atlantic trade winds far south of the Sahara."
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
    },
    {
      "category": "history",
      "text": "Between the 13th and 17th centuries, southern Somalia's Ajuran Sultanate engineered extensive limestone wells, cisterns, and river canals—a hydraulic network so durable that some ancient wells still supply water today."
    },
    {
      "category": "history",
      "text": "In 1331, Moroccan traveler Ibn Battuta praised Mogadishu's thriving textile workshops and coral-stone buildings, and Chinese admiral Zheng He's treasure fleet likewise visited the Somali coast a century later."
    },
    {
      "category": "geography",
      "text": "After flowing over 1,000 kilometers from Ethiopia's highlands into southern Somalia, the Shebelle River rarely reaches the Indian Ocean, instead vanishing into coastal marshes and dunes just kilometers from the shore."
    },
    {
      "category": "science",
      "text": "In 2022, scientists examining Somalia's 15-ton El Ali iron meteorite identified two minerals never previously found naturally on Earth, naming them elaliite and elkinstantonite."
    },
    {
      "category": "nature",
      "text": "Easily recognized by the bold zebra-like stripes on its lower legs, the critically endangered Somali wild ass is one of Earth's rarest equids and a wild ancestor of the modern domestic donkey."
    },
    {
      "category": "culture",
      "text": "For centuries, weavers along southern Somalia's Benadir coast have produced vibrant striped handwoven cotton known as alindi, a prized textile historically traded across East Africa and Arabia."
    },
    {
      "category": "culture",
      "text": "Acclaimed Somali novelist Nuruddin Farah won the 1998 Neustadt International Prize for Literature for his richly layered English-language trilogies exploring family, exile, and modern Somali identity."
    },
    {
      "category": "records",
      "text": "At the 1987 World Athletics Championships in Rome, middle-distance runner Abdi Bile surged to gold in the 1,500 meters, becoming Somalia's first world champion in track and field."
    },
    {
      "category": "geography",
      "text": "Off southern Somalia's coast stretches the Bajuni archipelago—six coral islands fringed by turquoise reefs and seagrass meadows that shelter green sea turtles and elusive dugongs."
    },
    {
      "category": "quirky",
      "text": "Across Somalia, players still gather in the shade for shax, a centuries-old strategy board game akin to Nine Men's Morris that is often sketched straight into the sand using pebbles and sticks."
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
    },
    {
      "category": "history",
      "text": "Jodensavanne, an archaeological site along the Suriname River added to the UNESCO World Heritage list in 2023, preserves the brick ruins of a 17th-century Sephardic Jewish settlement and synagogue."
    },
    {
      "category": "history",
      "text": "After escaping coastal plantations, six Maroon communities forged autonomous societies in Suriname's interior, with the Ndyuka, Saramaka, and Matawai securing Dutch peace treaties in the 1760s."
    },
    {
      "category": "geography",
      "text": "Completed in 1964, the Afobaka Dam flooded more than 1,500 square kilometers of interior forest to create Brokopondo Reservoir, leaving ghostly submerged tree trunks rising above the water."
    },
    {
      "category": "nature",
      "text": "Inside the Central Suriname Nature Reserve, the exposed granite dome of Voltzberg towers above the canopy, offering rare breeding habitat for brilliant orange Guianan cocks-of-the-rock."
    },
    {
      "category": "nature",
      "text": "Native to Suriname's slow-moving forest streams, the flat-bodied Surinam toad carries fertilized eggs inside skin pockets on its back until fully formed miniature toadlets burst directly through the surface."
    },
    {
      "category": "science",
      "text": "Suriname rests atop the ancient Guiana Shield, a rock formation over 1.7 billion years old whose weathered bauxite deposits supplied vital aluminum for Allied aircraft during World War II."
    },
    {
      "category": "culture",
      "text": "Paramaribo's Independence Square hosts lively Sunday songbird competitions where enthusiasts pit caged twatwa and picolet finches against each other, scoring rapid trills during fifteen-minute duels."
    },
    {
      "category": "culture",
      "text": "Surinamese kaseko music blends Afro-Surinamese kawina drumming with brass bands, calypso, and jazz, evolving in 20th-century Paramaribo into the nation's signature dance sound."
    },
    {
      "category": "records",
      "text": "At the 1988 Seoul Olympics, swimmer Anthony Nesty captured gold in the 100-meter butterfly by one hundredth of a second over Matt Biondi, winning Suriname's first-ever Olympic medal."
    },
    {
      "category": "quirky",
      "text": "Every New Year's Eve in Paramaribo, businesses celebrate \"Owru Yari\" by unrolling giant red firecracker mats called pagara across downtown streets in thunderous midday parades to banish bad luck."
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
    },
    {
      "category": "geography",
      "text": "Mount Kinyeti in the Imatong Mountains near the Ugandan border is South Sudan's highest peak, reaching 3,187 meters above sea level amid montane forests and dry savanna plains."
    },
    {
      "category": "geography",
      "text": "South Sudan's southwestern highlands along the Congolese border form part of the Congo–Nile Divide, separating river waters bound for the Mediterranean and Atlantic."
    },
    {
      "category": "history",
      "text": "In 1898, rival British and French colonial expeditions collided at Fashoda (modern Kodok) in South Sudan, sparking a diplomatic standoff that nearly drove both empires to war."
    },
    {
      "category": "culture",
      "text": "The Azande people of southwestern South Sudan are renowned for the kundi, a five-stringed arched bow-harp traditionally crowned with an intricately carved wooden human head."
    },
    {
      "category": "culture",
      "text": "Kisra, a paper-thin fermented sorghum crepe cooked on a flat griddle, anchors South Sudanese cuisine and is often served with peanut-and-greens stews like kombo."
    },
    {
      "category": "nature",
      "text": "The Boma Plateau in southeastern South Sudan is one of the very few places outside Ethiopia where wild Arabica coffee grows naturally in highland forests."
    },
    {
      "category": "nature",
      "text": "Wild groves of nilotica shea trees thrive across South Sudan's savannas, producing prized lulu nuts whose butter is naturally softer and creamier than West African shea."
    },
    {
      "category": "science",
      "text": "Through grassroots water-filtration and health campaigns, South Sudan slashed Guinea worm disease from over 20,000 cases in 2006 to single-digit annual totals in recent years."
    },
    {
      "category": "records",
      "text": "Born in Turalei, South Sudanese basketball legend Manute Bol stood 2.31 meters (7 feet 7 inches) tall, tying for the tallest player in NBA history."
    },
    {
      "category": "quirky",
      "text": "On February 1, 2021, South Sudan permanently turned its clocks back one hour from UTC+3 to UTC+2 so official time would align more closely with local sunlight."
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
    },
    {
      "category": "geography",
      "text": "Rising 2,024 meters above the Atlantic, Pico de São Tomé is the nation's highest summit and part of the Cameroon Volcanic Line—a volcanic chain stretching more than 1,600 kilometers."
    },
    {
      "category": "culture",
      "text": "On São Tomé, local troupes still stage Tchiloli—an outdoor folk theater blending a 16th-century Portuguese tragedy about Emperor Charlemagne's court with African drumming, masks, and sharp satire."
    },
    {
      "category": "history",
      "text": "In 1595, an enslaved leader named Amador led an uprising that briefly seized much of São Tomé; today, 'Rei Amador' is honored as a national hero with an annual public holiday."
    },
    {
      "category": "nature",
      "text": "Every year from July to October, Southern Hemisphere humpback whales migrate into the warm, sheltered waters around São Tomé and Príncipe to breed, give birth, and nurse their calves."
    },
    {
      "category": "geography",
      "text": "Along São Tomé's dark basalt shoreline lies Boca do Inferno ('Mouth of Hell'), a narrow volcanic sea chasm where surging Atlantic waves compress into thunderous geysers of saltwater spray."
    },
    {
      "category": "quirky",
      "text": "On January 1, 2018, São Tomé and Príncipe shifted its clocks forward from GMT to West Africa Time, only to reverse course exactly one year later and return permanently to GMT."
    },
    {
      "category": "culture",
      "text": "A centerpiece of island celebrations, calulu is a fragrant stew of smoked fish or meat slow-simmered with palm oil, okra, and aromatic forest herbs, traditionally served alongside plantains or breadfruit."
    },
    {
      "category": "history",
      "text": "Guarding Ana Chaves Bay since 1575, the coastal Fort São Sebastião once shielded Portuguese trade from European privateers and today houses the São Tomé National Museum."
    },
    {
      "category": "nature",
      "text": "High inside Ôbo National Park's cloud forest, Lagoa Amélia fills an extinct volcanic crater with a dense floating mat of spongy moss and ferns that gently bounces underfoot."
    },
    {
      "category": "science",
      "text": "Biologists have long studied Schistometopum thomense, a bright-yellow, legless amphibian endemic to São Tomé, whose ancestors likely crossed saltwater from mainland Africa atop freshwater flood rafts."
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
    },
    {
      "category": "records",
      "text": "Opened in 1976 in San Salvador, Estadio Cuscatlán is the largest football stadium in Central America, packing more than 44,000 fans into its bowl for international and club matches."
    },
    {
      "category": "geography",
      "text": "Winding roughly 422 kilometers from Guatemala through Honduras into El Salvador, the Lempa River is Central America's longest Pacific-draining river and a vital source of hydropower and drinking water."
    },
    {
      "category": "history",
      "text": "Assassinated in 1980 while celebrating Mass after denouncing human rights abuses, Salvadoran Archbishop Óscar Romero was canonized in 2018 and remains a revered symbol of social justice."
    },
    {
      "category": "history",
      "text": "Rising roughly 24 meters in western Chalchuapa, the ancient Maya pyramid complex of Tazumal preserves a sophisticated stone drainage system and trade artifacts linking it to central Mexico."
    },
    {
      "category": "culture",
      "text": "For centuries, El Salvador's prized colonial export was indigo—dubbed 'blue gold'—extracted from native jiquilite plants and shipped across the Atlantic to dye European textiles."
    },
    {
      "category": "culture",
      "text": "El Salvador's consistent right-hand Pacific point breaks—including Punta Roca and El Tunco—have made the coast a premier surfing hub hosting World Surf League and ISA championship events."
    },
    {
      "category": "nature",
      "text": "El Salvador's national bird, the iridescent turquoise-browed motmot—locally called the torogoz—swings its long, racket-tipped tail side to side like a clock pendulum when perched."
    },
    {
      "category": "nature",
      "text": "Named after a treacherous narrow gorge once dreaded by mule drivers, El Imposible is El Salvador's largest national park, safeguarding rare Pacific coastal tropical dry forest."
    },
    {
      "category": "science",
      "text": "In 1958, Salvadoran coffee agronomists bred the Pacamara varietal by crossing local Pacas with giant-bean Maragogipe, producing oversized, aromatic beans prized in global specialty coffee."
    },
    {
      "category": "quirky",
      "text": "Fragrant 'Balsam of Peru'—used in perfumes and ointments—actually comes mainly from trees along El Salvador's Balsam Coast, misnamed because Spanish ships once routed it through Peruvian ports."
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
    },
    {
      "category": "history",
      "text": "In the 3rd century CE, Queen Zenobia of the desert oasis city of Palmyra forged an empire stretching from Egypt to Anatolia before Roman Emperor Aurelian defeated her in 272 CE."
    },
    {
      "category": "history",
      "text": "Excavated at Tell Mardikh in the 1970s, ancient Ebla's royal archives preserved roughly 1,800 complete cuneiform clay tablets and thousands of fragments from around 2400–2250 BCE, baked durable by a palace fire."
    },
    {
      "category": "records",
      "text": "Buried during a 256 CE siege, the ancient eastern Syrian city of Dura-Europos preserved the world's oldest identified Christian house church alongside a richly frescoed 3rd-century synagogue."
    },
    {
      "category": "science",
      "text": "Archaeological layers at Tell Abu Hureyra in northern Syria preserve some of humanity's earliest evidence of deliberate cereal cultivation, dating back roughly 11,000 to 13,000 years."
    },
    {
      "category": "science",
      "text": "Working as chief timekeeper in 14th-century Damascus, astronomer Ibn al-Shatir crafted a monumental sundial and developed planetary geometry mathematically equivalent to models later used by Copernicus."
    },
    {
      "category": "geography",
      "text": "Rising 2,814 meters on Syria's southwestern border, snow-capped Mount Hermon—known in Arabic as Jabal al-Shaykh—acts as a vital water tower feeding headwaters of the Jordan and Awaj rivers."
    },
    {
      "category": "geography",
      "text": "Lying three kilometers off Tartus, tiny Arwad—barely 800 meters long—is Syria's only inhabited Mediterranean island and a former Phoenician city-state still ringed by ancient seawalls."
    },
    {
      "category": "nature",
      "text": "Southeast of Aleppo, the vast seasonal salt flat of Sabkhat al-Jabbul forms a crucial Ramsar wetland that historically sheltered tens of thousands of greater flamingos and migratory waterfowl."
    },
    {
      "category": "culture",
      "text": "Built in the 2nd century CE from dark local basalt, Bosra's 15,000-seat Roman theater survived remarkably intact because medieval Ayyubid rulers encased it within protective fortress walls."
    },
    {
      "category": "quirky",
      "text": "Almost all pet and laboratory golden hamsters worldwide descend from a single wild female and her litter captured near Aleppo in 1930 by zoologist Israel Aharoni."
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
    },
    {
      "category": "records",
      "text": "King Sobhuza II reigned from infancy in 1899 until his death in 1982—more than 82 years—giving Eswatini the longest verified reign of any monarch in recorded history."
    },
    {
      "category": "culture",
      "text": "Around the southern summer solstice each year, the sacred Incwala ceremony celebrates kingship and harvest renewal, with Swazis traditionally waiting to eat new-season crops until the king tastes them."
    },
    {
      "category": "culture",
      "text": "In the Malkerns Valley, Swazi Candles artisans shape vivid animal and geometric candles by adapting the traditional Venetian millefiori glassmaking technique to layered hard wax veneers."
    },
    {
      "category": "culture",
      "text": "Founded in 2007, Eswatini's annual Bushfire Festival draws musicians and artists from across Africa and beyond to the Malkerns Valley while channeling proceeds into local youth charities."
    },
    {
      "category": "history",
      "text": "Overlooking the Komati River valley, the Nsangwini rock shelter preserves San hunter-gatherer ochre paintings up to 4,000 years old, depicting eland, dancers, and winged figures."
    },
    {
      "category": "history",
      "text": "From 1939 to 2001, a 20-kilometer aerial cableway carried asbestos from Eswatini's mountainous mining town of Bulembu straight across the border to South Africa's railway at Barberton."
    },
    {
      "category": "geography",
      "text": "Flowing from South Africa across the kingdom toward the Indian Ocean, the Great Usutu (Lusutfu) is Eswatini's longest river, slicing dramatic gorges through the eastern Lubombo Mountains."
    },
    {
      "category": "nature",
      "text": "Established in 1961 by conservationist Ted Reilly, Mlilwane Wildlife Sanctuary was Eswatini's first protected reserve and lets visitors hike or bicycle alongside zebras, warthogs, and nyalas."
    },
    {
      "category": "science",
      "text": "After once facing the world's highest HIV prevalence, Eswatini became one of the first nations to surpass the UN's 95-95-95 testing, treatment, and viral-suppression public-health benchmarks."
    },
    {
      "category": "quirky",
      "text": "Eswatini's currency, the lilangeni, is pegged one-to-one with the South African rand, allowing shoppers across the kingdom to pay and receive change interchangeably in either currency."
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
    },
    {
      "category": "nature",
      "text": "Southeastern Chad's Zakouma National Park is one of Africa's standout conservation comebacks, where dedicated protection helped decimated elephant herds rebound alongside a vital stronghold of critically endangered Kordofan giraffes."
    },
    {
      "category": "science",
      "text": "Centuries before spirulina became a global superfood, Kanembu women in western Chad were harvesting wild blue-green algae from alkaline desert pools and sun-drying it into protein-rich cakes called dihé."
    },
    {
      "category": "quirky",
      "text": "The final phase of the 1987 Chad–Libya conflict became known as the 'Toyota War' because Chadian troops mounted anti-tank weapons on fast Toyota pickup trucks to outmaneuver heavy armored columns."
    },
    {
      "category": "history",
      "text": "In August 1940, under Governor Félix Éboué, Chad became the first French African territory to rally to Free France, serving as the desert launching pad for Allied campaigns into Libya."
    },
    {
      "category": "history",
      "text": "From roughly the 6th century BCE to the 16th century CE, the ancient Sao civilization flourished along the Chari and Logone floodplains, leaving behind walled mound towns, lost-wax bronze art, and expressive terracotta figurines."
    },
    {
      "category": "culture",
      "text": "During the annual Gerewol festival, nomadic Wodaabe men in Chad paint their faces with yellow ochre and kohl, widening their eyes and flashing smiles in hours-long dances judged by young women."
    },
    {
      "category": "culture",
      "text": "In the historic village of Gaoui near N'Djamena, Kotoko artisans decorate mud-brick compounds with bold geometric murals while master women potters craft ornate earthenware jars fired in open pits."
    },
    {
      "category": "records",
      "text": "Nicknamed the 'Dead Heart of Africa' for its deep continental isolation, Chad is Africa's largest landlocked nation, with goods bound for N'Djamena traveling over 1,600 kilometers from Atlantic ports."
    },
    {
      "category": "geography",
      "text": "Rising abruptly from central Chad's flat Sahelian plains, the granite inselbergs of the Guéra Massif reach over 1,600 meters and historically served as natural mountain refuges for the Hadjerai people."
    },
    {
      "category": "science",
      "text": "Visible from the International Space Station, northern Chad's 12.6-kilometer-wide Aorounga Crater is an ancient meteorite impact structure carved by relentless Saharan winds into sweeping concentric ridges."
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
    },
    {
      "category": "geography",
      "text": "Mount Agou in southwestern Togo is the nation's highest peak, rising 986 meters above sea level amid terraced hillsides of coffee and cacao plantations."
    },
    {
      "category": "geography",
      "text": "Togo's longest river, the Mono, winds roughly 400 kilometers southward and powers the joint Togo–Benin Nangbeto hydroelectric dam before draining into coastal lagoons."
    },
    {
      "category": "science",
      "text": "Between 1911 and 1914, German engineers built the Kamina wireless station in central Togo, using towers up to 100 meters tall to transmit direct long-wave radio signals to Berlin."
    },
    {
      "category": "history",
      "text": "Signed in Togo's capital in 1975, the Lomé Convention launched a landmark trade and aid partnership between the European Economic Community and 46 African, Caribbean, and Pacific nations."
    },
    {
      "category": "history",
      "text": "In June 2022, French-speaking Togo joined the Commonwealth of Nations, becoming one of the rare member countries with no history of British colonial rule over its territory."
    },
    {
      "category": "culture",
      "text": "Every July in northern Togo's Kara region, young Kabyè men compete in Evala, a centuries-old week-long barefoot wrestling initiation festival that draws spectators nationwide."
    },
    {
      "category": "culture",
      "text": "Each September in Notsé, the Ewe people celebrate the Agbogbozan festival, commemorating their ancestors' legendary nighttime escape through the city's mud walls from King Agokoli."
    },
    {
      "category": "nature",
      "text": "The humid highland forests around Mount Kloto near Kpalimé are a biodiversity haven, harboring hundreds of vivid tropical butterfly species alongside cascading mountain waterfalls."
    },
    {
      "category": "records",
      "text": "Thanks to its naturally deep harbor, the Autonomous Port of Lomé has grown into one of Africa's busiest container transshipment hubs, serving landlocked Sahel nations like Burkina Faso and Mali."
    },
    {
      "category": "quirky",
      "text": "Designed by artist Paul Ahyi in 1960, Togo's national flag is famed in vexillology for its traditional height-to-width ratio of roughly 1 to 1.618—the golden ratio—though Togolese law never codified exact dimensions."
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
    },
    {
      "category": "records",
      "text": "Housed in Bangkok's Wat Traimit, the 5.5-metric-ton Golden Buddha is the world's largest solid-gold statue, hidden under a plaster disguise for centuries until movers accidentally chipped it in 1955."
    },
    {
      "category": "science",
      "text": "In 1868, King Mongkut (Rama IV)—a self-taught astronomer—precisely calculated a total solar eclipse at Wakor two years ahead of time; August 18 is now celebrated as Thailand's National Science Day."
    },
    {
      "category": "history",
      "text": "UNESCO-listed Ban Chiang in northeastern Thailand revealed sophisticated Bronze Age metallurgy, red-on-buff painted pottery, and early wet-rice farming dating back over 3,500 years."
    },
    {
      "category": "history",
      "text": "During Thailand's 13th-century Sukhothai Kingdom, King Ram Khamhaeng standardized the Thai alphabet around 1283, ushering in a golden era of temple architecture and Theravada Buddhist art."
    },
    {
      "category": "geography",
      "text": "In southern Thailand's Andaman Sea, Phang Nga Bay bristles with sheer vertical limestone karst towers—including 20-meter-tall Ko Ta Pu—sculpted by rising oceans and tropical rainfall."
    },
    {
      "category": "geography",
      "text": "Thailand's highest peak, 2,565-meter Doi Inthanon, belongs to a spur of the Himalayan foothill chain, sustaining misty cloud forests cold enough to experience winter frost in a tropical nation."
    },
    {
      "category": "nature",
      "text": "Wild ancestors of the aquarium favorite Siamese fighting fish (Betta splendens) inhabit Thailand's shallow rice paddies and marshes, using a specialized labyrinth organ to breathe atmospheric air."
    },
    {
      "category": "nature",
      "text": "Thailand's Mekong basin harbors the critically endangered Mekong giant catfish, one of Earth's largest freshwater fish—a specimen caught in northern Thailand in 2005 weighed a record 293 kilograms."
    },
    {
      "category": "culture",
      "text": "Known as the \"Art of Eight Limbs\" for combining punches, elbows, knees, and kicks, Thailand's national sport of Muay Thai opens bouts with the ceremonial wai kru ram muay dance honoring teachers."
    },
    {
      "category": "quirky",
      "text": "Although now Thailand's most famous dish worldwide, Pad Thai was actively popularized by the government in the late 1930s and 1940s to conserve rice grain and forge a unifying national cuisine."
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
    },
    {
      "category": "geography",
      "text": "Sitting at 3,914 meters—higher than South America's Lake Titicaca—Tajikistan's largest lake, Karakul, fills a 52-kilometer-wide ancient meteorite impact crater in the eastern Pamirs."
    },
    {
      "category": "geography",
      "text": "Due to intricate 1920s–1930s Soviet border drawing in the Fergana Valley, Tajikistan maintains exclaves such as Vorukh that are completely surrounded by neighboring Kyrgyzstan."
    },
    {
      "category": "history",
      "text": "Tajikistan's second-largest city, Khujand, was founded by Alexander the Great in 329 BCE along the Syr Darya River as Alexandria Eschate—\"Alexandria the Farthest\"—marking his northeastern frontier."
    },
    {
      "category": "history",
      "text": "Excavated in southern Tajikistan in 1966, the 13-meter clay Reclining Buddha of Ajina-Tepe from the 7th–8th century CE is the largest surviving reclining Buddha statue in Central Asia."
    },
    {
      "category": "culture",
      "text": "Born in the mountain village of Panjrud in modern Tajikistan during the 9th century, Abu Abdallah Rudaki is revered across the Persian-speaking world as the father of classical Persian poetry."
    },
    {
      "category": "culture",
      "text": "Traditional Pamiri houses (chids) feature a concentric skylight of four rotated wooden squares symbolizing earth, water, air, and fire, supported by five carved pillars imbued with spiritual meaning."
    },
    {
      "category": "nature",
      "text": "Inscribed as a UNESCO World Heritage Site in 2023, Tigrovaya Balka preserves Central Asia's largest intact tugay desert riparian forest, sheltering endangered Bactrian deer and once the last Caspian tigers."
    },
    {
      "category": "science",
      "text": "Founded in 1940 at 2,320 meters above Khorog, Tajikistan's Pamir Botanical Garden is one of Earth's highest botanical gardens, studying how flora from Eurasia and North America adapt to extreme altitude."
    },
    {
      "category": "records",
      "text": "Erected in 2011, the 165-meter Dushanbe Flagpole held the Guinness World Record as Earth's tallest freestanding flagpole until 2014, hoisting a 700-kilogram Tajik banner."
    },
    {
      "category": "quirky",
      "text": "Rising 7,495 meters, Tajikistan's highest mountain—once the USSR's tallest peak—changed names with shifting eras: Stalin Peak in 1933, Communism Peak in 1962, and Ismoil Somoni Peak in 1998."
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
    },
    {
      "category": "quirky",
      "text": "The name Timor-Leste is a geographic tautology meaning \"East-East,\" combining the Malay word timur (\"east\") for the island's location with the Portuguese word leste (\"east\")."
    },
    {
      "category": "records",
      "text": "Rising 2,963 meters, Mount Tatamailau is the highest peak on the island of Timor—and was once the tallest mountain anywhere in Portugal's 20th-century colonial empire."
    },
    {
      "category": "science",
      "text": "Discovered in Timor-Leste in the early 20th century, Hibrido de Timor is a rare natural Arabica–Robusta coffee cross whose leaf-rust resistance genes underpin modern coffee breeding worldwide."
    },
    {
      "category": "nature",
      "text": "Lying east of the Wallace Line in the Wallacea biogeographical zone, Timor-Leste blends Asian and Australasian fauna—including endemic songbirds and the northern common cuscus, a marsupial introduced by prehistoric seafarers."
    },
    {
      "category": "geography",
      "text": "Inside Nino Konis Santana National Park, Lake Ira Lalaro is Timor-Leste's largest freshwater lake, draining through underground limestone caverns while supporting critically endangered yellow-crested cockatoos."
    },
    {
      "category": "geography",
      "text": "Just off Timor-Leste's eastern tip lies uninhabited Jaco Island, revered as sacred ground by local Fataluku communities who forbid overnight stays, preserving pristine beaches and coral reefs."
    },
    {
      "category": "culture",
      "text": "Across Timor-Leste's hills, communities build uma lulik—towering stilt-raised thatched sacred houses topped with steep roofs that safeguard ancestral heirlooms and anchor clan ceremonies."
    },
    {
      "category": "culture",
      "text": "According to Timorese creation legend, the island formed from the body of a giant crocodile (Lafaek), leading many coastal villagers to revere wild saltwater crocodiles as \"grandfather.\""
    },
    {
      "category": "history",
      "text": "Fragrant white sandalwood (Santalum album) drew Chinese and Malay merchants to Timor by the 14th century, sparking centuries of fierce Portuguese and Dutch commercial rivalry over the island."
    },
    {
      "category": "history",
      "text": "High above the sea in eastern Lautém, the limestone cliff overhangs of Ili Kéré-Kéré preserve hundreds of prehistoric red-ochre rock paintings depicting boats, sun symbols, and dancing figures."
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
    },
    {
      "category": "history",
      "text": "Near Ashgabat, UNESCO-listed Old Nisa was a royal stronghold of the ancient Parthian Empire, famed for excavated ivory drinking horns (rhytons) blending Greek mythological carvings with Persian artistry."
    },
    {
      "category": "history",
      "text": "Excavated in southeastern Turkmenistan's Murghab delta, the 4,000-year-old walled citadel of Gonur Tepe anchors the Bronze Age Oxus Civilization, an urban crossroads linking Central Asia, Iran, and India."
    },
    {
      "category": "records",
      "text": "In December 1995, Turkmenistan became the first nation formally granted permanent neutrality by a unanimous United Nations General Assembly resolution—later inspiring the UN's International Day of Neutrality."
    },
    {
      "category": "records",
      "text": "Rising 60 meters above the ruins of medieval Khwarazmian capital Kunya-Urgench, the 14th-century Kutlug Timur Minaret stands as the tallest surviving medieval brick minaret in Central Asia."
    },
    {
      "category": "geography",
      "text": "Rising from Turkmenistan's western steppe, Yangykala (\"Fiery Fortresses\") Canyon exposes dramatic sheer cliffs striped in vivid bands of pink, crimson, ochre, and white limestone carved from an ancient seabed."
    },
    {
      "category": "science",
      "text": "Hidden 60 meters below ground inside a Kopet Dag limestone cavern, Kow-Ata (\"Father of Caves\") is a sulfur-rich geothermal lake naturally heated to roughly 33–38°C year-round."
    },
    {
      "category": "nature",
      "text": "Established in 1941, southern Turkmenistan's Badhyz State Nature Reserve protects wild pistachio savannas that rescued the endangered Turkmen kulan wild ass from near-extinction for reintroduction across Central Asia."
    },
    {
      "category": "culture",
      "text": "Traditional Turkmen storyteller-musicians called bagshy perform oral epics on the dutar, a slender two-stringed mulberry-wood lute whose craftsmanship and playing earned UNESCO recognition in 2021."
    },
    {
      "category": "culture",
      "text": "Every August, Turkmenistan celebrates National Melon Day with harvest exhibitions honoring sweet, aromatic oasis-grown desert melons—especially the prized waharman varieties cultivated for centuries."
    },
    {
      "category": "quirky",
      "text": "From 2002 to 2008, Turkmenistan's first president, Saparmurat Niyazov, renamed the calendar months—naming January after himself (Türkmenbaşy) and April after his mother—before traditional names were restored."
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
    },
    {
      "category": "geography",
      "text": "Rising to 1,544 meters near the Algerian border, Jebel ech Chambi is Tunisia's highest peak, crowning the easternmost spur of the Atlas Mountains amid Aleppo pine forests."
    },
    {
      "category": "nature",
      "text": "Ichkeul National Park features a rare lake that shifts seasonally between freshwater and brackish water, creating a vital Mediterranean stopover for hundreds of thousands of migrating birds."
    },
    {
      "category": "nature",
      "text": "Bou-Hedma National Park preserves one of North Africa's last pre-Saharan acacia savannas and has played a vital role in reintroducing endangered scimitar-horned oryx and addax antelope."
    },
    {
      "category": "history",
      "text": "Grassroots protests erupting in the central town of Sidi Bouzid in December 2010 toppled Tunisia's longtime president and ignited the Arab Spring across the Middle East and North Africa."
    },
    {
      "category": "history",
      "text": "In 2015, Tunisia's National Dialogue Quartet—a civil-society coalition of unions, business leaders, lawyers, and rights activists—won the Nobel Peace Prize for brokering democratic transition."
    },
    {
      "category": "science",
      "text": "Born in Tunis in 1332, the medieval polymath Ibn Khaldun authored the Muqaddimah, pioneering systematic theories of historiography, sociology, demography, and economics centuries before Europe."
    },
    {
      "category": "culture",
      "text": "Perched above the Gulf of Tunis, the cliffside village of Sidi Bou Said is renowned for its uniform whitewashed houses accented with vivid blue doors, shutters, and ironwork."
    },
    {
      "category": "culture",
      "text": "On the island of Djerba stands El Ghriba Synagogue, one of Africa's oldest Jewish pilgrimage shrines, whose annual Lag BaOmer gathering draws visitors from around the world."
    },
    {
      "category": "records",
      "text": "By reaching the 2022 Wimbledon final, Tunisian tennis star Ons Jabeur became the first Arab player and first African woman in the Open Era to reach a Grand Slam singles final."
    },
    {
      "category": "quirky",
      "text": "Built in 1910 as a gilded royal carriage for the Bey of Tunis, the vintage Lézard Rouge (\"Red Lizard\") train was later restored to carry sightseers through the rugged Selja Gorge."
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
    },
    {
      "category": "history",
      "text": "Between roughly the tenth and sixteenth centuries, the Tu'i Tonga maritime empire projected political influence and tribute networks across thousands of kilometers, reaching Samoa, Niue, and parts of Fiji."
    },
    {
      "category": "history",
      "text": "The infamous 1789 mutiny on HMS Bounty erupted in Tongan waters near the volcanic island of Tofua, where Captain William Bligh and loyal sailors were cast adrift in an open launch."
    },
    {
      "category": "culture",
      "text": "Recognized by UNESCO, Tonga's national dance—the lakalaka—unites hundreds of men and women in long rows performing synchronized gestures and poetic choral harmonies that preserve royal and local history."
    },
    {
      "category": "culture",
      "text": "Tongan women craft monumental ceremonial barkcloth called ngatu by pounding inner paper-mulberry bark into sheets, joining them into lengths spanning dozens of meters, and rubbing patterns with plant dyes."
    },
    {
      "category": "geography",
      "text": "Rising 1,033 meters in the Ha'apai group, uninhabited Kao Island is Tonga's highest peak—a remarkably symmetrical, jungle-clad volcanic cone crowned by a cluster of small summit craters."
    },
    {
      "category": "geography",
      "text": "Accessible only by diving through a submerged tunnel in Vava'u, Mariner's Cave fills with ghostly mist whenever receding ocean swells abruptly lower the air pressure inside its enclosed limestone chamber."
    },
    {
      "category": "nature",
      "text": "On the remote volcanic island of Niuafo'ou, the vulnerable Tongan megapode buries its eggs in geothermally warmed volcanic soil, letting underground heat incubate its chicks without parental brooding."
    },
    {
      "category": "science",
      "text": "Radiometric dating of Lapita artifacts from Nukuleka on Tongatapu points to settlement around 2,850 years ago, identifying Tonga as the earliest known cradle of ancestral Polynesian culture."
    },
    {
      "category": "records",
      "text": "When boxer Paea Wolfgramm won super-heavyweight silver at the 1996 Atlanta Olympics, Tonga—then around 100,000 people—became the least populous independent nation to win a Summer Olympic medal at the time."
    },
    {
      "category": "quirky",
      "text": "During Queen Elizabeth II's rain-drenched 1953 coronation procession in London, Tonga's Queen Sālote Tupou III charmed spectators worldwide by riding in an open carriage and smiling through the downpour."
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
    },
    {
      "category": "history",
      "text": "Settled around 7400–6000 BCE on the Konya Plain, Neolithic Çatalhöyük packed mudbrick homes tightly without streets so residents walked across rooftops and climbed down ladders into their houses."
    },
    {
      "category": "records",
      "text": "Unearthed at the Hittite capital of Hattusa in central Anatolia, 13th-century BCE clay tablets of the Treaty of Kadesh with Egypt form history's earliest surviving peace treaty, displayed in replica at the UN."
    },
    {
      "category": "history",
      "text": "Excavated at the mound of Hisarlık in northwestern Türkiye, ancient Troy preserves nine stacked archaeological cities spanning over 3,000 years—the Bronze Age stronghold behind Homer's Iliad."
    },
    {
      "category": "science",
      "text": "Completed in 537 CE by mathematicians Anthemius of Tralles and Isidore of Miletus, Hagia Sophia pioneered monumental pendentive engineering to suspend its massive 31-meter dome over a square hall."
    },
    {
      "category": "science",
      "text": "Drawn on gazelle skin in Gallipoli in 1513 by Ottoman admiral Piri Reis, the surviving fragment of his world map is among the earliest known charts to depict the Americas."
    },
    {
      "category": "culture",
      "text": "Brewed unfiltered in a long-handled copper cezve, UNESCO-listed Turkish coffee inspired both a 40-year friendship proverb and a lively fortune-telling custom reading patterns in leftover grounds."
    },
    {
      "category": "records",
      "text": "Dating to the mid-14th century and held in Edirne since 1924, Kırkpınar oil wrestling—where athletes douse themselves in olive oil and wear heavy leather trousers—is one of Earth's oldest sporting festivals."
    },
    {
      "category": "geography",
      "text": "Türkiye's humid, hilly Black Sea coast grows roughly two-thirds of the entire planet's hazelnut harvest, supplying the core ingredient behind much of the world's chocolate-hazelnut confectionery."
    },
    {
      "category": "nature",
      "text": "Eastern Türkiye's Lake Van is one of Earth's largest alkaline soda lakes, so mineral-rich that virtually only one native fish—the migratory pearl mullet—survives there, leaping upstream each spring to spawn."
    },
    {
      "category": "quirky",
      "text": "In the steep Black Sea mountain village of Kuşköy (\"Bird Village\"), residents communicate across wide valleys using Kuş Dili, a UNESCO-protected whistled version of Turkish."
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
    },
    {
      "category": "quirky",
      "text": "Though created in Venezuela in 1824, Angostura bitters moved to Port of Spain in 1875, where Trinidad still crafts the secret elixir—famous for an oversized label that began as a sizing mistake."
    },
    {
      "category": "culture",
      "text": "Trinidad's favorite street food, doubles, sandwiches spicy curried chickpeas between two fluffy fried flatbreads called bara, topped with tangy tamarind, mango, or fiery pepper chutney."
    },
    {
      "category": "records",
      "text": "Trinidadian cricket icon Brian Lara holds two of the sport's most celebrated individual batting records: the highest Test score (400 not out) and the highest first-class score (501 not out)."
    },
    {
      "category": "culture",
      "text": "Born in Chaguanas, Trinidadian-British novelist V.S. Naipaul won the 2001 Nobel Prize in Literature, immortalizing Trinidad's vibrant mid-century Indo-Caribbean life in masterpieces like A House for Mr Biswas."
    },
    {
      "category": "nature",
      "text": "Each spring, Trinidad's short Grande Rivière beach becomes one of the world's densest nesting sites for giant leatherback sea turtles, with hundreds of females sometimes coming ashore in a single night."
    },
    {
      "category": "science",
      "text": "Trinidad's Northern Range shelters colonies of nocturnal, fruit-eating oilbirds—rare avian cave-dwellers that navigate pitch-black caverns using clicking echolocation much like bats."
    },
    {
      "category": "geography",
      "text": "Off Tobago's southwest coast, the Nylon Pool is a turquoise, waist-deep coral sandbar sitting right in the middle of the open sea, sheltered from waves by nearby Buccoo Reef."
    },
    {
      "category": "geography",
      "text": "Southern Trinidad is dotted with cold mud volcanoes like Devil's Woodyard, where pressurized underground natural gas forces bubbling gray clay—not molten lava—onto the surface."
    },
    {
      "category": "history",
      "text": "After colonial authorities razed his first shrine on estate land, Trinidadian devotee Sewdass Sadhu spent 25 years hauling rocks by bicycle into the Gulf of Paria to build the 'Temple in the Sea.'"
    },
    {
      "category": "history",
      "text": "After a 1727 blight devastated Trinidad's early Spanish-planted Criollo cacao, natural crossbreeding with newly introduced South American trees created Trinitario—a prized fine-flavor hybrid grown worldwide."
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
    },
    {
      "category": "culture",
      "text": "The name \"Tuvalu\" means \"eight standing together,\" honoring its eight traditionally inhabited atolls and islands before settlers permanently populated the tiny ninth island, Niulakita, in 1949."
    },
    {
      "category": "culture",
      "text": "To farm in salty coral sand, Tuvaluans dig deep sunken pits down to the thin freshwater lens beneath their islands, growing pulaka—giant swamp taro—in baskets of composted leaves."
    },
    {
      "category": "culture",
      "text": "Although Tuvalu is predominantly Polynesian, residents of Nui Atoll speak a Gilbertese dialect alongside Tuvaluan, preserving a centuries-old cultural link to Micronesian voyagers from Kiribati."
    },
    {
      "category": "history",
      "text": "In 1863, Peruvian slave raiders abducted roughly two-thirds of Nukulaelae's people and more than half of Funafuti's population under false missionary pretexts, leaving deep demographic scars."
    },
    {
      "category": "history",
      "text": "In 2023, Tuvalu and Australia signed the pioneering Falepili Union treaty, establishing a dedicated climate-mobility pathway allowing up to 280 Tuvaluans to relocate to Australia each year."
    },
    {
      "category": "geography",
      "text": "Tuvalu's Exclusive Economic Zone covers roughly 750,000 square kilometers of central Pacific waters—nearly 30,000 times its dry land—making international tuna-fishing licenses a vital revenue pillar."
    },
    {
      "category": "nature",
      "text": "Every autumn, bristle-thighed curlews complete an epic nonstop trans-Pacific flight from Alaskan tundra breeding grounds to overwinter along Tuvalu's remote coral atolls and tidal flats."
    },
    {
      "category": "science",
      "text": "Between 1896 and 1898, Royal Society expeditions drilled more than 330 meters deep into Funafuti Atoll to test Charles Darwin's reef-subsidence theory, uncovering deep ancient coral limestone."
    },
    {
      "category": "records",
      "text": "Owing to its remote central Pacific setting and infrequent flights, Tuvalu consistently ranks among the least visited sovereign nations on Earth, typically welcoming only a few thousand foreign visitors yearly."
    },
    {
      "category": "quirky",
      "text": "Tuvalu operates as a non-partisan parliamentary democracy with no formal political parties and no standing army; all 16 lawmakers run as independents and form governing coalitions after elections."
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
    },
    {
      "category": "records",
      "text": "In May 2019, Taiwan became the first place in Asia to legalize same-sex marriage, following a landmark 2017 ruling by its Constitutional Court."
    },
    {
      "category": "nature",
      "text": "Every winter, hundreds of thousands of purple crow butterflies shelter in southern Taiwan's Maolin valleys; during their spring migration, officials erect highway nets and close expressway lanes to protect them."
    },
    {
      "category": "nature",
      "text": "Taiwan's largest native carnivore is the endangered Formosan black bear, an endemic forest-dwelling subspecies distinguished by a bold white V-shaped crescent across its chest."
    },
    {
      "category": "geography",
      "text": "Taiwan's Penghu Archipelago comprises 90 volcanic islands in the Taiwan Strait, famed for towering hexagonal basalt cliffs and centuries-old intertidal stone fish weirs built from coral rock."
    },
    {
      "category": "geography",
      "text": "Nestled at 748 meters in central Nantou County, Sun Moon Lake is Taiwan's largest natural lake, divided by Lalu Island into a rounded eastern basin and crescent-shaped western curve."
    },
    {
      "category": "history",
      "text": "In 1662, Ming loyalist general Zheng Chenggong (Koxinga) ended 38 years of Dutch East India Company rule on Taiwan after a nine-month siege of Fort Zeelandia in Tainan."
    },
    {
      "category": "history",
      "text": "Taipei's National Palace Museum safeguards nearly 700,000 imperial Chinese artifacts—including the carved Jadeite Cabbage—whose core Forbidden City collection was evacuated via Nanjing to Taiwan in 1948–1949."
    },
    {
      "category": "culture",
      "text": "Each spring, hundreds of thousands of devotees join Taiwan's nine-day, 300-kilometer Dajia Mazu Pilgrimage, escorting a palanquin of the sea goddess Mazu past fireworks and free roadside banquets."
    },
    {
      "category": "science",
      "text": "Taiwan's joint US satellite constellations, Formosat-3/COSMIC and Formosat-7, pioneered GPS radio occultation measurements of Earth's atmosphere, dramatically sharpening global typhoon and weather forecasts."
    },
    {
      "category": "quirky",
      "text": "Taiwan packs more than 13,000 round-the-clock convenience stores across the island, doubling as everyday civic hubs where residents pay utility bills, ship parcels, print documents, and book train tickets."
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
    },
    {
      "category": "records",
      "text": "Ol Doinyo Lengai in northern Tanzania is the world's only active natrocarbonatite volcano, erupting unusually cool black lava that rapidly turns chalk-white upon absorbing moisture."
    },
    {
      "category": "nature",
      "text": "Lake Natron's hyper-alkaline waters can exceed pH 10 and glow crimson with salt-loving microbes, yet its caustic flats form East Africa's primary breeding ground for lesser flamingos."
    },
    {
      "category": "nature",
      "text": "The misty Usambara Mountains of northeastern Tanzania are the native birthplace of the African violet, first collected there in 1892 before becoming a beloved houseplant worldwide."
    },
    {
      "category": "geography",
      "text": "Mafia Island off Tanzania's coast anchors the country's first marine park, where plankton-rich Indian Ocean waters attract seasonal gatherings of whale sharks between October and March."
    },
    {
      "category": "science",
      "text": "Resting in Tanzania's southern highlands, the Mbozi meteorite is a roughly 16-metric-ton ungrouped iron space rock—one of the ten heaviest meteorites ever discovered on Earth."
    },
    {
      "category": "science",
      "text": "In 1960, primatologist Jane Goodall began her landmark fieldwork at Gombe Stream in western Tanzania, discovering that wild chimpanzees craft and use tools to fish for termites."
    },
    {
      "category": "history",
      "text": "From the 11th to 16th centuries, the island city-state of Kilwa Kisiwani off southern Tanzania ranked among East Africa's wealthiest Swahili trading ports, even minting its own coinage."
    },
    {
      "category": "culture",
      "text": "Rock legend Freddie Mercury, lead vocalist of Queen, was born Farrokh Bulsara on the island of Zanzibar in 1946 to Parsi parents from India."
    },
    {
      "category": "culture",
      "text": "Tingatinga painting, a bold folk-art style launched by Tanzanian artist Edward Saidi Tingatinga in the late 1960s, uses glossy bicycle enamel on hardboard to depict stylized wildlife."
    },
    {
      "category": "quirky",
      "text": "In 1962, a contagious laughing epidemic broke out at a boarding school in Kashasha near Lake Victoria, spreading through surrounding villages and temporarily closing 14 schools."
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
    },
    {
      "category": "history",
      "text": "Between roughly 5500 and 2750 BCE, the Neolithic Cucuteni-Trypillia culture flourished across parts of modern Ukraine, building planned mega-settlements of thousands of timber-and-clay homes."
    },
    {
      "category": "history",
      "text": "Drafted in 1710 by Zaporozhian Cossack Hetman Pylyp Orlyk in exile, the Pact and Constitutions of Rights and Freedoms outlined an early separation of executive, legislative, and judicial powers."
    },
    {
      "category": "culture",
      "text": "Ukrainian borscht—a vibrant soup typically built on red beets, cabbage, and regional ingredients—was inscribed on UNESCO's List of Intangible Cultural Heritage in Need of Urgent Safeguarding in 2022."
    },
    {
      "category": "culture",
      "text": "Originating in the Dnipropetrovsk region, Petrykivka decorative painting uses handmade cat-hair brushes and vibrant floral motifs to adorn homes and crafts, earning UNESCO recognition in 2013."
    },
    {
      "category": "geography",
      "text": "Flowing roughly 2,200 kilometers from Russia through Belarus and Ukraine into the Black Sea, the Dnipro River bisects Ukraine and has shaped its trade and settlements for millennia."
    },
    {
      "category": "nature",
      "text": "Western Ukraine's Carpathian Mountains harbor some of Europe's largest remaining tracts of primeval beech forest, forming part of a transnational UNESCO World Heritage site."
    },
    {
      "category": "science",
      "text": "Born in Zhytomyr, Ukraine, rocket engineer Sergei Korolev served as chief designer of the Soviet space program, overseeing the launches of Sputnik 1 and Yuri Gagarin's orbital flight."
    },
    {
      "category": "science",
      "text": "In 1853 in Lviv, pharmacists Ignacy Łukasiewicz and Jan Zeh refined crude oil to invent one of the world's first modern kerosene lamps, illuminating a local hospital's night surgery."
    },
    {
      "category": "records",
      "text": "Located in western Ukraine's Ternopil region, Optymistychna is the world's longest known gypsum cave, twisting through more than 260 kilometers of mapped subterranean passages."
    },
    {
      "category": "quirky",
      "text": "Near the western Ukrainian town of Klevan, an active industrial railway runs through a three-kilometer green archway of interwoven trees nicknamed the \"Tunnel of Love.\""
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
    },
    {
      "category": "geography",
      "text": "At Murchison Falls in northwestern Uganda, the Victoria Nile forces its entire flow through a rock cleft barely 7 meters wide before plunging 43 meters into a churning gorge."
    },
    {
      "category": "geography",
      "text": "Dotted with 29 terraced islands in southwestern Uganda, lava-dammed Lake Bunyonyi is unusually free of crocodiles, hippos, and the waterborne parasite bilharzia."
    },
    {
      "category": "nature",
      "text": "In the Ishasha sector of Queen Elizabeth National Park, prides of African lions exhibit a rare behavioral habit of climbing and lounging high in spreading fig and acacia trees."
    },
    {
      "category": "science",
      "text": "Founded in 1936 near Entebbe, the Uganda Virus Research Institute first isolated several notable pathogens, including the Zika virus discovered in nearby Zika Forest in 1947."
    },
    {
      "category": "history",
      "text": "In 1972, ruler Idi Amin expelled tens of thousands of Ugandan Asians within 90 days, severely disrupting the economy while reshaping South Asian diaspora communities in Britain and Canada."
    },
    {
      "category": "history",
      "text": "In July 1976, Israeli commandos launched a daring nighttime rescue raid at Uganda's Entebbe Airport, freeing over 100 hostages from a hijacked Air France jetliner."
    },
    {
      "category": "culture",
      "text": "For centuries, Buganda artisans have beaten the inner bark of mutuba fig trees into velvety terracotta lubugo barkcloth, a craft inscribed on UNESCO's Intangible Cultural Heritage list."
    },
    {
      "category": "culture",
      "text": "Uganda's Wakaliwood studio, founded in a Kampala neighborhood by filmmaker Isaac Nabwana, earned an international cult following for shoestring DIY action films like Who Killed Captain Alex?."
    },
    {
      "category": "records",
      "text": "Ugandan distance runner Joshua Cheptegei shattered both the men's 5,000-meter and 10,000-meter world records in 2020 and went on to win 10,000-meter Olympic gold at Paris 2024."
    },
    {
      "category": "quirky",
      "text": "Each rainy season, Ugandan trappers rig bright floodlights and corrugated-iron funnels to catch swarms of nsenene bush-crickets, frying the crunchy insects into a beloved street delicacy."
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
    },
    {
      "category": "geography",
      "text": "Shared with Canada, the Great Lakes hold about 21 percent of Earth's surface fresh water, with Lake Superior alone containing more than the other four combined."
    },
    {
      "category": "history",
      "text": "Drafted in 1787 and effective since 1789, the U.S. Constitution is the world's oldest codified written national constitution still continuously in force."
    },
    {
      "category": "history",
      "text": "Completed in 1869 at Promontory Summit, Utah, the First Transcontinental Railroad linked eastern rails to California, cutting coast-to-coast travel from months to roughly a week."
    },
    {
      "category": "culture",
      "text": "Basketball was invented in 1891 in Springfield, Massachusetts, by Canadian-born instructor James Naismith, who nailed two peach baskets to a gymnasium balcony."
    },
    {
      "category": "nature",
      "text": "Every autumn, millions of eastern monarch butterflies migrate up to 3,000 miles across Canada and the United States to overwinter in central Mexico's high-altitude oyamel fir forests."
    },
    {
      "category": "nature",
      "text": "Stretching 277 miles long and over a mile deep, Arizona's Grand Canyon exposes nearly two billion years of Earth's geological history in its colorful layered rock walls."
    },
    {
      "category": "science",
      "text": "In 1969, researchers at UCLA and Stanford Research Institute sent the first host-to-host message over ARPANET, the network that laid the foundation for the modern Internet."
    },
    {
      "category": "science",
      "text": "Operated by Caltech and MIT, the twin LIGO observatories in Washington and Louisiana achieved humanity's first direct detection of gravitational waves in 2015."
    },
    {
      "category": "records",
      "text": "The Library of Congress in Washington, D.C., ranks among the world's largest libraries, safeguarding more than 170 million items along over 800 miles of bookshelves."
    },
    {
      "category": "quirky",
      "text": "Because Arizona skips Daylight Saving Time while the Navajo Nation observes it—and the Hopi Reservation inside Navajo land does not—northeastern Arizona forms a summer time-zone puzzle."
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
    },
    {
      "category": "records",
      "text": "In 2013, Uruguay became the first sovereign country to legalize and regulate the nationwide cultivation, sale, and recreational use of cannabis under state oversight."
    },
    {
      "category": "quirky",
      "text": "After formally separating church and state in 1919, Uruguay renamed religious holidays on its official calendar, turning Christmas into \"Family Day\" and Holy Week into \"Tourism Week.\""
    },
    {
      "category": "culture",
      "text": "Drinking yerba mate from a hollowed gourd through a metal bombilla straw is such an everyday ritual in Uruguay that pedestrians routinely carry hot-water thermoses tucked under one arm."
    },
    {
      "category": "culture",
      "text": "Teenaged Uruguayan composer Gerardo Matos Rodríguez wrote \"La Cumparsita\" in Montevideo in 1916, creating one of the most recorded and instantly recognizable tango melodies in musical history."
    },
    {
      "category": "science",
      "text": "Completed in 1960 by structural engineer Eladio Dieste, the UNESCO-listed Church of Cristo Obrero in Atlántida uses thin, wave-shaped reinforced brick vaults that stand without internal columns."
    },
    {
      "category": "history",
      "text": "In 1915, Uruguay enacted one of the world's earliest national eight-hour workday laws, advancing a sweeping program of progressive labor and welfare reforms championed by statesman José Batlle y Ordóñez."
    },
    {
      "category": "history",
      "text": "Following the December 1939 Battle of the River Plate, the damaged German pocket battleship Admiral Graf Spee sought shelter in Montevideo harbor before its crew scuttled the vessel just offshore."
    },
    {
      "category": "geography",
      "text": "Stretching roughly 22 kilometers along Montevideo's coastal waterfront, the Rambla forms one of the world's longest continuous urban seaside promenades."
    },
    {
      "category": "nature",
      "text": "Ancient volcanic basalt cavities in northern Uruguay's Artigas department yield giant, deep-purple amethyst geodes—some standing taller than a person—prized by natural history museums worldwide."
    },
    {
      "category": "quirky",
      "text": "Inspired by the sculpted mud nests of native hornero birds, Uruguayan artist Carlos Páez Vilaró spent decades hand-shaping Casapueblo, a gleaming white cliffside labyrinth overlooking Punta Ballena."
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
    },
    {
      "category": "culture",
      "text": "Artisans in the historic weaving city of Margilan have crafted vibrant silk ikat fabrics called khan-atlas for centuries, using intricate resist-dyeing to create shimmering, cloud-like patterns."
    },
    {
      "category": "culture",
      "text": "Tucked away in the remote desert city of Nukus, the Igor Savitsky Museum holds one of the world's largest collections of banned Soviet avant-garde art, secretly rescued during the 1960s and 1970s."
    },
    {
      "category": "history",
      "text": "On April 26, 1966, a shallow earthquake devastated central Tashkent, prompting republics across the Soviet Union to send builders who reconstructed the capital with broad modernist boulevards."
    },
    {
      "category": "history",
      "text": "Housed in Tashkent, the 8th- to 9th-century Samarkand Kufic Quran—written on parchment—is inscribed on UNESCO's Memory of the World Register as one of the oldest surviving Quranic manuscripts."
    },
    {
      "category": "science",
      "text": "Born near Bukhara in 980 CE, polymath Ibn Sina—known in the West as Avicenna—wrote The Canon of Medicine, a foundational textbook studied across Islamic and European universities for centuries."
    },
    {
      "category": "science",
      "text": "In the foothills near Parkent stands the Soviet-built Institute of the Sun, where 62 giant tracking mirrors focus sunlight onto a single solar furnace capable of reaching 3,000 degrees Celsius."
    },
    {
      "category": "geography",
      "text": "Born accidentally in 1969 when engineers diverted catastrophic floodwaters into a Kyzylkum desert depression, Aydar Lake now spans more than 3,000 square kilometers of turquoise water."
    },
    {
      "category": "nature",
      "text": "Uzbekistan's Western Tien Shan ridges protect ancient wild walnut and apple forests alongside vulnerable snow leopards and Menzbier's marmot, a rare rodent endemic to the range."
    },
    {
      "category": "records",
      "text": "Launched in 2011 using Spanish-built Talgo trains, Uzbekistan's Afrosiyob became Central Asia's first high-speed rail service, cruising at speeds of up to 250 kilometers per hour."
    },
    {
      "category": "quirky",
      "text": "Within a single century, Uzbek shifted scripts from Arabic to Latin, then Cyrillic in 1940, and back to Latin after independence, leaving both Cyrillic and Latin common on street signs today."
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
    },
    {
      "category": "history",
      "text": "Founded formally in 1475 by Pope Sixtus IV, the Vatican Apostolic Library safeguards over 80,000 historical manuscripts—including the 4th-century Codex Vaticanus, one of the oldest surviving Bibles."
    },
    {
      "category": "history",
      "text": "Standing at the center of St. Peter's Square is a 25.5-meter red granite Egyptian obelisk brought to Rome by Emperor Caligula in 37 CE and relocated there in 1586."
    },
    {
      "category": "culture",
      "text": "Gian Lorenzo Bernini designed St. Peter's Square with two paving stones marked \"Centro del Colonnato,\" where four rows of towering columns align into a single seemingly solid row."
    },
    {
      "category": "geography",
      "text": "Beyond its tiny walled enclave, the Holy See holds extraterritorial rights over more than a dozen sites in and around Rome, including the papal summer estate at Castel Gandolfo."
    },
    {
      "category": "nature",
      "text": "Named long before Christianity, Vatican Hill is a low ridge of ancient Pliocene marine clay and sand west of the Tiber that once supplied clay for Roman bricks and pottery."
    },
    {
      "category": "science",
      "text": "In 1582, Pope Gregory XIII introduced the Gregorian calendar from the Vatican—relying on calculations by astronomer Aloysius Lilius—to correct seasonal drift in the older Julian calendar."
    },
    {
      "category": "science",
      "text": "Inaugurated in 1931 by Pope Pius XI with technical equipment designed by Nobel laureate Guglielmo Marconi, Vatican Radio broadcasts news and liturgy in dozens of languages worldwide."
    },
    {
      "category": "records",
      "text": "Built in the early 1930s, Vatican City's national railway has only about 300 meters of track within its borders, making it the world's shortest national rail system."
    },
    {
      "category": "quirky",
      "text": "Vatican citizenship is never granted by birthright; instead, it is tied strictly to holding an official office or residence there and is revoked when that service ends."
    },
    {
      "category": "quirky",
      "text": "Although Vatican City is not a member of the European Union, a formal monetary agreement allows it to mint its own limited-edition euro coins coveted by collectors."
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
    },
    {
      "category": "nature",
      "text": "Found nowhere else on Earth, the vulnerable Saint Vincent parrot—the nation's national bird—flashes dramatic bronze, emerald, violet, and gold plumage across the main island's mountain rainforests."
    },
    {
      "category": "culture",
      "text": "Kingstown is nicknamed the 'City of Arches' for the hundreds of 19th-century volcanic-stone colonnades lining its streets, originally built to shield pedestrians from sudden tropical downpours and midday heat."
    },
    {
      "category": "history",
      "text": "For generations, Saint Vincent's volcanic soils made it the world's leading producer of arrowroot starch—an ultra-fine, easily digested powder prized in biscuits, glazes, and once even carbonless copy paper."
    },
    {
      "category": "quirky",
      "text": "Completed in 1806 on a cliff 190 meters above Kingstown, Fort Charlotte unusually aimed most of its cannons inland rather than out to sea to guard against internal uprisings."
    },
    {
      "category": "geography",
      "text": "Because Saint Vincent is a young volcanic island, most of its coastlines feature dark basaltic black sand—contrasting sharply with the powdery white coral beaches of the neighboring Grenadines."
    },
    {
      "category": "culture",
      "text": "For nine straight mornings before Christmas, Saint Vincent celebrates its unique Nine Mornings Festival, when residents rise before dawn for lively street parades, music, bicycle rides, and sunrise sea swims."
    },
    {
      "category": "history",
      "text": "Near the coastal town of Layou, a towering volcanic boulder displays an intricate pre-Columbian face carving over a thousand years old—one of the largest ancient petroglyphs in the Lesser Antilles."
    },
    {
      "category": "science",
      "text": "Discovered by biologists only in 2005 in a tiny forest on Union Island, the jewel-spotted Union Island gecko measures barely three centimeters long and lives nowhere else on Earth."
    },
    {
      "category": "geography",
      "text": "On tiny Mayreau—the smallest Grenadines island with a traditional village—Salt Whistle Bay curves into a picture-perfect crescent separated from the open Atlantic by just a narrow grove of palms."
    },
    {
      "category": "records",
      "text": "During its 2020–2021 term, Saint Vincent and the Grenadines—with roughly 110,000 residents—became the smallest nation by population ever elected to sit on the United Nations Security Council."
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
    },
    {
      "category": "records",
      "text": "Venezuela holds the world's largest proven crude oil reserves—more than 300 billion barrels—concentrated largely in the extra-heavy oil deposits of the Orinoco Belt."
    },
    {
      "category": "geography",
      "text": "In southern Venezuela, the Casiquiare Canal forms a rare natural river bifurcation that channels water from the Orinoco directly into the Rio Negro, linking the Orinoco and Amazon basins."
    },
    {
      "category": "geography",
      "text": "Along the arid coast of Falcón State, Médanos de Coro National Park features shifting golden sand dunes up to 40 meters tall sculpted by trade winds right beside the Caribbean Sea."
    },
    {
      "category": "nature",
      "text": "The seasonal floodplains of Venezuela's Los Llanos shift between parched savannas and vast shallow wetlands, sheltering capybaras, green anacondas, and critically endangered Orinoco crocodiles."
    },
    {
      "category": "nature",
      "text": "Inside Monagas State's vast Guácharo Cave—explored by Alexander von Humboldt in 1799—thousands of nocturnal oilbirds navigate pitch-black limestone chambers using clicking echolocation."
    },
    {
      "category": "history",
      "text": "Designed by architect Carlos Raúl Villanueva in the mid-20th century, the UNESCO-listed Ciudad Universitaria de Caracas pairs modernist concrete architecture with acoustic ceiling sculptures by Alexander Calder."
    },
    {
      "category": "science",
      "text": "In 1953, Venezuelan biophysicist Humberto Fernández-Morán invented the diamond knife, an ultra-sharp cutting blade that revolutionized both electron microscopy and delicate ophthalmic surgery."
    },
    {
      "category": "culture",
      "text": "Venezuela's signature folk music, joropo, pairs lively harp melodies with the four-stringed cuatro guitar and crisp maraca rhythms, accompanied by spirited foot-stomping dances from the Llanos."
    },
    {
      "category": "culture",
      "text": "Each Corpus Christi, the UNESCO-recognized Dancing Devils of Yare parade through town in vibrant crimson masks and costumes, reenacting an 18th-century ritual symbolizing good overcoming evil."
    },
    {
      "category": "quirky",
      "text": "During the week before Christmas in Caracas, neighborhoods traditionally close off early-morning streets so residents can roller-skate together to dawn holiday church services called Misas de Aguinaldo."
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
    },
    {
      "category": "culture",
      "text": "Pho originated in northern Vietnam around Nam Dinh and Hanoi in the early 20th century before migrants carried it south in 1954, where fresh herbs and sweeter broths transformed the dish."
    },
    {
      "category": "culture",
      "text": "Across Vietnam's Central Highlands, indigenous communities perform intricate polyphonic music on sets of hand-tuned bronze gongs, a centuries-old ritual tradition recognized by UNESCO."
    },
    {
      "category": "history",
      "text": "Founded in 1070 and home to Vietnam's first national university from 1076, Hanoi's Temple of Literature honors historic doctoral graduates on stone stelae mounted atop carved stone tortoises."
    },
    {
      "category": "history",
      "text": "From the 15th to 19th centuries, the riverside port of Hoi An thrived as a cosmopolitan Southeast Asian trading hub where Japanese, Chinese, and European merchants left shophouses and a famed covered bridge."
    },
    {
      "category": "science",
      "text": "In 2010, Vietnamese-born mathematician Ngo Bao Chau won the Fields Medal—mathematics' highest honor—for proving the Fundamental Lemma in the Langlands program, a problem open for decades."
    },
    {
      "category": "geography",
      "text": "Known locally as Cuu Long, or the \"Nine Dragons,\" Vietnam's fertile Mekong Delta fans out across branching river mouths and produces more than half of the country's rice crop."
    },
    {
      "category": "nature",
      "text": "Endemic to northern Vietnam's karst reserves such as Van Long Wetland, the critically endangered Delacour's langur is easily recognized by striking white \"shorts\" contrasting against its black fur."
    },
    {
      "category": "records",
      "text": "Rising 3,147.3 meters in the Hoang Lien Son range following an official 2019 satellite survey, Fansipan is the highest mountain across Vietnam, Laos, and Cambodia, nicknamed the \"Roof of Indochina.\""
    },
    {
      "category": "quirky",
      "text": "Unlike neighboring Thai, Lao, Khmer, and Burmese—which all use Brahmic scripts—Vietnamese is written in the Latin alphabet, stacking up to two diacritics on a vowel to mark vowel quality and six tones."
    },
    {
      "category": "quirky",
      "text": "Spanning the Han River in Da Nang, the 666-meter Dragon Bridge—shaped like a golden dragon—literally breathes jets of fire and sprays water from its mouth on weekend nights."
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
    },
    {
      "category": "history",
      "text": "Vanuatu's UNESCO-listed Chief Roi Mata's Domain preserves the 17th-century residence, final cave, and burial island of a revered paramount chief who forged lasting peace among rival clans on Efate."
    },
    {
      "category": "history",
      "text": "Sunk by friendly American mines off Espiritu Santo in 1942, the converted troopship SS President Coolidge rests largely intact offshore, forming one of the world's largest accessible recreational wreck dives."
    },
    {
      "category": "history",
      "text": "Spearheaded by Vanuatu, a historic diplomatic campaign persuaded the UN General Assembly in 2023 to seek an International Court of Justice advisory opinion clarifying nations' climate-change legal duties."
    },
    {
      "category": "geography",
      "text": "Spanning over 80 islands in a sprawling Y-shape along the Ring of Fire, Vanuatu includes volcanic Ambrym, long famed for twin craters Benbow and Marum whose lava lakes drained after a 2018 eruption."
    },
    {
      "category": "culture",
      "text": "Women in northern Vanuatu's Banks Islands perform hypnotic \"water music,\" standing waist-deep in rivers and lagoons while slapping and scooping the water to create crisp percussion and melodies."
    },
    {
      "category": "culture",
      "text": "Across northern and central Vanuatu, prized circular boar tusks—grown by removing a pig's upper canines so lower tusks curl into full rings—symbolize chiefly prestige and appear on the national flag."
    },
    {
      "category": "nature",
      "text": "Vanuatu's coastal forests shelter thriving populations of coconut crabs, the world's largest terrestrial arthropods, capable of climbing palm trees and cracking open coconuts with formidable claws."
    },
    {
      "category": "science",
      "text": "Excavations at Efate's 3,000-year-old Teouma cemetery—the Pacific's oldest known Lapita burial ground—yielded elaborate stamped pottery and ancient DNA linking early settlers directly to East Asia."
    },
    {
      "category": "records",
      "text": "Positioned along both the Ring of Fire and the South Pacific cyclone belt, Vanuatu has repeatedly ranked at or near the top of the WorldRiskIndex as the country most exposed to natural hazards."
    },
    {
      "category": "quirky",
      "text": "Vanuatu levies no personal income tax, corporate tax, or capital gains tax, raising public revenue primarily through value-added taxes, customs duties, and investment citizenship fees."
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
    },
    {
      "category": "culture",
      "text": "Samoa blends modern democracy with ancient custom: although all adult citizens can vote, only holders of traditional chiefly titles—known as matai—are eligible to stand for election to parliament."
    },
    {
      "category": "culture",
      "text": "For centuries, Samoan society has recognized fa'afafine—literally \"in the manner of a woman\"—an honored third gender of people assigned male at birth who play vital family and community roles."
    },
    {
      "category": "culture",
      "text": "Samoa's traditional nifo oti knife dance inspired the modern Polynesian fire knife dance, siva afi, first set ablaze by Samoan performer Freddie Letuli in 1946."
    },
    {
      "category": "history",
      "text": "In March 1889, a sudden cyclone struck Apia Harbor during a tense naval standoff between the United States, Germany, and Britain, wrecking six warships and helping avert armed conflict."
    },
    {
      "category": "history",
      "text": "During the 1920s and 1930s, Samoans organized the Mau—meaning \"firmly held opinion\"—a landmark nonviolent civil-disobedience movement resisting New Zealand's colonial administration."
    },
    {
      "category": "geography",
      "text": "Along Savai'i's volcanic southern coast, the Alofaaga Blowholes funnel surging Pacific swells through coastal lava tubes, blasting towering geysers of seawater dozens of meters into the air."
    },
    {
      "category": "nature",
      "text": "Twice a year, roughly a week after the October and November full moons, Samoan reefs teem with rising palolo marine worms that locals scoop up by torchlight as a prized delicacy."
    },
    {
      "category": "science",
      "text": "Founded by German geophysicists in 1902 on Mulinu'u Peninsula, the Apia Observatory is one of the South Pacific's oldest continuously operating geomagnetic and seismic monitoring stations."
    },
    {
      "category": "records",
      "text": "Despite a population near 200,000, Samoa's rugby union team—Manu Samoa—stunned Wales on its 1991 Rugby World Cup debut and reached consecutive quarterfinals in 1991 and 1995."
    },
    {
      "category": "quirky",
      "text": "Tucked inside an extinct volcanic crater on Upolu, misty Lake Lanoto'o is nicknamed \"Goldfish Lake\" because bright orange goldfish introduced during Samoa's German colonial era still thrive there."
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
    },
    {
      "category": "culture",
      "text": "Every August, Prizren's DokuFest transforms the Ottoman-era town's riverside squares and hilltop fortress into open-air cinemas for one of the Balkans' premier documentary film festivals."
    },
    {
      "category": "culture",
      "text": "Traditional Kosovar cuisine prizes flija, a labor-intensive layered batter-and-cream pie baked slowly outdoors under a metal lid called a sač heaped with glowing embers."
    },
    {
      "category": "history",
      "text": "Unearthed near Pristina in 1956, the 6,000-year-old Neolithic terracotta figurine known as the 'Goddess on the Throne' serves today as the capital city's official emblem."
    },
    {
      "category": "history",
      "text": "In 1878, Albanian delegates gathered in Prizren to form the League of Prizren, a landmark political and cultural movement that sparked the modern Albanian national awakening."
    },
    {
      "category": "geography",
      "text": "Long thought to be Kosovo's highest peak at 2,656 meters, Gjeravica was edged out by modern surveys measuring Velika Rudoka in the Šar Mountains slightly taller at 2,658 meters."
    },
    {
      "category": "nature",
      "text": "The Šar Mountains along Kosovo's southern border shelter the critically endangered Balkan lynx and gave their name to the Šarplaninac, a shaggy livestock guardian dog bred to fend off wolves."
    },
    {
      "category": "nature",
      "text": "Near Lake Badovc outside the capital, Bear Sanctuary Prishtina rescues brown bears once kept illegally as restaurant attractions, giving them a forested hillside refuge."
    },
    {
      "category": "science",
      "text": "Kosovo's historic Trepča Mines near Mitrovica are prized by mineralogists worldwide for yielding museum-grade galena, sphalerite, and pyrite crystals displayed in a dedicated crystal museum."
    },
    {
      "category": "quirky",
      "text": "Pristina features a three-meter bronze statue of former U.S. President Bill Clinton along Bill Clinton Boulevard, unveiled in 2009 to thank him for the 1999 NATO intervention."
    },
    {
      "category": "quirky",
      "text": "In Muslim-majority Kosovo, Pristina's landmark Catholic cathedral honors Saint Teresa of Calcutta—whose parents hailed from Kosovo—and offers sweeping city views from its 70-meter bell tower."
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
    },
    {
      "category": "history",
      "text": "In antiquity, southern Yemeni kingdoms such as Qataban and Hadhramaut grew wealthy taxing camel caravans hauling prized frankincense and myrrh north along the Incense Route to the Mediterranean."
    },
    {
      "category": "history",
      "text": "During the 11th and 12th centuries, Queen Arwa al-Sulayhi ruled Yemen for over five decades from Jibla, becoming one of medieval Islamic history's longest-reigning female sovereigns."
    },
    {
      "category": "culture",
      "text": "Yemen's hearty highland national stew, saltah, arrives bubbling in a carved soapstone pot called a maqla, topped with whipped fenugreek froth known as hulbah and scooped with flatbread."
    },
    {
      "category": "culture",
      "text": "Perched dramatically atop a natural spire of eroded rock in Wadi Dhar, the multi-story Dar al-Hajar (\"Rock Palace\") was rebuilt in the 1920s as the summer retreat of Imam Yahya."
    },
    {
      "category": "records",
      "text": "Harvested by traditional beekeepers from bees foraging exclusively on wild jujube (Sidr) blossoms, Yemen's prized Hadhrami Sidr honey ranks among the rarest and most expensive honeys on Earth."
    },
    {
      "category": "science",
      "text": "Ancient Yemeni civilizations carved the geometric South Arabian script called Musnad into monumental stone inscriptions, helping give rise to the Ge'ez alphabet still used in Ethiopia and Eritrea."
    },
    {
      "category": "science",
      "text": "Constructed in the 17th century from dressed limestone blocks, the graceful Shaharah Bridge arches across a deep mountain gorge roughly 2,600 meters above sea level to link two hilltop towns."
    },
    {
      "category": "geography",
      "text": "Yemen's steep volcanic island of Jabal al-Tair rises along the Red Sea Rift where the Arabian and African tectonic plates pull apart, erupting dramatically in 2007."
    },
    {
      "category": "nature",
      "text": "Unlike most of the arid Arabian Peninsula, eastern Yemen's coastal Hawf Forest traps summer monsoon mists, nurturing a rare tropical cloud woodland home to diverse plants and wildlife."
    },
    {
      "category": "quirky",
      "text": "Long feared in folklore as a prison for jinn, eastern Yemen's 112-meter-deep Well of Barhout sinkhole was first explored to the bottom in 2021, revealing waterfalls, snakes, and cave pearls."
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
    },
    {
      "category": "records",
      "text": "Southwest of Johannesburg, the Mponeng Gold Mine plunges roughly four kilometers underground—making it the deepest operating mine on Earth, where rock temperatures exceed 60 degrees Celsius and ice slurry cools the tunnels."
    },
    {
      "category": "nature",
      "text": "Every southern winter off South Africa's eastern coast, billions of migrating sardines form shoals kilometers long, unleashing a colossal marine feeding frenzy of dolphins, sharks, whales, and diving gannets."
    },
    {
      "category": "geography",
      "text": "Contrary to common belief, Cape Town's Cape of Good Hope is not Africa's southernmost tip—that honor belongs to Cape Agulhas roughly 150 kilometers southeast, where the Atlantic and Indian oceans officially meet."
    },
    {
      "category": "history",
      "text": "From the 11th to 13th centuries, the Mapungubwe Kingdom thrived near the Limpopo River, leaving behind an iconic gold-foil rhinoceros figurine and glass beads proving ancient trade links to Asia."
    },
    {
      "category": "culture",
      "text": "Vilakazi Street in Johannesburg's Soweto township is celebrated as a historic landmark where two anti-apartheid Nobel Peace Prize laureates—Nelson Mandela and Archbishop Desmond Tutu—both lived just blocks apart."
    },
    {
      "category": "science",
      "text": "In December 1938, museum curator Marjorie Courtenay-Latimer spotted a bizarre lobe-finned fish caught off East London, revealing the living coelacanth—a prehistoric lineage long thought extinct for 66 million years."
    },
    {
      "category": "geography",
      "text": "Carving through Mpumalanga's Drakensberg escarpment, the Blyde River Canyon is one of the world's largest green canyons, draped in subtropical foliage and sculpted with swirling rock cavities at Bourke's Luck Potholes."
    },
    {
      "category": "culture",
      "text": "Naturally caffeine-free rooibos tea comes exclusively from a broom-like shrub native to the Cederberg mountains north of Cape Town, where Indigenous Khoi and San communities brewed it for centuries."
    },
    {
      "category": "quirky",
      "text": "Those interlocking H-shaped concrete blocks shielding harbors worldwide—called dolosse—were invented in 1963 by South African harbor engineers Eric Merrifield and Aubrey Kruger, inspired by sheep knucklebones used as children's toys."
    },
    {
      "category": "records",
      "text": "In 2023, South Africa's Springboks captured a record fourth Rugby World Cup title—adding to triumphs in 1995, 2007, and 2019—to become the most decorated team in the tournament's history."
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
    },
    {
      "category": "science",
      "text": "In 2023, archaeologists at Zambia's Kalambo Falls reported interlocking notched wooden logs dated to 476,000 years ago—the oldest known evidence of hominins building wooden structures."
    },
    {
      "category": "geography",
      "text": "Covering roughly 22,400 square kilometers, Kafue National Park is Zambia's oldest and one of Africa's largest wildlife reserves, spanning miombo woodlands and the marshy Busanga Plains."
    },
    {
      "category": "nature",
      "text": "The Bangweulu Wetlands of northern Zambia are the sole wild habitat of the black lechwe, a water-loving antelope adapted to wade through deep seasonal floodplains."
    },
    {
      "category": "nature",
      "text": "Each November as the first seasonal rains arrive, Zambia's Liuwa Plain National Park hosts Africa's second-largest blue wildebeest migration, with tens of thousands sweeping across flat grasslands alongside hyena clans."
    },
    {
      "category": "records",
      "text": "Zambia's Kagem Mine ranks as the world's single largest emerald-producing mine, supplying roughly a quarter of the global market for rough emeralds."
    },
    {
      "category": "history",
      "text": "Built between 1970 and 1975 with Chinese backing, the 1,860-kilometer TAZARA Railway gave landlocked Zambia a direct rail lifeline to Tanzania's Indian Ocean port of Dar es Salaam."
    },
    {
      "category": "history",
      "text": "In 2012, Zambia won its first Africa Cup of Nations football title in Libreville, Gabon—just kilometers from where a 1993 plane crash had killed nearly the entire national squad."
    },
    {
      "category": "culture",
      "text": "During the 1970s, Zambian bands like WITCH and Amanaz pioneered Zamrock, an electrifying fusion of psychedelic fuzz-guitar rock, funk, and traditional African rhythms."
    },
    {
      "category": "culture",
      "text": "In eastern Zambia, Chewa communities preserve Gule Wamkulu (\"the Great Dance\"), a UNESCO-recognized masked ritual of acrobatics and towering spirit figures performed at funerals and initiations."
    },
    {
      "category": "quirky",
      "text": "Deep in northern Zambia's remote bush stands Shiwa Ng'andu, a grand 1920s English-style red-brick manor house with formal gardens built by eccentric British aristocrat Stewart Gore-Browne."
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
    },
    {
      "category": "geography",
      "text": "Stretching over 550 kilometers across central Zimbabwe, the Great Dyke is a mineral-rich igneous ridge visible from space, packed with platinum, chromium, and nickel deposits."
    },
    {
      "category": "geography",
      "text": "Along Zimbabwe's misty frontier with Mozambique rise the Eastern Highlands, crowned by 2,592-meter Mount Nyangani amid tea estates, pine forests, and plunging waterfalls."
    },
    {
      "category": "nature",
      "text": "Beneath northern Zimbabwe's dolomite hills, the Chinhoyi Caves shelter the Sleeping Pool, a sunlit cobalt-blue subterranean sinkhole lake plunging over 90 meters deep."
    },
    {
      "category": "science",
      "text": "Opened in Harare in 1996, architect Mick Pearce's Eastgate Centre pioneered biomimetic design by mimicking the passive cooling shafts of termite mounds to drastically reduce energy use."
    },
    {
      "category": "history",
      "text": "Near Bulawayo, the UNESCO-listed ruins of Khami served as the Torwa dynasty's capital from the 15th to 17th centuries, famed for checkered dry-stone granite terraces."
    },
    {
      "category": "history",
      "text": "On the eve of Zimbabwe's independence in April 1980, reggae icon Bob Marley performed a historic concert at Harare's Rufaro Stadium after writing his liberation anthem \"Zimbabwe.\""
    },
    {
      "category": "culture",
      "text": "Flourishing since the late 1950s, Zimbabwe's modern Shona stone-sculpture movement has earned international acclaim for expressive works hand-carved from local serpentine and springstone."
    },
    {
      "category": "culture",
      "text": "Tsitsi Dangarembga's acclaimed 1988 novel Nervous Conditions became the first novel published in English by a Black Zimbabwean woman and won the Commonwealth Writers' Prize."
    },
    {
      "category": "records",
      "text": "Seven-time Olympic swimming medalist Kirsty Coventry is Africa's most decorated Olympian and made history in 2025 as the first woman and first African elected president of the IOC."
    },
    {
      "category": "quirky",
      "text": "Assembled on barely five weeks' notice after boycotts, Zimbabwe's women's field hockey team arrived at the 1980 Moscow Olympics having never played on artificial turf—and won gold undefeated."
    }
  ]
};

export function getCountryFacts(iso2: string | undefined): readonly CountryFact[] {
  if (!iso2) return [];
  return COUNTRY_FACTS_BY_ISO2[iso2.toUpperCase()] ?? [];
}
