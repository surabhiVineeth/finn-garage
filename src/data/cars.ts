export type CarShape = "sedan" | "suv" | "hatch" | "van" | "coupe";

export type Car = {
  id: string;
  make: string;
  model: string;
  tagline: string;
  shape: CarShape;
  type: "EV" | "Hybrid" | "ICE";
  pricePerMonth: number;
  range: number;
  acceleration: number;
  topSpeed: number;
  horsepower: number;
  seats: number;
  availability: "available" | "reserved" | "waitlist";
  deliveryDays: number;
  co2SavedKgPerMonth: number;
  description: string;
  image: string;
  photoCredit: string;
};

export const cars: Car[] = [
  {
    id: "tesla-model-3",
    make: "Tesla",
    model: "Model 3 Long Range",
    tagline: "The benchmark — silent, sharp, software-first.",
    shape: "sedan",
    type: "EV",
    pricePerMonth: 749,
    range: 629,
    acceleration: 4.4,
    topSpeed: 233,
    horsepower: 346,
    seats: 5,
    availability: "available",
    deliveryDays: 7,
    co2SavedKgPerMonth: 142,
    description:
      "Minimalist cabin, unmatched software, and the charging network that started it all. Perfect for daily commutes and weekend road trips.",
    image: "/cars/tesla-model-3.jpg",
    photoCredit: "Photo: Alexander Migl, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    id: "bmw-ix",
    make: "BMW",
    model: "iX xDrive50",
    tagline: "The electric flagship. Calm, powerful, German.",
    shape: "suv",
    type: "EV",
    pricePerMonth: 1149,
    range: 630,
    acceleration: 4.6,
    topSpeed: 200,
    horsepower: 523,
    seats: 5,
    availability: "available",
    deliveryDays: 14,
    co2SavedKgPerMonth: 178,
    description:
      "A living room on wheels. Crystal controls, vegan leather, and enough torque to rearrange your organs. Seven-day quiet.",
    image: "/cars/bmw-ix.jpg",
    photoCredit: "Photo: Alexander-93, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    id: "vw-id-buzz",
    make: "Volkswagen",
    model: "ID. Buzz Pro",
    tagline: "The microbus, reborn. The family favourite.",
    shape: "van",
    type: "EV",
    pricePerMonth: 899,
    range: 423,
    acceleration: 10.2,
    topSpeed: 145,
    horsepower: 201,
    seats: 7,
    availability: "available",
    deliveryDays: 10,
    co2SavedKgPerMonth: 165,
    description:
      "Seven seats, sliding doors, and an unmistakable silhouette. Every trip feels like a weekend. The ultimate family EV.",
    image: "/cars/vw-id-buzz.jpg",
    photoCredit: "Photo: Kuhnmi, Wikimedia Commons (CC BY 2.0)",
  },
  {
    id: "polestar-2",
    make: "Polestar",
    model: "2 Long Range Dual Motor",
    tagline: "Scandinavian minimalism, translated into torque.",
    shape: "hatch",
    type: "EV",
    pricePerMonth: 829,
    range: 487,
    acceleration: 4.5,
    topSpeed: 205,
    horsepower: 408,
    seats: 5,
    availability: "available",
    deliveryDays: 7,
    co2SavedKgPerMonth: 151,
    description:
      "Google built-in, vegan interior, and a ride that vanishes under you. Performance Pack optional, Ohlins dampers included.",
    image: "/cars/polestar-2.jpg",
    photoCredit: "Photo: Vauxford, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    id: "mini-cooper-se",
    make: "MINI",
    model: "Cooper SE",
    tagline: "The city-shrinker. Compact, quick, grinning.",
    shape: "coupe",
    type: "EV",
    pricePerMonth: 549,
    range: 233,
    acceleration: 7.3,
    topSpeed: 150,
    horsepower: 184,
    seats: 4,
    availability: "available",
    deliveryDays: 5,
    co2SavedKgPerMonth: 98,
    description:
      "Instant torque, go-kart feel, and a turning circle that laughs at parallel parking. The most fun you can have under €600/mo.",
    image: "/cars/mini-cooper-se.jpg",
    photoCredit: "Photo: Vauxford, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    id: "hyundai-ioniq-5",
    make: "Hyundai",
    model: "IONIQ 5 Techniq AWD",
    tagline: "Retro-futurist. Pixel headlights, 800-volt fast-charge.",
    shape: "hatch",
    type: "EV",
    pricePerMonth: 889,
    range: 507,
    acceleration: 5.1,
    topSpeed: 185,
    horsepower: 325,
    seats: 5,
    availability: "available",
    deliveryDays: 10,
    co2SavedKgPerMonth: 148,
    description:
      "18-minute 10→80% charge on 800V DC. V2L bidirectional — power your laptop or a toaster from the car. The most characterful EV on sale.",
    image: "/cars/hyundai-ioniq-5.jpg",
    photoCredit: "Photo: Alexander-93, Wikimedia Commons (CC BY-SA 4.0)",
  },
  {
    id: "kia-ev6",
    make: "Kia",
    model: "EV6 GT-Line AWD",
    tagline: "The sharp-suited cousin. Fast, futuristic, quietly brilliant.",
    shape: "hatch",
    type: "EV",
    pricePerMonth: 859,
    range: 484,
    acceleration: 5.2,
    topSpeed: 185,
    horsepower: 325,
    seats: 5,
    availability: "available",
    deliveryDays: 8,
    co2SavedKgPerMonth: 144,
    description:
      "Same 800V platform as the IONIQ 5, dressed in Kia's tiger-nose coupe silhouette. Relaxation-mode seats. Augmented-reality HUD.",
    image: "/cars/kia-ev6.jpg",
    photoCredit: "Photo: Vauxford, Wikimedia Commons (CC BY-SA 4.0)",
  },
];

export const getCarById = (id: string): Car | undefined =>
  cars.find((c) => c.id === id);
