/*
 * Header menus (desktop mega menu and mobile drawer). Plain data with no content imports: it ships in one
 * lazily loaded, cached chunk instead of being repeated in every page. scripts/topical-map.mjs checks every href.
 */

export type MenuIcon =
  | "package" | "shapes" | "target" | "pen" | "gem" | "printer" | "layers" | "compass" | "scale" | "truck" | "wallet" | "scan" | "gift"
  | "pharma" | "cosmetics" | "perfume" | "jewelry" | "watches" | "supplements" | "food" | "chocolates" | "cbd" | "candles" | "apparel" | "electronics";

export type MenuEntry = { label: string; href: string; text: string; image?: string; icon?: MenuIcon };
export type MenuFeature = { title: string; text: string; href: string; cta: string; image: string; alt: string };
export type MenuGroup = { id: string; label: string; text: string; icon: MenuIcon; all: { label: string; href: string }; items: MenuEntry[]; feature: MenuFeature };
export type MenuId = "design" | "boxes" | "industries" | "blog";
export type Menu = { id: MenuId; label: string; href: string; /** Sections of the site this menu covers. */ covers: string[]; groups: MenuGroup[]; quick: Array<{ label: string; href: string }> };

const img = (file: string) => `/images/${file}-1200.webp`;
const d = (slug: string) => `/packaging-design/${slug}`;
const b = (slug: string) => `/blog/${slug}`;

const design: Menu = {
  id: "design",
  label: "Packaging Design",
  href: "/packaging-design",
  covers: ["/packaging-design", "/services", "/packages", "/pricing"],
  groups: [
    {
      id: "product",
      label: "By product",
      text: "What are you selling?",
      icon: "package",
      all: { label: "All packaging design services", href: "/packaging-design" },
      items: [
        { label: "Cosmetics", href: d("cosmetic-packaging-design"), text: "Cartons, jars and gift sets" },
        { label: "Skincare", href: d("skincare-packaging-design"), text: "Clean layouts for serums and creams" },
        { label: "Perfume", href: d("perfume-fragrance-packaging-design"), text: "Boxes that match the scent" },
        { label: "Food", href: d("food-packaging-design"), text: "Packs with room for the facts panel" },
        { label: "Coffee and tea", href: d("coffee-tea-packaging-design"), text: "Roast and origin systems" },
        { label: "Beverages", href: d("beverage-packaging-design"), text: "Cans, bottles and multipacks" },
        { label: "Supplements", href: d("supplement-label-design"), text: "Bottle labels and cartons" },
        { label: "Pharmaceutical", href: d("pharmaceutical-packaging-design"), text: "Strength and dose made clear" },
        { label: "Candles", href: d("candle-packaging-design"), text: "Scent ranges that read as one" },
        { label: "Jewellery", href: d("jewelry-packaging-design"), text: "Small boxes, big reveal" },
        { label: "Chocolate", href: d("chocolate-packaging-design"), text: "Wraps, bars and gift boxes" },
        { label: "Pet food", href: d("pet-food-packaging-design"), text: "Feeding facts owners can find" },
      ],
      feature: { title: "See packs we have designed", text: "Coffee pouches, soap cartons, a magnetic gift box and more.", href: "/work", cta: "View the work", image: img("industries/coffee-brand-packaging-range"), alt: "Coffee brand packaging range with pouches and cups" },
    },
    {
      id: "format",
      label: "By format",
      text: "Box, label, pouch or tube",
      icon: "shapes",
      all: { label: "All packaging design services", href: "/packaging-design" },
      items: [
        { label: "Boxes", href: d("box-packaging-design"), text: "Dieline, graphics and print files" },
        { label: "Rigid and luxury boxes", href: d("rigid-luxury-box-design"), text: "Wraps, foil and fitted inserts" },
        { label: "Labels", href: d("label-design"), text: "Sized to the real container" },
        { label: "Bottle labels", href: d("bottle-label-design"), text: "Artwork that fits the curve" },
        { label: "Jar labels", href: d("jar-label-design"), text: "Lid, side and seal together" },
        { label: "Stand-up pouches", href: d("pouch-packaging-design"), text: "Gusset, zip and seal planned in" },
        { label: "Tubes", href: d("tube-packaging-design"), text: "Squeeze tubes and tube boxes" },
        { label: "Cans and tins", href: d("can-tin-design"), text: "A design with no back side" },
        { label: "Sleeves and wraps", href: d("sleeve-wrap-design"), text: "Branding over a plain pack" },
        { label: "Shopping bags", href: d("shopping-bag-design"), text: "Paper bags people reuse" },
        { label: "Retail displays", href: d("retail-display-design"), text: "Counter units and header cards" },
        { label: "Subscription boxes", href: d("subscription-box-design"), text: "One structure, a new look monthly" },
      ],
      feature: { title: "What is a dieline?", text: "The flat outline every box starts from, and how to read one.", href: b("what-is-a-dieline"), cta: "Read the guide", image: img("design/dieline-flat-carton-daylight"), alt: "Flat printed carton laid out on its dieline" },
    },
    {
      id: "goal",
      label: "By goal",
      text: "What needs to change?",
      icon: "target",
      all: { label: "All packaging design services", href: "/packaging-design" },
      items: [
        { label: "Packaging redesign", href: d("packaging-redesign"), text: "New look, same loyal customers" },
        { label: "Range design", href: d("packaging-range-design"), text: "A system for every new SKU" },
        { label: "Structure and dielines", href: d("structural-dieline-design"), text: "A box built around your product" },
        { label: "3D mockups", href: d("3d-packaging-mockups"), text: "See it before it is printed" },
        { label: "Luxury packaging", href: d("luxury-packaging-design"), text: "Weight, paper and one good finish" },
        { label: "Sustainable packaging", href: d("sustainable-packaging-design"), text: "Less material, honest claims" },
        { label: "Retail shelf", href: d("retail-packaging-design"), text: "Found in seconds from two metres" },
        { label: "Amazon packaging", href: d("amazon-packaging-design"), text: "Packs and listing images" },
        { label: "Unboxing", href: d("unboxing-packaging-design"), text: "Plan the moment of opening" },
        { label: "Private label", href: d("private-label-packaging-design"), text: "Your brand on a supplier's product" },
      ],
      feature: { title: "How a design project runs", text: "From brief to approved proof, step by step.", href: b("packaging-design-process"), cta: "Read the guide", image: img("printed/wave-print-folding-cartons"), alt: "Two folding cartons printed with a wave illustration" },
    },
    {
      id: "branding",
      label: "Branding",
      text: "The brand before the box",
      icon: "pen",
      all: { label: "All branding services", href: "/services" },
      items: [
        { label: "Brand identity", href: "/services/brand-identity", text: "Logo, colour and type as one system" },
        { label: "Logo design", href: "/services/logo-design", text: "A mark that prints at any size" },
        { label: "Packaging strategy", href: d("packaging-brand-strategy"), text: "Position and message first" },
        { label: "Design and box bundles", href: "/packages", text: "Three scopes, one team" },
      ],
      feature: { title: "Starting from nothing?", text: "Tell us about the product and we plan the brand and the box together.", href: "/start-a-project", cta: "Start a project", image: img("design/brochure-stickers"), alt: "Illustrated brochure and brand stickers on pink" },
    },
  ],
  quick: [
    { label: "Pricing", href: "/pricing" },
    { label: "How it works", href: "/how-it-works" },
    { label: "Countries we serve", href: "/countries" },
  ],
};

const boxes: Menu = {
  id: "boxes",
  label: "Boxes",
  href: "/boxes",
  covers: ["/boxes", "/rigid-boxes", "/printed-boxes", "/collapsible-rigid-boxes", "/materials", "/finishes", "/inserts", "/configure"],
  groups: [
    {
      id: "rigid",
      label: "Rigid boxes",
      text: "Thick board, made to be kept",
      icon: "gem",
      all: { label: "All rigid boxes", href: "/rigid-boxes" },
      items: [
        { label: "Magnetic closure", href: "/rigid-boxes/magnetic-closure", text: "Hinged lid, hidden magnets", image: img("rigid/magnetic-closure-navy-gold") },
        { label: "Lid and base", href: "/rigid-boxes/lid-and-base", text: "Two pieces, the classic gift box", image: img("rigid/candle-rigid-lid-box") },
        { label: "Drawer", href: "/rigid-boxes/drawer", text: "A tray that slides out", image: img("rigid/kraft-drawer-box-tea-open") },
        { label: "Book style", href: "/rigid-boxes/book-style", text: "Opens like a hardback", image: img("rigid/book-style-box-opening") },
        { label: "Shoulder neck", href: "/rigid-boxes/shoulder-neck", text: "Three parts, a stepped edge", image: img("rigid/shoulder-neck-box-black-gold") },
        { label: "Tube", href: "/rigid-boxes/tube", text: "Round, with a telescopic lid", image: img("rigid/paper-tube-matcha") },
        { label: "Window", href: "/rigid-boxes/window", text: "Product on show, board around it", image: img("rigid/round-drawer-box-top-window") },
        { label: "Collapsible", href: "/collapsible-rigid-boxes", text: "Rigid in use, flat in transit", image: img("rigid/magnetic-closure-green-gold-gift-box") },
      ],
      feature: { title: "Collapsible boxes ship flat", text: "Less air in every carton when your boxes cross an ocean.", href: "/collapsible-rigid-boxes", cta: "See how they fold", image: img("rigid/magnetic-closure-green-gold-gift-box"), alt: "Dark green magnetic gift box shown open and closed" },
    },
    {
      id: "printed",
      label: "Printed boxes",
      text: "Folded from one flat sheet",
      icon: "printer",
      all: { label: "All printed boxes", href: "/printed-boxes" },
      items: [
        { label: "Mailer", href: "/printed-boxes/mailer", text: "Posts without an outer box", image: img("printed/teal-printed-mailer") },
        { label: "Tuck end", href: "/printed-boxes/tuck-end", text: "The everyday shelf carton", image: img("printed/white-tuck-end-boxes") },
        { label: "Folding carton", href: "/printed-boxes/folding-carton", text: "Stronger bases, custom shapes", image: img("design/pink-cosmetic-cartons") },
        { label: "Shipping carton", href: "/printed-boxes/shipping", text: "Corrugated, for the journey", image: img("printed/shipping-box-orange-tape") },
        { label: "Display", href: "/printed-boxes/display", text: "Sells from the counter", image: img("printed/chocolate-bar-display-box") },
        { label: "Window", href: "/printed-boxes/window", text: "A carton you can see into", image: img("printed/soap-window-folding-cartons") },
        { label: "Sleeve", href: "/printed-boxes/sleeve", text: "Print on the wrap, plain tray", image: img("printed/kraft-box-printed-sleeve") },
        { label: "Pillow", href: "/printed-boxes/pillow", text: "Small, light and quick to pack", image: img("printed/white-pillow-boxes") },
        { label: "Gable", href: "/printed-boxes/gable", text: "A box with its own handle", image: img("printed/gable-box-mooncake") },
      ],
      feature: { title: "E-flute or B-flute?", text: "Pick the board for a mailer by weight, print and postage.", href: b("e-flute-vs-b-flute"), cta: "Compare the two", image: img("printed/floral-mailer-outdoor"), alt: "Floral printed corrugated mailer box in long grass" },
    },
    {
      id: "spec",
      label: "Materials and finishes",
      text: "What the box is made of",
      icon: "layers",
      all: { label: "All custom boxes", href: "/boxes" },
      items: [
        { label: "Materials", href: "/materials", text: "Greyboard, paperboard, corrugated, wraps" },
        { label: "Finishes", href: "/finishes", text: "Foil, embossing, spot UV, soft-touch" },
        { label: "Inserts", href: "/inserts", text: "Foam, card, satin and moulded pulp" },
        { label: "Board thickness guide", href: b("choosing-board-thickness"), text: "Grades, gsm and millimetres" },
        { label: "Foam or card inserts", href: b("eva-vs-card-inserts"), text: "Which one holds your product" },
        { label: "Packaging glossary", href: "/glossary", text: "The trade's words in plain English" },
      ],
      feature: { title: "Build your box", text: "Choose a style, size and finish and see it in 3D.", href: "/configure", cta: "Open the builder", image: img("design/embossed-white-cover"), alt: "White cover with a blind embossed title" },
    },
    {
      id: "help",
      label: "Help me choose",
      text: "Guides for a first order",
      icon: "compass",
      all: { label: "All custom boxes", href: "/boxes" },
      items: [
        { label: "Types of rigid boxes", href: b("types-of-rigid-boxes"), text: "Eight styles side by side" },
        { label: "Rigid or folding carton", href: b("rigid-vs-folding-carton-boxes"), text: "Which one the product needs" },
        { label: "Measure your box size", href: b("how-to-measure-box-size"), text: "Length, width, height, clearance" },
        { label: "What sets the price", href: b("rigid-box-cost"), text: "And how to bring it down" },
        { label: "Minimum orders", href: b("packaging-moq-explained"), text: "Why they exist, how to plan" },
        { label: "How boxes are made", href: b("how-rigid-boxes-are-made"), text: "From greyboard to wrapped box" },
      ],
      feature: { title: "Inside our factory", text: "Where rigid boxes are cut, wrapped and checked.", href: "/factory", cta: "See the factory", image: img("rigid/bow-tie-gift-boxes"), alt: "Black gift boxes with gold foil logos" },
    },
  ],
  quick: [
    { label: "Pricing", href: "/pricing" },
    { label: "Shipping", href: "/shipping" },
    { label: "Build your box", href: "/configure" },
  ],
};

const industries: Menu = {
  id: "industries",
  label: "Industries",
  href: "/industries",
  covers: ["/industries"],
  groups: [
    {
      id: "all",
      label: "Industries",
      text: "Boxes by trade",
      icon: "package",
      all: { label: "All industries", href: "/industries" },
      items: [
        { label: "Cosmetics", href: "/industries/cosmetics", text: "Cartons and gift sets", icon: "cosmetics" },
        { label: "Perfume", href: "/industries/perfume", text: "Glass held firmly", icon: "perfume" },
        { label: "Jewellery", href: "/industries/jewelry", text: "Rings, chains and sets", icon: "jewelry" },
        { label: "Watches", href: "/industries/watches", text: "Presentation boxes", icon: "watches" },
        { label: "Supplements", href: "/industries/supplements", text: "Bottles and sachets", icon: "supplements" },
        { label: "Pharmaceutical", href: "/industries/pharmaceutical", text: "Clear, orderly cartons", icon: "pharma" },
        { label: "Food and bakery", href: "/industries/food-bakery", text: "Cakes, pastries, pantry", icon: "food" },
        { label: "Chocolates", href: "/industries/chocolates", text: "Trays, truffles and bars", icon: "chocolates" },
        { label: "CBD", href: "/industries/cbd", text: "Tinctures and topicals", icon: "cbd" },
        { label: "Candles", href: "/industries/candles", text: "Heavy glass, safely boxed", icon: "candles" },
        { label: "Apparel", href: "/industries/apparel", text: "Garments and accessories", icon: "apparel" },
        { label: "Electronics", href: "/industries/electronics", text: "Devices and cables", icon: "electronics" },
        { label: "PR kits and gifts", href: "/industries/gifts-pr-kits", text: "Several items, one reveal", icon: "gift" },
      ],
      feature: { title: "Selling in another country?", text: "Label languages, box styles and delivery for the markets we serve.", href: "/countries", cta: "Find your country", image: img("printed/retail-shelf-coffee"), alt: "Café shelf with printed coffee bags and bottles" },
    },
  ],
  quick: [
    { label: "Our work", href: "/work" },
    { label: "Pricing", href: "/pricing" },
  ],
};

const guideGroup = (id: string, label: string, text: string, icon: MenuIcon, items: MenuEntry[], feature: MenuFeature): MenuGroup => ({
  id, label, text, icon, items, feature,
  all: { label: `More ${label.toLowerCase()} guides`, href: `/blog/category/${id}` },
});

const blog: Menu = {
  id: "blog",
  label: "Blog",
  href: "/blog",
  covers: ["/blog", "/glossary"],
  groups: [
    guideGroup("cost-strategy", "Cost and strategy", "Budgets and suppliers", "wallet", [
      { label: "Rigid box cost", href: b("rigid-box-cost"), text: "What sets the price of a box" },
      { label: "Packaging design cost", href: b("packaging-design-cost"), text: "What a design fee pays for" },
      { label: "MOQ explained", href: b("packaging-moq-explained"), text: "Working with a minimum order" },
      { label: "Choosing a designer or printer", href: b("how-to-choose-packaging-designer-printer"), text: "Questions worth asking" },
      { label: "Packaging for startups", href: b("packaging-design-for-startups"), text: "A first launch on a budget" },
      { label: "Private label", href: b("private-label-packaging-guide"), text: "From supplier stock to your brand" },
    ], { title: "Custom or stock boxes?", text: "When plain stock is enough, and when to switch.", href: b("custom-vs-stock-packaging"), cta: "Read the guide", image: img("printed/kraft-mailer-label"), alt: "Kraft mailer box with an illustrated front label" }),
    guideGroup("labelling-compliance", "Label rules", "What the pack must say", "scale", [
      { label: "US food labels", href: b("us-food-label-requirements"), text: "Nutrition Facts and allergens" },
      { label: "Cosmetic labels", href: b("cosmetic-labelling-requirements"), text: "FDA, EU and UK rules" },
      { label: "Supplement Facts", href: b("supplement-facts-label-requirements"), text: "The panel, line by line" },
      { label: "Canadian labels", href: b("canadian-packaging-labelling-requirements"), text: "English and French together" },
      { label: "UK labels", href: b("uk-packaging-labelling-requirements"), text: "What changed after Brexit" },
      { label: "CBD packaging", href: b("cbd-packaging-requirements"), text: "US, UK and EU compared" },
    ], { title: "Barcodes on packaging", text: "UPC or EAN, minimum size and where to put it.", href: b("barcodes-on-packaging-upc-ean"), cta: "Read the guide", image: img("printed/carton-at-retail-shelf"), alt: "Printed carton held in front of a retail shelf" }),
    guideGroup("packaging-design", "Packaging design", "Brief, process, type, colour", "pen", [
      { label: "30 packaging ideas", href: b("packaging-design-ideas"), text: "With examples to borrow from" },
      { label: "Briefing a designer", href: b("how-to-brief-a-packaging-designer"), text: "What to send on day one" },
      { label: "The design process", href: b("packaging-design-process"), text: "Each step and who does it" },
      { label: "Mistakes to avoid", href: b("packaging-design-mistakes"), text: "The ones we fix most" },
      { label: "Planning a redesign", href: b("packaging-redesign-guide"), text: "When to do it, and how" },
      { label: "Shelf impact", href: b("packaging-design-for-retail-shelf-impact"), text: "Being found among rivals" },
    ], { title: "What makes premium work", text: "Weight, paper, space and restraint.", href: b("luxury-packaging-what-makes-premium-work"), cta: "Read the guide", image: img("rigid/shoulder-neck-box-white-gold"), alt: "White shoulder neck box with a gold band" }),
    guideGroup("materials-finishes", "Materials", "Board, paper, foil, inserts", "layers", [
      { label: "Board thickness", href: b("choosing-board-thickness"), text: "Paperboard grades compared" },
      { label: "Finishes explained", href: b("box-finishes-explained"), text: "Foil, embossing and spot UV" },
      { label: "E-flute or B-flute", href: b("e-flute-vs-b-flute"), text: "Board for a mailer" },
      { label: "Types of rigid boxes", href: b("types-of-rigid-boxes"), text: "Eight styles side by side" },
      { label: "Foam or card inserts", href: b("eva-vs-card-inserts"), text: "Which one holds your product" },
      { label: "Flexible or rigid", href: b("flexible-vs-rigid-packaging"), text: "Pouch or box for the job" },
    ], { title: "FSC and other marks", text: "What each certificate does and does not say.", href: b("fsc-sustainable-packaging-certifications"), cta: "Read the guide", image: img("printed/white-carton-botanical"), alt: "Small white carton among green leaves" }),
    guideGroup("printing-production", "Production", "Files, colour, dielines", "printer", [
      { label: "What is a dieline?", href: b("what-is-a-dieline"), text: "Cut, crease and bleed lines" },
      { label: "Print-ready files", href: b("print-ready-packaging-files"), text: "A checklist before you send" },
      { label: "Pantone or CMYK", href: b("pantone-vs-cmyk-packaging"), text: "How to hold a brand colour" },
      { label: "How rigid boxes are made", href: b("how-rigid-boxes-are-made"), text: "The line, station by station" },
      { label: "Measure your box", href: b("how-to-measure-box-size"), text: "Inside first, then clearance" },
    ], { title: "Who makes your box", text: "Our own factory, from board to packed carton.", href: "/factory", cta: "See the factory", image: img("printed/minimal-candle-carton"), alt: "Minimal white candle carton with a soft green print" }),
    guideGroup("shipping-export", "Shipping and export", "Freight, borders, markets", "truck", [
      { label: "Shipping rigid boxes abroad", href: b("shipping-rigid-boxes-internationally"), text: "Cartons, volume and damage" },
      { label: "Collapsible boxes explained", href: b("collapsible-rigid-boxes-explained"), text: "How a rigid box folds" },
      { label: "International markets", href: b("packaging-for-international-markets"), text: "What changes at each border" },
      { label: "Amazon FBA packaging", href: b("amazon-fba-packaging-guide"), text: "Prep rules and box sizes" },
    ], { title: "Unboxing that gets filmed", text: "Plan the first ten seconds of opening.", href: b("unboxing-experience-design"), cta: "Read the guide", image: img("design/mailer-bag-custom-tape"), alt: "Printed mailer bag with custom tapes and a sleeved box" }),
  ],
  quick: [
    { label: "All guides", href: "/blog" },
    { label: "Glossary", href: "/glossary" },
    { label: "FAQ", href: "/faq" },
  ],
};

export const menus: Record<MenuId, Menu> = { design, boxes, industries, blog };

/** Extra pages in the mobile drawer, under the four menus. */
export const drawerLinks = [
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Factory", href: "/factory" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Shipping", href: "/shipping" },
  { label: "Countries", href: "/countries" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
