/* =========================================================
   DETAILING DEVILS – SERVICE DETAIL CONTENT
   Used by car.html (the full "complete details" page).

   This file holds DESCRIPTIONS ONLY – no prices.
   All prices stay in data.js. Editing anything here can never
   change a quote amount.

   NOTE: this copy was written for the UI. It is NOT taken from the
   Dragon PPF / Coatings PDFs. Verify with the Studio Manager before
   promising a turnaround time or warranty to a customer.
   ========================================================= */

/* ---------- PPF detail (keys match PPF_PRODUCTS in data.js) ---------- */
const PPF_DETAILS = {
  lite: {
    tagline: "Entry-level full-body paint protection with a self-healing top coat.",
    finish: "Sheen / Gloss",
    film: "TPU (thermoplastic polyurethane)",
    selfHeal: "Yes - light swirls heal with heat / sunlight",
    turnaround: "3-4 days (car stays at the studio)",
    covers: ["Bonnet", "Roof", "Doors", "Front bumper", "Rear bumper", "Fenders", "Boot", "Pillars"],
    includes: [
      "Paint decontamination + clay bar before application",
      "Machine polish / gloss enhancement where needed",
      "Computer-cut or hand-cut film application",
      "Edge wrapping on accessible panels",
      "48 hr curing inspection"
    ],
    notes: [
      "Haze (Matte) finish is priced separately - get it from Head Office.",
      "Price covers standard body panels. Body kits, spoilers and carbon parts are extra."
    ]
  },
  pro: {
    tagline: "Thicker film, longer warranty - higher impact and stain resistance.",
    finish: "Sheen / Gloss",
    film: "TPU (thermoplastic polyurethane)",
    selfHeal: "Yes - faster healing, deeper top coat",
    turnaround: "3-5 days (car stays at the studio)",
    covers: ["Bonnet", "Roof", "Doors", "Front bumper", "Rear bumper", "Fenders", "Boot", "Pillars"],
    includes: [
      "Paint decontamination + clay bar before application",
      "Machine polish / gloss enhancement where needed",
      "Computer-cut or hand-cut film application",
      "Edge wrapping on accessible panels",
      "48 hr curing inspection",
      "Hydrophobic top-coat finish"
    ],
    notes: [
      "Recommended over Lite for daily highway running and dark-coloured cars.",
      "Haze (Matte) finish is priced separately - get it from Head Office."
    ]
  }
};

/* ---------- Coating detail (keys match COATING_PACKAGES names) ---------- */
const COATING_DETAILS = {
  "9H DNA RE-LOAD": {
    tagline: "Single-layer 9H ceramic on the painted body - the entry package.",
    layers: "1 layer, painted body only",
    hardness: "9H",
    turnaround: "1-2 days",
    includes: [
      "Wash + chemical decontamination",
      "Clay bar treatment",
      "Single-stage machine polish",
      "1 layer 9H ceramic on paint",
      "IR curing"
    ],
    benefits: ["Gloss boost", "Hydrophobic / easy wash", "UV protection", "Light chemical resistance"],
    aftercare: "pH-neutral wash every 15 days. No automatic car-wash brushes."
  },
  "9H DNA PRO": {
    tagline: "9H ceramic on paint plus a windshield coat for rain-repellent vision.",
    layers: "2 layers on paint + windshield coat",
    hardness: "9H",
    turnaround: "2 days",
    includes: [
      "Wash + chemical decontamination",
      "Clay bar treatment",
      "Two-stage machine polish",
      "2 layers 9H ceramic on paint",
      "Windshield coating",
      "IR curing"
    ],
    benefits: ["Deeper gloss", "Stronger water beading", "Rain-repellent windshield", "Swirl resistance"],
    aftercare: "pH-neutral wash every 15 days. The windshield coat needs re-application in 6-9 months."
  },
  "10H DNA ABSOLUTE": {
    tagline: "10H ceramic covering paint, glass, wheels and tyres - the full vehicle.",
    layers: "2-3 layers on paint + glass + wheel + tyre",
    hardness: "10H",
    turnaround: "2-3 days",
    includes: [
      "Wash + chemical decontamination",
      "Clay bar treatment",
      "Multi-stage paint correction",
      "2-3 layers 10H ceramic on paint",
      "Windshield coating",
      "Alloy wheel coating",
      "Tyre dressing / coating",
      "IR curing"
    ],
    benefits: ["Maximum gloss and depth", "Full-vehicle protection", "Brake-dust resistant wheels", "Shorter wash cycle"],
    aftercare: "pH-neutral wash every 15 days. Glass, wheel and tyre coats last 3-9 months."
  },
  "10H DNA GRAPHENE": {
    tagline: "Top of the line - graphene coating, hardest finish, longest warranty.",
    layers: "Graphene base + top coat on paint + glass + wheel + tyre",
    hardness: "10H graphene-infused",
    turnaround: "3 days",
    includes: [
      "Wash + chemical decontamination",
      "Clay bar treatment",
      "Multi-stage paint correction",
      "Graphene coating on paint",
      "Graphene top coat",
      "Windshield coating",
      "Alloy wheel coating",
      "Tyre dressing / coating",
      "IR curing"
    ],
    benefits: ["Highest gloss and slickness", "Anti water-spotting", "Lower surface temperature", "Longest warranty we offer"],
    aftercare: "pH-neutral wash every 15 days. An annual studio inspection keeps the warranty alive."
  }
};

/* ---------- Other services (keys match OTHER_SERVICES names) ---------- */
const SERVICE_DETAILS = {
  "Devils Basic Wash": {
    tagline: "Quick maintenance wash to keep the car clean between detailing jobs.",
    duration: "45-60 min", warranty: "-",
    includes: ["Foam wash", "Wheel + tyre clean", "Interior vacuum", "Glass clean inside + out", "Tyre dressing"]
  },
  "Devils Cleaning": {
    tagline: "A deeper exterior and interior clean, well beyond a basic wash.",
    duration: "2-3 hrs", warranty: "-",
    includes: ["Foam wash", "Deep wheel-arch clean", "Interior vacuum + dusting", "Dashboard and door-pad clean", "Glass clean inside + out"]
  },
  "Devils Cleaning + Interior Protection": {
    tagline: "The full clean, plus a protective dressing on every interior surface.",
    duration: "3-4 hrs", warranty: "3-6 months on the interior coat",
    includes: ["Everything in Devils Cleaning", "Fabric / leather protection", "Plastic + vinyl UV dressing", "Odour treatment"]
  },
  "Exterior Detailing": {
    tagline: "Paint correction and gloss restoration for the outside of the car.",
    duration: "1-2 days", warranty: "-",
    includes: ["Decontamination + clay bar", "Machine polish / swirl removal", "Glaze + sealant", "Trim restoration", "Tyre and wheel dressing"]
  },
  "Interior Detailing": {
    tagline: "Deep clean and restoration of the cabin, seats and roof liner.",
    duration: "1 day", warranty: "-",
    includes: ["Steam cleaning", "Seat + carpet shampoo", "Roof liner clean", "AC vent cleaning", "Leather / fabric conditioning"]
  },
  "Skin Restoration System (SRS)": {
    tagline: "Multi-stage paint correction that removes scratches, swirls and oxidation.",
    duration: "1-2 days", warranty: "-",
    includes: ["Paint depth reading", "Compounding", "Polishing", "Finishing / refining", "Sealant"]
  },
  "Head Light + Tail Light Restoration": {
    tagline: "Clears yellowed and hazy headlight and tail-light lenses.",
    duration: "2-3 hrs", warranty: "6-12 months",
    includes: ["Wet sanding of the lens", "Compounding + polishing", "UV protective coat"]
  },
  "Windscreen Restoration": {
    tagline: "Removes wiper marks, water spots and light scratches from the glass.",
    duration: "2-4 hrs", warranty: "-",
    includes: ["Glass decontamination", "Cerium oxide polishing", "Water-spot removal"]
  },
  "Windscreen Armor – Crystal Vision": {
    tagline: "Hydrophobic glass coating - rain flies off above roughly 60 km/h.",
    duration: "1-2 hrs", warranty: "6-9 months",
    includes: ["Glass prep + polish", "Crystal Vision coating on the windshield", "Curing"]
  },
  "Head Light Armor": {
    tagline: "Protective film or coating that stops the lens yellowing again.",
    duration: "1-2 hrs", warranty: "1 year",
    includes: ["Lens restoration if needed", "Protective film or coating", "Curing"]
  },
  "Leather Conditioning": {
    tagline: "Cleans and feeds leather seats so they don't dry out and crack.",
    duration: "2-3 hrs", warranty: "-",
    includes: ["pH-balanced leather clean", "Conditioning cream", "UV protectant"]
  },
  "Wheel Armor": {
    tagline: "Ceramic coating on the alloys - brake dust rinses off instead of baking on.",
    duration: "3-4 hrs", warranty: "6-9 months",
    includes: ["Wheel-off deep clean where possible", "Iron / brake-dust removal", "Ceramic coating on the alloy faces"]
  },
  "Tyre Armor": {
    tagline: "Long-life dressing that keeps the sidewalls black instead of grey.",
    duration: "1 hr", warranty: "3-6 months",
    includes: ["Tyre deep clean", "Dressing / coating application", "Curing"]
  }
};

/* ---------- Car photos ----------
   The detail page looks for a photo in this order:

     1. CAR_IMAGES["<exact car name>"]   – an override you set below
     2. images/<car-name-slug>.jpg       – e.g. images/maruti-swift.jpg
     3. images/<car-name-slug>.png
     4. a built-in illustration           – if neither file exists

   So the easy way to add a photo is to just drop the file into the images/
   folder with the slug name. No code change needed. Use an override only when
   the file is somewhere else or is hosted online.

   Slug rule: lowercase, spaces and symbols become "-".
     "Maruti Swift"            -> images/maruti-swift.jpg
     "BMW X1 / X3"             -> images/bmw-x1-x3.jpg
     "Mahindra XUV 3XO"        -> images/mahindra-xuv-3xo.jpg
     "Toyota Innova Crysta"    -> images/toyota-innova-crysta.jpg

   Use landscape photos, roughly 16:9, 1200px wide is plenty. */
const CAR_IMAGES = {
  // "Maruti Swift": "images/swift-studio-shot.jpg",
  // "Hyundai Creta": "https://example.com/creta.jpg",
};
