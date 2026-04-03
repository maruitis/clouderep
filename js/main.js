// ═══════════════════════════════════════════════════
//  RecycleHelper — Master Database
//  Every item has: exactly 4 materials, exactly 3 tips
// ═══════════════════════════════════════════════════
const DB = {
  items: [
    { id:1,  name:"plastic bottle",  image:"images/bottle.png",   keywords:["bottle","pet","plastic bottle","water bottle","soda bottle","juice bottle"] },
    { id:2,  name:"glass bottle",    image:"images/glass.png",    keywords:["glass bottle","wine bottle","beer bottle","jar","glass jar"] },
    { id:3,  name:"cardboard box",   image:"images/cardboard.png",keywords:["cardboard","box","carton","packaging","moving box"] },
    { id:4,  name:"newspaper",       image:"images/newspaper.png",keywords:["newspaper","paper","magazine","journal","leaflet"] },
    { id:5,  name:"aluminum can",    image:"images/can.png",      keywords:["can","tin","aluminium","aluminum","soda can","beer can","energy drink"] },
    { id:6,  name:"smartphone",      image:"images/phone.png",    keywords:["phone","smartphone","mobile","iphone","android","cell phone","tablet"] },
    { id:7,  name:"laptop",          image:"images/laptop.png",   keywords:["laptop","computer","notebook","macbook","pc","chromebook"] },
    { id:8,  name:"t-shirt",         image:"images/tshirt.png",   keywords:["shirt","tshirt","t-shirt","clothing","clothes","fabric","textile","hoodie","jacket"] },
    { id:9,  name:"light bulb",      image:"images/bulb.png",     keywords:["bulb","light bulb","lightbulb","lamp","led","cfl","fluorescent"] },
    { id:10, name:"battery",         image:"images/battery.png",  keywords:["battery","batteries","aa","aaa","cell","lithium","rechargeable"] },
    { id:11, name:"tin can",         image:"images/tincan.png",   keywords:["tin can","food can","canned food","soup can","tin","steel can","food tin"] },
    { id:12, name:"plastic bag",     image:"images/plasticbag.png",keywords:["plastic bag","bag","grocery bag","shopping bag","carrier bag","poly bag"] },
    { id:13, name:"pizza box",       image:"images/pizzabox.png", keywords:["pizza box","pizza","takeaway box","food box","takeout"] },
    { id:14, name:"book",            image:"images/newspaper.png",keywords:["book","textbook","novel","paperback","hardcover","comic","magazine book"] },
    { id:15, name:"wine bottle",     image:"images/glass.png",    keywords:["wine","wine bottle","wine glass","spirits bottle","whiskey bottle"] },
  ],

  // ── DETAIL QUESTIONS (per item) ──
  details: {
    1:  [{ id:"cap",    question:"Does it have a cap?",          options:[{label:"With cap ✓",val:"cap_yes"},{label:"No cap ✗",val:"cap_no"}] },
         { id:"label",  question:"Does it have a label?",        options:[{label:"Has label",val:"label_yes"},{label:"No label",val:"label_no"}] }],
    2:  [{ id:"color",  question:"What colour is the glass?",    options:[{label:"Clear",val:"clear"},{label:"Green",val:"green"},{label:"Brown",val:"brown"}] }],
    3:  [{ id:"clean",  question:"Is the cardboard clean?",      options:[{label:"Clean & dry",val:"clean"},{label:"Greasy / wet",val:"dirty"}] }],
    4:  [{ id:"wet",    question:"Is the paper dry?",            options:[{label:"Dry",val:"dry"},{label:"Wet / soiled",val:"wet"}] }],
    5:  [{ id:"rinsed", question:"Has it been rinsed?",          options:[{label:"Rinsed",val:"yes"},{label:"Not rinsed",val:"no"}] }],
    6:  [{ id:"screen", question:"Screen condition?",            options:[{label:"Intact",val:"intact"},{label:"Cracked",val:"cracked"}] },
         { id:"data",   question:"Data wiped?",                  options:[{label:"Data wiped",val:"yes"},{label:"Not yet",val:"no"}] }],
    7:  [{ id:"data",   question:"Data wiped?",                  options:[{label:"Yes",val:"yes"},{label:"Not yet",val:"no"}] }],
    8:  [{ id:"cond",   question:"Clothing condition?",          options:[{label:"Wearable",val:"good"},{label:"Torn / worn out",val:"worn"}] }],
    9:  [{ id:"type",   question:"Bulb type?",                   options:[{label:"LED",val:"led"},{label:"CFL (energy-saving)",val:"cfl"},{label:"Incandescent",val:"inc"}] }],
    10: [{ id:"type",   question:"Battery type?",                options:[{label:"Alkaline AA/AAA",val:"alkaline"},{label:"Lithium / Li-ion",val:"lithium"},{label:"Button cell",val:"button"}] }],
    11: [{ id:"rinsed", question:"Has it been rinsed?",          options:[{label:"Rinsed clean",val:"yes"},{label:"Still has food",val:"no"}] }],
    12: [{ id:"type",   question:"Bag thickness?",               options:[{label:"Thin single-use",val:"thin"},{label:"Thick reusable",val:"thick"}] }],
    13: [{ id:"grease", question:"How greasy is it?",            options:[{label:"Clean top / slight grease",val:"partial"},{label:"Very greasy",val:"full"}] }],
    14: [{ id:"cover",  question:"Type of cover?",               options:[{label:"Paperback",val:"soft"},{label:"Hardcover",val:"hard"}] }],
    15: [{ id:"color",  question:"What colour is the glass?",    options:[{label:"Clear",val:"clear"},{label:"Green",val:"green"},{label:"Dark brown",val:"brown"}] }],
  },

  // ── MATERIALS — EXACTLY 4 PER ITEM ──
  materials: {
    1: [
      { id:"m1",  code:"01", sym:"PET",   full:"Polyethylene Terephthalate", col:"#3d9e68", use:"Water, soda, juice bottles",          props:"Clear, strong, lightweight" },
      { id:"m2",  code:"02", sym:"HDPE",  full:"High-Density Polyethylene",  col:"#3a9ec4", use:"Milk jugs, detergent bottles",         props:"Opaque or coloured, rigid" },
      { id:"m3",  code:"03", sym:"PVC",   full:"Polyvinyl Chloride",         col:"#e07b39", use:"Specialised bottles (oils, chemicals)",props:"Flexible, clear" },
      { id:"m4",  code:"04", sym:"LDPE",  full:"Low-Density Polyethylene",   col:"#9c6ed6", use:"Squeezable bottles, some caps",        props:"Flexible, soft plastic" },
    ],
    2: [
      { id:"m5",  code:"GL", sym:"CLEAR", full:"Clear / Flint Glass",        col:"#7ab8d0", use:"Water, spirit, sauce bottles",         props:"100% recyclable infinitely" },
      { id:"m6",  code:"GL", sym:"GREEN", full:"Green / Olive Glass",        col:"#4a9060", use:"Wine, beer, liqueur bottles",           props:"Tinted to protect contents" },
      { id:"m7",  code:"GL", sym:"BROWN", full:"Brown / Amber Glass",        col:"#a07030", use:"Beer, medicine bottles",               props:"Blocks UV light" },
      { id:"m8",  code:"GL", sym:"MIXED", full:"Mixed Colour Glass",         col:"#8080a0", use:"Any mixed glass packaging",            props:"Recycled into aggregate" },
    ],
    3: [
      { id:"m9",  code:"20", sym:"PAP",   full:"Corrugated Cardboard",       col:"#c8923a", use:"Shipping boxes, packaging",            props:"Layered, strong, lightweight" },
      { id:"m10", code:"21", sym:"PAP",   full:"Mixed Paperboard",           col:"#b07830", use:"Cereal boxes, paper bags",             props:"Thin flat cardboard" },
      { id:"m11", code:"22", sym:"PAP",   full:"Plain Paper",                col:"#d0aa60", use:"Newspaper, copy paper inside",         props:"Single-layer fibre" },
      { id:"m12", code:"81", sym:"C+PAP", full:"Paper + Cardboard Composite",col:"#a09060", use:"Laminated boxes, juice cartons",       props:"Mixed layers — check locally" },
    ],
    4: [
      { id:"m13", code:"22", sym:"NEWS",  full:"Newsprint Paper",            col:"#b8a060", use:"Newspapers, flyers",                   props:"Low-grade paper, high recyclability" },
      { id:"m14", code:"22", sym:"MAG",   full:"Coated / Glossy Paper",      col:"#c09858", use:"Magazines, brochures",                 props:"Clay-coated surface" },
      { id:"m15", code:"22", sym:"BOOK",  full:"Offset / Book Paper",        col:"#d0b870", use:"Novels, textbooks",                    props:"Medium-weight uncoated" },
      { id:"m16", code:"81", sym:"COMP",  full:"Composite Paper Board",      col:"#a09060", use:"Juice / milk cartons",                 props:"Paper + plastic + foil layers" },
    ],
    5: [
      { id:"m17", code:"ALU",sym:"ALU",   full:"Aluminium Alloy",            col:"#7090b0", use:"Beverage cans",                        props:"Infinitely recyclable, lightweight" },
      { id:"m18", code:"FE", sym:"TIN",   full:"Tinplate Steel",             col:"#8090a0", use:"Food tins, aerosols",                  props:"Magnetic — easy to sort" },
      { id:"m19", code:"ALU",sym:"FOIL",  full:"Aluminium Foil",             col:"#90a0b8", use:"Lids, foil trays",                     props:"Recyclable if clean" },
      { id:"m20", code:"FE", sym:"BIMETAL",full:"Bimetal Can",               col:"#7080a8", use:"Some food cans (steel body, ali lid)", props:"Sort with steel" },
    ],
    6: [
      { id:"m21", code:"E",  sym:"PCB",   full:"Printed Circuit Board",      col:"#4a7a40", use:"Smartphone motherboards",              props:"Contains gold, silver, copper" },
      { id:"m22", code:"E",  sym:"LI-ION",full:"Lithium-Ion Battery",        col:"#c84a40", use:"Rechargeable devices",                 props:"Hazardous — e-waste only" },
      { id:"m23", code:"E",  sym:"GLASS", full:"Gorilla / Screen Glass",     col:"#7ab8d0", use:"Screens and displays",                 props:"Specialty glass — e-waste" },
      { id:"m24", code:"E",  sym:"ALU",   full:"Aluminium Chassis",          col:"#8090b0", use:"Phone body / frame",                   props:"High-value aluminium alloy" },
    ],
    7: [
      { id:"m25", code:"E",  sym:"PCB",   full:"Electronic Components",      col:"#4a7a40", use:"Laptops, motherboards",                props:"Valuable metals recoverable" },
      { id:"m26", code:"E",  sym:"LI-ION",full:"Li-Ion Battery Pack",        col:"#c84a40", use:"Laptop batteries",                    props:"Must go to e-waste collection" },
      { id:"m27", code:"E",  sym:"LCD",   full:"LCD / LED Screen Panel",     col:"#6080a0", use:"Laptop displays",                     props:"Contains mercury (CCFL) or LEDs" },
      { id:"m28", code:"E",  sym:"ALU",   full:"Aluminium / Magnesium Body", col:"#8090b0", use:"Laptop chassis and lids",             props:"High-grade structural alloy" },
    ],
    8: [
      { id:"m29", code:"TX", sym:"COT",   full:"Cotton",                     col:"#f0c060", use:"T-shirts, jeans, everyday wear",       props:"Natural fibre, biodegradable" },
      { id:"m30", code:"TX", sym:"PES",   full:"Polyester",                  col:"#6090c0", use:"Sportswear, synthetic fabrics",        props:"Derived from PET plastic" },
      { id:"m31", code:"TX", sym:"BLEND", full:"Cotton/Polyester Blend",     col:"#90a870", use:"Most mainstream clothing",            props:"50/50 mix — recyclable at textile banks" },
      { id:"m32", code:"TX", sym:"WOOL",  full:"Wool / Natural Fibre",       col:"#c09058", use:"Jumpers, coats",                      props:"Naturally insulating, long-lasting" },
    ],
    9: [
      { id:"m33", code:"E",  sym:"LED",   full:"LED Chip Array",             col:"#f0d040", use:"Modern energy-saving bulbs",           props:"No mercury, long-lasting" },
      { id:"m34", code:"E",  sym:"CFL",   full:"CFL Fluorescent Tube",       col:"#a0d0a0", use:"Compact fluorescent bulbs",           props:"Contains mercury — hazardous waste" },
      { id:"m35", code:"GL", sym:"GLASS", full:"Borosilicate Glass Bulb",    col:"#a0c8d8", use:"Incandescent and CFL shells",         props:"Heat-resistant glass" },
      { id:"m36", code:"E",  sym:"CIRCUIT",full:"Electronic Driver Circuit", col:"#7a9a40", use:"LED and CFL control circuitry",       props:"Small PCB — e-waste stream" },
    ],
    10: [
      { id:"m37", code:"E",  sym:"ALK",   full:"Alkaline Cells",             col:"#c0a030", use:"AA, AAA, C, D batteries",             props:"Contains zinc & manganese oxide" },
      { id:"m38", code:"E",  sym:"LI",    full:"Lithium Primary",            col:"#c84a40", use:"CR2032 coin cells, camera batteries",  props:"High energy density" },
      { id:"m39", code:"E",  sym:"NiMH",  full:"Nickel Metal Hydride",       col:"#4a8a60", use:"Rechargeable AA/AAA",                 props:"Lower toxicity than NiCd" },
      { id:"m40", code:"E",  sym:"LI-ION",full:"Lithium-Ion Pack",           col:"#d04030", use:"Laptops, phones, power tools",        props:"Fire risk if damaged — handle with care" },
    ],
    11: [
      { id:"m41", code:"FE", sym:"STEEL", full:"Tinplate Steel",             col:"#8090a0", use:"Food cans, soup tins",                 props:"Magnetic — efficient to sort" },
      { id:"m42", code:"ALU",sym:"ALU",   full:"Aluminium Tin",              col:"#7090b0", use:"Some premium food tins",              props:"Lighter, non-magnetic" },
      { id:"m43", code:"E",  sym:"BIMETAL",full:"Bimetal Lid",               col:"#7080a8", use:"Can lids",                           props:"Separate lid or recycle together" },
      { id:"m44", code:"FE", sym:"AEROSOL",full:"Steel Aerosol Can",         col:"#90a0a8", use:"Spray cans (paint, deodorant)",       props:"Must be completely empty before recycling" },
    ],
    12: [
      { id:"m45", code:"04", sym:"LDPE",  full:"Low-Density Polyethylene",   col:"#9c6ed6", use:"Thin grocery bags, bread bags",       props:"Soft film — bag drop-off only" },
      { id:"m46", code:"05", sym:"PP",    full:"Polypropylene Film",         col:"#6a70c0", use:"Some reusable bags, woven sacks",     props:"Stiffer than LDPE" },
      { id:"m47", code:"02", sym:"HDPE",  full:"HDPE Bag",                   col:"#3a9ec4", use:"Thick reusable carrier bags",         props:"More rigid, widely recycled" },
      { id:"m48", code:"07", sym:"OTHER", full:"Bioplastic / Compostable",   col:"#a0b060", use:"'Green' bags labelled compostable",   props:"Do NOT put in plastic recycling" },
    ],
    13: [
      { id:"m49", code:"20", sym:"PAP",   full:"Corrugated Cardboard",       col:"#c8923a", use:"Pizza boxes, delivery packaging",     props:"Only recyclable if not soaked in grease" },
      { id:"m50", code:"81", sym:"FOIL",  full:"Metalised Film Lining",      col:"#a09060", use:"Some premium pizza boxes",           props:"Not recyclable — separate from cardboard" },
      { id:"m51", code:"22", sym:"PAPER", full:"Paper Inner Layer",          col:"#d0b870", use:"Box insert sheets",                  props:"Recyclable if clean" },
      { id:"m52", code:"20", sym:"CORR",  full:"Double-Wall Cardboard",      col:"#b07830", use:"Heavy-duty pizza boxes",             props:"Strong layered fibre" },
    ],
    14: [
      { id:"m53", code:"22", sym:"PAP",   full:"Offset Book Paper",          col:"#d0b870", use:"Interior book pages",                props:"High-quality recyclable fibre" },
      { id:"m54", code:"20", sym:"COVER", full:"Cardboard Cover",            col:"#c8923a", use:"Hardcovers, thick covers",           props:"Recyclable once spine removed" },
      { id:"m55", code:"81", sym:"GLUE",  full:"PVA Binding Glue",          col:"#a09060", use:"Book spines and bindings",           props:"Water-soluble — doesn't affect recycling" },
      { id:"m56", code:"07", sym:"LAMIN", full:"Laminated Cover Film",       col:"#9070a0", use:"Glossy book covers",                props:"Remove laminate before recycling if possible" },
    ],
    15: [
      { id:"m57", code:"GL", sym:"CLEAR", full:"Clear / Flint Glass",        col:"#7ab8d0", use:"White wine, water, spirits",         props:"Fully recyclable — sort by colour" },
      { id:"m58", code:"GL", sym:"GREEN", full:"Green Glass",                col:"#4a9060", use:"Red wine, champagne, beer",          props:"Tinted to protect contents" },
      { id:"m59", code:"GL", sym:"AMBER", full:"Amber / Brown Glass",        col:"#a07030", use:"Beer, whiskey, rum bottles",         props:"Blocks UV light" },
      { id:"m60", code:"GL", sym:"FROSTED",full:"Frosted / Etched Glass",    col:"#9ab0b8", use:"Luxury spirits bottles",            props:"Same recycling stream as clear glass" },
    ],
  },

  // ── RECYCLING TIPS — EXACTLY 3 PER ITEM (shown on item.html) ──
  tips: {
    1: [
      "Remove and replace the cap — it can be recycled separately in the plastics bin.",
      "Crush the bottle flat to save space and make transport more efficient.",
      "Rinse out any liquid residue, then remove the label before placing in the bin.",
    ],
    2: [
      "Sort by colour: clear, green, and brown glass must go in separate streams.",
      "Remove metal caps and corks — they belong in the metals bin, not glass.",
      "Broken glass: wrap in newspaper and label it before placing in the glass bin.",
    ],
    3: [
      "Break all boxes completely flat — this doubles the amount that fits in the bin.",
      "Remove plastic tape, staples, and polystyrene inserts before recycling.",
      "Greasy or food-soiled cardboard cannot be recycled — compost it instead.",
    ],
    4: [
      "Keep paper dry at all times — wet paper loses much of its recycling value.",
      "Remove plastic windows from envelopes before placing in the paper bin.",
      "Thermal receipts (shiny, heat-printed) cannot be recycled — put them in general waste.",
    ],
    5: [
      "Rinse cans thoroughly — food or drink residue can contaminate a whole batch.",
      "Crush cans to save space in the bin and reduce collection vehicle trips.",
      "Aluminium is infinitely recyclable: recycling one can saves energy for 3 hours of TV.",
    ],
    6: [
      "Back up all your data and perform a full factory reset before recycling.",
      "Remove the SIM card and any memory cards — they are not part of the e-waste stream.",
      "Take to a certified e-waste centre: smartphones contain gold, silver, and rare earth metals.",
    ],
    7: [
      "Wipe all personal data and restore to factory settings before recycling.",
      "Remove and separately recycle the battery — it must go to a hazardous/e-waste point.",
      "Check if the manufacturer has a take-back programme — many offer free recycling.",
    ],
    8: [
      "Donate wearable clothes before recycling — charities accept all clean, intact items.",
      "Textile banks accept all fabric conditions, including torn or worn-out garments.",
      "Cut fully worn-out clothes into cleaning rags — this extends their useful life.",
    ],
    9: [
      "CFL bulbs contain mercury and must go to hazardous waste — never in the general bin.",
      "Many hardware and DIY stores have dedicated lamp return boxes for all bulb types.",
      "LED bulbs are generally safe for standard e-waste collection points.",
    ],
    10: [
      "Never throw batteries in general waste — they contain toxic heavy metals.",
      "Most supermarkets have a small battery drop-off box near the entrance.",
      "Store dead batteries in a sealed bag until you can reach a collection point.",
    ],
    11: [
      "Rinse all food residue out of tins — contamination can spoil an entire recycling batch.",
      "Steel cans are magnetic: the sorting facility will automatically separate them.",
      "Lids can stay inside the can — crimp them inside so they don't fall out.",
    ],
    12: [
      "Never put loose plastic bags in kerbside recycling bins — they jam sorting machinery.",
      "Return to supermarket bag-drop points: most large stores have a dedicated collection bin.",
      "Reuse bags as many times as possible before recycling — the carbon saving is significant.",
    ],
    13: [
      "Tear off and recycle the clean top lid; the greasy bottom goes in general waste or compost.",
      "Flatten the box completely before placing in the cardboard recycling bin.",
      "Remove any leftover food, cheese, or foil insert before recycling the cardboard.",
    ],
    14: [
      "Donate readable books to charity shops, libraries, or community book shelves first.",
      "Paperback books are fully recyclable; hardcovers may need the spine or cover removed.",
      "Never put books in glass or plastics recycling — paper and cardboard bin only.",
    ],
    15: [
      "Sort bottles by glass colour — mixing colours reduces the quality of recycled glass.",
      "Remove corks (compostable) and metal capsules (metals bin) before recycling.",
      "Rinse bottles to remove any residual wine — it is not necessary to dry them fully.",
    ],
  },

  // ── DIY IDEAS — EXACTLY 3 PER ITEM (shown on recycle.html) ──
  diy: {
    1: [
      { name:"Mini Plant Pot",   steps:["Cut the bottle in half","Add drainage holes to the bottom","Fill with potting soil","Plant seeds or a small seedling","Water gently and place on a sunny sill"] },
      { name:"Pencil Holder",    steps:["Cut off the top third of the bottle","Sand or tape the cut edge smooth","Wrap the outside in washi tape or twine","Let dry completely","Fill with pens, pencils, or scissors"] },
      { name:"Bird Feeder",      steps:["Cut two large oval holes on opposite sides","Push a wooden dowel through as a perch","Fill the bottom section with birdseed","Tie string through the cap hole","Hang from a tree branch outdoors"] },
    ],
    2: [
      { name:"Flower Vase",      steps:["Clean bottle thoroughly inside and out","Soak to remove the label","Optionally spray-paint the outside","Fill two-thirds with water","Arrange fresh or dried flowers inside"] },
      { name:"Oil Diffuser",     steps:["Fill bottle with carrier oil (almond or coconut)","Add 20 drops of your favourite essential oil","Insert 4–6 bamboo reed sticks","Flip sticks every few days","Enjoy the gentle fragrance"] },
      { name:"Hanging Lantern",  steps:["Insert a battery-powered LED fairy light","Wrap the wire around your hand inside the bottle","Seal the top with a cork or stopper","Tie twine or wire around the neck","Hang on a balcony or porch"] },
    ],
    3: [
      { name:"Desk Organiser",   steps:["Cut two or three tubes from a long box","Make them different heights for variety","Glue them tightly together","Cover with kraft paper or fabric","Fill compartments with stationery"] },
      { name:"Seed Starter Tray",steps:["Cut the box into small equal sections","Poke a drainage hole in each section","Fill each cell with damp seed compost","Sow one seed per cell","Water and cover with cling film until sprouted"] },
      { name:"Gift Box",         steps:["Remove any flaps and clean the box","Cut decorative patterns or windows","Wrap the outside in gift wrap or brown paper","Tie with ribbon","Write your message on a label and attach"] },
    ],
    4: [
      { name:"Papier-Mâché Bowl",steps:["Tear newspaper into thin strips","Mix flour and water into a thick paste","Coat a bowl mould with cling film","Apply 5 layers of newspaper strips","Let dry 24 hours, remove mould, and paint"] },
      { name:"Gift Wrapping",    steps:["Choose pages with interesting typography","Place the gift face-down in the centre","Fold the sides neatly and sharply","Secure with natural twine","Tuck in a sprig of rosemary or a dried flower"] },
      { name:"Paper Fire Logs",  steps:["Roll 10–15 sheets tightly around a cardboard tube","Secure the roll with wire or natural string","Let dry completely in a warm place","Use as a slow-burning fire starter","Only burn in outdoor or well-ventilated areas"] },
    ],
    5: [
      { name:"Punched Tin Lantern",steps:["Fill the can with water and freeze solid","Use a nail and hammer to punch a star pattern","Thaw completely and dry thoroughly","Drop in a tea-light candle","Light up for a beautiful effect"] },
      { name:"Mini Herb Planter", steps:["Remove the top lid cleanly","Punch 3 drainage holes in the base","Fill with pebbles then potting compost","Plant a small herb like basil or mint","Water regularly and keep on a sunny windowsill"] },
      { name:"Desk Pencil Cup",   steps:["Clean and dry the can","Wrap the outside in leather, fabric, or paint it","Seal the wrap with PVA or craft glue","Let dry overnight","Fill with pens, scissors, or brushes"] },
    ],
    6: [
      { name:"Donate to a school",steps:["Factory reset the phone completely","Charge it to 50%","Remove the SIM card and accessories","Find a local school or community programme","Drop it off — many children benefit from access to tech"] },
      { name:"Security Camera",   steps:["Install Alfred or similar free app","Connect to your home Wi-Fi","Mount in a corner using a phone holder","Check the live feed from your main device","Repurpose old phone as a free home monitor"] },
      { name:"Dedicated Media Remote",steps:["Install a universal remote app","Pair with your smart TV or projector","Place the old phone by the sofa","Never worry about losing the TV remote again","Charge it and leave it plugged in permanently"] },
    ],
    7: [
      { name:"Home Media Server",  steps:["Install lightweight Linux (Ubuntu or Lubuntu)","Set up Plex or Jellyfin media server","Connect to your router via ethernet","Add your film and music library","Stream to any device in your home"] },
      { name:"Kids Learning Station",steps:["Install child-safe browser and learning apps","Set up a limited user account","Attach to a monitor with an HDMI cable","Connect a cheap keyboard and mouse","Set screen time limits in the OS settings"] },
      { name:"Smart Home Hub",     steps:["Install Home Assistant OS","Connect to your router via Wi-Fi or ethernet","Add your smart lights, plugs, and sensors","Set up automations (e.g. lights off at bedtime)","Control everything from your phone"] },
    ],
    8: [
      { name:"No-Sew Tote Bag",   steps:["Lay the shirt flat on a table","Cut off the sleeves along the seam","Widen the neckline for the opening","Cut the bottom into fringe strips (~3 cm wide)","Tie each front strip to its back partner to seal the base"] },
      { name:"Braided Rug",       steps:["Cut the shirt into long 2 cm strips","Stretch each strip slightly so the edges curl","Braid three strips together tightly","Coil the braid flat in a spiral","Stitch or glue each coil to the previous one"] },
      { name:"Reusable Produce Bags",steps:["Cut two equal fabric rectangles from the shirt","Place them face-to-face and sew 3 sides","Turn inside out and press flat","Fold the open top over twice and sew a channel","Thread a drawstring through the channel"] },
    ],
    9: [
      { name:"Tiny Terrarium (LED bulb)",steps:["Carefully remove the internal electronics","Clean the glass bulb thoroughly inside","Add a layer of small pebbles for drainage","Spoon in a little cactus compost","Plant a tiny succulent and hang with wire"] },
      { name:"Vintage Glass Ornament",steps:["Clean the bulb inside and out","Fill with tiny dried flowers or coloured sand","Seal the opening with a small cork","Wrap the base with copper wire","Hang from a ribbon as a decoration"] },
      { name:"Night Light Shell",steps:["Remove the internal parts of an old CFL carefully","Wrap a small battery LED strip around the inside","Secure with heat-safe tape","Refit the plastic collar","Screw into a lamp for a diffused glow effect"] },
    ],
    10: [
      { name:"Drop off at supermarket",steps:["Collect all spent batteries in a small bag","Locate the battery drop-off box (usually near the entrance)","Empty the bag into the box","Never put batteries in bins at home","Check your local council website for other nearby points"] },
      { name:"AA Battery Tester",steps:["Never guess if a battery is dead","Use a cheap battery tester (under €3)","Test each battery before throwing it away","Partially charged batteries still power remotes and clocks","Only recycle when the tester shows zero"] },
      { name:"Lithium Battery Safety",steps:["Never puncture, bend, or crush lithium batteries","Store in a cool dry place away from sunlight","If a battery swells, do not use it — take to e-waste immediately","Use a fireproof bag for storage and transport","Lithium fires are dangerous — never put in bins"] },
    ],
    11: [
      { name:"Herb Garden Row",   steps:["Collect 4–6 clean tins of different sizes","Punch 3 drainage holes in the base of each","Fill with pebbles then herb compost","Plant one herb per tin (basil, parsley, chives, mint)","Line them up on your windowsill"] },
      { name:"Candle Holder Set", steps:["Wash tins and remove labels","Fill with water and freeze completely solid","Use a nail and hammer to punch a decorative pattern","Thaw, dry thoroughly","Drop in a tea-light for a cosy atmosphere"] },
      { name:"Painted Storage Tins",steps:["Sand the outside lightly with fine sandpaper","Apply two coats of chalkboard paint","Let dry fully between coats","Label with chalk for pantry storage","Great for spices, sugar, or coffee"] },
    ],
    12: [
      { name:"Plastic-Free Shopping Bag",steps:["Reuse the bag as many times as possible first","When it tears, use it to line your bin","Or knot several bags together in a chain","Crochet them into a durable tote bag","Search 'plarn crochet bag' for a video tutorial"] },
      { name:"Packing & Padding Material",steps:["Stuff bags loosely into fragile packages","They cushion items during shipping","Use instead of bubble wrap or foam","Recipient can return or reuse them too","Far better than putting them in the bin"] },
      { name:"Dog Waste Bags",steps:["Clean plastic bags are perfect for dog walks","Store a few in your coat pocket or a dispenser","They keep the streets clean","After use they go in general waste","Still better than buying new single-use bags"] },
    ],
    13: [
      { name:"Laptop Riser Stand",steps:["Score and fold the box at a 30-degree angle","Cut two identical slanted slots for ventilation","Reinforce all edges with brown packing tape","Test the angle — your screen should be at eye level","Works as a free ergonomic riser"] },
      { name:"Kids Art Supply Tray",steps:["Remove the lid completely","Divide the box interior with cardboard strips","Glue dividers in place and let dry","Fill sections with crayons, glue sticks, scissors","Keeps the craft table tidy"] },
      { name:"Fire Starter Bundles",steps:["Tear the clean parts of the box into thin strips","Roll tightly around a small candle stub","Tie with natural twine","Store in a dry place near the fireplace","Use to light fires without kindling"] },
    ],
    14: [
      { name:"Hidden Safe Book",  steps:["Choose a thick hardcover book","Cut a neat rectangle through the pages with a craft knife","Glue the page edges together","Let dry under weight overnight","Store valuables inside — keeps on the shelf unnoticed"] },
      { name:"Donate or Book Swap",steps:["Check the book is clean and readable","Find a local charity shop, library, or school","Register on a book-swap app (BookMooch, Little Free Library)","Leave at a community shelf or 'take a book, leave a book' stand","Spread the joy of reading to someone new"] },
      { name:"Decorative Page Art", steps:["Choose a page with beautiful typography","Frame it in a simple clip frame","Group three frames together on a wall","Mix different languages or fonts for texture","A free and stylish piece of wall art"] },
    ],
    15: [
      { name:"Flower Vase",      steps:["Clean thoroughly and soak to remove the label","Dry completely inside","Fill two-thirds with water","Arrange a bunch of seasonal flowers","Display on a table or windowsill"] },
      { name:"Olive Oil Carafe", steps:["Clean and dry completely","Use a funnel to fill with quality olive oil","Insert a small rubber stopper or cork","Label with a handwritten tag","Store away from light and heat"] },
      { name:"Fairy Light Bottle",steps:["Insert battery-powered LED fairy lights","Push the battery pack down inside the neck","Fan the lights out evenly inside","Place cork or cap on top","Creates a warm ambient glow on any surface"] },
    ],
  },

  // ── CALCULATOR — per item+material key ──
  calculator: {
    "1_m1":  {water:3,   energy:2.2,  co2:0.09},
    "1_m2":  {water:4,   energy:2.5,  co2:0.10},
    "1_m3":  {water:3.5, energy:2.0,  co2:0.08},
    "1_m4":  {water:2.5, energy:1.8,  co2:0.07},
    "2_m5":  {water:1.2, energy:0.7,  co2:0.31},
    "2_m6":  {water:1.1, energy:0.65, co2:0.29},
    "2_m7":  {water:1.0, energy:0.60, co2:0.28},
    "2_m8":  {water:0.9, energy:0.55, co2:0.25},
    "3_m9":  {water:10,  energy:0.5,  co2:0.70},
    "3_m10": {water:8,   energy:0.4,  co2:0.55},
    "3_m11": {water:6,   energy:0.35, co2:0.45},
    "3_m12": {water:4,   energy:0.3,  co2:0.35},
    "4_m13": {water:10,  energy:0.4,  co2:0.60},
    "4_m14": {water:9,   energy:0.38, co2:0.55},
    "4_m15": {water:8,   energy:0.35, co2:0.50},
    "4_m16": {water:5,   energy:0.3,  co2:0.30},
    "5_m17": {water:0.5, energy:5.0,  co2:0.95},
    "5_m18": {water:1.0, energy:1.4,  co2:0.14},
    "5_m19": {water:0.4, energy:4.5,  co2:0.90},
    "5_m20": {water:0.8, energy:1.2,  co2:0.12},
    "6_m21": {water:0,   energy:0.2,  co2:0.06},
    "6_m22": {water:0,   energy:0.3,  co2:0.07},
    "6_m23": {water:0,   energy:0.1,  co2:0.03},
    "6_m24": {water:0,   energy:0.5,  co2:0.08},
    "7_m25": {water:0,   energy:0.5,  co2:0.10},
    "7_m26": {water:0,   energy:1.2,  co2:0.15},
    "7_m27": {water:0,   energy:0.3,  co2:0.05},
    "7_m28": {water:0,   energy:0.8,  co2:0.12},
    "8_m29": {water:200, energy:0.6,  co2:2.10},
    "8_m30": {water:120, energy:0.5,  co2:1.50},
    "8_m31": {water:160, energy:0.55, co2:1.80},
    "8_m32": {water:250, energy:0.7,  co2:2.40},
    "9_m33": {water:0,   energy:0.05, co2:0.03},
    "9_m34": {water:0,   energy:0.05, co2:0.03},
    "9_m35": {water:0,   energy:0.02, co2:0.01},
    "9_m36": {water:0,   energy:0.03, co2:0.02},
    "10_m37":{water:0,   energy:0.3,  co2:0.04},
    "10_m38":{water:0,   energy:0.5,  co2:0.06},
    "10_m39":{water:0,   energy:0.4,  co2:0.05},
    "10_m40":{water:0,   energy:1.2,  co2:0.15},
    "11_m41":{water:1.0, energy:1.4,  co2:0.14},
    "11_m42":{water:0.5, energy:5.0,  co2:0.95},
    "11_m43":{water:0.8, energy:1.2,  co2:0.12},
    "11_m44":{water:1.2, energy:1.5,  co2:0.16},
    "12_m45":{water:1.0, energy:0.5,  co2:0.03},
    "12_m46":{water:0.8, energy:0.6,  co2:0.04},
    "12_m47":{water:1.2, energy:0.7,  co2:0.05},
    "12_m48":{water:0.5, energy:0.4,  co2:0.02},
    "13_m49":{water:8,   energy:0.3,  co2:0.40},
    "13_m50":{water:2,   energy:0.1,  co2:0.05},
    "13_m51":{water:5,   energy:0.25, co2:0.30},
    "13_m52":{water:10,  energy:0.4,  co2:0.50},
    "14_m53":{water:10,  energy:0.35, co2:0.55},
    "14_m54":{water:8,   energy:0.3,  co2:0.45},
    "14_m55":{water:1,   energy:0.05, co2:0.02},
    "14_m56":{water:0.5, energy:0.02, co2:0.01},
    "15_m57":{water:1.2, energy:0.7,  co2:0.31},
    "15_m58":{water:1.1, energy:0.65, co2:0.29},
    "15_m59":{water:1.0, energy:0.60, co2:0.28},
    "15_m60":{water:0.9, energy:0.55, co2:0.25},
  },
};

// ── HELPERS ──
function searchItems(query) {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  const results = [];
  for (const item of DB.items) {
    const score =
      item.name === q ? 3 :
      item.name.includes(q) ? 2 :
      item.keywords.some(k => k.includes(q) || q.includes(k)) ? 1 : 0;
    if (score > 0) results.push({...item, score});
  }
  return results.sort((a, b) => b.score - a.score);
}
function getItemById(id) { return DB.items.find(i => i.id === id) || null; }
function saveState(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function loadState(k) { try { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch(e){ return null; } }
