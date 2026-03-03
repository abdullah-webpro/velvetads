export interface City { name: string; }
export interface State { name: string; cities: string[]; }
export interface Country { name: string; flag: string; code: string; states: Record<string, string[]>; }

export const WORLD_DATA: Country[] = [
  {
    name: "United States", flag: "🇺🇸", code: "US",
    states: {
      "Alabama": ["Birmingham", "Montgomery", "Huntsville", "Mobile", "Tuscaloosa"],
      "Alaska": ["Anchorage", "Fairbanks", "Juneau", "Sitka", "Ketchikan"],
      "Arizona": ["Phoenix", "Tucson", "Mesa", "Chandler", "Scottsdale", "Tempe"],
      "Arkansas": ["Little Rock", "Fort Smith", "Fayetteville", "Springdale"],
      "California": ["Los Angeles", "San Francisco", "San Diego", "San Jose", "Sacramento", "Oakland", "Long Beach", "Anaheim", "Santa Ana", "Riverside", "Bakersfield", "Stockton", "Fresno", "Irvine", "Santa Barbara", "Palm Springs"],
      "Colorado": ["Denver", "Colorado Springs", "Aurora", "Fort Collins", "Boulder", "Lakewood"],
      "Connecticut": ["Bridgeport", "New Haven", "Hartford", "Stamford", "Waterbury"],
      "Delaware": ["Wilmington", "Dover", "Newark", "Middletown"],
      "Florida": ["Miami", "Orlando", "Tampa", "Jacksonville", "Fort Lauderdale", "St. Petersburg", "Hialeah", "Tallahassee", "Port St. Lucie", "Cape Coral", "Key West", "Boca Raton", "Naples", "Sarasota"],
      "Georgia": ["Atlanta", "Augusta", "Columbus", "Macon", "Savannah", "Athens"],
      "Hawaii": ["Honolulu", "Hilo", "Kailua", "Pearl City", "Wailuku"],
      "Idaho": ["Boise", "Meridian", "Nampa", "Idaho Falls", "Pocatello"],
      "Illinois": ["Chicago", "Aurora", "Joliet", "Naperville", "Rockford", "Springfield"],
      "Indiana": ["Indianapolis", "Fort Wayne", "Evansville", "South Bend", "Carmel"],
      "Iowa": ["Des Moines", "Cedar Rapids", "Davenport", "Sioux City", "Iowa City"],
      "Kansas": ["Wichita", "Overland Park", "Kansas City", "Topeka", "Olathe"],
      "Kentucky": ["Louisville", "Lexington", "Bowling Green", "Owensboro"],
      "Louisiana": ["New Orleans", "Baton Rouge", "Shreveport", "Metairie", "Lafayette"],
      "Maine": ["Portland", "Lewiston", "Bangor", "Auburn", "Biddeford"],
      "Maryland": ["Baltimore", "Frederick", "Rockville", "Gaithersburg", "Annapolis"],
      "Massachusetts": ["Boston", "Worcester", "Springfield", "Cambridge", "Lowell", "Quincy"],
      "Michigan": ["Detroit", "Grand Rapids", "Warren", "Sterling Heights", "Lansing", "Ann Arbor"],
      "Minnesota": ["Minneapolis", "Saint Paul", "Rochester", "Duluth", "Bloomington"],
      "Mississippi": ["Jackson", "Gulfport", "Southaven", "Hattiesburg", "Biloxi"],
      "Missouri": ["Kansas City", "Saint Louis", "Springfield", "Columbia", "Independence"],
      "Montana": ["Billings", "Missoula", "Great Falls", "Bozeman", "Butte"],
      "Nebraska": ["Omaha", "Lincoln", "Bellevue", "Grand Island", "Kearney"],
      "Nevada": ["Las Vegas", "Henderson", "Reno", "North Las Vegas", "Sparks"],
      "New Hampshire": ["Manchester", "Nashua", "Concord", "Derry", "Dover"],
      "New Jersey": ["Newark", "Jersey City", "Paterson", "Elizabeth", "Edison", "Trenton"],
      "New Mexico": ["Albuquerque", "Las Cruces", "Rio Rancho", "Santa Fe"],
      "New York": ["New York City", "Buffalo", "Rochester", "Yonkers", "Syracuse", "Albany", "Brooklyn", "Manhattan", "Queens", "Bronx"],
      "North Carolina": ["Charlotte", "Raleigh", "Greensboro", "Durham", "Winston-Salem"],
      "North Dakota": ["Fargo", "Bismarck", "Grand Forks", "Minot"],
      "Ohio": ["Columbus", "Cleveland", "Cincinnati", "Toledo", "Akron", "Dayton"],
      "Oklahoma": ["Oklahoma City", "Tulsa", "Norman", "Broken Arrow", "Lawton"],
      "Oregon": ["Portland", "Salem", "Eugene", "Gresham", "Hillsboro"],
      "Pennsylvania": ["Philadelphia", "Pittsburgh", "Allentown", "Erie", "Reading", "Harrisburg"],
      "Rhode Island": ["Providence", "Warwick", "Cranston", "Pawtucket", "East Providence"],
      "South Carolina": ["Columbia", "Charleston", "North Charleston", "Mount Pleasant"],
      "South Dakota": ["Sioux Falls", "Rapid City", "Aberdeen", "Brookings"],
      "Tennessee": ["Nashville", "Memphis", "Knoxville", "Chattanooga", "Clarksville"],
      "Texas": ["Houston", "San Antonio", "Dallas", "Austin", "Fort Worth", "El Paso", "Arlington", "Corpus Christi", "Plano", "Lubbock", "Laredo", "Irving"],
      "Utah": ["Salt Lake City", "West Valley City", "Provo", "West Jordan", "Orem"],
      "Vermont": ["Burlington", "Essex", "South Burlington", "Colchester"],
      "Virginia": ["Virginia Beach", "Norfolk", "Chesapeake", "Richmond", "Newport News"],
      "Washington": ["Seattle", "Spokane", "Tacoma", "Vancouver", "Bellevue", "Olympia"],
      "West Virginia": ["Charleston", "Huntington", "Morgantown", "Parkersburg"],
      "Wisconsin": ["Milwaukee", "Madison", "Green Bay", "Kenosha", "Racine"],
      "Wyoming": ["Cheyenne", "Casper", "Laramie", "Gillette", "Rock Springs"],
    }
  },
  {
    name: "United Kingdom", flag: "🇬🇧", code: "GB",
    states: {
      "England - London": ["London", "Central London", "East London", "West London", "North London", "South London", "Canary Wharf", "Greenwich", "Croydon", "Brixton", "Hackney", "Islington", "Camden", "Kensington", "Chelsea", "Westminster", "Southwark"],
      "England - North West": ["Manchester", "Liverpool", "Salford", "Bolton", "Bury", "Oldham", "Rochdale", "Stockport", "Wigan", "Warrington", "Preston", "Blackpool", "Blackburn", "Burnley", "Lancaster"],
      "England - Yorkshire": ["Leeds", "Sheffield", "Bradford", "Hull", "York", "Huddersfield", "Halifax", "Wakefield", "Doncaster", "Rotherham", "Barnsley", "Harrogate"],
      "England - West Midlands": ["Birmingham", "Coventry", "Wolverhampton", "Walsall", "Dudley", "Stoke-on-Trent", "Worcester", "Hereford", "Shrewsbury", "Telford"],
      "England - East Midlands": ["Nottingham", "Leicester", "Derby", "Lincoln", "Northampton", "Peterborough", "Loughborough", "Mansfield"],
      "England - South East": ["Brighton", "Southampton", "Oxford", "Reading", "Milton Keynes", "Portsmouth", "Guildford", "Canterbury", "Maidstone", "Tunbridge Wells", "Eastbourne", "Basingstoke"],
      "England - South West": ["Bristol", "Bath", "Exeter", "Plymouth", "Bournemouth", "Swindon", "Gloucester", "Cheltenham", "Taunton", "Torquay", "Truro"],
      "England - East": ["Cambridge", "Norwich", "Ipswich", "Colchester", "Luton", "Chelmsford", "Southend-on-Sea", "Stevenage"],
      "England - North East": ["Newcastle", "Sunderland", "Middlesbrough", "Durham", "Gateshead", "Hartlepool", "Darlington"],
      "Scotland": ["Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Inverness", "Stirling", "Perth", "Paisley", "Kilmarnock", "Hamilton", "Livingston", "Motherwell"],
      "Wales": ["Cardiff", "Swansea", "Newport", "Wrexham", "Barry", "Neath", "Bridgend", "Llanelli", "Merthyr Tydfil"],
      "Northern Ireland": ["Belfast", "Londonderry", "Lisburn", "Newry", "Armagh", "Bangor", "Ballymena", "Newtownabbey"],
    }
  },
  {
    name: "Canada", flag: "🇨🇦", code: "CA",
    states: {
      "Ontario": ["Toronto", "Ottawa", "Mississauga", "Brampton", "Hamilton", "London", "Markham", "Vaughan", "Kitchener", "Windsor", "Burlington", "Oakville", "Oshawa", "Barrie", "Cambridge", "Kingston", "Guelph", "Thunder Bay", "Sudbury", "Waterloo", "Niagara Falls", "St. Catharines", "Peterborough"],
      "Quebec": ["Montreal", "Quebec City", "Laval", "Gatineau", "Longueuil", "Sherbrooke", "Saguenay", "Levis", "Trois-Rivières", "Terrebonne", "Saint-Jean-sur-Richelieu", "Repentigny"],
      "British Columbia": ["Vancouver", "Surrey", "Burnaby", "Richmond", "Kelowna", "Abbotsford", "Victoria", "Coquitlam", "Langley", "Saanich", "Delta", "Nanaimo", "Kamloops", "Prince George", "Chilliwack"],
      "Alberta": ["Calgary", "Edmonton", "Red Deer", "Lethbridge", "Medicine Hat", "Fort McMurray", "Grande Prairie", "Airdrie", "St. Albert", "Sherwood Park"],
      "Manitoba": ["Winnipeg", "Brandon", "Steinbach", "Thompson", "Portage la Prairie", "Winkler"],
      "Saskatchewan": ["Saskatoon", "Regina", "Prince Albert", "Moose Jaw", "Lloydminster", "Swift Current"],
      "Nova Scotia": ["Halifax", "Cape Breton", "Truro", "New Glasgow", "Dartmouth", "Sydney", "Glace Bay"],
      "New Brunswick": ["Moncton", "Saint John", "Fredericton", "Dieppe", "Riverview", "Miramichi"],
      "Newfoundland": ["St. John's", "Corner Brook", "Gander", "Grand Falls-Windsor", "Mount Pearl", "Paradise"],
      "Prince Edward Island": ["Charlottetown", "Summerside", "Stratford", "Cornwall"],
      "Northwest Territories": ["Yellowknife", "Inuvik", "Hay River"],
      "Yukon": ["Whitehorse", "Watson Lake", "Dawson City"],
      "Nunavut": ["Iqaluit", "Rankin Inlet", "Baker Lake"],
    }
  },
  {
    name: "Australia", flag: "🇦🇺", code: "AU",
    states: {
      "New South Wales": ["Sydney", "Newcastle", "Wollongong", "Central Coast", "Maitland", "Coffs Harbour"],
      "Victoria": ["Melbourne", "Geelong", "Ballarat", "Bendigo", "Shepparton"],
      "Queensland": ["Brisbane", "Gold Coast", "Sunshine Coast", "Townsville", "Cairns", "Toowoomba"],
      "Western Australia": ["Perth", "Mandurah", "Bunbury", "Albany", "Geraldton"],
      "South Australia": ["Adelaide", "Mount Gambier", "Whyalla", "Murray Bridge"],
      "Tasmania": ["Hobart", "Launceston", "Devonport", "Burnie"],
      "Northern Territory": ["Darwin", "Alice Springs", "Palmerston"],
      "Australian Capital Territory": ["Canberra", "Belconnen", "Tuggeranong"],
    }
  },
  {
    name: "Germany", flag: "🇩🇪", code: "DE",
    states: {
      "Bavaria": ["Munich", "Nuremberg", "Augsburg", "Regensburg", "Ingolstadt"],
      "North Rhine-Westphalia": ["Cologne", "Düsseldorf", "Dortmund", "Essen", "Duisburg", "Bochum"],
      "Baden-Württemberg": ["Stuttgart", "Karlsruhe", "Freiburg", "Heidelberg", "Mannheim"],
      "Berlin": ["Berlin"],
      "Hamburg": ["Hamburg"],
      "Hesse": ["Frankfurt", "Wiesbaden", "Kassel", "Darmstadt"],
      "Saxony": ["Dresden", "Leipzig", "Chemnitz", "Erfurt"],
      "Brandenburg": ["Potsdam", "Cottbus", "Brandenburg an der Havel"],
      "Bremen": ["Bremen", "Bremerhaven"],
    }
  },
  {
    name: "France", flag: "🇫🇷", code: "FR",
    states: {
      "Île-de-France": ["Paris", "Boulogne-Billancourt", "Saint-Denis", "Montreuil", "Versailles"],
      "Provence-Alpes-Côte d'Azur": ["Marseille", "Nice", "Toulon", "Aix-en-Provence", "Cannes", "Monaco"],
      "Auvergne-Rhône-Alpes": ["Lyon", "Grenoble", "Saint-Étienne", "Villeurbanne"],
      "Nouvelle-Aquitaine": ["Bordeaux", "Limoges", "Poitiers", "La Rochelle"],
      "Occitanie": ["Toulouse", "Montpellier", "Nîmes", "Perpignan"],
      "Normandy": ["Rouen", "Caen", "Le Havre", "Cherbourg"],
      "Brittany": ["Rennes", "Brest", "Quimper", "Lorient"],
    }
  },
  {
    name: "Spain", flag: "🇪🇸", code: "ES",
    states: {
      "Catalonia": ["Barcelona", "Hospitalet", "Badalona", "Terrassa", "Sabadell"],
      "Community of Madrid": ["Madrid", "Móstoles", "Alcalá de Henares", "Leganés"],
      "Andalusia": ["Seville", "Málaga", "Córdoba", "Granada", "Almería", "Marbella"],
      "Valencia": ["Valencia", "Alicante", "Elche", "Castellón"],
      "Basque Country": ["Bilbao", "San Sebastián", "Vitoria-Gasteiz"],
      "Galicia": ["Vigo", "A Coruña", "Ourense", "Santiago de Compostela"],
      "Balearic Islands": ["Palma", "Ibiza", "Manacor"],
    }
  },
  {
    name: "Netherlands", flag: "🇳🇱", code: "NL",
    states: {
      "North Holland": ["Amsterdam", "Haarlem", "Zaandam", "Purmerend"],
      "South Holland": ["Rotterdam", "The Hague", "Leiden", "Dordrecht"],
      "Utrecht": ["Utrecht", "Amersfoort", "Zeist"],
      "North Brabant": ["Eindhoven", "Tilburg", "Breda", "'s-Hertogenbosch"],
      "Gelderland": ["Nijmegen", "Arnhem", "Apeldoorn"],
      "Limburg": ["Maastricht", "Venlo", "Sittard-Geleen"],
    }
  },
  {
    name: "Switzerland", flag: "🇨🇭", code: "CH",
    states: {
      "Zurich": ["Zurich", "Winterthur", "Uster"],
      "Bern": ["Bern", "Biel/Bienne", "Thun"],
      "Vaud": ["Lausanne", "Montreux", "Nyon"],
      "Geneva": ["Geneva"],
      "Basel": ["Basel"],
      "Ticino": ["Lugano", "Bellinzona", "Locarno"],
    }
  },
  {
    name: "Italy", flag: "🇮🇹", code: "IT",
    states: {
      "Lombardy": ["Milan", "Brescia", "Bergamo", "Monza", "Como"],
      "Lazio": ["Rome", "Latina", "Viterbo", "Frosinone"],
      "Veneto": ["Venice", "Verona", "Padua", "Vicenza"],
      "Campania": ["Naples", "Salerno", "Caserta", "Torre del Greco"],
      "Sicily": ["Palermo", "Catania", "Messina", "Syracuse"],
      "Tuscany": ["Florence", "Prato", "Livorno", "Pisa", "Siena"],
      "Emilia-Romagna": ["Bologna", "Modena", "Parma", "Ferrara"],
      "Piedmont": ["Turin", "Novara", "Alessandria"],
    }
  },
  {
    name: "Brazil", flag: "🇧🇷", code: "BR",
    states: {
      "São Paulo": ["São Paulo", "Guarulhos", "Campinas", "Santo André", "Santos"],
      "Rio de Janeiro": ["Rio de Janeiro", "São Gonçalo", "Duque de Caxias", "Niterói"],
      "Minas Gerais": ["Belo Horizonte", "Uberlândia", "Contagem", "Juiz de Fora"],
      "Bahia": ["Salvador", "Feira de Santana", "Vitória da Conquista"],
      "Paraná": ["Curitiba", "Londrina", "Maringá", "Foz do Iguaçu"],
      "Rio Grande do Sul": ["Porto Alegre", "Caxias do Sul", "Pelotas"],
      "Pernambuco": ["Recife", "Caruaru", "Olinda", "Jaboatão dos Guararapes"],
      "Ceará": ["Fortaleza", "Caucaia", "Juazeiro do Norte"],
      "Amazonas": ["Manaus", "Parintins", "Itacoatiara"],
      "Brasília": ["Brasília"],
    }
  },
  {
    name: "Mexico", flag: "🇲🇽", code: "MX",
    states: {
      "Mexico City": ["Mexico City"],
      "Jalisco": ["Guadalajara", "Zapopan", "Tlaquepaque", "Puerto Vallarta"],
      "Nuevo León": ["Monterrey", "San Nicolás", "Apodaca", "Guadalupe"],
      "Estado de México": ["Ecatepec", "Nezahualcóyotl", "Tlalnepantla"],
      "Puebla": ["Puebla", "Tehuacán", "San Martín Texmelucan"],
      "Guanajuato": ["León", "Irapuato", "Celaya", "Guanajuato"],
      "Veracruz": ["Veracruz", "Xalapa", "Coatzacoalcos"],
      "Baja California": ["Tijuana", "Mexicali", "Ensenada"],
      "Quintana Roo": ["Cancún", "Playa del Carmen", "Cozumel", "Tulum"],
    }
  },
  {
    name: "Japan", flag: "🇯🇵", code: "JP",
    states: {
      "Tokyo": ["Tokyo", "Shinjuku", "Shibuya", "Harajuku", "Akihabara"],
      "Osaka": ["Osaka", "Sakai", "Higashiosaka"],
      "Kanagawa": ["Yokohama", "Kawasaki", "Sagamihara"],
      "Aichi": ["Nagoya", "Toyota", "Okazaki"],
      "Hokkaido": ["Sapporo", "Asahikawa", "Hakodate"],
      "Kyoto": ["Kyoto", "Uji", "Joyo"],
      "Hyogo": ["Kobe", "Himeji", "Nishinomiya"],
      "Fukuoka": ["Fukuoka", "Kitakyushu", "Kurume"],
    }
  },
  {
    name: "Thailand", flag: "🇹🇭", code: "TH",
    states: {
      "Bangkok": ["Bangkok", "Bang Rak", "Watthana", "Khlong Toei"],
      "Chiang Mai": ["Chiang Mai", "Mae Rim", "Hang Dong"],
      "Phuket": ["Phuket", "Patong", "Karon", "Kamala"],
      "Pattaya": ["Pattaya", "Jomtien", "Na Jomtien"],
      "Surat Thani": ["Koh Samui", "Koh Phangan", "Surat Thani"],
      "Krabi": ["Krabi", "Ao Nang", "Koh Lanta"],
    }
  },
  {
    name: "Philippines", flag: "🇵🇭", code: "PH",
    states: {
      "Metro Manila": ["Manila", "Quezon City", "Makati", "Pasig", "Taguig", "Mandaluyong"],
      "Cebu": ["Cebu City", "Mandaue", "Lapu-Lapu"],
      "Davao": ["Davao City", "Tagum", "Digos"],
      "Pampanga": ["Angeles", "San Fernando"],
      "Batangas": ["Batangas City", "Lipa", "Tanauan"],
    }
  },
  {
    name: "Singapore", flag: "🇸🇬", code: "SG",
    states: {
      "Central": ["Orchard", "Marina Bay", "Clarke Quay", "Chinatown", "Little India"],
      "East": ["Changi", "Tampines", "Bedok", "Pasir Ris"],
      "West": ["Jurong", "Clementi", "Buona Vista"],
      "North": ["Woodlands", "Sembawang", "Yishun"],
    }
  },
  {
    name: "United Arab Emirates", flag: "🇦🇪", code: "AE",
    states: {
      "Dubai": ["Dubai Marina", "Downtown Dubai", "Deira", "Bur Dubai", "JBR", "Business Bay"],
      "Abu Dhabi": ["Abu Dhabi City", "Khalifa City", "Al Ain"],
      "Sharjah": ["Sharjah City"],
      "Ajman": ["Ajman City"],
      "Ras Al Khaimah": ["Ras Al Khaimah"],
      "Fujairah": ["Fujairah City"],
    }
  },
  {
    name: "India", flag: "🇮🇳", code: "IN",
    states: {
      "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
      "Delhi": ["New Delhi", "Noida", "Gurgaon", "Faridabad"],
      "Karnataka": ["Bangalore", "Mysore", "Hubli", "Mangalore"],
      "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli"],
      "Telangana": ["Hyderabad", "Warangal", "Nizamabad"],
      "West Bengal": ["Kolkata", "Howrah", "Durgapur"],
      "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot"],
      "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
      "Uttar Pradesh": ["Lucknow", "Kanpur", "Agra", "Varanasi"],
      "Goa": ["Panaji", "Margao", "Vasco da Gama", "North Goa", "South Goa"],
    }
  },
  {
    name: "South Africa", flag: "🇿🇦", code: "ZA",
    states: {
      "Gauteng": ["Johannesburg", "Pretoria", "Soweto", "Sandton", "Midrand"],
      "Western Cape": ["Cape Town", "Stellenbosch", "Paarl", "George"],
      "KwaZulu-Natal": ["Durban", "Pietermaritzburg", "Richards Bay"],
      "Eastern Cape": ["Port Elizabeth", "East London", "Grahamstown"],
    }
  },
  {
    name: "New Zealand", flag: "🇳🇿", code: "NZ",
    states: {
      "Auckland": ["Auckland", "North Shore", "Waitakere", "Manukau"],
      "Wellington": ["Wellington", "Lower Hutt", "Upper Hutt", "Porirua"],
      "Canterbury": ["Christchurch", "Timaru", "Ashburton"],
      "Otago": ["Dunedin", "Queenstown", "Invercargill"],
      "Waikato": ["Hamilton", "Cambridge", "Te Awamutu"],
    }
  },
  {
    name: "Ireland", flag: "🇮🇪", code: "IE",
    states: {
      "Leinster": ["Dublin", "Drogheda", "Dundalk", "Bray", "Kilkenny"],
      "Munster": ["Cork", "Limerick", "Waterford", "Killarney", "Galway"],
      "Connacht": ["Galway", "Sligo", "Castlebar"],
      "Ulster": ["Derry", "Letterkenny", "Cavan"],
    }
  },
  {
    name: "Austria", flag: "🇦🇹", code: "AT",
    states: {
      "Vienna": ["Vienna"],
      "Styria": ["Graz", "Leoben"],
      "Upper Austria": ["Linz", "Wels", "Steyr"],
      "Salzburg": ["Salzburg", "Hallein"],
      "Tyrol": ["Innsbruck", "Kufstein"],
    }
  },
  {
    name: "Belgium", flag: "🇧🇪", code: "BE",
    states: {
      "Brussels": ["Brussels"],
      "Flanders": ["Antwerp", "Ghent", "Bruges", "Leuven"],
      "Wallonia": ["Liège", "Charleroi", "Namur"],
    }
  },
  {
    name: "Denmark", flag: "🇩🇰", code: "DK",
    states: {
      "Capital Region": ["Copenhagen", "Frederiksberg", "Helsingør"],
      "Central Jutland": ["Aarhus", "Silkeborg", "Herning"],
      "Southern Denmark": ["Odense", "Esbjerg", "Kolding"],
      "North Jutland": ["Aalborg", "Frederikshavn"],
    }
  },
  {
    name: "Sweden", flag: "🇸🇪", code: "SE",
    states: {
      "Stockholm": ["Stockholm", "Solna", "Huddinge"],
      "Västra Götaland": ["Gothenburg", "Borås", "Mölndal"],
      "Skåne": ["Malmö", "Helsingborg", "Lund"],
      "Uppsala": ["Uppsala"],
      "Östergötland": ["Linköping", "Norrköping"],
    }
  },
  {
    name: "Norway", flag: "🇳🇴", code: "NO",
    states: {
      "Oslo": ["Oslo", "Bærum", "Lillestrøm"],
      "Viken": ["Drammen", "Fredrikstad", "Sandvika"],
      "Vestland": ["Bergen", "Ålesund"],
      "Trøndelag": ["Trondheim", "Steinkjer"],
    }
  },
  {
    name: "Portugal", flag: "🇵🇹", code: "PT",
    states: {
      "Lisbon": ["Lisbon", "Sintra", "Cascais", "Amadora"],
      "Porto": ["Porto", "Vila Nova de Gaia", "Braga"],
      "Algarve": ["Faro", "Albufeira", "Portimão", "Lagos"],
      "Alentejo": ["Évora", "Beja", "Setúbal"],
    }
  },
  {
    name: "Greece", flag: "🇬🇷", code: "GR",
    states: {
      "Attica": ["Athens", "Piraeus", "Thessaloniki", "Patra"],
      "Central Macedonia": ["Thessaloniki", "Serres"],
      "Crete": ["Heraklion", "Chania", "Rethymno"],
      "South Aegean": ["Rhodes", "Mykonos", "Santorini"],
    }
  },
  {
    name: "Czech Republic", flag: "🇨🇿", code: "CZ",
    states: {
      "Prague": ["Prague"],
      "South Moravian": ["Brno", "Znojmo"],
      "Moravian-Silesian": ["Ostrava", "Opava"],
      "Central Bohemian": ["Kladno", "Mladá Boleslav"],
    }
  },
  {
    name: "Poland", flag: "🇵🇱", code: "PL",
    states: {
      "Masovian": ["Warsaw", "Radom"],
      "Lesser Poland": ["Kraków", "Tarnów"],
      "Lower Silesia": ["Wrocław", "Legnica"],
      "Greater Poland": ["Poznań", "Kalisz"],
      "Pomeranian": ["Gdańsk", "Gdynia", "Sopot"],
      "Silesian": ["Katowice", "Gliwice", "Zabrze"],
    }
  },
  {
    name: "Romania", flag: "🇷🇴", code: "RO",
    states: {
      "Bucharest": ["Bucharest"],
      "Cluj": ["Cluj-Napoca", "Turda"],
      "Timiș": ["Timișoara", "Lugoj"],
      "Brașov": ["Brașov", "Codlea"],
      "Constanța": ["Constanța", "Mangalia"],
    }
  },
  {
    name: "Hungary", flag: "🇭🇺", code: "HU",
    states: {
      "Budapest": ["Budapest"],
      "Pest": ["Érd", "Szentendre", "Vác"],
      "Borsod": ["Miskolc"],
      "Csongrád": ["Szeged"],
      "Győr-Moson-Sopron": ["Győr", "Sopron"],
    }
  },
  {
    name: "Argentina", flag: "🇦🇷", code: "AR",
    states: {
      "Buenos Aires": ["Buenos Aires", "La Plata", "Mar del Plata"],
      "Córdoba": ["Córdoba", "Villa María"],
      "Santa Fe": ["Rosario", "Santa Fe City"],
      "Mendoza": ["Mendoza City"],
    }
  },
  {
    name: "Colombia", flag: "🇨🇴", code: "CO",
    states: {
      "Cundinamarca": ["Bogotá", "Soacha"],
      "Antioquia": ["Medellín", "Bello", "Envigado"],
      "Valle del Cauca": ["Cali", "Buenaventura"],
      "Atlántico": ["Barranquilla", "Soledad"],
      "Bolívar": ["Cartagena", "Magangué"],
    }
  },
  {
    name: "Chile", flag: "🇨🇱", code: "CL",
    states: {
      "Santiago Metro": ["Santiago", "Puente Alto", "Maipú"],
      "Valparaíso": ["Valparaíso", "Viña del Mar"],
      "Biobío": ["Concepción", "Talcahuano"],
    }
  },
  {
    name: "Peru", flag: "🇵🇪", code: "PE",
    states: {
      "Lima": ["Lima", "Callao", "San Juan de Lurigancho"],
      "Arequipa": ["Arequipa City"],
      "La Libertad": ["Trujillo"],
      "Cusco": ["Cusco City"],
    }
  },
  {
    name: "South Korea", flag: "🇰🇷", code: "KR",
    states: {
      "Seoul": ["Seoul", "Gangnam", "Hongdae", "Itaewon"],
      "Busan": ["Busan", "Haeundae"],
      "Incheon": ["Incheon"],
      "Daegu": ["Daegu"],
      "Jeju": ["Jeju City", "Seogwipo"],
    }
  },
  {
    name: "Hong Kong", flag: "🇭🇰", code: "HK",
    states: {
      "Hong Kong Island": ["Central", "Wan Chai", "Causeway Bay", "Aberdeen"],
      "Kowloon": ["Mong Kok", "Tsim Sha Tsui", "Kowloon City"],
      "New Territories": ["Sha Tin", "Tuen Mun", "Yuen Long"],
    }
  },
  {
    name: "Malaysia", flag: "🇲🇾", code: "MY",
    states: {
      "Kuala Lumpur": ["Kuala Lumpur", "Petaling Jaya", "Shah Alam", "Subang Jaya"],
      "Selangor": ["Klang", "Ampang", "Sepang"],
      "Penang": ["George Town", "Butterworth"],
      "Johor": ["Johor Bahru", "Iskandar Puteri"],
      "Sabah": ["Kota Kinabalu", "Sandakan"],
    }
  },
  {
    name: "Indonesia", flag: "🇮🇩", code: "ID",
    states: {
      "Jakarta": ["Jakarta", "Tangerang", "Bekasi", "Depok"],
      "West Java": ["Bandung", "Bogor", "Cirebon"],
      "East Java": ["Surabaya", "Malang", "Kediri"],
      "Bali": ["Denpasar", "Kuta", "Seminyak", "Ubud", "Nusa Dua"],
      "North Sumatra": ["Medan", "Binjai"],
    }
  },
  {
    name: "Turkey", flag: "🇹🇷", code: "TR",
    states: {
      "Istanbul": ["Istanbul", "Kadıköy", "Beşiktaş", "Beyoğlu"],
      "Ankara": ["Ankara"],
      "Izmir": ["Izmir", "Karşıyaka"],
      "Antalya": ["Antalya", "Alanya", "Belek"],
      "Muğla": ["Bodrum", "Marmaris", "Fethiye"],
    }
  },
  {
    name: "Egypt", flag: "🇪🇬", code: "EG",
    states: {
      "Cairo": ["Cairo", "Giza", "Heliopolis"],
      "Alexandria": ["Alexandria", "Borg El Arab"],
      "Red Sea": ["Hurghada", "El Gouna", "Sharm El Sheikh"],
      "Luxor": ["Luxor City"],
    }
  },
  {
    name: "Morocco", flag: "🇲🇦", code: "MA",
    states: {
      "Casablanca-Settat": ["Casablanca", "Mohammedia"],
      "Rabat-Salé": ["Rabat", "Salé", "Témara"],
      "Marrakesh-Safi": ["Marrakesh", "Safi"],
      "Fès-Meknès": ["Fez", "Meknes"],
      "Agadir": ["Agadir"],
    }
  },
  {
    name: "Kenya", flag: "🇰🇪", code: "KE",
    states: {
      "Nairobi": ["Nairobi", "Westlands", "Kilimani"],
      "Mombasa": ["Mombasa", "Diani", "Malindi"],
      "Kisumu": ["Kisumu City"],
      "Nakuru": ["Nakuru City"],
    }
  },
];

export function searchLocations(query: string): Array<{
  country: string; flag: string; state: string; city: string; display: string;
}> {
  if (!query || query.length < 2) return [];
  const q = query.toLowerCase();
  const results: Array<{ country: string; flag: string; state: string; city: string; display: string; }> = [];

  for (const country of WORLD_DATA) {
    for (const [state, cities] of Object.entries(country.states)) {
      for (const city of cities) {
        if (
          city.toLowerCase().includes(q) ||
          state.toLowerCase().includes(q) ||
          country.name.toLowerCase().includes(q)
        ) {
          results.push({
            country: country.name,
            flag: country.flag,
            state,
            city,
            display: `${city}, ${state}, ${country.name}`,
          });
          if (results.length >= 12) return results;
        }
      }
    }
  }
  return results;
}
