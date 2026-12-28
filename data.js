const CURRENCIES = {
  USD: { symbol: "$", rate: 1 },
  EUR: { symbol: "€", rate: 0.94 },
  TRY: { symbol: "₺", rate: 51.6 },
};

const TOURS = [
  {
    id: 1,
    title: "Cappadocia & Istanbul Highlights",
    operator: "Anatolia Journeys",
    destination: "Turkey",
    route: "Istanbul → Cappadocia → Pamukkale",
    durationDays: 7,
    style: "Cultural",
    groupType: "Small Group",
    ageRange: "18 to 75",
    maxGroup: 14,
    priceUSD: 890,
    originalPriceUSD: 1120,
    rating: 4.9,
    reviews: 318,
    image: "./assets/images/cappadocia.jpg",
    inclusions: ["Accommodation", "Guide", "Meals", "Domestic Flight"],
    exclusions: [
      "International flights",
      "Hot air balloon ride",
      "Travel insurance",
    ],
    description:
      "Explore historic mosques, fairy chimneys, underground cities, and white travertine terraces with an expert local guide.",
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Istanbul",
        detail:
          "Airport pickup, hotel check-in, and welcome Turkish dinner in Sultanahmet.",
      },
      {
        day: "Day 2",
        title: "Historic Old City",
        detail:
          "Guided tour of Hagia Sophia, Blue Mosque, Topkapi Palace & the Grand Bazaar.",
      },
      {
        day: "Day 3-5",
        title: "Cappadocia Magic",
        detail:
          "Morning flight to Cappadocia, sunrise hot air balloon option, Göreme Open-Air Museum & valley hikes.",
      },
      {
        day: "Day 6-7",
        title: "Pamukkale & Departure",
        detail:
          "Visit the white travertine thermal pools of Pamukkale and ancient Hierapolis before departure.",
      },
    ],
  },
  {
    id: 2,
    title: "Amalfi Coast & Rome Escape",
    operator: "Bella Italia Tours",
    destination: "Italy",
    route: "Rome → Sorrento → Positano → Capri",
    durationDays: 6,
    style: "Coastal",
    groupType: "Small Group",
    ageRange: "18 to 68",
    maxGroup: 12,
    priceUSD: 1290,
    originalPriceUSD: 1490,
    rating: 4.8,
    reviews: 204,
    image: "./assets/images/amalfi.jpg",
    inclusions: ["Boutique Hotels", "Guide", "Breakfast", "Ferry"],
    exclusions: [
      "International flights",
      "City tourist taxes",
      "Personal expenses",
    ],
    description:
      "Savor authentic Italian cuisine while exploring dramatic cliffs, lemon groves, and ancient Roman landmarks.",
    itinerary: [
      {
        day: "Day 1-2",
        title: "Eternal Rome",
        detail:
          "Colosseum, Roman Forum, Vatican Museums & evening Trastevere food walk.",
      },
      {
        day: "Day 3-4",
        title: "Sorrento & Amalfi Drive",
        detail:
          "Transfer south, limoncello tasting, and scenic coastal drive to Positano & Ravello.",
      },
      {
        day: "Day 5-6",
        title: "Capri Island & Farewell",
        detail:
          "Boat trip around Capri, Blue Grotto option, and departure transfer.",
      },
    ],
  },
  {
    id: 3,
    title: "Swiss Alps Hiking Adventure",
    operator: "Alpine Trails Co.",
    destination: "Switzerland",
    route: "Zurich → Lucerne → Interlaken → Zermatt",
    durationDays: 8,
    style: "Adventure",
    groupType: "Guided Group",
    ageRange: "20 to 65",
    maxGroup: 16,
    priceUSD: 1850,
    originalPriceUSD: 2150,
    rating: 4.9,
    reviews: 142,
    image: "./assets/images/swiss-alps.jpg",
    inclusions: ["Rail Pass", "Chalets", "Guide", "Breakfast"],
    exclusions: [
      "International flights",
      "Lunches & dinners",
      "Hiking gear rental",
    ],
    description:
      "Scenic panoramic trains, alpine lake cruises, and guided mountain trails beneath the iconic Matterhorn.",
    itinerary: [
      {
        day: "Day 1-2",
        title: "Zurich & Lake Lucerne",
        detail:
          "Arrive in Zurich, transfer to Lucerne, chapel bridge walk & lake cruise.",
      },
      {
        day: "Day 3-5",
        title: "Interlaken & Jungfrau",
        detail:
          "Guided alpine hikes around Lauterbrunnen Valley and Jungfraujoch excursion.",
      },
      {
        day: "Day 6-8",
        title: "Zermatt & Matterhorn",
        detail:
          "Car-free alpine village stay, Five Lakes trail hike, and return train to Zurich.",
      },
    ],
  },
  {
    id: 4,
    title: "Kyoto & Tokyo Grand Discovery",
    operator: "Nippon Expeditions",
    destination: "Japan",
    route: "Tokyo → Hakone → Kyoto → Osaka",
    durationDays: 10,
    style: "Cultural",
    groupType: "Small Group",
    ageRange: "18 to 70",
    maxGroup: 12,
    priceUSD: 2290,
    originalPriceUSD: 2650,
    rating: 5.0,
    reviews: 410,
    image: "./assets/images/kyoto.jpg",
    inclusions: ["Shinkansen Pass", "Ryokan Stay", "Guide", "Meals"],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Optional Tokyo shows",
    ],
    description:
      "Experience bullet trains, ancient shrines, bamboo forests, and vibrant neon districts across Japan.",
    itinerary: [
      {
        day: "Day 1-3",
        title: "Vibrant Tokyo",
        detail:
          "Senso-ji Temple, Shibuya Crossing, Meiji Shrine & Tsukiji outer market food tour.",
      },
      {
        day: "Day 4",
        title: "Hakone & Mt. Fuji",
        detail:
          "Lake Ashi cruise, Mount Fuji views & overnight stay in a traditional ryokan with onsen.",
      },
      {
        day: "Day 5-8",
        title: "Cultural Kyoto",
        detail:
          "Fushimi Inari shrines, Arashiyama bamboo grove, Gion district & tea ceremony.",
      },
      {
        day: "Day 9-10",
        title: "Osaka Street Food",
        detail: "Dotonbori evening culinary walk, Osaka Castle & departure.",
      },
    ],
  },
  {
    id: 5,
    title: "Santorini Luxury Island Hopper",
    operator: "Aegean Select",
    destination: "Greece",
    route: "Athens → Mykonos → Santorini",
    durationDays: 5,
    style: "Luxury",
    groupType: "Private",
    ageRange: "All Ages",
    maxGroup: 6,
    priceUSD: 1450,
    originalPriceUSD: 1690,
    rating: 4.7,
    reviews: 185,
    image: "./assets/images/santorini.jpg",
    inclusions: ["5★ Suites", "Catamaran Cruise", "Private Transfers"],
    exclusions: ["International flights", "Gratuities", "Fine dining upgrades"],
    description:
      "Boutique caldera-view suites, private sunset catamaran cruises, and sun-drenched Aegean beaches.",
    itinerary: [
      {
        day: "Day 1",
        title: "Athens Acropolis",
        detail:
          "Private Acropolis guided tour and evening high-speed ferry to Mykonos.",
      },
      {
        day: "Day 2-3",
        title: "Mykonos Escape",
        detail:
          "Cycladic whitewashed alleys, Little Venice sunset & beach club leisure.",
      },
      {
        day: "Day 4-5",
        title: "Santorini Caldera",
        detail:
          "Private sunset catamaran cruise in Oia with BBQ onboard and departure.",
      },
    ],
  },
  {
    id: 6,
    title: "Petra, Wadi Rum & Dead Sea",
    operator: "Levant Heritage",
    destination: "Jordan",
    route: "Amman → Petra → Wadi Rum → Dead Sea",
    durationDays: 6,
    style: "Adventure",
    groupType: "Small Group",
    ageRange: "18 to 72",
    maxGroup: 14,
    priceUSD: 980,
    originalPriceUSD: 1180,
    rating: 4.8,
    reviews: 276,
    image: "./assets/images/petra.jpg",
    inclusions: ["Desert Camp", "4x4 Safari", "Guide", "Meals"],
    exclusions: [
      "International flights",
      "Jordan visa fee",
      "Camel ride optional",
    ],
    description:
      "Walk through the Rose City of Petra, camp under the stars in Wadi Rum, and float in the Dead Sea.",
    itinerary: [
      {
        day: "Day 1",
        title: "Amman Highlights",
        detail: "Amman Citadel, Roman Theatre & traditional mezze dinner.",
      },
      {
        day: "Day 2-3",
        title: "The Rose City of Petra",
        detail:
          "Full-day walk through the Siq to the Treasury and hike up to the Monastery.",
      },
      {
        day: "Day 4-5",
        title: "Wadi Rum Desert",
        detail:
          "4x4 Bedouin jeep safari across red dunes and stargazing desert camp.",
      },
      {
        day: "Day 6",
        title: "Dead Sea Relaxation",
        detail: "Float in mineral-rich waters and airport transfer.",
      },
    ],
  },
];
