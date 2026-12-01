/* =========================================================
   DETAILING DEVILS – PRICE DATA  (edit this file to update prices)
   Source: Dragon PPF Price List, Coatings Price List, Studio Training Manual
   All prices in INR, EXCLUSIVE of GST (18%).
   ========================================================= */

const GST_RATE = 0.18;

/* ---------- PPF segments (7) – Dragon PPF, Full Body, Sheen (Gloss) ---------- */
const PPF_SEGMENTS = {
  "hatchback":     { name: "Hatchback",                 lite: 80000,  pro: 90000 },
  "compact-sedan": { name: "Compact Sedan",             lite: 90000,  pro: 100000 },
  "mid-sedan":     { name: "Mid-Size Sedan",            lite: 100000, pro: 115000 },
  "compact-suv":   { name: "Compact SUV",               lite: 95000,  pro: 110000 },
  "mid-suv":       { name: "Mid-Size SUV",              lite: 110000, pro: 125000 },
  "large-suv":     { name: "Large SUV / Premium Sedan", lite: 125000, pro: 140000 },
  "luxury":        { name: "Luxury / Performance",      lite: 140000, pro: 160000 }
};

const PPF_PRODUCTS = {
  lite: { name: "Dragon PPF – Immortal Lite", warranty: "5 Year Warranty", thickness: "7 mil (178 micron)" },
  pro:  { name: "Dragon PPF – Immortal Pro",  warranty: "8 Year Warranty", thickness: "8.5 mil (216 micron)" }
};

/* ---------- Coating segments (9) ----------
   prices: [9H DNA RE-LOAD, 9H DNA PRO, 10H DNA ABSOLUTE, 10H DNA GRAPHENE] */
const COATING_SEGMENTS = {
  "hatchback":     { name: "Hatchback",       prices: [15000, 20000, 25000, 35000] },
  "sedan":         { name: "Sedan",           prices: [20000, 25000, 30000, 40000] },
  "crossover":     { name: "Cross-Over",      prices: [25000, 30000, 35000, 45000] },
  "suv":           { name: "SUV",             prices: [30000, 35000, 40000, 50000] },
  "lux-hatchback": { name: "Luxury Hatchback",prices: [25000, 30000, 35000, 45000] },
  "lux-sedan":     { name: "Luxury Sedan",    prices: [30000, 35000, 40000, 50000] },
  "lux-crossover": { name: "Luxury Cross-Over",prices:[35000, 40000, 45000, 55000] },
  "lux-suv":       { name: "Luxury SUV",      prices: [40000, 50000, 60000, 70000] },
  "exotic":        { name: "Exotic Cars",     prices: [60000, 70000, 90000, 100000] }
};

const COATING_PACKAGES = [
  { name: "9H DNA RE-LOAD",   type: "Ceramic Coating",  warranty: "1 Year",  covers: ["Painted body"] },
  { name: "9H DNA PRO",       type: "Ceramic Coating",  warranty: "3 Years", covers: ["Painted body", "Windshield"] },
  { name: "10H DNA ABSOLUTE", type: "Ceramic Coating",  warranty: "5 Years", covers: ["Painted body", "Windshield", "Tyre", "Wheel"] },
  { name: "10H DNA GRAPHENE", type: "Graphene Coating", warranty: "6 Years", covers: ["Painted body", "Windshield", "Tyre", "Wheel"], top: true }
];

/* ---------- Other services (wash, interior, polish, etc.) ----------
   NOT found in the PDFs provided. Add them here and they appear for every car.
   price can be a flat number, or an object per PPF segment id, e.g.
     { name: "Foam Wash", price: 800 }
     { name: "Interior Detailing", price: { "hatchback": 3000, "compact-suv": 3500 } }
   Leave price as null to show "Price on request" (staff can set one on the page). */
const OTHER_SERVICES = [
  // Names are from the "Services We Offer" slide. Prices were not in any PDF.
  { name: "Devils Basic Wash", price: null },
  { name: "Devils Cleaning", price: null },
  { name: "Devils Cleaning + Interior Protection", price: null },
  { name: "Exterior Detailing", price: null },
  { name: "Interior Detailing", price: null },
  { name: "Skin Restoration System (SRS)", price: null },
  { name: "Head Light + Tail Light Restoration", price: null },
  { name: "Windscreen Restoration", price: null },
  { name: "Windscreen Armor – Crystal Vision", price: null },
  { name: "Head Light Armor", price: null },
  { name: "Leather Conditioning", price: null },
  { name: "Wheel Armor", price: null },
  { name: "Tyre Armor", price: null }
];

/* ---------- Cars ----------
   [name, ppfSegment, coatingSegment, aliases]
   PPF segments for the example cars come straight from the PPF price list.
   Other cars and ALL coating segments are ASSIGNED BY US (the PDFs do not list
   cars for coating) – please verify. Cars flagged "?" get a "confirm" badge. */
const CARS = [
  // Hatchback
  ["Maruti Swift", "hatchback", "hatchback", ["swift"]],
  ["Hyundai i20", "hatchback", "hatchback", ["i20"]],
  ["Maruti Baleno", "hatchback", "hatchback", ["baleno"]],
  ["Tata Altroz", "hatchback", "hatchback", ["altroz"]],
  ["Tata Tiago", "hatchback", "hatchback", ["tiago"]],
  ["Maruti WagonR", "hatchback", "hatchback", ["wagon r", "wagonr"]],
  ["Maruti Alto K10", "hatchback", "hatchback", ["alto"]],
  ["Maruti Celerio", "hatchback", "hatchback", ["celerio"], "?"],
  ["Maruti Ignis", "hatchback", "hatchback", ["ignis"], "?"],
  ["Hyundai Grand i10 Nios", "hatchback", "hatchback", ["i10", "nios"], "?"],
  ["Renault Kwid", "hatchback", "hatchback", ["kwid"], "?"],
  ["Toyota Glanza", "hatchback", "hatchback", ["glanza"], "?"],
  // Compact sedan
  ["Maruti Dzire", "compact-sedan", "sedan", ["dzire", "swift dzire"]],
  ["Honda Amaze", "compact-sedan", "sedan", ["amaze"]],
  ["Hyundai Aura", "compact-sedan", "sedan", ["aura"]],
  ["Tata Tigor", "compact-sedan", "sedan", ["tigor"]],
  // Mid-size sedan
  ["Honda City", "mid-sedan", "sedan", ["city"]],
  ["Hyundai Verna", "mid-sedan", "sedan", ["verna"]],
  ["Volkswagen Virtus", "mid-sedan", "sedan", ["virtus"]],
  ["Skoda Slavia", "mid-sedan", "sedan", ["slavia"]],
  ["MG Astor", "mid-sedan", "crossover", ["astor"], "?"],
  // Compact SUV
  ["Maruti Brezza", "compact-suv", "crossover", ["brezza"]],
  ["Tata Nexon", "compact-suv", "crossover", ["nexon"]],
  ["Tata Punch", "compact-suv", "crossover", ["punch"]],
  ["Hyundai Venue", "compact-suv", "crossover", ["venue"]],
  ["Chevrolet Trax", "compact-suv", "crossover", ["trax"]],
  ["Kia Sonet", "compact-suv", "crossover", ["sonet"], "?"],
  ["Maruti Fronx", "compact-suv", "crossover", ["fronx"], "?"],
  ["Hyundai Exter", "compact-suv", "crossover", ["exter"], "?"],
  ["Mahindra XUV 3XO", "compact-suv", "crossover", ["xuv300", "xuv 300", "3xo"], "?"],
  ["Nissan Magnite", "compact-suv", "crossover", ["magnite"], "?"],
  ["Renault Kiger", "compact-suv", "crossover", ["kiger"], "?"],
  // Mid-size SUV
  ["Hyundai Creta", "mid-suv", "suv", ["creta"]],
  ["Kia Seltos", "mid-suv", "suv", ["seltos"]],
  ["Skoda Kushaq", "mid-suv", "suv", ["kushaq"]],
  ["Volkswagen Taigun", "mid-suv", "suv", ["taigun"]],
  ["Kia Carens", "mid-suv", "suv", ["carens"]],
  ["Maruti Grand Vitara", "mid-suv", "suv", ["vitara"], "?"],
  ["Toyota Hyryder", "mid-suv", "suv", ["hyryder"], "?"],
  // Large SUV / premium sedan
  ["Mahindra XUV700", "large-suv", "suv", ["xuv700", "xuv 700"]],
  ["Tata Harrier", "large-suv", "suv", ["harrier"]],
  ["Tata Safari", "large-suv", "suv", ["safari"]],
  ["Skoda Superb", "large-suv", "lux-sedan", ["superb"], "?"],
  ["Toyota Camry", "large-suv", "lux-sedan", ["camry"], "?"],
  ["Toyota Fortuner", "large-suv", "suv", ["fortuner"], "?"],
  ["Toyota Innova Crysta", "large-suv", "suv", ["innova", "crysta"], "?"],
  ["Mahindra Scorpio N", "large-suv", "suv", ["scorpio"], "?"],
  ["MG Hector", "large-suv", "suv", ["hector"], "?"],
  // Luxury / performance
  ["BMW 3 Series", "luxury", "lux-sedan", ["bmw 3", "320", "330"]],
  ["Audi A4", "luxury", "lux-sedan", ["a4"]],
  ["Mercedes C-Class", "luxury", "lux-sedan", ["c class", "c-class", "merc c"]],
  ["Porsche (Macan / Cayenne etc.)", "luxury", "lux-suv", ["porsche", "macan", "cayenne"], "?"],
  ["Porsche 911", "luxury", "exotic", ["911"], "?"],
  ["BMW X1 / X3", "luxury", "lux-crossover", ["x1", "x3", "bmw x"], "?"],
  ["BMW X5 / X7", "luxury", "lux-suv", ["x5", "x7"], "?"],
  ["Audi Q3 / Q5", "luxury", "lux-crossover", ["q3", "q5"], "?"],
  ["Audi Q7 / Q8", "luxury", "lux-suv", ["q7", "q8"], "?"],
  ["Mercedes GLA / GLC", "luxury", "lux-crossover", ["gla", "glc"], "?"],
  ["Mercedes GLE / GLS", "luxury", "lux-suv", ["gle", "gls"], "?"],
  ["Mini Cooper", "luxury", "lux-hatchback", ["mini", "cooper"], "?"],
  ["Lamborghini / Ferrari (Exotic)", "luxury", "exotic", ["lamborghini", "ferrari", "exotic", "urus", "huracan"], "?"]
];
