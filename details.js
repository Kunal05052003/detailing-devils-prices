/* =========================================================
   DETAILING DEVILS – SERVICE DETAIL CONTENT
   Used by car.html (the full "complete details" page).

   This file holds DESCRIPTIONS ONLY – no prices.
   All prices stay in data.js. Editing anything here can never
   change a quote amount.

   NOTE: this copy was written for the UI. It is NOT taken from the
   Dragon PPF / Coatings PDFs, and most of it is not on the public
   Detailing Devils website either. Verify with the Studio Manager
   before promising a turnaround time or a warranty to a customer.
   ========================================================= */

/* ---------- PPF detail (keys match PPF_PRODUCTS in data.js) ---------- */
const PPF_DETAILS = {
  lite: {
    tagline: "Entry-level full-body paint protection with a self-healing top coat.",
    finish: "Sheen / Gloss",
    film: "TPU (thermoplastic polyurethane)",
    selfHeal: "Yes - light swirls heal with heat / sunlight",
    turnaround: "3-4 days (car stays at the studio)",
    coverage: "Full body",
    covers: ["Bonnet", "Roof", "Doors", "Front bumper", "Rear bumper", "Fenders", "Boot", "Pillars"],
    includes: [
      "Paint decontamination + clay bar before application",
      "Machine polish / gloss enhancement where needed",
      "Computer-cut or hand-cut film application",
      "Edge wrapping on accessible panels",
      "48 hr curing inspection"
    ],
    benefits: ["Stone-chip protection", "Self-healing swirls", "UV / fade resistance", "Paint stays original"],
    notes: [
      "Price covers standard body panels. Body kits, spoilers and carbon parts are extra."
    ]
  },
  pro: {
    tagline: "Thicker film, longer warranty - higher impact and stain resistance.",
    finish: "Sheen / Gloss",
    film: "TPU (thermoplastic polyurethane)",
    selfHeal: "Yes - faster healing, deeper top coat",
    turnaround: "3-5 days (car stays at the studio)",
    coverage: "Full body",
    covers: ["Bonnet", "Roof", "Doors", "Front bumper", "Rear bumper", "Fenders", "Boot", "Pillars"],
    includes: [
      "Paint decontamination + clay bar before application",
      "Machine polish / gloss enhancement where needed",
      "Computer-cut or hand-cut film application",
      "Edge wrapping on accessible panels",
      "48 hr curing inspection",
      "Hydrophobic top-coat finish"
    ],
    benefits: ["Highest impact resistance", "Faster self-healing", "Hydrophobic top coat", "Longest film warranty"],
    notes: [
      "Recommended over Lite for daily highway running and dark-coloured cars."
    ]
  },
  matte: {
    tagline: "Turns any gloss paint into a factory-look matte finish, and protects it at the same time.",
    finish: "Haze / Matte",
    film: "TPU with a matte top coat",
    selfHeal: "Yes - on the film, not on the matte texture",
    turnaround: "4-5 days (car stays at the studio)",
    coverage: "Full body or panel-wise",
    covers: ["Bonnet", "Roof", "Doors", "Front bumper", "Rear bumper", "Fenders", "Boot", "Pillars"],
    includes: [
      "Paint decontamination + clay bar before application",
      "Gloss correction underneath where needed",
      "Computer-cut Haze film application",
      "Edge wrapping on accessible panels",
      "48 hr curing inspection",
      "Matte-safe aftercare kit briefing"
    ],
    benefits: ["Matte look without a repaint", "Reversible - peel it off later", "Stone-chip protection", "Hides reflections and swirls"],
    notes: [
      "Haze (Matte) is priced separately from the gloss price list - get the figure from Head Office.",
      "Matte film cannot be polished. Scuffs are replaced panel-wise, not buffed out.",
      "Only matte-safe shampoo. No wax, no polish, no automatic car wash."
    ]
  },
  colour: {
    tagline: "Change the colour of the car with film instead of paint - and keep the original paint underneath.",
    finish: "Colour change (gloss, satin or matte shades)",
    film: "Pigmented TPU",
    selfHeal: "Yes - on gloss shades",
    turnaround: "5-7 days (car stays at the studio)",
    coverage: "Full body or panel-wise",
    covers: ["Bonnet", "Roof", "Doors", "Front bumper", "Rear bumper", "Fenders", "Boot", "Pillars", "Mirrors"],
    includes: [
      "Shade selection from the current swatch book",
      "Paint decontamination + clay bar",
      "Computer-cut colour film application",
      "Edge wrapping and panel-gap tucking",
      "Door jamb treatment (quoted separately)",
      "48 hr curing inspection"
    ],
    benefits: ["New colour, original paint saved", "Fully reversible", "Protection + looks in one job", "Resale value protected"],
    notes: [
      "Shade availability changes - confirm the exact swatch with Head Office before taking an advance.",
      "A colour change must be updated on the RC. The customer handles the RTO paperwork.",
      "Door jambs, boot shut lines and engine bay are extra if the customer wants full colour coverage."
    ]
  },
  photochromic: {
    tagline: "Film that shifts shade in sunlight and returns when it cools - a special-order product.",
    finish: "Photochromic / colour-flip",
    film: "TPU with photochromic pigment",
    selfHeal: "Confirm with Head Office",
    turnaround: "Made to order - allow 2-4 weeks for the film to arrive",
    coverage: "Panel-wise or full body",
    covers: ["Bonnet", "Roof", "Doors", "Boot", "Mirrors"],
    includes: [
      "Sample / swatch approval before the order is placed",
      "Advance taken against the film order",
      "Paint decontamination + clay bar",
      "Computer-cut film application",
      "48 hr curing inspection"
    ],
    benefits: ["Colour shifts with sunlight", "Nothing else on the road looks like it", "Reversible", "Protects the paint underneath"],
    notes: [
      "NOT a stock item and not listed on the Detailing Devils website. Confirm availability, warranty and price with Head Office before you quote it.",
      "The shade shift depends on UV and temperature. Show the customer a real sample, not a photo.",
      "Film is ordered against a non-refundable advance once the customer approves the swatch."
    ]
  },
  front: {
    tagline: "The panels that take the stone chips - the cheapest way into real paint protection.",
    finish: "Matches the film grade chosen (Gloss or Matte)",
    film: "TPU (thermoplastic polyurethane)",
    selfHeal: "Yes",
    turnaround: "1-2 days",
    coverage: "Front kit",
    covers: ["Front bumper", "Bonnet (full or half)", "Front fenders", "Mirrors", "Headlights"],
    includes: [
      "Decontamination of the panels being covered",
      "Computer-cut film application",
      "Edge wrapping where the panel allows",
      "24-48 hr curing inspection"
    ],
    benefits: ["Covers 90% of stone-chip damage", "A fraction of full-body cost", "Can be extended to full body later", "Invisible when done well"],
    notes: [
      "Price depends on bonnet size and whether it is a half or full bonnet - quote after inspection.",
      "A half-bonnet cut leaves a visible line on some colours. Show the customer before starting."
    ]
  },
  panel: {
    tagline: "Film on whichever single panels the customer wants - boot lip, door edges, handle cups, sills.",
    finish: "Matches the film grade chosen",
    film: "TPU (thermoplastic polyurethane)",
    selfHeal: "Yes",
    turnaround: "A few hours to 1 day",
    coverage: "Per panel",
    covers: ["Door edges", "Door handle cups", "Boot lip", "Sills", "Rear bumper top", "A-pillars", "Mirrors"],
    includes: [
      "Panel decontamination",
      "Pre-cut or hand-cut film application",
      "Edge sealing",
      "Curing check"
    ],
    benefits: ["Protects the exact spots that get damaged", "Cheapest entry point", "Done the same day", "Add more panels any time"],
    notes: [
      "Priced per panel after inspection - a door edge and a full door are not the same job."
    ]
  },
  interior: {
    tagline: "Clear film on the touch points inside the cabin - the screen, the piano black, the scuff plates.",
    finish: "Gloss or matte clear",
    film: "TPU / PET hybrid",
    selfHeal: "Light scratches only",
    turnaround: "3-5 hrs",
    coverage: "Interior touch points",
    covers: ["Infotainment screen", "Instrument cluster", "Piano-black console", "Door scuff plates", "Window switch panel", "Gear surround"],
    includes: [
      "Interior panel clean and degrease",
      "Pre-cut film application on each surface",
      "Bubble-free squeegee and heat set",
      "Handover check"
    ],
    benefits: ["No more swirls on piano black", "Screen stays scratch-free", "Protects resale value", "Invisible once applied"],
    notes: [
      "Screen film can very slightly change touch feel on some units - tell the customer first."
    ]
  },
  lights: {
    tagline: "Film over the headlight and tail-light lenses - stops stone chips and stops them yellowing.",
    finish: "Clear gloss (smoke tint available on request)",
    film: "TPU with UV blockers",
    selfHeal: "Yes",
    turnaround: "2-3 hrs",
    coverage: "Light units",
    covers: ["Headlights", "Tail lights", "Fog lamps", "DRL strip"],
    includes: [
      "Lens restoration first if the lens is already hazy (quoted separately)",
      "Decontamination of the lens",
      "Pre-cut film application",
      "Heat set and edge seal"
    ],
    benefits: ["No stone cracks in the lens", "Stops UV yellowing", "Cheaper than a new headlamp", "Optional smoke tint"],
    notes: [
      "Smoke / tinted lens film can be an RTO issue. Only apply it if the customer accepts that."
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

/* ---------- Other services (keys match OTHER_SERVICES names in data.js) ---------- */
const SERVICE_DETAILS = {

  /* ===== 03 Glass & window film ===== */
  "Window Film – Heat Rejection": {
    tagline: "Sun film that cuts cabin heat and glare without breaking the legal visibility limit.",
    duration: "2-3 hrs", warranty: "Film-brand warranty - confirm at booking",
    includes: ["Glass deep clean inside", "Computer-cut film for each window", "Heat-shrink and squeegee fitting", "Edge sealing", "24 hr no-roll-down briefing"],
    benefits: ["Lower cabin temperature", "Less glare", "UV protection for the interior", "Privacy"],
    notes: ["Indian law requires 70% VLT on the windshield and front windows, 50% on the rear. Do not fit anything darker.", "Film brand and warranty must be confirmed with Head Office before quoting."]
  },
  "Windscreen Armor – Crystal Vision": {
    tagline: "Hydrophobic glass coating - rain flies off above roughly 60 km/h.",
    duration: "1-2 hrs", warranty: "6-9 months",
    includes: ["Glass prep + polish", "Crystal Vision coating on the windshield", "Curing"],
    benefits: ["Clear vision in rain", "Less wiper use", "Easier bug and sap removal"]
  },
  "Windscreen Restoration": {
    tagline: "Removes wiper marks, water spots and light scratches from the glass.",
    duration: "2-4 hrs", warranty: "-",
    includes: ["Glass decontamination", "Cerium oxide polishing", "Water-spot removal"],
    benefits: ["Clearer night vision", "No wiper judder", "Cheaper than new glass"],
    notes: ["Deep scratches that catch a fingernail cannot be polished out - the glass has to be replaced."]
  },

  /* ===== 04 Scratch, dent & paint correction ===== */
  "Skin Restoration System (SRS)": {
    tagline: "Multi-stage paint correction that removes scratches, swirls and oxidation.",
    duration: "1-2 days", warranty: "-",
    includes: ["Paint depth reading", "Compounding", "Polishing", "Finishing / refining", "Sealant"],
    benefits: ["Swirl-free finish", "Gloss restored", "Best done before a coating"]
  },
  "Scratch Removal – Single Panel": {
    tagline: "Machine correction on one panel - for scratches that have not gone through the clear coat.",
    duration: "2-4 hrs", warranty: "-",
    includes: ["Paint thickness reading on the panel", "Fingernail test to grade the scratch depth", "Compounding on the affected area", "Polish and refine the whole panel", "Sealant on the corrected area"],
    benefits: ["Same-day job", "No repaint, original paint kept", "Panel matches the rest of the car"],
    notes: ["QUOTED AFTER INSPECTION ONLY. If a fingernail catches in the scratch it has gone through the clear coat and polishing will not remove it - that becomes a denting and painting job.", "Paint thickness is measured first. Thin or already-repainted panels may not be correctable."]
  },
  "Scratch Removal – Full Body": {
    tagline: "Whole-car correction when there are scratches and swirls on most panels.",
    duration: "1-2 days", warranty: "-",
    includes: ["Paint depth reading on every panel", "Wash + chemical decontamination", "Clay bar treatment", "Compounding stage", "Polishing and refining stage", "Sealant on all panels"],
    benefits: ["Whole car matches again", "Removes years of swirl marks", "Best value before a ceramic coating"],
    notes: ["QUOTED AFTER INSPECTION ONLY. Price depends on how many panels are affected and how deep the damage is.", "Deep scratches through the clear coat still need denting and painting."]
  },
  "Paintless Dent Removal (Per Dent)": {
    tagline: "Dents pushed out from behind the panel - no filler, no repaint, original paint untouched.",
    duration: "1-3 hrs per dent", warranty: "-",
    includes: ["Access check behind the panel", "Rod and glue-pull dent removal", "Panel levelling", "Polish on the worked area"],
    benefits: ["Original paint kept", "Same-day", "Much cheaper than denting and painting", "No colour-match risk"],
    notes: ["QUOTED PER DENT AFTER INSPECTION. Price depends on size, depth, location and whether the back of the panel can be reached.", "Does not work where the paint is cracked, on a sharp crease, or on a panel edge."]
  },
  "Denting & Painting (Per Panel)": {
    tagline: "For damage that correction cannot fix - the panel is repaired, repainted and blended.",
    duration: "2-4 days", warranty: "Confirm at booking",
    includes: ["Panel beating / dent repair", "Putty and primer", "Colour matching against the existing paint", "Spray and bake", "Clear coat", "Polish and blend into the next panel"],
    benefits: ["Fixes damage nothing else can", "Colour matched to the car", "Panel finished to factory level"],
    notes: ["QUOTED AFTER INSPECTION ONLY. Price depends on the panel, the colour and how much blending is needed.", "Repainted panels on a PPF or coated car must be re-protected afterwards - that is a separate charge.", "Confirm with Head Office whether this studio takes body-shop work."]
  },

  /* ===== 05 Wash & exterior detailing ===== */
  "Devils Basic Wash": {
    tagline: "Quick maintenance wash to keep the car clean between detailing jobs.",
    duration: "45-60 min", warranty: "-",
    includes: ["Foam wash", "Wheel + tyre clean", "Interior vacuum", "Glass clean inside + out", "Tyre dressing"],
    benefits: ["In and out the same hour", "Safe two-bucket method", "Coating-safe shampoo"]
  },
  "Devils Cleaning": {
    tagline: "A deeper exterior and interior clean, well beyond a basic wash.",
    duration: "2-3 hrs", warranty: "-",
    includes: ["Foam wash", "Deep wheel-arch clean", "Interior vacuum + dusting", "Dashboard and door-pad clean", "Glass clean inside + out"],
    benefits: ["Inside and outside covered", "Wheel arches actually cleaned", "Good monthly service"]
  },
  "Devils Cleaning + Interior Protection": {
    tagline: "The full clean, plus a protective dressing on every interior surface.",
    duration: "3-4 hrs", warranty: "3-6 months on the interior coat",
    includes: ["Everything in Devils Cleaning", "Fabric / leather protection", "Plastic + vinyl UV dressing", "Odour treatment"],
    benefits: ["Spills bead off the fabric", "Dashboard stops fading", "Cabin smells clean"]
  },
  "Exterior Detailing": {
    tagline: "Paint correction and gloss restoration for the outside of the car.",
    duration: "1-2 days", warranty: "-",
    includes: ["Decontamination + clay bar", "Machine polish / swirl removal", "Glaze + sealant", "Trim restoration", "Tyre and wheel dressing"],
    benefits: ["Showroom gloss", "Swirls removed", "Trim black again"]
  },
  "Engine Bay Detailing": {
    tagline: "Degreased, dressed and photographed engine bay - the part every buyer opens first.",
    duration: "2-3 hrs", warranty: "-",
    includes: ["Sensitive parts masked and sealed", "Degreaser and steam clean", "Detail brush work around the block", "Plastic and hose dressing", "Dry down and heat-off check"],
    benefits: ["Big resale impact", "Leaks become visible", "No more baked-on grime"],
    notes: ["Not done on a hot engine. The car needs to come in cool or wait.", "Confirm with Head Office whether this studio offers it."]
  },
  "Underbody Anti-Rust Coating": {
    tagline: "Sprayed underbody coating against monsoon rust, salt and stone damage.",
    duration: "4-6 hrs", warranty: "Confirm at booking",
    includes: ["Underbody pressure wash", "Full dry-out", "Masking of exhaust and moving parts", "Anti-rust compound spray", "Wheel-arch coating", "Curing"],
    benefits: ["Monsoon protection", "Quieter cabin", "Slows chassis rust", "Important for coastal running"],
    notes: ["Confirm the product, warranty and price with Head Office before quoting."]
  },

  /* ===== 06 Interior care ===== */
  "Interior Detailing": {
    tagline: "Deep clean and restoration of the cabin, seats and roof liner.",
    duration: "1 day", warranty: "-",
    includes: ["Steam cleaning", "Seat + carpet shampoo", "Roof liner clean", "AC vent cleaning", "Leather / fabric conditioning"],
    benefits: ["Stains lifted", "Cabin smells new", "Hygienic for family cars"]
  },
  "Leather Conditioning": {
    tagline: "Cleans and feeds leather seats so they don't dry out and crack.",
    duration: "2-3 hrs", warranty: "-",
    includes: ["pH-balanced leather clean", "Conditioning cream", "UV protectant"],
    benefits: ["Soft, supple leather", "Cracking prevented", "Factory finish, not greasy"]
  },
  "Fabric & Leather Coating": {
    tagline: "A liquid coat on seats and carpets so spills bead up instead of soaking in.",
    duration: "3-4 hrs", warranty: "6-12 months",
    includes: ["Deep clean of every surface being coated", "Full dry-out", "Fabric coating on seats, carpets and mats", "Leather coating where fitted", "Curing"],
    benefits: ["Spills wipe off", "Stains stop setting in", "Great for kids and pets", "Easier future cleaning"],
    notes: ["Only works on a properly cleaned surface - interior detailing first if the cabin is dirty.", "Confirm the product and warranty with Head Office."]
  },
  "Roof Liner Restoration": {
    tagline: "For a sagging, stained or smoke-yellowed headliner.",
    duration: "1-2 days", warranty: "Confirm at booking",
    includes: ["Headliner inspection", "Dry extraction or re-glue depending on condition", "Stain treatment", "Edge and pillar trim refit"],
    benefits: ["No more sagging fabric", "Smoke stains gone", "Much cheaper than a replacement liner"],
    notes: ["A badly delaminated liner may need replacement, not restoration - inspect before quoting.", "Confirm with Head Office whether this studio takes this work."]
  },
  "Odour Removal & Anti-Bacterial Treatment": {
    tagline: "Kills what is causing the smell instead of spraying perfume over it.",
    duration: "3-5 hrs", warranty: "-",
    includes: ["Source hunt - mats, AC, boot, under-seat", "Deep clean of the source", "AC evaporator and duct treatment", "Ozone or fogging treatment", "Cabin filter replacement (part charged separately)"],
    benefits: ["Smoke and damp smells gone", "AC smells clean", "Kills bacteria and mould", "Cabin safe for kids"],
    notes: ["The car must be ventilated and stay unused for a few hours after an ozone treatment.", "Confirm the method and price with Head Office."]
  },

  /* ===== 07 Armor & restoration ===== */
  "Head Light + Tail Light Restoration": {
    tagline: "Clears yellowed and hazy headlight and tail-light lenses.",
    duration: "2-3 hrs", warranty: "6-12 months",
    includes: ["Wet sanding of the lens", "Compounding + polishing", "UV protective coat"],
    benefits: ["Brighter beam at night", "Car looks years newer", "Avoids a new headlamp"]
  },
  "Head Light Armor": {
    tagline: "Protective film or coating that stops the lens yellowing again.",
    duration: "1-2 hrs", warranty: "1 year",
    includes: ["Lens restoration if needed", "Protective film or coating", "Curing"],
    benefits: ["Keeps the lens clear", "UV blocked", "Stone-chip resistance"]
  },
  "Wheel Armor": {
    tagline: "Ceramic coating on the alloys - brake dust rinses off instead of baking on.",
    duration: "3-4 hrs", warranty: "6-9 months",
    includes: ["Wheel-off deep clean where possible", "Iron / brake-dust removal", "Ceramic coating on the alloy faces"],
    benefits: ["Brake dust rinses off", "Heat resistant", "Alloys stay bright"]
  },
  "Tyre Armor": {
    tagline: "Long-life dressing that keeps the sidewalls black instead of grey.",
    duration: "1 hr", warranty: "3-6 months",
    includes: ["Tyre deep clean", "Dressing / coating application", "Curing"],
    benefits: ["Deep black sidewalls", "No sling onto the paint", "Lasts through several washes"]
  },
  "Alloy Wheel Restoration": {
    tagline: "For kerbed, scratched or corroded alloys - repaired and refinished.",
    duration: "2-3 days", warranty: "Confirm at booking",
    includes: ["Wheels off and tyres removed where needed", "Kerb damage filled and sanded", "Primer", "Colour coat matched to the original", "Clear coat", "Balancing and refit"],
    benefits: ["Kerb rash gone", "Cheaper than new alloys", "Any colour or finish", "Resale value back"],
    notes: ["QUOTED PER WHEEL AFTER INSPECTION. Cracked or bent rims are a safety issue and are not restored here.", "Confirm with Head Office whether this studio takes alloy work."]
  },
  "Plastic & Trim Restoration": {
    tagline: "Brings faded grey bumper trim, cladding and mirror caps back to black.",
    duration: "2-3 hrs", warranty: "6-12 months",
    includes: ["Trim deep clean and degrease", "Heat or chemical restoration of the plastic", "Trim coating application", "Curing"],
    benefits: ["Grey plastic black again", "Lasts far longer than a dressing", "Big visual difference on older cars"],
    notes: ["Badly chalked or cracked trim may only partly recover - set expectations before starting."]
  },

  /* ===== 08 Bike & motorcycle ===== */
  "Bike Detailing – Full": {
    tagline: "Full strip-down clean and polish for a motorcycle - bodywork, engine, chain and wheels.",
    duration: "4-6 hrs", warranty: "-",
    includes: ["Panel-safe foam wash", "Chain degrease, clean and re-lube", "Engine and frame detail-brush clean", "Wheel and spoke clean", "Bodywork polish", "Plastic and vinyl dressing", "Seat clean and condition"],
    benefits: ["Every hidden corner cleaned", "Chain running smooth", "Paint gloss restored"],
    notes: ["PRICED BY BIKE SIZE AND BODYWORK after inspection - a commuter and a full-fairing superbike are not the same job.", "Bike work is not listed on the Detailing Devils website. Confirm with Head Office before quoting."]
  },
  "Bike Ceramic Coating": {
    tagline: "9H ceramic on the tank, fairings and painted panels - gloss and easy cleaning.",
    duration: "1-2 days", warranty: "Confirm at booking",
    includes: ["Full wash and decontamination", "Clay bar on painted panels", "Machine or hand polish", "Ceramic coating on tank and bodywork", "Coating on alloys where accessible", "Curing"],
    benefits: ["Deep gloss", "Fuel spills wipe off the tank", "Easy wash", "UV protection"],
    notes: ["Available in gloss and matte versions - matte bikes must use the matte coating.", "PRICED AFTER INSPECTION. Confirm with Head Office."]
  },
  "Bike Graphene Coating": {
    tagline: "Graphene over the bodywork - harder, slicker and longer lasting than ceramic.",
    duration: "2 days", warranty: "Confirm at booking",
    includes: ["Full wash and decontamination", "Clay bar on painted panels", "Paint correction stage", "Graphene coating on tank and bodywork", "Graphene top coat", "Curing"],
    benefits: ["Highest gloss and slickness", "Anti water-spotting", "Runs cooler in the sun", "Longest bike coating warranty"],
    notes: ["PRICED AFTER INSPECTION. Confirm with Head Office."]
  },
  "Bike PPF – Tank & Fairing": {
    tagline: "Film on the panels that get scratched - the tank, the knee grips and the front fairing.",
    duration: "1 day", warranty: "Same as the film grade chosen",
    includes: ["Panel decontamination", "Computer-cut or hand-cut film", "Tank, tank sides and knee-grip zone", "Front fairing and fender", "Edge sealing and curing"],
    benefits: ["No more zip and buckle scratches on the tank", "Stone-chip protection on the fairing", "Original paint kept", "Removable"],
    notes: ["PRICED AFTER INSPECTION - fairing shape decides how much film is used.", "Confirm with Head Office."]
  },
  "Bike PPF – Full Body": {
    tagline: "Every painted panel on the bike filmed - the full protection job.",
    duration: "2-3 days", warranty: "Same as the film grade chosen",
    includes: ["Partial strip-down of panels where needed", "Full decontamination", "Computer-cut film on every painted panel", "Tank, fairings, fenders, tail and side panels", "Edge wrapping and tucking", "Reassembly and curing inspection"],
    benefits: ["Complete paint protection", "Self-healing film", "Resale value protected", "Fully reversible"],
    notes: ["PRICED AFTER INSPECTION - panel count and strip-down time decide the price.", "Confirm with Head Office."]
  },
  "Bike Premium Wash": {
    tagline: "A proper hand wash for a bike - not a pressure-gun blast at the local stand.",
    duration: "45-60 min", warranty: "-",
    includes: ["pH-neutral foam wash", "Chain and sprocket rinse (no direct jet)", "Wheel and spoke clean", "Panel-safe dry with microfibre", "Chain lube top-up", "Tyre and plastic dressing"],
    benefits: ["No swirl marks on the tank", "Safe around electricals", "Chain stays lubricated", "In and out in an hour"],
    notes: ["This is the wash used for the free-wash cards issued with a bike quotation.", "Confirm with Head Office."]
  },
  "Bike Head Light & Visor PPF": {
    tagline: "Film on the headlamp and the windscreen visor - the two parts stones always find.",
    duration: "1-2 hrs", warranty: "3-5 Years",
    includes: ["Lens and visor decontamination", "Pre-cut film application", "Heat set around the curve", "Edge seal", "Handover check"],
    benefits: ["No stone cracks in the lamp", "Visor stays clear", "Stops UV yellowing", "Cheap compared to a new lamp"],
    notes: ["A deeply scratched visor should be replaced, not filmed. Inspect first.", "Confirm with Head Office."]
  },
  "Bike PPF – Matte (Haze)": {
    tagline: "Turns a gloss bike into a factory-look matte finish, and protects the paint while it does it.",
    duration: "1-2 days", warranty: "5 Year Warranty",
    includes: ["Panel decontamination and degrease", "Gloss correction underneath where needed",
               "Computer-cut Haze film on tank, fairings and fenders", "Knee-grip and tank-side coverage",
               "Edge wrapping and tucking", "Curing inspection", "Matte-safe aftercare briefing"],
    benefits: ["Matte look without a repaint", "5 year film warranty", "Stone-chip protection", "Fully reversible - peel it off later"],
    notes: ["Matte film cannot be polished. Scuffs are replaced panel-wise, not buffed out.",
            "Only matte-safe shampoo. No wax, no polish, no automatic wash.",
            "PRICED AFTER INSPECTION - panel count and fairing shape decide the price. Confirm with Head Office."]
  },
  "Bike Scratch Removal & Paint Correction": {
    tagline: "Machine correction on bike bodywork - for scratches still inside the clear coat.",
    duration: "3-5 hrs", warranty: "-",
    includes: ["Paint thickness reading where possible", "Fingernail test to grade the scratch", "Compounding on affected panels", "Polish and refine", "Sealant on the corrected panels"],
    benefits: ["No repaint needed", "Original paint kept", "Same-day on most bikes"],
    notes: ["QUOTED AFTER INSPECTION ONLY. If a fingernail catches in the scratch, polishing will not remove it - the panel needs repainting.", "Bike panels have thin paint and sharp curves. Some areas can only be done by hand.", "Confirm with Head Office."]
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
