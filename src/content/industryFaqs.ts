import type { Faq } from "./rigidStyles";

/** Questions that belong to one industry only. They follow the industry's own first questions in industries.ts. */
export const industryFaqs: Record<string, Faq[]> = {
  pharmaceutical: [
    { q: "Can you emboss Braille on cartons?", a: "Yes. Braille is embossed after printing, on a flat panel marked on the dieline. You supply the approved Braille text, and someone qualified on your side confirms it on the proof. Long names can need two lines, so tell us the full name and strength before the carton size is fixed." },
    { q: "Can batch numbers and expiry dates be printed by you?", a: "They are normally printed on your packing line, because they belong to the batch and not to the carton. We leave an unvarnished panel in the position your coding printer needs. If you pack by hand, a small label or stamp works on the same panel." },
    { q: "How do you keep colours the same between print runs?", a: "Variant colours are printed as Pantone inks instead of four-colour mixes, and the reference stays with your order. That matters when pharmacists recognise a strength by its colour. Send us a carton from the last run if another printer made it." },
  ],
  cosmetics: [
    { q: "Should I choose the bottle or the box first?", a: "The bottle. A carton is made to the filled container with its pump and cap, so the size cannot be fixed before the container is. You can choose the style, board and finish meanwhile, and we quote on an estimated size that is confirmed later." },
    { q: "How do I fit ingredients in two languages on a small carton?", a: "Widen the box by a few millimetres, use the inside of the carton for text that may be placed there, add a fold-out panel, or include a leaflet. We test the longest version of your text on the dieline before the design starts, so you know early which of these you need." },
    { q: "Is soft-touch film a good choice for skincare boxes?", a: "It suits light and medium colours and boxes that are handled gently. On black or navy it shows fingerprints and scratches from transport. A matte film or a textured paper gives a similar calm look and wears better, and it costs less." },
  ],
  perfume: [
    { q: "Do I need special boxes to ship perfume?", a: "The gift box is free of special rules. The outer carton is not: most perfumes count as flammable liquids in transport, so the parcel needs strong outer packaging, a mark and a carrier that accepts it. Ask your carrier for its current conditions and leave a plain panel for the mark." },
    { q: "Which box is best for a 50 ml bottle?", a: "A shoulder neck box if the budget allows, because the neck holds the bottle upright and the lid opens slowly. A lid and base box with a fitted insert is the sensible alternative. For everyday sales, a heavy folding carton with a card platform protects well and takes up far less space." },
    { q: "Can the insert be removed so the box can be reused?", a: "Yes, if it is planned. A card platform or a foam block that is not glued lifts out, and the customer has an empty box for small things. We recommend it for perfume, because these boxes are kept more often than most." },
    { q: "How many samples fit in a discovery set?", a: "Between five and ten is usual. Ten 2 ml vials in a row take up about 170 mm, which still fits a slim drawer or book style box. Leave space for the scent names beside the vials and for a card with a code for the full bottle." },
  ],
  jewelry: [
    { q: "How do I stop silver from tarnishing in the box?", a: "Seal each piece in a small bag, avoid pads with rubber-based foam or glue, and add an anti-tarnish tab if boxes wait in stock for more than a few weeks. Tell us that the boxes are for silver, so that the pad and adhesive can be chosen with that in mind." },
    { q: "Can one box hold rings, earrings and pendants?", a: "Yes, with exchangeable pads. An 80 × 80 mm box takes a ring pad, an earring pad or a pendant pad. You order one box in a larger quantity and keep three kinds of pad, which is easier on the budget than three boxes of 500." },
    { q: "Foil or deboss for a small logo?", a: "On smooth paper, foil gives the sharpest small logo. On cloth and leatherette, a deboss is safer, since fine foil lines can break on a rough surface. Below about 12 mm in width, use a simplified version of your logo for either method." },
    { q: "Should the outer parcel show my brand?", a: "For jewellery we advise against it. Use a plain mailer with a neutral sender name and put your brand on the inside. A tamper seal shows the customer that nobody has opened the parcel on the way." },
  ],
  watches: [
    { q: "How thick should the board be for a watch box?", a: "2 mm for small boxes and 2.5 mm once a side is longer than about 150 mm. The lid should not bend when you press on its centre. For heavy steel watches the base matters more than the lid, so ask for the thicker board there first." },
    { q: "Can magnets in the box affect a mechanical watch?", a: "Strong fields can influence a movement, and distance reduces them quickly. Closure magnets sit at the edge of the box, several centimetres from the watch. If your movement is sensitive, ask the watchmaker for a limit, or choose a lid and base box, which closes without magnets." },
    { q: "What size is the cushion?", a: "Around 180 mm in circumference suits most men's watches, and about 160 mm suits smaller ones. It has to fill a closed bracelet without stretching a leather strap. Send us the watch's inner strap length when closed, or a cushion that already works for you." },
    { q: "Can you number the boxes of a limited edition?", a: "We suggest a framed space on the box and a numbered card, plate or tag placed in it. The boxes can then be made in one run. For editions below 500, a special sleeve over your standard box is the usual answer." },
  ],
  supplements: [
    { q: "Do supplement bottles need a carton?", a: "Not always. If the label has room for the facts panel, warnings and languages, a bottle can be sold without one. A carton makes sense for blisters, sachets, glass, small labels and shops that want flat faces to stack or hang." },
    { q: "How large must the facts panel be?", a: "It depends on the number of ingredients and on the minimum type sizes of your market. Set the panel first, with the final formula, and let it decide the height of the carton. We check on the dieline that it fits before the front is designed." },
    { q: "Can the carton show that it has not been opened?", a: "Yes, with a paper seal, a tear strip or glued ends with a perforation. Say on the pack what the seal looks like, so customers notice when it is missing. It adds to the seal on the bottle and does not replace it." },
    { q: "Can sachets be sold in a box that works as a dispenser?", a: "Yes. A perforated opening at the lower front lets one stick out at a time, and the lid stays closed. Plan the sticks standing in one or two rows. For 30 sticks it is worth testing the count with filled sachets, because air makes them thicker." },
  ],
  "food-bakery": [
    { q: "How do I keep grease from showing on the box?", a: "Put a barrier between the food and the board: a greaseproof sheet for the time between counter and kitchen, or a coated inside for longer contact. Kraft board shows every spot of fat, so line it well. Tell us the food and the time it spends in the box." },
    { q: "Are your greaseproof papers free from PFAS?", a: "Ask for it in your request, and we confirm in writing what the chosen material is and which document supports it. Limits for PFAS in food packaging apply in the European Union, and PFAS greaseproofing agents are no longer sold for food packaging in the United States." },
    { q: "How high should a cake box be?", a: "Measure the cake with its highest decoration and add 20 mm. For width and length, measure the board under the cake and add only 2 mm, because a cake slides when it has space. A front that folds down lets you push it in without tilting." },
    { q: "Do printed boxes work for hot food?", a: "Yes, with vents and the right board. Steam softens cardboard and crusts alike, so holes near the top of the side walls help. Try it with your own food: close the box, wait for thirty minutes and look at the lid and the base." },
  ],
  chocolates: [
    { q: "How large is a box for 12 pieces?", a: "With cells of 35 × 35 mm, about 142 × 107 × 25 mm inside, in three rows of four. Measure your largest piece in its cup first. If some pieces are taller than 20 mm, raise the box rather than press the lid onto them." },
    { q: "Can chocolate lie directly on the card insert?", a: "Only if the card is suited to contact with fatty food. Paper cups or a food-grade liner are the simpler solution. Tell us which parts touch the chocolate, and we plan the materials and keep print and varnish away from those surfaces." },
    { q: "When should I order boxes for the holidays?", a: "Four to five months before the selling season is comfortable for a new box, because design, proof, production and freight each take time. A sleeve for a box you already have can be done faster. We confirm the dates with your quote." },
    { q: "How do I protect chocolate in summer shipping?", a: "Send early in the week, use an insulating liner and a cold pack, and keep the pack away from the gift box so that condensation cannot soften it. The box itself does not keep chocolate cool. Many makers pause shipping in the hottest weeks." },
  ],
  cbd: [
    { q: "Can I use the same box in several countries?", a: "The structure, yes. The text, rarely. Warnings, limits and required symbols differ, so we suggest one carton size with a back panel for each market. A clear code on the flap shows which version is which and prevents mix-ups in your stockroom." },
    { q: "Do CBD boxes have to be child-resistant?", a: "It depends on the product and the market. Where it is required, a tested cap on the bottle is usually simpler than a tested carton. Such caps are often 3 to 5 mm taller, so measure the bottle with the real cap before the box size is fixed." },
    { q: "How can I show lab results on the packaging?", a: "With a code that leads to the report for that batch. Print it on the label that also carries the batch number, at least 20 × 20 mm with a white border, and write beside it what it opens. Test it with an older phone in poor light." },
    { q: "Should the delivery box be plain?", a: "Most customers prefer it. A plain mailer with a neutral sender name protects their privacy and lowers the risk of theft. Put colour, brand and instructions on the inside of the lid, where only the customer sees them." },
  ],
  candles: [
    { q: "What is the best box for shipping a glass candle?", a: "A close-fitting carton or rigid box with a pad under the glass and a card collar around its upper edge, placed in an outer mailer with space on all sides. Most breakages come from the base or the rim, and these two parts take care of both." },
    { q: "Where do the safety warnings go?", a: "Keep an area on the base or back of the box, on a plain background, for the fire safety symbols and any fragrance warnings. Burning instructions are better inside the lid. Your adviser supplies the wording for each market, and we lay it out at the required size." },
    { q: "Can I use one box for all scents?", a: "Yes. Print the brand and the fixed text on the box and add a label, band or sleeve for each scent, with its name and its own warnings. It keeps stock simple, and a scent that does not sell leaves no boxes behind." },
    { q: "Will a candle melt in transit?", a: "Soft waxes can lose their shape in a hot van, and no cardboard box prevents that. Keep the candle upright, cover the glass with a disc that does not touch the wax, and avoid black outer cartons in summer. Send early in the week." },
  ],
  apparel: [
    { q: "What size mailer do I need for a T-shirt?", a: "Folded to about 250 × 200 × 25 mm, a T-shirt fits a mailer of 260 × 210 × 40 mm inside. Two shirts need about 55 mm in height. Fold your own shirt first, because fabric weight changes the thickness by a third or more." },
    { q: "Are boxes better than poly bags for clothing?", a: "For a single basic item, a bag is cheaper, lighter and good enough. Boxes are worth it for gifts, for garments that must not crease and for orders where the opening is part of the experience. Many brands use both and let the order value decide." },
    { q: "Can a mailer be used again for returns?", a: "Yes, with a tear strip for opening and a second adhesive strip for the way back. E-flute board survives two trips if it stays dry. Print the three steps on the inside flap, and customers will use it without asking." },
    { q: "Which garments suit a collapsible rigid box?", a: "Shirts, knitwear, lingerie and coats at a price that justifies a gift box. These boxes are large, so folding them flat saves a lot of space in freight and storage. For boxes under 40 mm in depth the saving is small, and a fixed box is simpler." },
  ],
  electronics: [
    { q: "Does my box need a lithium battery mark?", a: "Sometimes. It depends on the battery's size, the number of devices in the parcel and the way it travels. The mark goes on the outer carton and needs a flat free area, commonly 100 × 100 mm. Ask your carrier for its current rules and tell us, so that we keep the space clear." },
    { q: "Foam or paper insert for a device?", a: "Folded card suits light devices and small runs, and it can be printed. Moulded pulp protects better and needs a mould, so it pays from several thousand pieces. Foam is still useful for heavy instruments and small series, since it can be cut without a mould." },
    { q: "How much padding does a device need?", a: "About 25 mm of soft material on each side is a good start for a product of 500 g that is sent as a single parcel. Leave corners and buttons free. For larger volumes, test the packed product with real devices and check that they still work." },
    { q: "Can one box serve several countries?", a: "Yes. Print the brand and pictures on the box, and put model data, marks, importer and serial number on a label for each country. Size the plug compartment for the largest plug you ship, and use the same insert everywhere." },
  ],
  "gifts-pr-kits": [
    { q: "How long does it take to pack 500 kits?", a: "With six items, tissue and a card, count on about five minutes each, which is more than 40 hours in total. Numbered cells, printed bands in place of bows and a photo of the finished kit on the wall can cut that considerably." },
    { q: "How many items should a PR kit contain?", a: "One main product, one or two companions and one card. A kit with few items photographs better, costs less to pack and arrives on time more often. Leave out anything the recipient would not use within a week." },
    { q: "Do influencers have to say that a kit was free?", a: "In the United States, the Federal Trade Commission expects people to disclose free products when they mention the brand, and many countries have similar rules. A short line on your card that asks them to say so protects both sides." },
    { q: "Can we pack the kits ourselves?", a: "Yes. Collapsible boxes suit this well, because they arrive flat and take a few seconds to build. Plan one table for boxes, one for filling and one for closing, and pack a first box completely before the team starts." },
  ],
};
