/* =========================================================
   DETAILING DEVILS – PRICE DATA  (edit this file to update prices)

   WHERE THE NUMBERS COME FROM
   - PPF_SEGMENTS (Lite / Pro, gloss, full body) ....... Dragon PPF Price List
   - COATING_SEGMENTS + COATING_PACKAGES ............... Coatings Price List
   - Everything else ................................... NO PRICE ON FILE

   Anything with  price: null  shows as "Price on request" on the page and a
   staff member can type a price in (it is saved on that device only).

   SERVICE NAMES
   - Confirmed on detailingdevils.com / hr26garage.com: Ceramic Coating,
     Paint Protection Film (gloss / matte / colour, full body or panel-wise),
     Paint Correction, Interior Detailing, Window Film, Wheel & Trim,
     Graphene Coating, Premium Car Wash.
   - Items marked  confirm: true  are NOT named anywhere on the public site.
     They are standard studio work added here because customers ask for them.
     CONFIRM AVAILABILITY AND PRICE WITH HEAD OFFICE BEFORE QUOTING.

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

/* ---------- PPF products ----------
   seg   : which column of PPF_SEGMENTS holds the price ("lite" / "pro"),
           or null when there is no price on file yet.
   group : used by the finish filter chips on the page
           gloss | matte | colour | partial | special
   years : the big number on the quick-pick tile ("-" when not fixed) */
const PPF_PRODUCTS = {
  lite: {
    name: "Dragon PPF – Immortal Lite", seg: "lite", group: "gloss", years: "5",
    brand: "Dragon PPF", warranty: "5 Year Warranty", thickness: "7 mil (178 micron)"
  },
  pro: {
    name: "Dragon PPF – Immortal Pro", seg: "pro", group: "gloss", years: "8", top: true,
    brand: "Dragon PPF", warranty: "8 Year Warranty", thickness: "8.5 mil (216 micron)"
  },
  matte: {
    name: "Dragon PPF – Haze (Matte)", seg: null, group: "matte", years: "5-8",
    brand: "Dragon PPF", warranty: "5-8 Year Warranty (grade dependent)",
    thickness: "7 - 8.5 mil (178 - 216 micron)"
  },
  colour: {
    name: "Dragon PPF – Colour Change", seg: null, group: "colour", years: "5",
    brand: "Dragon PPF", warranty: "5 Year Warranty", thickness: "7 - 8 mil (178 - 203 micron)"
  },
  photochromic: {
    name: "Photochromic Colour-Flip Film", seg: null, group: "special", years: "-", confirm: true,
    brand: "Confirm with Head Office", warranty: "Confirm with Head Office",
    thickness: "Confirm with Head Office"
  },
  front: {
    name: "PPF Front Kit (Partial)", seg: null, group: "partial", years: "5-8",
    brand: "Dragon PPF (grade as chosen)", warranty: "Same as the film grade chosen",
    thickness: "7 / 8.5 mil (178 / 216 micron)"
  },
  panel: {
    name: "PPF Panel-Wise (Per Panel)", seg: null, group: "partial", years: "5-8",
    brand: "Dragon PPF (grade as chosen)", warranty: "Same as the film grade chosen",
    thickness: "7 / 8.5 mil (178 / 216 micron)"
  },
  interior: {
    name: "Interior PPF", seg: null, group: "partial", years: "1-3",
    brand: "Confirm with Head Office", warranty: "1-3 Years",
    thickness: "6 - 8 mil (152 - 203 micron)"
  },
  lights: {
    name: "Head Light & Tail Light PPF", seg: null, group: "partial", years: "3-5",
    brand: "Dragon PPF", warranty: "3-5 Years", thickness: "7 - 8.5 mil (178 - 216 micron)"
  }
};

/* The finish filter chips above the PPF section */
const PPF_GROUPS = [
  { id: "all",     name: "All films" },
  { id: "gloss",   name: "Gloss / Sheen" },
  { id: "matte",   name: "Matte / Haze" },
  { id: "colour",  name: "Colour change" },
  { id: "partial", name: "Partial & interior" },
  { id: "special", name: "Special order" }
];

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

/* ---------- Sections on the detail page, in display order ----------
   PPF is 01 and Coatings is 02 (they are built in from the price lists).
   Everything below is driven by the "cat" field on each service. */
const SERVICE_CATS = [
  { id: "glass",    num: "03", name: "Glass & Window Film",
    lead: "Sun film, windshield coating and glass restoration. Heat-rejection film must meet the legal VLT limits for Indian roads." },
  { id: "repair",   num: "04", name: "Scratch, Dent & Paint Correction",
    lead: "Scratch and dent work is quoted only after the panel is inspected - depth, paint thickness and whether the scratch has gone through the clear coat all change the price." },
  { id: "wash",     num: "05", name: "Wash & Exterior Detailing",
    lead: "Maintenance washes and full exterior detailing, from a 45-minute foam wash to a multi-stage gloss restoration." },
  { id: "interior", num: "06", name: "Interior Care",
    lead: "Cabin cleaning, protection and restoration - seats, roof liner, leather, plastics and the air-conditioning system." },
  { id: "armor",    num: "07", name: "Armor & Restoration",
    lead: "Coatings and restoration for the parts that take the most abuse: lights, wheels, tyres and exterior trim." },
  { id: "bike",     num: "08", name: "Bike & Motorcycle",
    lead: "Two-wheeler work is priced by engine size and bodywork, not by the car segment above. Every bike is quoted after inspection." }
];

/* ---------- Services ----------
   cat   : which section it appears in (see SERVICE_CATS)
   price : flat number, or an object keyed by PPF segment id, or null for
           "Price on request"
     { name: "Foam Wash", cat: "wash", price: 800 }
     { name: "Interior Detailing", cat: "interior", price: { "hatchback": 3000 } }
   confirm: true  -> not named on the public Detailing Devils site; check first */
const OTHER_SERVICES = [
  /* --- 03 Glass & window film --- */
  { name: "Window Film – Heat Rejection", cat: "glass", price: null, confirm: true },
  { name: "Windscreen Armor – Crystal Vision", cat: "glass", price: null },
  { name: "Windscreen Restoration", cat: "glass", price: null },

  /* --- 04 Scratch, dent & paint correction --- */
  { name: "Skin Restoration System (SRS)", cat: "repair", price: null },
  { name: "Scratch Removal – Single Panel", cat: "repair", price: null, confirm: true },
  { name: "Scratch Removal – Full Body", cat: "repair", price: null, confirm: true },
  { name: "Paintless Dent Removal (Per Dent)", cat: "repair", price: null, confirm: true },
  { name: "Denting & Painting (Per Panel)", cat: "repair", price: null, confirm: true },

  /* --- 05 Wash & exterior detailing --- */
  { name: "Devils Basic Wash", cat: "wash", price: null },
  { name: "Devils Cleaning", cat: "wash", price: null },
  { name: "Devils Cleaning + Interior Protection", cat: "wash", price: null },
  { name: "Exterior Detailing", cat: "wash", price: null },
  { name: "Engine Bay Detailing", cat: "wash", price: null, confirm: true },
  { name: "Underbody Anti-Rust Coating", cat: "wash", price: null, confirm: true },

  /* --- 06 Interior care --- */
  { name: "Interior Detailing", cat: "interior", price: null },
  { name: "Leather Conditioning", cat: "interior", price: null },
  { name: "Fabric & Leather Coating", cat: "interior", price: null, confirm: true },
  { name: "Roof Liner Restoration", cat: "interior", price: null, confirm: true },
  { name: "Odour Removal & Anti-Bacterial Treatment", cat: "interior", price: null, confirm: true },

  /* --- 07 Armor & restoration --- */
  { name: "Head Light + Tail Light Restoration", cat: "armor", price: null },
  { name: "Head Light Armor", cat: "armor", price: null },
  { name: "Wheel Armor", cat: "armor", price: null },
  { name: "Tyre Armor", cat: "armor", price: null },
  { name: "Alloy Wheel Restoration", cat: "armor", price: null, confirm: true },
  { name: "Plastic & Trim Restoration", cat: "armor", price: null, confirm: true },

  /* --- 08 Bike & motorcycle --- */
  { name: "Bike Detailing – Full", cat: "bike", price: null, confirm: true },
  { name: "Bike Ceramic Coating", cat: "bike", price: null, confirm: true },
  { name: "Bike Graphene Coating", cat: "bike", price: null, confirm: true },
  { name: "Bike PPF – Tank & Fairing", cat: "bike", price: null, confirm: true },
  { name: "Bike PPF – Full Body", cat: "bike", price: null, confirm: true },
  { name: "Bike PPF – Matte (Haze)", cat: "bike", price: null, confirm: true },
  { name: "Bike Scratch Removal & Paint Correction", cat: "bike", price: null, confirm: true },
  { name: "Bike Premium Wash", cat: "bike", price: null, confirm: true },
  { name: "Bike Head Light & Visor PPF", cat: "bike", price: null, confirm: true }
];

/* ---------- Bike segments ----------
   Two-wheelers are NOT priced off the car segments. Every bike is quoted
   after inspection - bodywork, fairing count and tank size decide the job. */
const BIKE_SEGMENTS = {
  "commuter":  { name: "Commuter & Scooter" },
  "sports":    { name: "Sports / Naked" },
  "cruiser":   { name: "Cruiser & Modern Classic" },
  "adventure": { name: "Adventure & Tourer" },
  "superbike": { name: "Superbike & Imported" }
};

/* ---------- Bikes ----------
   [name, bikeSegment, aliases]
   Segments are assigned by us for quoting structure - there is no bike
   price list on file. Photos follow the same rule as cars:
   images/<name-slug>.jpg|png|webp, else the built-in bike illustration. */
const BIKES = [
  // Commuter & scooter
  ["Honda Activa", "commuter", ["activa"]],
  ["TVS Jupiter", "commuter", ["jupiter"]],
  ["Hero Splendor Plus", "commuter", ["splendor"]],
  ["Honda Shine", "commuter", ["shine"]],
  ["Bajaj Pulsar 125", "commuter", ["pulsar 125"]],
  ["Suzuki Access 125", "commuter", ["access"]],
  // Sports / naked
  ["Bajaj Pulsar NS200", "sports", ["ns200", "pulsar ns"]],
  ["TVS Apache RTR 160", "sports", ["apache", "rtr"]],
  ["Yamaha R15", "sports", ["r15"]],
  ["Yamaha MT-15", "sports", ["mt15", "mt 15"]],
  ["KTM Duke 390", "sports", ["duke", "duke 390"]],
  ["Honda Hornet 2.0", "sports", ["hornet"]],
  // Cruiser & modern classic
  ["Royal Enfield Classic 350", "cruiser", ["classic 350", "re classic"]],
  ["Royal Enfield Bullet 350", "cruiser", ["bullet"]],
  ["Royal Enfield Meteor 350", "cruiser", ["meteor"]],
  ["Royal Enfield Hunter 350", "cruiser", ["hunter"]],
  ["Royal Enfield Guerrilla 450", "cruiser", ["guerrilla", "gorilla", "guerilla"]],
  ["Jawa 42", "cruiser", ["jawa"]],
  ["Honda CB350", "cruiser", ["cb350", "hness", "h'ness"]],
  // Adventure & tourer
  ["Royal Enfield Himalayan", "adventure", ["himalayan"]],
  ["KTM Adventure 390", "adventure", ["adventure 390", "ktm adv"]],
  ["Hero Xpulse 200", "adventure", ["xpulse"]],
  ["Royal Enfield Interceptor 650", "adventure", ["interceptor", "int 650"]],
  // Superbike & imported
  ["Kawasaki Ninja 650", "superbike", ["ninja"]],
  ["Harley-Davidson X440", "superbike", ["harley", "x440"]],
  ["Triumph Speed 400", "superbike", ["triumph", "speed 400"]],
  ["BMW G 310 R", "superbike", ["bmw bike", "g310"]],
  ["Ducati Panigale", "superbike", ["ducati", "panigale"]],
  ["Kawasaki Ninja ZX-10R", "superbike", ["zx10r", "zx-10r"]]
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
  ["Mahindra Thar", "mid-suv", "suv", ["thar"], "?"],
  ["Mahindra Thar Roxx", "large-suv", "suv", ["thar roxx", "roxx"], "?"],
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
