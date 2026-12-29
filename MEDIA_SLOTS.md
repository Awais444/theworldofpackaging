# Media slots (shot list)

Generated from `src/content/media.ts`. Every image on the site is one of these 529 slots. Until a photo exists, each slot shows a brand illustration in the same aspect ratio.

## How to add a real photo

1. Shoot to the size below (heroes at least 2000 px wide) and export as WebP.
2. Save it as `/public/images/<section>/<slot-id>.webp`.
3. Set `src` on the slot in `src/content/media.ts` (fixed slots) or add it to the `photos` map in the same file (generated style, case, industry, service and factory slots).

Nothing else changes: `<Media slot="…" />` switches from the illustration to the photo, and the alt text below is used.

General direction: Pale Silver (#E7EAEC) or white backgrounds, soft daylight, real products in the boxes, no props that hide the box.

## Homepage

| Slot id | Page | Aspect | Size (px) | Now | Shot description | Alt text |
| --- | --- | --- | --- | --- | --- | --- |
| `home-design-3d-packaging-mockups` | / | 4/3 | 1200×900 | Photo | 3D Packaging Mockups: example packaging | Amber dropper bottle with a white label beside its tall carton |
| `home-design-amazon-packaging-design` | / | 4/3 | 1200×900 | Photo | Amazon & E-commerce Packaging Design: example packaging | Printed poly mailer bag with custom printed packing tapes and a sleeved box |
| `home-design-apparel-packaging-design` | / | 4/3 | 1200×900 | Photo | Apparel & Fashion Packaging Design: example packaging | Black gift boxes and sleeves for bow ties and ties with gold foil logos |
| `home-design-baby-product-packaging-design` | / | 4/3 | 1200×900 | Photo | Baby Product Packaging Design: example packaging | Printed baby care packs beside a stacking toy and a rubber duck |
| `home-design-bakery-confectionery-packaging-design` | / | 4/3 | 1200×900 | Photo | Bakery & Confectionery Packaging Design: example packaging | Two brown printed stand-up pouches for chocolate cookies |
| `home-design-beverage-packaging-design` | / | 4/3 | 1200×900 | Photo | Beverage & Juice Packaging Design: example packaging | Orange and navy printed coffee pouches with a matching takeaway cup |
| `home-design-bottle-label-design` | / | 4/3 | 1200×900 | Photo | Bottle Label Design: example packaging | Gin bottle with a printed label in a water splash |
| `home-design-box-packaging-design` | / | 4/3 | 1200×900 | Photo | Box Packaging Design: example packaging | Two stacked folding cartons printed with a wave illustration |
| `home-design-can-tin-design` | / | 4/3 | 1200×900 | Photo | Can & Tin Design: example packaging | Printed coffee tin on a dark desk beside a laptop |
| `home-design-candle-packaging-design` | / | 4/3 | 1200×900 | Photo | Candle Packaging Design: example packaging | Home fragrance range with floral print: reed diffusers, candles, hand wash and paper tubes |
| `home-design-cbd-packaging-design` | / | 4/3 | 1200×900 | Photo | CBD & Hemp Packaging Design: example packaging | Grid of green printed cartons on a lilac and green set |
| `home-design-chocolate-packaging-design` | / | 4/3 | 1200×900 | Photo | Chocolate Packaging Design: example packaging | Mint chocolate bar wrap with a bird illustration on a leaf |
| `home-design-coffee-tea-packaging-design` | / | 4/3 | 1200×900 | Photo | Coffee & Tea Packaging Design: example packaging | Espresso coffee bag with an illustrated botanical print |
| `home-design-cosmetic-packaging-design` | / | 4/3 | 1200×900 | Photo | Cosmetic Packaging Design: example packaging | Stack of green skincare cartons with white print |
| `home-design-electronics-packaging-design` | / | 4/3 | 1200×900 | Photo | Electronics Packaging Design: example packaging | Stack of white printed tuck end boxes with black graphics |
| `home-design-food-packaging-design` | / | 4/3 | 1200×900 | Photo | Food Packaging Design: example packaging | Orange, green and pink printed stand-up pouches for a gummy kit |
| `home-design-gift-box-pr-kit-design` | / | 4/3 | 1200×900 | Photo | Gift Box & PR Kit Design: example packaging | Square gift box printed all over with a watercolour wild flowers design |
| `home-design-hair-care-packaging-design` | / | 4/3 | 1200×900 | Photo | Hair Care Packaging Design: example packaging | Amber pump bottle with a cream label held up at sunset |
| `home-design-household-cleaning-packaging-design` | / | 4/3 | 1200×900 | Photo | Household & Cleaning Product Packaging Design: example packaging | Matching shampoo and conditioner pump bottles with cream labels on stone |
| `home-design-jar-label-design` | / | 4/3 | 1200×900 | Photo | Jar Label Design: example packaging | Navy dropper bottles and a jar with white labels for hemp skincare |
| `home-design-jewelry-packaging-design` | / | 4/3 | 1200×900 | Photo | Jewelry Packaging Design: example packaging | Heart pendant necklace in an open lid and base gift box with a black insert |
| `home-design-label-design` | / | 4/3 | 1200×900 | Photo | Label Design: example packaging | Glass serum bottle with a gold and white label lying on wood |
| `home-design-luxury-packaging-design` | / | 4/3 | 1200×900 | Photo | Luxury Packaging Design: example packaging | Dark green magnetic closure gift box with a gold foil eagle logo, shown open and closed |
| `home-design-makeup-packaging-design` | / | 4/3 | 1200×900 | Photo | Makeup Packaging Design: example packaging | Small printed cosmetic cartons laid on white fabric |
| `home-design-packaging-brand-strategy` | / | 4/3 | 1200×900 | Photo | Packaging Brand Strategy: example packaging | Coffee brand packaging range: printed pouches, takeaway cups and a coffee guide booklet |
| `home-design-packaging-range-design` | / | 4/3 | 1200×900 | Photo | Packaging Range & SKU Extension Design: example packaging | Two white coffee bags with a leaf print against a brick wall |
| `home-design-packaging-redesign` | / | 4/3 | 1200×900 | Photo | Packaging Redesign: example packaging | Amber glass bottles with illustrated labels beside matching watercolour-print cartons |
| `home-design-perfume-fragrance-packaging-design` | / | 4/3 | 1200×900 | Photo | Perfume & Fragrance Packaging Design: example packaging | Home fragrance range with floral print: reed diffusers, candles, hand wash and paper tubes |
| `home-design-pet-food-packaging-design` | / | 4/3 | 1200×900 | Photo | Pet Product Packaging Design: example packaging | Kraft pouch of dog treats with a clear window, lying on grass |
| `home-design-pharmaceutical-packaging-design` | / | 4/3 | 1200×900 | Photo | Pharmaceutical Packaging Design: example packaging | Minimal white and pastel skincare cartons on white |
| `home-design-pouch-packaging-design` | / | 4/3 | 1200×900 | Photo | Pouch & Sachet Design: example packaging | Two printed coffee pouches with coffee beans on yellow |
| `home-design-private-label-packaging-design` | / | 4/3 | 1200×900 | Photo | Private Label Packaging Design: example packaging | Printed coffee pouch on a marble desk with a cup and laptop |
| `home-design-retail-display-design` | / | 4/3 | 1200×900 | Photo | Retail Display Design: example packaging | Yellow printed counter display box filled with wrapped chocolate bars |
| `home-design-retail-packaging-design` | / | 4/3 | 1200×900 | Photo | Retail Packaging Design: example packaging | Printed carton held in front of a retail shelf |
| `home-design-rigid-luxury-box-design` | / | 4/3 | 1200×900 | Photo | Rigid & Luxury Box Design: example packaging | Black gift boxes and sleeves for bow ties and ties with gold foil logos |
| `home-design-shoe-box-design` | / | 4/3 | 1200×900 | Photo | Shoe Box Design: example packaging | Kraft shoe box with its lid off beside black loafers |
| `home-design-shopping-bag-design` | / | 4/3 | 1200×900 | Photo | Bag & Shopping Bag Design: example packaging | Kraft paper shopping bags with a green print hanging on a rail |
| `home-design-skincare-packaging-design` | / | 4/3 | 1200×900 | Photo | Skincare Packaging Design: example packaging | Teal and white skincare cartons with pumice stones on green |
| `home-design-sleeve-wrap-design` | / | 4/3 | 1200×900 | Photo | Sleeve & Wrap Design: example packaging | Kraft mailer box wrapped in a printed paper sleeve with a handwritten-style message |
| `home-design-snack-packaging-design` | / | 4/3 | 1200×900 | Photo | Snack Packaging Design: example packaging | Printed foil snack bag for potato sticks on a grey-green background |
| `home-design-soap-bath-packaging-design` | / | 4/3 | 1200×900 | Photo | Soap & Bath Product Packaging Design: example packaging | Pink and green soap folding cartons with leaf-shaped die-cut windows showing the bars inside |
| `home-design-structural-dieline-design` | / | 4/3 | 1200×900 | Photo | Structural & Dieline Design: example packaging | Flat printed film box carton laid out on its dieline, with turquoise and orange artwork |
| `home-design-subscription-box-design` | / | 4/3 | 1200×900 | Photo | Subscription Box Design: example packaging | E-commerce unboxing: printed kraft wrap, striped mailer and insert cards laid out flat |
| `home-design-supplement-label-design` | / | 4/3 | 1200×900 | Photo | Supplement & Nutrition Packaging Design: example packaging | Five colour-coded printed capsule sachets standing on white blocks on a marble surface |
| `home-design-sustainable-packaging-design` | / | 4/3 | 1200×900 | Photo | Sustainable Packaging Design: example packaging | Kraft paper tube for an aroma candle with a printed label in sage and blush tones |
| `home-design-toy-game-packaging-design` | / | 4/3 | 1200×900 | Photo | Toy & Game Packaging Design: example packaging | Two stacked folding cartons printed with a wave illustration |
| `home-design-tube-packaging-design` | / | 4/3 | 1200×900 | Photo | Tube Packaging Design: example packaging | Cream squeeze tube for a facial cleanser held in a lab stand |
| `home-design-unboxing-packaging-design` | / | 4/3 | 1200×900 | Photo | Unboxing Packaging Design: example packaging | Kraft mailer box wrapped in a printed paper sleeve with a handwritten-style message |
| `home-design-watch-packaging-design` | / | 4/3 | 1200×900 | Photo | Watch Packaging Design: example packaging | Black chronograph watch in a black gift box |
| `home-design-wine-spirits-label-design` | / | 4/3 | 1200×900 | Photo | Wine, Spirits & Beer Label Design: example packaging | Gin bottle with a printed label in a water splash |
| `home-factory` | / | 3/4 | 1600×2130 | Photo | Operator wrapping rigid boxes at a workbench, finished boxes stacked beside, warm daylight | Coffee bag being heat-sealed on a production line |
| `home-hero` | / | 4/3 | 2400×1800 still, or 1920×1440 video loop (5–8 s, muted) | Photo | Three finished boxes (rigid gift box, mailer, tube) on a white or light grey backdrop, soft daylight | Dark green magnetic closure gift box with a gold foil eagle logo, shown open and closed |
| `home-industry-apparel` | / | 4/3 | 1200×900 | Photo | Apparel packaging | Floral printed corrugated mailer box with a pink label resting in long grass |
| `home-industry-candles` | / | 4/3 | 1200×900 | Photo | Candles packaging | Minimal white candle carton with a soft green print |
| `home-industry-cbd` | / | 4/3 | 1200×900 | Photo | CBD packaging | Salve jars with labels on matching cartons against an orange background |
| `home-industry-chocolates` | / | 4/3 | 1200×900 | Photo | Chocolates packaging | Chocolate bar in an illustrated wrap on cocoa beans |
| `home-industry-cosmetics` | / | 4/3 | 1200×900 | Photo | Cosmetics packaging | White skincare cartons in a copper wire basket |
| `home-industry-electronics` | / | 4/3 | 1200×900 | Photo | Electronics packaging | Teal printed mailer box with a wave pattern and a white address label |
| `home-industry-food-bakery` | / | 4/3 | 1200×900 | Photo | Food & Bakery packaging | Open white printed folding carton filled with individually wrapped sweets |
| `home-industry-gifts-pr-kits` | / | 4/3 | 1200×900 | Photo | PR Kits & Gifts packaging | Kraft mailer box wrapped in a printed paper sleeve with a handwritten-style message |
| `home-industry-jewelry` | / | 4/3 | 1200×900 | Photo | Jewellery packaging | Heart pendant necklace in an open lid and base gift box with a black insert |
| `home-industry-perfume` | / | 4/3 | 1200×900 | Photo | Perfume packaging | Serum dropper bottles beside white folding cartons printed with an orange tree illustration |
| `home-industry-pharmaceutical` | / | 4/3 | 1200×900 | Photo | Pharmaceutical packaging | Minimal white and pastel skincare cartons on white |
| `home-industry-supplements` | / | 4/3 | 1200×900 | Photo | Supplements packaging | Three flat-bottom pouches for a nutrition shake with bold product illustrations |
| `home-industry-watches` | / | 4/3 | 1200×900 | Photo | Watches packaging | Gold chronograph watch in an open navy gift box |
| `home-service-boxes` | / | 4/3 | 1200×900 | Photo | Box manufacturing | White candle in glass beside a white rigid lid and base box with gold foil script |
| `home-service-brand` | / | 4/3 | 1200×900 | Photo | Brand identity | Illustrated folded brochure and brand stickers on a pink background |
| `home-service-design` | / | 4/3 | 1200×900 | Photo | Packaging design | Rows of pink cosmetic cartons with gold foil script lettering |

## Rigid box pages

| Slot id | Page | Aspect | Size (px) | Now | Shot description | Alt text |
| --- | --- | --- | --- | --- | --- | --- |
| `collapsible-flat` | /collapsible-rigid-boxes | 4/3 | 2400×1800 | Illustration | Stack of flat-packed collapsible boxes on a pallet or table, side light showing thickness | Three collapsible rigid boxes packed flat and stacked |
| `rigid-book-style-gallery-1` | /rigid-boxes/book-style | 4/3 | 2400×1800 | Photo | Book Style Box, three-quarter view, lid closed | Hands opening a black book style presentation box |
| `rigid-book-style-gallery-2` | /rigid-boxes/book-style | 4/3 | 2400×1800 | Illustration | Book Style Box, open, product in insert | Book Style Box: open, product in insert |
| `rigid-book-style-gallery-3` | /rigid-boxes/book-style | 4/3 | 2400×1800 | Illustration | Book Style Box, detail: corner, wrap and finish close-up | Book Style Box: detail: corner, wrap and finish close-up |
| `rigid-book-style-gallery-4` | /rigid-boxes/book-style | 4/3 | 2400×1800 | Illustration | Book Style Box, top view showing the foil logo | Book Style Box: top view showing the foil logo |
| `rigid-book-style-gallery-5` | /rigid-boxes/book-style | 4/3 | 2400×1800 | Illustration | Book Style Box, stack of finished boxes | Book Style Box: stack of finished boxes |
| `rigid-book-style-gallery-6` | /rigid-boxes/book-style | 4/3 | 2400×1800 | Illustration | Book Style Box, in a customer's hands | Book Style Box: in a customer's hands |
| `rigid-book-style-hero` | /rigid-boxes/book-style | 4/3 | 2400×1800 | Photo | Book Style Box on a Pale Silver background, soft light | Book style box of assorted chocolates with the hinged cover open |
| `rigid-collapsible-gallery-1` | /rigid-boxes/collapsible | 4/3 | 2400×1800 | Illustration | Collapsible Rigid Box, three-quarter view, lid closed | Collapsible Rigid Box: three-quarter view, lid closed |
| `rigid-collapsible-gallery-2` | /rigid-boxes/collapsible | 4/3 | 2400×1800 | Illustration | Collapsible Rigid Box, open, product in insert | Collapsible Rigid Box: open, product in insert |
| `rigid-collapsible-gallery-3` | /rigid-boxes/collapsible | 4/3 | 2400×1800 | Illustration | Collapsible Rigid Box, detail: corner, wrap and finish close-up | Collapsible Rigid Box: detail: corner, wrap and finish close-up |
| `rigid-collapsible-gallery-4` | /rigid-boxes/collapsible | 4/3 | 2400×1800 | Illustration | Collapsible Rigid Box, top view showing the foil logo | Collapsible Rigid Box: top view showing the foil logo |
| `rigid-collapsible-gallery-5` | /rigid-boxes/collapsible | 4/3 | 2400×1800 | Illustration | Collapsible Rigid Box, stack of finished boxes | Collapsible Rigid Box: stack of finished boxes |
| `rigid-collapsible-gallery-6` | /rigid-boxes/collapsible | 4/3 | 2400×1800 | Illustration | Collapsible Rigid Box, in a customer's hands | Collapsible Rigid Box: in a customer's hands |
| `rigid-collapsible-hero` | /rigid-boxes/collapsible | 4/3 | 2400×1800 | Illustration | Collapsible Rigid Box on a Pale Silver background, soft light | Collapsible Rigid Box, made in our factory |
| `rigid-drawer-gallery-1` | /rigid-boxes/drawer | 4/3 | 2400×1800 | Photo | Drawer Box, three-quarter view, lid closed | Kraft drawer box with a tea sachet standing in the open tray |
| `rigid-drawer-gallery-2` | /rigid-boxes/drawer | 4/3 | 2400×1800 | Photo | Drawer Box, open, product in insert | Round copper-textured gift box with three pull-out drawers and a round panel in the lid |
| `rigid-drawer-gallery-3` | /rigid-boxes/drawer | 4/3 | 2400×1800 | Illustration | Drawer Box, detail: corner, wrap and finish close-up | Drawer Box: detail: corner, wrap and finish close-up |
| `rigid-drawer-gallery-4` | /rigid-boxes/drawer | 4/3 | 2400×1800 | Illustration | Drawer Box, top view showing the foil logo | Drawer Box: top view showing the foil logo |
| `rigid-drawer-gallery-5` | /rigid-boxes/drawer | 4/3 | 2400×1800 | Illustration | Drawer Box, stack of finished boxes | Drawer Box: stack of finished boxes |
| `rigid-drawer-gallery-6` | /rigid-boxes/drawer | 4/3 | 2400×1800 | Illustration | Drawer Box, in a customer's hands | Drawer Box: in a customer's hands |
| `rigid-drawer-hero` | /rigid-boxes/drawer | 4/3 | 2400×1800 | Photo | Drawer Box on a Pale Silver background, soft light | Kraft drawer box pulled open with paper sachets of tea inside |
| `rigid-lid-and-base-gallery-1` | /rigid-boxes/lid-and-base | 4/3 | 2400×1800 | Photo | Lid & Base Box, three-quarter view, lid closed | White candle in glass beside a white rigid lid and base box with gold foil script |
| `rigid-lid-and-base-gallery-2` | /rigid-boxes/lid-and-base | 4/3 | 2400×1800 | Illustration | Lid & Base Box, open, product in insert | Lid & Base Box: open, product in insert |
| `rigid-lid-and-base-gallery-3` | /rigid-boxes/lid-and-base | 4/3 | 2400×1800 | Illustration | Lid & Base Box, detail: corner, wrap and finish close-up | Lid & Base Box: detail: corner, wrap and finish close-up |
| `rigid-lid-and-base-gallery-4` | /rigid-boxes/lid-and-base | 4/3 | 2400×1800 | Illustration | Lid & Base Box, top view showing the foil logo | Lid & Base Box: top view showing the foil logo |
| `rigid-lid-and-base-gallery-5` | /rigid-boxes/lid-and-base | 4/3 | 2400×1800 | Illustration | Lid & Base Box, stack of finished boxes | Lid & Base Box: stack of finished boxes |
| `rigid-lid-and-base-gallery-6` | /rigid-boxes/lid-and-base | 4/3 | 2400×1800 | Photo | Lid & Base Box, in a customer's hands | Illustrated board game boxes with a rulebook and cards |
| `rigid-lid-and-base-hero` | /rigid-boxes/lid-and-base | 4/3 | 2400×1800 | Photo | Lid & Base Box on a Pale Silver background, soft light | Black gift boxes and sleeves for bow ties and ties with gold foil logos |
| `rigid-magnetic-closure-gallery-1` | /rigid-boxes/magnetic-closure | 4/3 | 2400×1800 | Photo | Magnetic Closure Box, three-quarter view, lid closed | Navy magnetic closure rigid box with a gold foil logo, shown open and closed |
| `rigid-magnetic-closure-gallery-2` | /rigid-boxes/magnetic-closure | 4/3 | 2400×1800 | Illustration | Magnetic Closure Box, open, product in insert | Magnetic Closure Box: open, product in insert |
| `rigid-magnetic-closure-gallery-3` | /rigid-boxes/magnetic-closure | 4/3 | 2400×1800 | Illustration | Magnetic Closure Box, detail: corner, wrap and finish close-up | Magnetic Closure Box: detail: corner, wrap and finish close-up |
| `rigid-magnetic-closure-gallery-4` | /rigid-boxes/magnetic-closure | 4/3 | 2400×1800 | Illustration | Magnetic Closure Box, top view showing the foil logo | Magnetic Closure Box: top view showing the foil logo |
| `rigid-magnetic-closure-gallery-5` | /rigid-boxes/magnetic-closure | 4/3 | 2400×1800 | Illustration | Magnetic Closure Box, stack of finished boxes | Magnetic Closure Box: stack of finished boxes |
| `rigid-magnetic-closure-gallery-6` | /rigid-boxes/magnetic-closure | 4/3 | 2400×1800 | Illustration | Magnetic Closure Box, in a customer's hands | Magnetic Closure Box: in a customer's hands |
| `rigid-magnetic-closure-hero` | /rigid-boxes/magnetic-closure | 4/3 | 2400×1800 | Photo | Magnetic Closure Box on a Pale Silver background, soft light | Dark green magnetic closure gift box with a gold foil eagle logo, shown open and closed |
| `rigid-shoulder-neck-gallery-1` | /rigid-boxes/shoulder-neck | 4/3 | 2400×1800 | Photo | Shoulder Neck Box, three-quarter view, lid closed | White shoulder-neck box with a gold band between lid and base |
| `rigid-shoulder-neck-gallery-2` | /rigid-boxes/shoulder-neck | 4/3 | 2400×1800 | Photo | Shoulder Neck Box, open, product in insert | White perfume box open to show a raised gold inner neck and fitted tray |
| `rigid-shoulder-neck-gallery-3` | /rigid-boxes/shoulder-neck | 4/3 | 2400×1800 | Illustration | Shoulder Neck Box, detail: corner, wrap and finish close-up | Shoulder Neck Box: detail: corner, wrap and finish close-up |
| `rigid-shoulder-neck-gallery-4` | /rigid-boxes/shoulder-neck | 4/3 | 2400×1800 | Illustration | Shoulder Neck Box, top view showing the foil logo | Shoulder Neck Box: top view showing the foil logo |
| `rigid-shoulder-neck-gallery-5` | /rigid-boxes/shoulder-neck | 4/3 | 2400×1800 | Illustration | Shoulder Neck Box, stack of finished boxes | Shoulder Neck Box: stack of finished boxes |
| `rigid-shoulder-neck-gallery-6` | /rigid-boxes/shoulder-neck | 4/3 | 2400×1800 | Illustration | Shoulder Neck Box, in a customer's hands | Shoulder Neck Box: in a customer's hands |
| `rigid-shoulder-neck-hero` | /rigid-boxes/shoulder-neck | 4/3 | 2400×1800 | Photo | Shoulder Neck Box on a Pale Silver background, soft light | Black shoulder-neck box with a gold band between lid and base |
| `rigid-tube-gallery-1` | /rigid-boxes/tube | 4/3 | 2400×1800 | Photo | Rigid Tube, three-quarter view, lid closed | Two green paper tubes for matcha latte powder with a printed gradient wrap |
| `rigid-tube-gallery-2` | /rigid-boxes/tube | 4/3 | 2400×1800 | Photo | Rigid Tube, open, product in insert | Home fragrance range with floral print: reed diffusers, candles, hand wash and paper tubes |
| `rigid-tube-gallery-3` | /rigid-boxes/tube | 4/3 | 2400×1800 | Illustration | Rigid Tube, detail: corner, wrap and finish close-up | Rigid Tube: detail: corner, wrap and finish close-up |
| `rigid-tube-gallery-4` | /rigid-boxes/tube | 4/3 | 2400×1800 | Illustration | Rigid Tube, top view showing the foil logo | Rigid Tube: top view showing the foil logo |
| `rigid-tube-gallery-5` | /rigid-boxes/tube | 4/3 | 2400×1800 | Illustration | Rigid Tube, stack of finished boxes | Rigid Tube: stack of finished boxes |
| `rigid-tube-gallery-6` | /rigid-boxes/tube | 4/3 | 2400×1800 | Illustration | Rigid Tube, in a customer's hands | Rigid Tube: in a customer's hands |
| `rigid-tube-hero` | /rigid-boxes/tube | 4/3 | 2400×1800 | Photo | Rigid Tube on a Pale Silver background, soft light | Kraft paper tube for an aroma candle with a printed label in sage and blush tones |
| `rigid-window-gallery-1` | /rigid-boxes/window | 4/3 | 2400×1800 | Illustration | Window Rigid Box, three-quarter view, lid closed | Window Rigid Box: three-quarter view, lid closed |
| `rigid-window-gallery-2` | /rigid-boxes/window | 4/3 | 2400×1800 | Illustration | Window Rigid Box, open, product in insert | Window Rigid Box: open, product in insert |
| `rigid-window-gallery-3` | /rigid-boxes/window | 4/3 | 2400×1800 | Illustration | Window Rigid Box, detail: corner, wrap and finish close-up | Window Rigid Box: detail: corner, wrap and finish close-up |
| `rigid-window-gallery-4` | /rigid-boxes/window | 4/3 | 2400×1800 | Illustration | Window Rigid Box, top view showing the foil logo | Window Rigid Box: top view showing the foil logo |
| `rigid-window-gallery-5` | /rigid-boxes/window | 4/3 | 2400×1800 | Illustration | Window Rigid Box, stack of finished boxes | Window Rigid Box: stack of finished boxes |
| `rigid-window-gallery-6` | /rigid-boxes/window | 4/3 | 2400×1800 | Illustration | Window Rigid Box, in a customer's hands | Window Rigid Box: in a customer's hands |
| `rigid-window-hero` | /rigid-boxes/window | 4/3 | 2400×1800 | Photo | Window Rigid Box on a Pale Silver background, soft light | Round copper-textured gift box with three pull-out drawers and a round panel in the lid |

## Printed box pages

| Slot id | Page | Aspect | Size (px) | Now | Shot description | Alt text |
| --- | --- | --- | --- | --- | --- | --- |
| `printed-display-gallery-1` | /printed-boxes/display | 4/3 | 2400×1800 | Illustration | Display Box, printed detail close-up | Display Box: printed detail close-up |
| `printed-display-gallery-2` | /printed-boxes/display | 4/3 | 2400×1800 | Illustration | Display Box, packed with product | Display Box: packed with product |
| `printed-display-gallery-3` | /printed-boxes/display | 4/3 | 2400×1800 | Illustration | Display Box, open, inside print visible | Display Box: open, inside print visible |
| `printed-display-gallery-4` | /printed-boxes/display | 4/3 | 2400×1800 | Illustration | Display Box, flat sheet before folding | Display Box: flat sheet before folding |
| `printed-display-gallery-5` | /printed-boxes/display | 4/3 | 2400×1800 | Illustration | Display Box, stack of finished boxes | Display Box: stack of finished boxes |
| `printed-display-gallery-6` | /printed-boxes/display | 4/3 | 2400×1800 | Photo | Display Box, in use | Red-lit retail wall display stacked with printed coffee bags and cups |
| `printed-display-hero` | /printed-boxes/display | 4/3 | 2400×1800 | Photo | Display Box on a Pale Silver background, soft light | Yellow printed counter display box filled with wrapped chocolate bars |
| `printed-folding-carton-gallery-1` | /printed-boxes/folding-carton | 4/3 | 2400×1800 | Photo | Folding Carton, printed detail close-up | Two stacked folding cartons printed with a wave illustration |
| `printed-folding-carton-gallery-2` | /printed-boxes/folding-carton | 4/3 | 2400×1800 | Photo | Folding Carton, packed with product | Amber glass bottles with illustrated labels beside matching watercolour-print cartons |
| `printed-folding-carton-gallery-3` | /printed-boxes/folding-carton | 4/3 | 2400×1800 | Photo | Folding Carton, open, inside print visible | Rows of pink cosmetic cartons with gold foil script lettering |
| `printed-folding-carton-gallery-4` | /printed-boxes/folding-carton | 4/3 | 2400×1800 | Photo | Folding Carton, flat sheet before folding | Stack of green skincare cartons with white print |
| `printed-folding-carton-gallery-5` | /printed-boxes/folding-carton | 4/3 | 2400×1800 | Photo | Folding Carton, stack of finished boxes | White skincare cartons in a copper wire basket |
| `printed-folding-carton-gallery-6` | /printed-boxes/folding-carton | 4/3 | 2400×1800 | Illustration | Folding Carton, in use | Folding Carton: in use |
| `printed-folding-carton-hero` | /printed-boxes/folding-carton | 4/3 | 2400×1800 | Photo | Folding Carton on a Pale Silver background, soft light | Pink and green soap folding cartons with leaf-shaped die-cut windows showing the bars inside |
| `printed-gable-gallery-1` | /printed-boxes/gable | 4/3 | 2400×1800 | Photo | Gable Box, printed detail close-up | Handmade soap set: printed soap cartons, a kraft drawer box, carrier box and tall gift carton |
| `printed-gable-gallery-2` | /printed-boxes/gable | 4/3 | 2400×1800 | Illustration | Gable Box, packed with product | Gable Box: packed with product |
| `printed-gable-gallery-3` | /printed-boxes/gable | 4/3 | 2400×1800 | Illustration | Gable Box, open, inside print visible | Gable Box: open, inside print visible |
| `printed-gable-gallery-4` | /printed-boxes/gable | 4/3 | 2400×1800 | Illustration | Gable Box, flat sheet before folding | Gable Box: flat sheet before folding |
| `printed-gable-gallery-5` | /printed-boxes/gable | 4/3 | 2400×1800 | Illustration | Gable Box, stack of finished boxes | Gable Box: stack of finished boxes |
| `printed-gable-gallery-6` | /printed-boxes/gable | 4/3 | 2400×1800 | Illustration | Gable Box, in use | Gable Box: in use |
| `printed-gable-hero` | /printed-boxes/gable | 4/3 | 2400×1800 | Photo | Gable Box on a Pale Silver background, soft light | Printed carry box with a handle beside mooncakes on a window sill |
| `printed-mailer-gallery-1` | /printed-boxes/mailer | 4/3 | 2400×1800 | Photo | Mailer Box, printed detail close-up | Kraft mailer box with an illustrated front label on dark stone |
| `printed-mailer-gallery-2` | /printed-boxes/mailer | 4/3 | 2400×1800 | Photo | Mailer Box, packed with product | Teal printed mailer box with a wave pattern and a white address label |
| `printed-mailer-gallery-3` | /printed-boxes/mailer | 4/3 | 2400×1800 | Photo | Mailer Box, open, inside print visible | Floral printed corrugated mailer box with a pink label resting in long grass |
| `printed-mailer-gallery-4` | /printed-boxes/mailer | 4/3 | 2400×1800 | Illustration | Mailer Box, flat sheet before folding | Mailer Box: flat sheet before folding |
| `printed-mailer-gallery-5` | /printed-boxes/mailer | 4/3 | 2400×1800 | Illustration | Mailer Box, stack of finished boxes | Mailer Box: stack of finished boxes |
| `printed-mailer-gallery-6` | /printed-boxes/mailer | 4/3 | 2400×1800 | Illustration | Mailer Box, in use | Mailer Box: in use |
| `printed-mailer-hero` | /printed-boxes/mailer | 4/3 | 2400×1800 | Photo | Printed mailer box closed on paper-coloured backdrop, logo visible on lid | E-commerce unboxing: printed kraft wrap, striped mailer and insert cards laid out flat |
| `printed-pillow-gallery-1` | /printed-boxes/pillow | 4/3 | 2400×1800 | Photo | Pillow Box, printed detail close-up | White pillow box tied with a peach ribbon |
| `printed-pillow-gallery-2` | /printed-boxes/pillow | 4/3 | 2400×1800 | Illustration | Pillow Box, packed with product | Pillow Box: packed with product |
| `printed-pillow-gallery-3` | /printed-boxes/pillow | 4/3 | 2400×1800 | Illustration | Pillow Box, open, inside print visible | Pillow Box: open, inside print visible |
| `printed-pillow-gallery-4` | /printed-boxes/pillow | 4/3 | 2400×1800 | Illustration | Pillow Box, flat sheet before folding | Pillow Box: flat sheet before folding |
| `printed-pillow-gallery-5` | /printed-boxes/pillow | 4/3 | 2400×1800 | Illustration | Pillow Box, stack of finished boxes | Pillow Box: stack of finished boxes |
| `printed-pillow-gallery-6` | /printed-boxes/pillow | 4/3 | 2400×1800 | Illustration | Pillow Box, in use | Pillow Box: in use |
| `printed-pillow-hero` | /printed-boxes/pillow | 4/3 | 2400×1800 | Photo | Pillow Box on a Pale Silver background, soft light | Two white pillow boxes on a green background |
| `printed-shipping-gallery-1` | /printed-boxes/shipping | 4/3 | 2400×1800 | Photo | Shipping Carton, printed detail close-up | Open corrugated shipping box with its flaps folded out |
| `printed-shipping-gallery-2` | /printed-boxes/shipping | 4/3 | 2400×1800 | Photo | Shipping Carton, packed with product | Two stacked corrugated boxes with blank white labels |
| `printed-shipping-gallery-3` | /printed-boxes/shipping | 4/3 | 2400×1800 | Illustration | Shipping Carton, open, inside print visible | Shipping Carton: open, inside print visible |
| `printed-shipping-gallery-4` | /printed-boxes/shipping | 4/3 | 2400×1800 | Illustration | Shipping Carton, flat sheet before folding | Shipping Carton: flat sheet before folding |
| `printed-shipping-gallery-5` | /printed-boxes/shipping | 4/3 | 2400×1800 | Illustration | Shipping Carton, stack of finished boxes | Shipping Carton: stack of finished boxes |
| `printed-shipping-gallery-6` | /printed-boxes/shipping | 4/3 | 2400×1800 | Illustration | Shipping Carton, in use | Shipping Carton: in use |
| `printed-shipping-hero` | /printed-boxes/shipping | 4/3 | 2400×1800 | Photo | Shipping Carton on a Pale Silver background, soft light | Brown corrugated shipping box sealed with orange tape |
| `printed-sleeve-gallery-1` | /printed-boxes/sleeve | 4/3 | 2400×1800 | Photo | Sleeve Box, printed detail close-up | Two stacked folding cartons printed with a wave illustration |
| `printed-sleeve-gallery-2` | /printed-boxes/sleeve | 4/3 | 2400×1800 | Illustration | Sleeve Box, packed with product | Sleeve Box: packed with product |
| `printed-sleeve-gallery-3` | /printed-boxes/sleeve | 4/3 | 2400×1800 | Illustration | Sleeve Box, open, inside print visible | Sleeve Box: open, inside print visible |
| `printed-sleeve-gallery-4` | /printed-boxes/sleeve | 4/3 | 2400×1800 | Illustration | Sleeve Box, flat sheet before folding | Sleeve Box: flat sheet before folding |
| `printed-sleeve-gallery-5` | /printed-boxes/sleeve | 4/3 | 2400×1800 | Illustration | Sleeve Box, stack of finished boxes | Sleeve Box: stack of finished boxes |
| `printed-sleeve-gallery-6` | /printed-boxes/sleeve | 4/3 | 2400×1800 | Illustration | Sleeve Box, in use | Sleeve Box: in use |
| `printed-sleeve-hero` | /printed-boxes/sleeve | 4/3 | 2400×1800 | Photo | Sleeve Box on a Pale Silver background, soft light | Kraft mailer box wrapped in a printed paper sleeve with a handwritten-style message |
| `printed-tuck-end-gallery-1` | /printed-boxes/tuck-end | 4/3 | 2400×1800 | Photo | Tuck End Box, printed detail close-up | Minimal white tuck end carton with fine grey print beside coconuts |
| `printed-tuck-end-gallery-2` | /printed-boxes/tuck-end | 4/3 | 2400×1800 | Photo | Tuck End Box, packed with product | Teal and white skincare cartons with pumice stones on green |
| `printed-tuck-end-gallery-3` | /printed-boxes/tuck-end | 4/3 | 2400×1800 | Photo | Tuck End Box, open, inside print visible | Tall white cartons for argan oil with argan nuts |
| `printed-tuck-end-gallery-4` | /printed-boxes/tuck-end | 4/3 | 2400×1800 | Photo | Tuck End Box, flat sheet before folding | Printed carton for a set of face mask sheets in soft shadow light |
| `printed-tuck-end-gallery-5` | /printed-boxes/tuck-end | 4/3 | 2400×1800 | Photo | Tuck End Box, stack of finished boxes | Small printed cosmetic cartons laid on white fabric |
| `printed-tuck-end-gallery-6` | /printed-boxes/tuck-end | 4/3 | 2400×1800 | Illustration | Tuck End Box, in use | Tuck End Box: in use |
| `printed-tuck-end-hero` | /printed-boxes/tuck-end | 4/3 | 2400×1800 | Photo | Tuck End Box on a Pale Silver background, soft light | Stack of white printed tuck end boxes with black graphics |
| `printed-window-gallery-1` | /printed-boxes/window | 4/3 | 2400×1800 | Photo | Window Box, printed detail close-up | Handmade soap set: printed soap cartons, a kraft drawer box, carrier box and tall gift carton |
| `printed-window-gallery-2` | /printed-boxes/window | 4/3 | 2400×1800 | Illustration | Window Box, packed with product | Window Box: packed with product |
| `printed-window-gallery-3` | /printed-boxes/window | 4/3 | 2400×1800 | Illustration | Window Box, open, inside print visible | Window Box: open, inside print visible |
| `printed-window-gallery-4` | /printed-boxes/window | 4/3 | 2400×1800 | Illustration | Window Box, flat sheet before folding | Window Box: flat sheet before folding |
| `printed-window-gallery-5` | /printed-boxes/window | 4/3 | 2400×1800 | Illustration | Window Box, stack of finished boxes | Window Box: stack of finished boxes |
| `printed-window-gallery-6` | /printed-boxes/window | 4/3 | 2400×1800 | Illustration | Window Box, in use | Window Box: in use |
| `printed-window-hero` | /printed-boxes/window | 4/3 | 2400×1800 | Photo | Window Box on a Pale Silver background, soft light | Pink and green soap folding cartons with leaf-shaped die-cut windows showing the bars inside |

## Service pages

| Slot id | Page | Aspect | Size (px) | Now | Shot description | Alt text |
| --- | --- | --- | --- | --- | --- | --- |
| `service-brand-identity-hero` | /services/brand-identity | 4/3 | 2400×1800 | Photo | Representative brand identity work from a real project | Illustrated folded brochure and brand stickers on a pink background |
| `service-logo-design-hero` | /services/logo-design | 4/3 | 2400×1800 | Photo | Representative logo design work from a real project | White coffee bag with a black logo held up on a country road |

## Industry pages

| Slot id | Page | Aspect | Size (px) | Now | Shot description | Alt text |
| --- | --- | --- | --- | --- | --- | --- |
| `industry-apparel-hero` | /industries/apparel | 4/3 | 2400×1800 | Photo | Apparel product in its box, styled for the category | Black gift boxes and sleeves for bow ties and ties with gold foil logos |
| `industry-candles-hero` | /industries/candles | 4/3 | 2400×1800 | Photo | Candles product in its box, styled for the category | White candle in glass beside a white rigid lid and base box with gold foil script |
| `industry-cbd-hero` | /industries/cbd | 4/3 | 2400×1800 | Photo | CBD product in its box, styled for the category | Salve jars with labels on matching cartons against an orange background |
| `industry-chocolates-hero` | /industries/chocolates | 4/3 | 2400×1800 | Photo | Chocolates product in its box, styled for the category | Chocolate bar in an illustrated wrap on cocoa beans |
| `industry-cosmetics-hero` | /industries/cosmetics | 4/3 | 2400×1800 | Photo | Cosmetics product in its box, styled for the category | Rows of pink cosmetic cartons with gold foil script lettering |
| `industry-electronics-hero` | /industries/electronics | 4/3 | 2400×1800 | Photo | Electronics product in its box, styled for the category | Stack of white printed tuck end boxes with black graphics |
| `industry-food-bakery-hero` | /industries/food-bakery | 4/3 | 2400×1800 | Photo | Food & Bakery product in its box, styled for the category | Two brown printed stand-up pouches for chocolate cookies |
| `industry-gifts-pr-kits-hero` | /industries/gifts-pr-kits | 4/3 | 2400×1800 | Photo | PR Kits & Gifts product in its box, styled for the category | Square gift box printed all over with a watercolour wild flowers design |
| `industry-jewelry-hero` | /industries/jewelry | 4/3 | 2400×1800 | Photo | Jewellery product in its box, styled for the category | Heart pendant necklace in an open lid and base gift box with a black insert |
| `industry-perfume-hero` | /industries/perfume | 4/3 | 2400×1800 | Photo | Perfume product in its box, styled for the category | Home fragrance range with floral print: reed diffusers, candles, hand wash and paper tubes |
| `industry-pharmaceutical-hero` | /industries/pharmaceutical | 4/3 | 2400×1800 | Photo | Pharmaceutical product in its box, styled for the category | Minimal white tuck end carton with fine grey print beside coconuts |
| `industry-supplements-hero` | /industries/supplements | 4/3 | 2400×1800 | Photo | Supplements product in its box, styled for the category | Five colour-coded printed capsule sachets standing on white blocks on a marble surface |
| `industry-watches-hero` | /industries/watches | 4/3 | 2400×1800 | Photo | Watches product in its box, styled for the category | Black chronograph watch in a black gift box |

## Case studies

| Slot id | Page | Aspect | Size (px) | Now | Shot description | Alt text |
| --- | --- | --- | --- | --- | --- | --- |
| `case-barkers-secret-handmade-soap-packaging-cover` | /work/barkers-secret-handmade-soap-packaging | 4/3 | 2400 px long side | Photo | Barker's Secret: Handmade soap packaging set | Handmade soap set: printed soap cartons, a kraft drawer box, carrier box and tall gift carton |
| `case-crampless-tea-kraft-packaging-cover` | /work/crampless-tea-kraft-packaging | 4/3 | 2400 px long side | Photo | Crampless Tea: Kraft tea box and pouches | Long kraft tea box with a printed label and kraft tea pouches with white labels |
| `case-fruits-and-berries-candle-tube-cover` | /work/fruits-and-berries-candle-tube | 4/3 | 2400 px long side | Photo | Fruits & Berries: Kraft tube for an aroma candle | Kraft paper tube for an aroma candle with a printed label in sage and blush tones |
| `case-hip-hip-coffee-pouches-cover` | /work/hip-hip-coffee-pouches | 4/3 | 2400 px long side | Photo | Hip Hip! Coffee: Coffee pouches and brand packaging range | Coffee brand packaging range: printed pouches, takeaway cups and a coffee guide booklet |
| `case-hip-hip-coffee-pouches-gallery-1` | /work/hip-hip-coffee-pouches | 4/3 | 2400 px long side | Photo | Hip Hip! Coffee: Coffee pouches and brand packaging range | Three printed stand-up coffee pouches in navy and orange on a pink background |
| `case-mr-negative-film-box-cartons-cover` | /work/mr-negative-film-box-cartons | 4/3 | 2400 px long side | Photo | Mr. Negative: 35mm film box cartons | Flat printed film box carton laid out on its dieline, with turquoise and orange artwork |
| `case-mr-negative-film-box-cartons-gallery-1` | /work/mr-negative-film-box-cartons | 4/3 | 2400 px long side | Photo | Mr. Negative: 35mm film box cartons | Flat illustrated carton laid out on its dieline, with bold hand-drawn artwork in orange and blue |
| `case-olivia-boutique-kraft-box-sleeve-cover` | /work/olivia-boutique-kraft-box-sleeve | 4/3 | 2400 px long side | Photo | Olivia Boutique: Kraft box with printed sleeve | Kraft mailer box wrapped in a printed paper sleeve with a handwritten-style message |
| `case-springwater-soaps-window-cartons-cover` | /work/springwater-soaps-window-cartons | 4/3 | 2400 px long side | Photo | Springwater Soaps: Window folding cartons for a soap range | Pink and green soap folding cartons with leaf-shaped die-cut windows showing the bars inside |
| `case-submersible-mailer-unboxing-cover` | /work/submersible-mailer-unboxing | 4/3 | 2400 px long side | Photo | Submersible: E-commerce mailer and unboxing kit | E-commerce unboxing: printed kraft wrap, striped mailer and insert cards laid out flat |
| `case-united-gift-club-magnetic-gift-box-cover` | /work/united-gift-club-magnetic-gift-box | 4/3 | 2400 px long side | Photo | United Gift Club: Magnetic closure rigid gift box | Dark green magnetic closure gift box with a gold foil eagle logo, shown open and closed |
| `case-wild-flowers-floral-gift-box-cover` | /work/wild-flowers-floral-gift-box | 4/3 | 2400 px long side | Photo | Wild Flowers: Floral printed gift box | Square gift box printed all over with a watercolour wild flowers design |

## Factory and about

| Slot id | Page | Aspect | Size (px) | Now | Shot description | Alt text |
| --- | --- | --- | --- | --- | --- | --- |
| `factory-corner` | /factory | 4/3 | 1600×1200 | Illustration | Corner pasting machine taping a box corner, macro | Factory step: corners |
| `factory-cut` | /factory | 4/3 | 1600×1200 | Illustration | Die cutter or V-groover cutting greyboard, close on the blade | Factory step: cut |
| `factory-insert` | /factory | 4/3 | 1600×1200 | Illustration | Hands placing an EVA insert into a finished box | Factory step: insert |
| `factory-press` | /about, /factory | 16/9 | 2400×1350 | Illustration | Offset press running, operator at delivery end, wide shot, motion in sheets | Four-colour sheet-fed offset press in the factory |
| `factory-qc` | /factory | 4/3 | 1600×1200 | Illustration | Inspector measuring a box with a caliper, checklist in frame | Factory step: qc |
| `factory-wrap` | /factory | 4/3 | 1600×1200 | Illustration | Operator wrapping a tray in printed paper on the gluing machine | Factory step: wrap |

## Other

| Slot id | Page | Aspect | Size (px) | Now | Shot description | Alt text |
| --- | --- | --- | --- | --- | --- | --- |
| `design-3d-packaging-mockups-1` | /packaging-design/3d-packaging-mockups | 4/3 | 2400×1800 | Photo | 3D Packaging Mockups, hero pack on a Pale Silver background | Amber dropper bottle with a white label beside its tall carton |
| `design-3d-packaging-mockups-2` | /packaging-design/3d-packaging-mockups | 4/3 | 2400×1800 | Photo | 3D Packaging Mockups, range lined up together | Cream squeeze tube for a facial cleanser held in a lab stand |
| `design-3d-packaging-mockups-3` | /packaging-design/3d-packaging-mockups | 4/3 | 2400×1800 | Photo | 3D Packaging Mockups, detail: finish and print close-up | Black airless serum pump bottle with white print on an orange gradient |
| `design-3d-packaging-mockups-4` | /packaging-design/3d-packaging-mockups | 4/3 | 2400×1800 | Photo | 3D Packaging Mockups, open, product in pack | Two green paper tubes for matcha latte powder with a printed gradient wrap |
| `design-3d-packaging-mockups-5` | /packaging-design/3d-packaging-mockups | 4/3 | 2400×1800 | Illustration | 3D Packaging Mockups, in use or on shelf | 3D Packaging Mockups: in use or on shelf |
| `design-3d-packaging-mockups-6` | /packaging-design/3d-packaging-mockups | 4/3 | 2400×1800 | Illustration | 3D Packaging Mockups, flat dieline and artwork | 3D Packaging Mockups: flat dieline and artwork |
| `design-amazon-packaging-design-1` | /packaging-design/amazon-packaging-design | 4/3 | 2400×1800 | Photo | Amazon & E-commerce Packaging, hero pack on a Pale Silver background | Printed poly mailer bag with custom printed packing tapes and a sleeved box |
| `design-amazon-packaging-design-2` | /packaging-design/amazon-packaging-design | 4/3 | 2400×1800 | Photo | Amazon & E-commerce Packaging, range lined up together | Kraft mailer box with an illustrated front label on dark stone |
| `design-amazon-packaging-design-3` | /packaging-design/amazon-packaging-design | 4/3 | 2400×1800 | Photo | Amazon & E-commerce Packaging, detail: finish and print close-up | E-commerce unboxing: printed kraft wrap, striped mailer and insert cards laid out flat |
| `design-amazon-packaging-design-4` | /packaging-design/amazon-packaging-design | 4/3 | 2400×1800 | Illustration | Amazon & E-commerce Packaging, open, product in pack | Amazon & E-commerce Packaging Design: open, product in pack |
| `design-amazon-packaging-design-5` | /packaging-design/amazon-packaging-design | 4/3 | 2400×1800 | Illustration | Amazon & E-commerce Packaging, in use or on shelf | Amazon & E-commerce Packaging Design: in use or on shelf |
| `design-amazon-packaging-design-6` | /packaging-design/amazon-packaging-design | 4/3 | 2400×1800 | Illustration | Amazon & E-commerce Packaging, flat dieline and artwork | Amazon & E-commerce Packaging Design: flat dieline and artwork |
| `design-apparel-packaging-design-1` | /packaging-design/apparel-packaging-design | 4/3 | 2400×1800 | Photo | Apparel & Fashion Packaging, hero pack on a Pale Silver background | Black gift boxes and sleeves for bow ties and ties with gold foil logos |
| `design-apparel-packaging-design-2` | /packaging-design/apparel-packaging-design | 4/3 | 2400×1800 | Photo | Apparel & Fashion Packaging, range lined up together | Kraft paper shopping bags with a green print hanging on a rail |
| `design-apparel-packaging-design-3` | /packaging-design/apparel-packaging-design | 4/3 | 2400×1800 | Photo | Apparel & Fashion Packaging, detail: finish and print close-up | Printed poly mailer bag with custom printed packing tapes and a sleeved box |
| `design-apparel-packaging-design-4` | /packaging-design/apparel-packaging-design | 4/3 | 2400×1800 | Photo | Apparel & Fashion Packaging, open, product in pack | Kraft mailer box wrapped in a printed paper sleeve with a handwritten-style message |
| `design-apparel-packaging-design-5` | /packaging-design/apparel-packaging-design | 4/3 | 2400×1800 | Illustration | Apparel & Fashion Packaging, in use or on shelf | Apparel & Fashion Packaging Design: in use or on shelf |
| `design-apparel-packaging-design-6` | /packaging-design/apparel-packaging-design | 4/3 | 2400×1800 | Illustration | Apparel & Fashion Packaging, flat dieline and artwork | Apparel & Fashion Packaging Design: flat dieline and artwork |
| `design-baby-product-packaging-design-1` | /packaging-design/baby-product-packaging-design | 4/3 | 2400×1800 | Photo | Baby Product Packaging, hero pack on a Pale Silver background | Printed baby care packs beside a stacking toy and a rubber duck |
| `design-baby-product-packaging-design-2` | /packaging-design/baby-product-packaging-design | 4/3 | 2400×1800 | Photo | Baby Product Packaging, range lined up together | Matching shampoo and conditioner pump bottles with cream labels on stone |
| `design-baby-product-packaging-design-3` | /packaging-design/baby-product-packaging-design | 4/3 | 2400×1800 | Photo | Baby Product Packaging, detail: finish and print close-up | White skincare cartons in a copper wire basket |
| `design-baby-product-packaging-design-4` | /packaging-design/baby-product-packaging-design | 4/3 | 2400×1800 | Illustration | Baby Product Packaging, open, product in pack | Baby Product Packaging Design: open, product in pack |
| `design-baby-product-packaging-design-5` | /packaging-design/baby-product-packaging-design | 4/3 | 2400×1800 | Illustration | Baby Product Packaging, in use or on shelf | Baby Product Packaging Design: in use or on shelf |
| `design-baby-product-packaging-design-6` | /packaging-design/baby-product-packaging-design | 4/3 | 2400×1800 | Illustration | Baby Product Packaging, flat dieline and artwork | Baby Product Packaging Design: flat dieline and artwork |
| `design-bakery-confectionery-packaging-design-1` | /packaging-design/bakery-confectionery-packaging-design | 4/3 | 2400×1800 | Photo | Bakery & Confectionery Packaging, hero pack on a Pale Silver background | Two brown printed stand-up pouches for chocolate cookies |
| `design-bakery-confectionery-packaging-design-2` | /packaging-design/bakery-confectionery-packaging-design | 4/3 | 2400×1800 | Photo | Bakery & Confectionery Packaging, range lined up together | Orange, green and pink printed stand-up pouches for a gummy kit |
| `design-bakery-confectionery-packaging-design-3` | /packaging-design/bakery-confectionery-packaging-design | 4/3 | 2400×1800 | Photo | Bakery & Confectionery Packaging, detail: finish and print close-up | Open white printed folding carton filled with individually wrapped sweets |
| `design-bakery-confectionery-packaging-design-4` | /packaging-design/bakery-confectionery-packaging-design | 4/3 | 2400×1800 | Illustration | Bakery & Confectionery Packaging, open, product in pack | Bakery & Confectionery Packaging Design: open, product in pack |
| `design-bakery-confectionery-packaging-design-5` | /packaging-design/bakery-confectionery-packaging-design | 4/3 | 2400×1800 | Photo | Bakery & Confectionery Packaging, in use or on shelf | Pile of brightly printed foil sweet wrappers in blue, yellow and red |
| `design-bakery-confectionery-packaging-design-6` | /packaging-design/bakery-confectionery-packaging-design | 4/3 | 2400×1800 | Photo | Bakery & Confectionery Packaging, flat dieline and artwork | Pink printed cookie box on a sunlit table |
| `design-beverage-packaging-design-1` | /packaging-design/beverage-packaging-design | 4/3 | 2400×1800 | Photo | Beverage & Juice Packaging, hero pack on a Pale Silver background | Orange and navy printed coffee pouches with a matching takeaway cup |
| `design-beverage-packaging-design-2` | /packaging-design/beverage-packaging-design | 4/3 | 2400×1800 | Photo | Beverage & Juice Packaging, range lined up together | Two green paper tubes for matcha latte powder with a printed gradient wrap |
| `design-beverage-packaging-design-3` | /packaging-design/beverage-packaging-design | 4/3 | 2400×1800 | Photo | Beverage & Juice Packaging, detail: finish and print close-up | Gin bottle with a printed label in a water splash |
| `design-beverage-packaging-design-4` | /packaging-design/beverage-packaging-design | 4/3 | 2400×1800 | Photo | Beverage & Juice Packaging, open, product in pack | Printed coffee tin held up in front of warm lights |
| `design-beverage-packaging-design-5` | /packaging-design/beverage-packaging-design | 4/3 | 2400×1800 | Illustration | Beverage & Juice Packaging, in use or on shelf | Beverage & Juice Packaging Design: in use or on shelf |
| `design-beverage-packaging-design-6` | /packaging-design/beverage-packaging-design | 4/3 | 2400×1800 | Photo | Beverage & Juice Packaging, flat dieline and artwork | Row of printed drink cartons with screw caps lined up on a white shelf |
| `design-bottle-label-design-1` | /packaging-design/bottle-label-design | 4/3 | 2400×1800 | Photo | Bottle Label, hero pack on a Pale Silver background | Clear spray bottle of face mist with a white printed label beside flowers |
| `design-bottle-label-design-2` | /packaging-design/bottle-label-design | 4/3 | 2400×1800 | Photo | Bottle Label, range lined up together | Glass serum bottle with a gold and white label lying on wood |
| `design-bottle-label-design-3` | /packaging-design/bottle-label-design | 4/3 | 2400×1800 | Photo | Bottle Label, detail: finish and print close-up | Amber glass bottles with illustrated labels beside matching watercolour-print cartons |
| `design-bottle-label-design-4` | /packaging-design/bottle-label-design | 4/3 | 2400×1800 | Photo | Bottle Label, open, product in pack | Gin bottle with a printed label in a water splash |
| `design-bottle-label-design-5` | /packaging-design/bottle-label-design | 4/3 | 2400×1800 | Photo | Bottle Label, in use or on shelf | Serum dropper bottles beside white folding cartons printed with an orange tree illustration |
| `design-bottle-label-design-6` | /packaging-design/bottle-label-design | 4/3 | 2400×1800 | Illustration | Bottle Label, flat dieline and artwork | Bottle Label Design: flat dieline and artwork |
| `design-box-packaging-design-1` | /packaging-design/box-packaging-design | 4/3 | 2400×1800 | Photo | Box Packaging, hero pack on a Pale Silver background | Two stacked folding cartons printed with a wave illustration |
| `design-box-packaging-design-2` | /packaging-design/box-packaging-design | 4/3 | 2400×1800 | Photo | Box Packaging, range lined up together | Dark green magnetic closure gift box with a gold foil eagle logo, shown open and closed |
| `design-box-packaging-design-3` | /packaging-design/box-packaging-design | 4/3 | 2400×1800 | Photo | Box Packaging, detail: finish and print close-up | Teal printed mailer box with a wave pattern and a white address label |
| `design-box-packaging-design-4` | /packaging-design/box-packaging-design | 4/3 | 2400×1800 | Photo | Box Packaging, open, product in pack | Minimal white tuck end carton with fine grey print beside coconuts |
| `design-box-packaging-design-5` | /packaging-design/box-packaging-design | 4/3 | 2400×1800 | Photo | Box Packaging, in use or on shelf | Stack of white printed tuck end boxes with black graphics |
| `design-box-packaging-design-6` | /packaging-design/box-packaging-design | 4/3 | 2400×1800 | Photo | Box Packaging, flat dieline and artwork | Pink and green soap folding cartons with leaf-shaped die-cut windows showing the bars inside |
| `design-can-tin-design-1` | /packaging-design/can-tin-design | 4/3 | 2400×1800 | Photo | Can & Tin, hero pack on a Pale Silver background | Printed coffee tin on a dark desk beside a laptop |
| `design-can-tin-design-2` | /packaging-design/can-tin-design | 4/3 | 2400×1800 | Photo | Can & Tin, range lined up together | Printed coffee tin held up in front of warm lights |
| `design-can-tin-design-3` | /packaging-design/can-tin-design | 4/3 | 2400×1800 | Illustration | Can & Tin, detail: finish and print close-up | Can & Tin Design: detail: finish and print close-up |
| `design-can-tin-design-4` | /packaging-design/can-tin-design | 4/3 | 2400×1800 | Illustration | Can & Tin, open, product in pack | Can & Tin Design: open, product in pack |
| `design-can-tin-design-5` | /packaging-design/can-tin-design | 4/3 | 2400×1800 | Illustration | Can & Tin, in use or on shelf | Can & Tin Design: in use or on shelf |
| `design-can-tin-design-6` | /packaging-design/can-tin-design | 4/3 | 2400×1800 | Illustration | Can & Tin, flat dieline and artwork | Can & Tin Design: flat dieline and artwork |
| `design-candle-packaging-design-1` | /packaging-design/candle-packaging-design | 4/3 | 2400×1800 | Photo | Candle Packaging, hero pack on a Pale Silver background | White candle in glass beside a white rigid lid and base box with gold foil script |
| `design-candle-packaging-design-2` | /packaging-design/candle-packaging-design | 4/3 | 2400×1800 | Photo | Candle Packaging, range lined up together | Home fragrance range with floral print: reed diffusers, candles, hand wash and paper tubes |
| `design-candle-packaging-design-3` | /packaging-design/candle-packaging-design | 4/3 | 2400×1800 | Photo | Candle Packaging, detail: finish and print close-up | Minimal white candle carton with a soft green print |
| `design-candle-packaging-design-4` | /packaging-design/candle-packaging-design | 4/3 | 2400×1800 | Photo | Candle Packaging, open, product in pack | Kraft paper tube for an aroma candle with a printed label in sage and blush tones |
| `design-candle-packaging-design-5` | /packaging-design/candle-packaging-design | 4/3 | 2400×1800 | Illustration | Candle Packaging, in use or on shelf | Candle Packaging Design: in use or on shelf |
| `design-candle-packaging-design-6` | /packaging-design/candle-packaging-design | 4/3 | 2400×1800 | Illustration | Candle Packaging, flat dieline and artwork | Candle Packaging Design: flat dieline and artwork |
| `design-cbd-packaging-design-1` | /packaging-design/cbd-packaging-design | 4/3 | 2400×1800 | Photo | CBD & Hemp Packaging, hero pack on a Pale Silver background | Grid of green printed cartons on a lilac and green set |
| `design-cbd-packaging-design-2` | /packaging-design/cbd-packaging-design | 4/3 | 2400×1800 | Photo | CBD & Hemp Packaging, range lined up together | Navy dropper bottles and a jar with white labels for hemp skincare |
| `design-cbd-packaging-design-3` | /packaging-design/cbd-packaging-design | 4/3 | 2400×1800 | Photo | CBD & Hemp Packaging, detail: finish and print close-up | Salve jars with labels on matching cartons against an orange background |
| `design-cbd-packaging-design-4` | /packaging-design/cbd-packaging-design | 4/3 | 2400×1800 | Photo | CBD & Hemp Packaging, open, product in pack | Tincture bottles and cartons laid out on stone |
| `design-cbd-packaging-design-5` | /packaging-design/cbd-packaging-design | 4/3 | 2400×1800 | Photo | CBD & Hemp Packaging, in use or on shelf | Black and yellow serum cartons around a matching bottle |
| `design-cbd-packaging-design-6` | /packaging-design/cbd-packaging-design | 4/3 | 2400×1800 | Photo | CBD & Hemp Packaging, flat dieline and artwork | Small white skincare carton resting among green leaves |
| `design-chocolate-packaging-design-1` | /packaging-design/chocolate-packaging-design | 4/3 | 2400×1800 | Photo | Chocolate Packaging, hero pack on a Pale Silver background | Mint chocolate bar wrap with a bird illustration on a leaf |
| `design-chocolate-packaging-design-2` | /packaging-design/chocolate-packaging-design | 4/3 | 2400×1800 | Photo | Chocolate Packaging, range lined up together | Chocolate bar in an illustrated wrap on cocoa beans |
| `design-chocolate-packaging-design-3` | /packaging-design/chocolate-packaging-design | 4/3 | 2400×1800 | Photo | Chocolate Packaging, detail: finish and print close-up | Three chocolate bar wrappers on a wooden table with flowers |
| `design-chocolate-packaging-design-4` | /packaging-design/chocolate-packaging-design | 4/3 | 2400×1800 | Photo | Chocolate Packaging, open, product in pack | Yellow printed counter display box filled with wrapped chocolate bars |
| `design-chocolate-packaging-design-5` | /packaging-design/chocolate-packaging-design | 4/3 | 2400×1800 | Photo | Chocolate Packaging, in use or on shelf | Two brown printed stand-up pouches for chocolate cookies |
| `design-chocolate-packaging-design-6` | /packaging-design/chocolate-packaging-design | 4/3 | 2400×1800 | Illustration | Chocolate Packaging, flat dieline and artwork | Chocolate Packaging Design: flat dieline and artwork |
| `design-coffee-tea-packaging-design-1` | /packaging-design/coffee-tea-packaging-design | 4/3 | 2400×1800 | Photo | Coffee & Tea Packaging, hero pack on a Pale Silver background | Long kraft tea box with a printed label and kraft tea pouches with white labels |
| `design-coffee-tea-packaging-design-2` | /packaging-design/coffee-tea-packaging-design | 4/3 | 2400×1800 | Photo | Coffee & Tea Packaging, range lined up together | Coffee brand packaging range: printed pouches, takeaway cups and a coffee guide booklet |
| `design-coffee-tea-packaging-design-3` | /packaging-design/coffee-tea-packaging-design | 4/3 | 2400×1800 | Photo | Coffee & Tea Packaging, detail: finish and print close-up | Espresso coffee bag with an illustrated botanical print |
| `design-coffee-tea-packaging-design-4` | /packaging-design/coffee-tea-packaging-design | 4/3 | 2400×1800 | Photo | Coffee & Tea Packaging, open, product in pack | Black stand-up coffee pouch with a printed front label on a wooden table |
| `design-coffee-tea-packaging-design-5` | /packaging-design/coffee-tea-packaging-design | 4/3 | 2400×1800 | Photo | Coffee & Tea Packaging, in use or on shelf | Orange and navy printed coffee pouches with a matching takeaway cup |
| `design-coffee-tea-packaging-design-6` | /packaging-design/coffee-tea-packaging-design | 4/3 | 2400×1800 | Photo | Coffee & Tea Packaging, flat dieline and artwork | White flat-bottom coffee pouch with a printed blend label |
| `design-cosmetic-packaging-design-1` | /packaging-design/cosmetic-packaging-design | 4/3 | 2400×1800 | Photo | Cosmetic Packaging, hero pack on a Pale Silver background | Rows of pink cosmetic cartons with gold foil script lettering |
| `design-cosmetic-packaging-design-2` | /packaging-design/cosmetic-packaging-design | 4/3 | 2400×1800 | Photo | Cosmetic Packaging, range lined up together | Stack of green skincare cartons with white print |
| `design-cosmetic-packaging-design-3` | /packaging-design/cosmetic-packaging-design | 4/3 | 2400×1800 | Photo | Cosmetic Packaging, detail: finish and print close-up | White skincare cartons in a copper wire basket |
| `design-cosmetic-packaging-design-4` | /packaging-design/cosmetic-packaging-design | 4/3 | 2400×1800 | Photo | Cosmetic Packaging, open, product in pack | Minimal white and pastel skincare cartons on white |
| `design-cosmetic-packaging-design-5` | /packaging-design/cosmetic-packaging-design | 4/3 | 2400×1800 | Photo | Cosmetic Packaging, in use or on shelf | Four printed cosmetic squeeze tubes on a cork background |
| `design-cosmetic-packaging-design-6` | /packaging-design/cosmetic-packaging-design | 4/3 | 2400×1800 | Photo | Cosmetic Packaging, flat dieline and artwork | Small printed cosmetic cartons laid on white fabric |
| `design-electronics-packaging-design-1` | /packaging-design/electronics-packaging-design | 4/3 | 2400×1800 | Photo | Electronics Packaging, hero pack on a Pale Silver background | Stack of white printed tuck end boxes with black graphics |
| `design-electronics-packaging-design-2` | /packaging-design/electronics-packaging-design | 4/3 | 2400×1800 | Photo | Electronics Packaging, range lined up together | Teal printed mailer box with a wave pattern and a white address label |
| `design-electronics-packaging-design-3` | /packaging-design/electronics-packaging-design | 4/3 | 2400×1800 | Photo | Electronics Packaging, detail: finish and print close-up | Black and yellow serum cartons around a matching bottle |
| `design-electronics-packaging-design-4` | /packaging-design/electronics-packaging-design | 4/3 | 2400×1800 | Illustration | Electronics Packaging, open, product in pack | Electronics Packaging Design: open, product in pack |
| `design-electronics-packaging-design-5` | /packaging-design/electronics-packaging-design | 4/3 | 2400×1800 | Illustration | Electronics Packaging, in use or on shelf | Electronics Packaging Design: in use or on shelf |
| `design-electronics-packaging-design-6` | /packaging-design/electronics-packaging-design | 4/3 | 2400×1800 | Photo | Electronics Packaging, flat dieline and artwork | White electronics box with a black printed sleeve and product inside |
| `design-food-packaging-design-1` | /packaging-design/food-packaging-design | 4/3 | 2400×1800 | Photo | Food Packaging, hero pack on a Pale Silver background | Red printed snack pouches on a market stall |
| `design-food-packaging-design-2` | /packaging-design/food-packaging-design | 4/3 | 2400×1800 | Photo | Food Packaging, range lined up together | Two brown printed stand-up pouches for chocolate cookies |
| `design-food-packaging-design-3` | /packaging-design/food-packaging-design | 4/3 | 2400×1800 | Photo | Food Packaging, detail: finish and print close-up | Open white printed folding carton filled with individually wrapped sweets |
| `design-food-packaging-design-4` | /packaging-design/food-packaging-design | 4/3 | 2400×1800 | Photo | Food Packaging, open, product in pack | Three kraft paper coffee sachets with printed flavour labels beside a pink vase |
| `design-food-packaging-design-5` | /packaging-design/food-packaging-design | 4/3 | 2400×1800 | Photo | Food Packaging, in use or on shelf | Printed foil snack bag for potato sticks on a grey-green background |
| `design-food-packaging-design-6` | /packaging-design/food-packaging-design | 4/3 | 2400×1800 | Photo | Food Packaging, flat dieline and artwork | Glass food jars with printed wrap labels on a store shelf |
| `design-gift-box-pr-kit-design-1` | /packaging-design/gift-box-pr-kit-design | 4/3 | 2400×1800 | Photo | Gift Box & PR Kit, hero pack on a Pale Silver background | Square gift box printed all over with a watercolour wild flowers design |
| `design-gift-box-pr-kit-design-2` | /packaging-design/gift-box-pr-kit-design | 4/3 | 2400×1800 | Photo | Gift Box & PR Kit, range lined up together | Black gift boxes and sleeves for bow ties and ties with gold foil logos |
| `design-gift-box-pr-kit-design-3` | /packaging-design/gift-box-pr-kit-design | 4/3 | 2400×1800 | Photo | Gift Box & PR Kit, detail: finish and print close-up | Dark green magnetic closure gift box with a gold foil eagle logo, shown open and closed |
| `design-gift-box-pr-kit-design-4` | /packaging-design/gift-box-pr-kit-design | 4/3 | 2400×1800 | Photo | Gift Box & PR Kit, open, product in pack | Floral printed corrugated mailer box with a pink label resting in long grass |
| `design-gift-box-pr-kit-design-5` | /packaging-design/gift-box-pr-kit-design | 4/3 | 2400×1800 | Photo | Gift Box & PR Kit, in use or on shelf | White candle in glass beside a white rigid lid and base box with gold foil script |
| `design-gift-box-pr-kit-design-6` | /packaging-design/gift-box-pr-kit-design | 4/3 | 2400×1800 | Photo | Gift Box & PR Kit, flat dieline and artwork | Printed swing tag tied with string to a kraft gift box |
| `design-hair-care-packaging-design-1` | /packaging-design/hair-care-packaging-design | 4/3 | 2400×1800 | Photo | Hair Care Packaging, hero pack on a Pale Silver background | Amber pump bottle with a cream label held up at sunset |
| `design-hair-care-packaging-design-2` | /packaging-design/hair-care-packaging-design | 4/3 | 2400×1800 | Photo | Hair Care Packaging, range lined up together | Matching shampoo and conditioner pump bottles with cream labels on stone |
| `design-hair-care-packaging-design-3` | /packaging-design/hair-care-packaging-design | 4/3 | 2400×1800 | Photo | Hair Care Packaging, detail: finish and print close-up | Tall white cartons for argan oil with argan nuts |
| `design-hair-care-packaging-design-4` | /packaging-design/hair-care-packaging-design | 4/3 | 2400×1800 | Illustration | Hair Care Packaging, open, product in pack | Hair Care Packaging Design: open, product in pack |
| `design-hair-care-packaging-design-5` | /packaging-design/hair-care-packaging-design | 4/3 | 2400×1800 | Illustration | Hair Care Packaging, in use or on shelf | Hair Care Packaging Design: in use or on shelf |
| `design-hair-care-packaging-design-6` | /packaging-design/hair-care-packaging-design | 4/3 | 2400×1800 | Photo | Hair Care Packaging, flat dieline and artwork | Two people holding colourful printed hair care cans and tubes |
| `design-household-cleaning-packaging-design-1` | /packaging-design/household-cleaning-packaging-design | 4/3 | 2400×1800 | Photo | Household & Cleaning Product Packaging, hero pack on a Pale Silver background | Matching shampoo and conditioner pump bottles with cream labels on stone |
| `design-household-cleaning-packaging-design-2` | /packaging-design/household-cleaning-packaging-design | 4/3 | 2400×1800 | Photo | Household & Cleaning Product Packaging, range lined up together | Home fragrance range with floral print: reed diffusers, candles, hand wash and paper tubes |
| `design-household-cleaning-packaging-design-3` | /packaging-design/household-cleaning-packaging-design | 4/3 | 2400×1800 | Photo | Household & Cleaning Product Packaging, detail: finish and print close-up | Clear spray bottle of face mist with a white printed label beside flowers |
| `design-household-cleaning-packaging-design-4` | /packaging-design/household-cleaning-packaging-design | 4/3 | 2400×1800 | Illustration | Household & Cleaning Product Packaging, open, product in pack | Household & Cleaning Product Packaging Design: open, product in pack |
| `design-household-cleaning-packaging-design-5` | /packaging-design/household-cleaning-packaging-design | 4/3 | 2400×1800 | Illustration | Household & Cleaning Product Packaging, in use or on shelf | Household & Cleaning Product Packaging Design: in use or on shelf |
| `design-household-cleaning-packaging-design-6` | /packaging-design/household-cleaning-packaging-design | 4/3 | 2400×1800 | Illustration | Household & Cleaning Product Packaging, flat dieline and artwork | Household & Cleaning Product Packaging Design: flat dieline and artwork |
| `design-jar-label-design-1` | /packaging-design/jar-label-design | 4/3 | 2400×1800 | Photo | Jar Label, hero pack on a Pale Silver background | Navy dropper bottles and a jar with white labels for hemp skincare |
| `design-jar-label-design-2` | /packaging-design/jar-label-design | 4/3 | 2400×1800 | Photo | Jar Label, range lined up together | Two amber dropper bottles and a jar with orange labels in front of a red curtain |
| `design-jar-label-design-3` | /packaging-design/jar-label-design | 4/3 | 2400×1800 | Photo | Jar Label, detail: finish and print close-up | Salve jars with labels on matching cartons against an orange background |
| `design-jar-label-design-4` | /packaging-design/jar-label-design | 4/3 | 2400×1800 | Illustration | Jar Label, open, product in pack | Jar Label Design: open, product in pack |
| `design-jar-label-design-5` | /packaging-design/jar-label-design | 4/3 | 2400×1800 | Illustration | Jar Label, in use or on shelf | Jar Label Design: in use or on shelf |
| `design-jar-label-design-6` | /packaging-design/jar-label-design | 4/3 | 2400×1800 | Photo | Jar Label, flat dieline and artwork | Glass food jars with printed wrap labels on a store shelf |
| `design-jewelry-packaging-design-1` | /packaging-design/jewelry-packaging-design | 4/3 | 2400×1800 | Photo | Jewelry Packaging, hero pack on a Pale Silver background | Heart pendant necklace in an open lid and base gift box with a black insert |
| `design-jewelry-packaging-design-2` | /packaging-design/jewelry-packaging-design | 4/3 | 2400×1800 | Photo | Jewelry Packaging, range lined up together | Origami crane earrings on a white card in a black gift box |
| `design-jewelry-packaging-design-3` | /packaging-design/jewelry-packaging-design | 4/3 | 2400×1800 | Photo | Jewelry Packaging, detail: finish and print close-up | Navy magnetic closure rigid box with a gold foil logo, shown open and closed |
| `design-jewelry-packaging-design-4` | /packaging-design/jewelry-packaging-design | 4/3 | 2400×1800 | Illustration | Jewelry Packaging, open, product in pack | Jewelry Packaging Design: open, product in pack |
| `design-jewelry-packaging-design-5` | /packaging-design/jewelry-packaging-design | 4/3 | 2400×1800 | Illustration | Jewelry Packaging, in use or on shelf | Jewelry Packaging Design: in use or on shelf |
| `design-jewelry-packaging-design-6` | /packaging-design/jewelry-packaging-design | 4/3 | 2400×1800 | Illustration | Jewelry Packaging, flat dieline and artwork | Jewelry Packaging Design: flat dieline and artwork |
| `design-label-design-1` | /packaging-design/label-design | 4/3 | 2400×1800 | Photo | Label, hero pack on a Pale Silver background | Glass serum bottle with a gold and white label lying on wood |
| `design-label-design-2` | /packaging-design/label-design | 4/3 | 2400×1800 | Photo | Label, range lined up together | Gin bottle with a printed label in a water splash |
| `design-label-design-3` | /packaging-design/label-design | 4/3 | 2400×1800 | Photo | Label, detail: finish and print close-up | Salve jars with labels on matching cartons against an orange background |
| `design-label-design-4` | /packaging-design/label-design | 4/3 | 2400×1800 | Photo | Label, open, product in pack | Clear spray bottle of face mist with a white printed label beside flowers |
| `design-label-design-5` | /packaging-design/label-design | 4/3 | 2400×1800 | Photo | Label, in use or on shelf | Black stand-up coffee pouch with a printed front label on a wooden table |
| `design-label-design-6` | /packaging-design/label-design | 4/3 | 2400×1800 | Photo | Label, flat dieline and artwork | Navy dropper bottles and a jar with white labels for hemp skincare |
| `design-luxury-packaging-design-1` | /packaging-design/luxury-packaging-design | 4/3 | 2400×1800 | Photo | Luxury Packaging, hero pack on a Pale Silver background | Dark green magnetic closure gift box with a gold foil eagle logo, shown open and closed |
| `design-luxury-packaging-design-2` | /packaging-design/luxury-packaging-design | 4/3 | 2400×1800 | Photo | Luxury Packaging, range lined up together | Navy magnetic closure rigid box with a gold foil logo, shown open and closed |
| `design-luxury-packaging-design-3` | /packaging-design/luxury-packaging-design | 4/3 | 2400×1800 | Photo | Luxury Packaging, detail: finish and print close-up | Black gift boxes and sleeves for bow ties and ties with gold foil logos |
| `design-luxury-packaging-design-4` | /packaging-design/luxury-packaging-design | 4/3 | 2400×1800 | Photo | Luxury Packaging, open, product in pack | White candle in glass beside a white rigid lid and base box with gold foil script |
| `design-luxury-packaging-design-5` | /packaging-design/luxury-packaging-design | 4/3 | 2400×1800 | Photo | Luxury Packaging, in use or on shelf | Mint chocolate bar wrap with a bird illustration on a leaf |
| `design-luxury-packaging-design-6` | /packaging-design/luxury-packaging-design | 4/3 | 2400×1800 | Illustration | Luxury Packaging, flat dieline and artwork | Luxury Packaging Design: flat dieline and artwork |
| `design-makeup-packaging-design-1` | /packaging-design/makeup-packaging-design | 4/3 | 2400×1800 | Photo | Makeup Packaging, hero pack on a Pale Silver background | Four printed cosmetic squeeze tubes on a cork background |
| `design-makeup-packaging-design-2` | /packaging-design/makeup-packaging-design | 4/3 | 2400×1800 | Photo | Makeup Packaging, range lined up together | Rows of pink cosmetic cartons with gold foil script lettering |
| `design-makeup-packaging-design-3` | /packaging-design/makeup-packaging-design | 4/3 | 2400×1800 | Photo | Makeup Packaging, detail: finish and print close-up | Small printed cosmetic cartons laid on white fabric |
| `design-makeup-packaging-design-4` | /packaging-design/makeup-packaging-design | 4/3 | 2400×1800 | Photo | Makeup Packaging, open, product in pack | Pink and amber skincare bottles, tube and jar with matching labels on weathered wood |
| `design-makeup-packaging-design-5` | /packaging-design/makeup-packaging-design | 4/3 | 2400×1800 | Illustration | Makeup Packaging, in use or on shelf | Makeup Packaging Design: in use or on shelf |
| `design-makeup-packaging-design-6` | /packaging-design/makeup-packaging-design | 4/3 | 2400×1800 | Illustration | Makeup Packaging, flat dieline and artwork | Makeup Packaging Design: flat dieline and artwork |
| `design-packaging-brand-strategy-1` | /packaging-design/packaging-brand-strategy | 4/3 | 2400×1800 | Photo | Packaging Brand Strategy, hero pack on a Pale Silver background | Coffee brand packaging range: printed pouches, takeaway cups and a coffee guide booklet |
| `design-packaging-brand-strategy-2` | /packaging-design/packaging-brand-strategy | 4/3 | 2400×1800 | Photo | Packaging Brand Strategy, range lined up together | Illustrated folded brochure and brand stickers on a pink background |
| `design-packaging-brand-strategy-3` | /packaging-design/packaging-brand-strategy | 4/3 | 2400×1800 | Photo | Packaging Brand Strategy, detail: finish and print close-up | Home fragrance range with floral print: reed diffusers, candles, hand wash and paper tubes |
| `design-packaging-brand-strategy-4` | /packaging-design/packaging-brand-strategy | 4/3 | 2400×1800 | Illustration | Packaging Brand Strategy, open, product in pack | Packaging Brand Strategy: open, product in pack |
| `design-packaging-brand-strategy-5` | /packaging-design/packaging-brand-strategy | 4/3 | 2400×1800 | Illustration | Packaging Brand Strategy, in use or on shelf | Packaging Brand Strategy: in use or on shelf |
| `design-packaging-brand-strategy-6` | /packaging-design/packaging-brand-strategy | 4/3 | 2400×1800 | Illustration | Packaging Brand Strategy, flat dieline and artwork | Packaging Brand Strategy: flat dieline and artwork |
| `design-packaging-range-design-1` | /packaging-design/packaging-range-design | 4/3 | 2400×1800 | Photo | Packaging Range & SKU Extension, hero pack on a Pale Silver background | Two white coffee bags with a leaf print against a brick wall |
| `design-packaging-range-design-2` | /packaging-design/packaging-range-design | 4/3 | 2400×1800 | Photo | Packaging Range & SKU Extension, range lined up together | Five colour-coded printed capsule sachets standing on white blocks on a marble surface |
| `design-packaging-range-design-3` | /packaging-design/packaging-range-design | 4/3 | 2400×1800 | Photo | Packaging Range & SKU Extension, detail: finish and print close-up | Orange, green and pink printed stand-up pouches for a gummy kit |
| `design-packaging-range-design-4` | /packaging-design/packaging-range-design | 4/3 | 2400×1800 | Photo | Packaging Range & SKU Extension, open, product in pack | Three flat-bottom pouches for a nutrition shake with bold product illustrations |
| `design-packaging-range-design-5` | /packaging-design/packaging-range-design | 4/3 | 2400×1800 | Photo | Packaging Range & SKU Extension, in use or on shelf | Colourful illustrated protein bar wrappers in printed flexible film, fanned out on white |
| `design-packaging-range-design-6` | /packaging-design/packaging-range-design | 4/3 | 2400×1800 | Illustration | Packaging Range & SKU Extension, flat dieline and artwork | Packaging Range & SKU Extension Design: flat dieline and artwork |
| `design-packaging-redesign-1` | /packaging-design/packaging-redesign | 4/3 | 2400×1800 | Photo | Packaging Redesign, hero pack on a Pale Silver background | Amber glass bottles with illustrated labels beside matching watercolour-print cartons |
| `design-packaging-redesign-2` | /packaging-design/packaging-redesign | 4/3 | 2400×1800 | Photo | Packaging Redesign, range lined up together | Two white coffee bags with a leaf print against a brick wall |
| `design-packaging-redesign-3` | /packaging-design/packaging-redesign | 4/3 | 2400×1800 | Photo | Packaging Redesign, detail: finish and print close-up | Stack of green skincare cartons with white print |
| `design-packaging-redesign-4` | /packaging-design/packaging-redesign | 4/3 | 2400×1800 | Illustration | Packaging Redesign, open, product in pack | Packaging Redesign: open, product in pack |
| `design-packaging-redesign-5` | /packaging-design/packaging-redesign | 4/3 | 2400×1800 | Illustration | Packaging Redesign, in use or on shelf | Packaging Redesign: in use or on shelf |
| `design-packaging-redesign-6` | /packaging-design/packaging-redesign | 4/3 | 2400×1800 | Illustration | Packaging Redesign, flat dieline and artwork | Packaging Redesign: flat dieline and artwork |
| `design-perfume-fragrance-packaging-design-1` | /packaging-design/perfume-fragrance-packaging-design | 4/3 | 2400×1800 | Photo | Perfume & Fragrance Packaging, hero pack on a Pale Silver background | Home fragrance range with floral print: reed diffusers, candles, hand wash and paper tubes |
| `design-perfume-fragrance-packaging-design-2` | /packaging-design/perfume-fragrance-packaging-design | 4/3 | 2400×1800 | Photo | Perfume & Fragrance Packaging, range lined up together | Serum dropper bottles beside white folding cartons printed with an orange tree illustration |
| `design-perfume-fragrance-packaging-design-3` | /packaging-design/perfume-fragrance-packaging-design | 4/3 | 2400×1800 | Photo | Perfume & Fragrance Packaging, detail: finish and print close-up | Navy magnetic closure rigid box with a gold foil logo, shown open and closed |
| `design-perfume-fragrance-packaging-design-4` | /packaging-design/perfume-fragrance-packaging-design | 4/3 | 2400×1800 | Illustration | Perfume & Fragrance Packaging, open, product in pack | Perfume & Fragrance Packaging Design: open, product in pack |
| `design-perfume-fragrance-packaging-design-5` | /packaging-design/perfume-fragrance-packaging-design | 4/3 | 2400×1800 | Illustration | Perfume & Fragrance Packaging, in use or on shelf | Perfume & Fragrance Packaging Design: in use or on shelf |
| `design-perfume-fragrance-packaging-design-6` | /packaging-design/perfume-fragrance-packaging-design | 4/3 | 2400×1800 | Photo | Perfume & Fragrance Packaging, flat dieline and artwork | Black and white photo of a glass perfume bottle with a printed label on a shelf |
| `design-pet-food-packaging-design-1` | /packaging-design/pet-food-packaging-design | 4/3 | 2400×1800 | Photo | Pet Product Packaging, hero pack on a Pale Silver background | Kraft pouch of dog treats with a clear window, lying on grass |
| `design-pet-food-packaging-design-2` | /packaging-design/pet-food-packaging-design | 4/3 | 2400×1800 | Photo | Pet Product Packaging, range lined up together | Orange, green and pink printed stand-up pouches for a gummy kit |
| `design-pet-food-packaging-design-3` | /packaging-design/pet-food-packaging-design | 4/3 | 2400×1800 | Photo | Pet Product Packaging, detail: finish and print close-up | Red printed snack pouches on a market stall |
| `design-pet-food-packaging-design-4` | /packaging-design/pet-food-packaging-design | 4/3 | 2400×1800 | Illustration | Pet Product Packaging, open, product in pack | Pet Product Packaging Design: open, product in pack |
| `design-pet-food-packaging-design-5` | /packaging-design/pet-food-packaging-design | 4/3 | 2400×1800 | Illustration | Pet Product Packaging, in use or on shelf | Pet Product Packaging Design: in use or on shelf |
| `design-pet-food-packaging-design-6` | /packaging-design/pet-food-packaging-design | 4/3 | 2400×1800 | Illustration | Pet Product Packaging, flat dieline and artwork | Pet Product Packaging Design: flat dieline and artwork |
| `design-pharmaceutical-packaging-design-1` | /packaging-design/pharmaceutical-packaging-design | 4/3 | 2400×1800 | Photo | Pharmaceutical Packaging, hero pack on a Pale Silver background | Minimal white and pastel skincare cartons on white |
| `design-pharmaceutical-packaging-design-2` | /packaging-design/pharmaceutical-packaging-design | 4/3 | 2400×1800 | Photo | Pharmaceutical Packaging, range lined up together | Five colour-coded printed capsule sachets standing on white blocks on a marble surface |
| `design-pharmaceutical-packaging-design-3` | /packaging-design/pharmaceutical-packaging-design | 4/3 | 2400×1800 | Photo | Pharmaceutical Packaging, detail: finish and print close-up | Minimal white tuck end carton with fine grey print beside coconuts |
| `design-pharmaceutical-packaging-design-4` | /packaging-design/pharmaceutical-packaging-design | 4/3 | 2400×1800 | Photo | Pharmaceutical Packaging, open, product in pack | Tall white cartons for argan oil with argan nuts |
| `design-pharmaceutical-packaging-design-5` | /packaging-design/pharmaceutical-packaging-design | 4/3 | 2400×1800 | Illustration | Pharmaceutical Packaging, in use or on shelf | Pharmaceutical Packaging Design: in use or on shelf |
| `design-pharmaceutical-packaging-design-6` | /packaging-design/pharmaceutical-packaging-design | 4/3 | 2400×1800 | Illustration | Pharmaceutical Packaging, flat dieline and artwork | Pharmaceutical Packaging Design: flat dieline and artwork |
| `design-pouch-packaging-design-1` | /packaging-design/pouch-packaging-design | 4/3 | 2400×1800 | Photo | Pouch & Sachet, hero pack on a Pale Silver background | Three printed stand-up coffee pouches in navy and orange on a pink background |
| `design-pouch-packaging-design-2` | /packaging-design/pouch-packaging-design | 4/3 | 2400×1800 | Photo | Pouch & Sachet, range lined up together | Yellow face mask sachet with a printed front panel |
| `design-pouch-packaging-design-3` | /packaging-design/pouch-packaging-design | 4/3 | 2400×1800 | Photo | Pouch & Sachet, detail: finish and print close-up | Red printed coffee pouch and a striped paper cup on yellow |
| `design-pouch-packaging-design-4` | /packaging-design/pouch-packaging-design | 4/3 | 2400×1800 | Photo | Pouch & Sachet, open, product in pack | Orange, green and pink printed stand-up pouches for a gummy kit |
| `design-pouch-packaging-design-5` | /packaging-design/pouch-packaging-design | 4/3 | 2400×1800 | Photo | Pouch & Sachet, in use or on shelf | White coffee bag with a black logo held up on a country road |
| `design-pouch-packaging-design-6` | /packaging-design/pouch-packaging-design | 4/3 | 2400×1800 | Photo | Pouch & Sachet, flat dieline and artwork | Coffee bag being heat-sealed on a production line |
| `design-private-label-packaging-design-1` | /packaging-design/private-label-packaging-design | 4/3 | 2400×1800 | Photo | Private Label Packaging, hero pack on a Pale Silver background | Printed coffee pouch on a marble desk with a cup and laptop |
| `design-private-label-packaging-design-2` | /packaging-design/private-label-packaging-design | 4/3 | 2400×1800 | Photo | Private Label Packaging, range lined up together | White flat-bottom coffee pouch with a printed blend label |
| `design-private-label-packaging-design-3` | /packaging-design/private-label-packaging-design | 4/3 | 2400×1800 | Photo | Private Label Packaging, detail: finish and print close-up | Amber pump bottle with a cream label held up at sunset |
| `design-private-label-packaging-design-4` | /packaging-design/private-label-packaging-design | 4/3 | 2400×1800 | Photo | Private Label Packaging, open, product in pack | Matching shampoo and conditioner pump bottles with cream labels on stone |
| `design-private-label-packaging-design-5` | /packaging-design/private-label-packaging-design | 4/3 | 2400×1800 | Illustration | Private Label Packaging, in use or on shelf | Private Label Packaging Design: in use or on shelf |
| `design-private-label-packaging-design-6` | /packaging-design/private-label-packaging-design | 4/3 | 2400×1800 | Illustration | Private Label Packaging, flat dieline and artwork | Private Label Packaging Design: flat dieline and artwork |
| `design-retail-display-design-1` | /packaging-design/retail-display-design | 4/3 | 2400×1800 | Photo | Retail Display, hero pack on a Pale Silver background | Yellow printed counter display box filled with wrapped chocolate bars |
| `design-retail-display-design-2` | /packaging-design/retail-display-design | 4/3 | 2400×1800 | Photo | Retail Display, range lined up together | Coffee shop wall shelving stacked with colour-coded printed coffee bags in numbered rows |
| `design-retail-display-design-3` | /packaging-design/retail-display-design | 4/3 | 2400×1800 | Photo | Retail Display, detail: finish and print close-up | Café shelf with printed coffee bags, bottles and cups |
| `design-retail-display-design-4` | /packaging-design/retail-display-design | 4/3 | 2400×1800 | Illustration | Retail Display, open, product in pack | Retail Display Design: open, product in pack |
| `design-retail-display-design-5` | /packaging-design/retail-display-design | 4/3 | 2400×1800 | Illustration | Retail Display, in use or on shelf | Retail Display Design: in use or on shelf |
| `design-retail-display-design-6` | /packaging-design/retail-display-design | 4/3 | 2400×1800 | Illustration | Retail Display, flat dieline and artwork | Retail Display Design: flat dieline and artwork |
| `design-retail-packaging-design-1` | /packaging-design/retail-packaging-design | 4/3 | 2400×1800 | Photo | Retail Packaging, hero pack on a Pale Silver background | Printed carton held in front of a retail shelf |
| `design-retail-packaging-design-2` | /packaging-design/retail-packaging-design | 4/3 | 2400×1800 | Photo | Retail Packaging, range lined up together | Café shelf with printed coffee bags, bottles and cups |
| `design-retail-packaging-design-3` | /packaging-design/retail-packaging-design | 4/3 | 2400×1800 | Photo | Retail Packaging, detail: finish and print close-up | Coffee shop wall shelving stacked with colour-coded printed coffee bags in numbered rows |
| `design-retail-packaging-design-4` | /packaging-design/retail-packaging-design | 4/3 | 2400×1800 | Photo | Retail Packaging, open, product in pack | Black and white photo of printed coffee bags beside a café grinder |
| `design-retail-packaging-design-5` | /packaging-design/retail-packaging-design | 4/3 | 2400×1800 | Photo | Retail Packaging, in use or on shelf | White coffee bags with labels on a wooden shelf |
| `design-retail-packaging-design-6` | /packaging-design/retail-packaging-design | 4/3 | 2400×1800 | Photo | Retail Packaging, flat dieline and artwork | Red-lit retail wall display stacked with printed coffee bags and cups |
| `design-rigid-luxury-box-design-1` | /packaging-design/rigid-luxury-box-design | 4/3 | 2400×1800 | Photo | Rigid & Luxury Box, hero pack on a Pale Silver background | Black gift boxes and sleeves for bow ties and ties with gold foil logos |
| `design-rigid-luxury-box-design-2` | /packaging-design/rigid-luxury-box-design | 4/3 | 2400×1800 | Photo | Rigid & Luxury Box, range lined up together | Dark green magnetic closure gift box with a gold foil eagle logo, shown open and closed |
| `design-rigid-luxury-box-design-3` | /packaging-design/rigid-luxury-box-design | 4/3 | 2400×1800 | Photo | Rigid & Luxury Box, detail: finish and print close-up | Navy magnetic closure rigid box with a gold foil logo, shown open and closed |
| `design-rigid-luxury-box-design-4` | /packaging-design/rigid-luxury-box-design | 4/3 | 2400×1800 | Photo | Rigid & Luxury Box, open, product in pack | White candle in glass beside a white rigid lid and base box with gold foil script |
| `design-rigid-luxury-box-design-5` | /packaging-design/rigid-luxury-box-design | 4/3 | 2400×1800 | Photo | Rigid & Luxury Box, in use or on shelf | Two green paper tubes for matcha latte powder with a printed gradient wrap |
| `design-rigid-luxury-box-design-6` | /packaging-design/rigid-luxury-box-design | 4/3 | 2400×1800 | Photo | Rigid & Luxury Box, flat dieline and artwork | Kraft paper tube for an aroma candle with a printed label in sage and blush tones |
| `design-shoe-box-design-1` | /packaging-design/shoe-box-design | 4/3 | 2400×1800 | Photo | Shoe Box, hero pack on a Pale Silver background | Kraft shoe box with its lid off beside black loafers |
| `design-shoe-box-design-2` | /packaging-design/shoe-box-design | 4/3 | 2400×1800 | Photo | Shoe Box, range lined up together | Teal printed mailer box with a wave pattern and a white address label |
| `design-shoe-box-design-3` | /packaging-design/shoe-box-design | 4/3 | 2400×1800 | Photo | Shoe Box, detail: finish and print close-up | Floral printed corrugated mailer box with a pink label resting in long grass |
| `design-shoe-box-design-4` | /packaging-design/shoe-box-design | 4/3 | 2400×1800 | Illustration | Shoe Box, open, product in pack | Shoe Box Design: open, product in pack |
| `design-shoe-box-design-5` | /packaging-design/shoe-box-design | 4/3 | 2400×1800 | Illustration | Shoe Box, in use or on shelf | Shoe Box Design: in use or on shelf |
| `design-shoe-box-design-6` | /packaging-design/shoe-box-design | 4/3 | 2400×1800 | Illustration | Shoe Box, flat dieline and artwork | Shoe Box Design: flat dieline and artwork |
| `design-shopping-bag-design-1` | /packaging-design/shopping-bag-design | 4/3 | 2400×1800 | Photo | Bag & Shopping Bag, hero pack on a Pale Silver background | Kraft paper shopping bags with a green print hanging on a rail |
| `design-shopping-bag-design-2` | /packaging-design/shopping-bag-design | 4/3 | 2400×1800 | Photo | Bag & Shopping Bag, range lined up together | Handmade soap set: printed soap cartons, a kraft drawer box, carrier box and tall gift carton |
| `design-shopping-bag-design-3` | /packaging-design/shopping-bag-design | 4/3 | 2400×1800 | Illustration | Bag & Shopping Bag, detail: finish and print close-up | Bag & Shopping Bag Design: detail: finish and print close-up |
| `design-shopping-bag-design-4` | /packaging-design/shopping-bag-design | 4/3 | 2400×1800 | Illustration | Bag & Shopping Bag, open, product in pack | Bag & Shopping Bag Design: open, product in pack |
| `design-shopping-bag-design-5` | /packaging-design/shopping-bag-design | 4/3 | 2400×1800 | Illustration | Bag & Shopping Bag, in use or on shelf | Bag & Shopping Bag Design: in use or on shelf |
| `design-shopping-bag-design-6` | /packaging-design/shopping-bag-design | 4/3 | 2400×1800 | Illustration | Bag & Shopping Bag, flat dieline and artwork | Bag & Shopping Bag Design: flat dieline and artwork |
| `design-skincare-packaging-design-1` | /packaging-design/skincare-packaging-design | 4/3 | 2400×1800 | Photo | Skincare Packaging, hero pack on a Pale Silver background | Clear spray bottle of face mist with a white printed label beside flowers |
| `design-skincare-packaging-design-2` | /packaging-design/skincare-packaging-design | 4/3 | 2400×1800 | Photo | Skincare Packaging, range lined up together | Printed carton for a set of face mask sheets in soft shadow light |
| `design-skincare-packaging-design-3` | /packaging-design/skincare-packaging-design | 4/3 | 2400×1800 | Photo | Skincare Packaging, detail: finish and print close-up | Black airless serum pump bottle with white print on an orange gradient |
| `design-skincare-packaging-design-4` | /packaging-design/skincare-packaging-design | 4/3 | 2400×1800 | Photo | Skincare Packaging, open, product in pack | Amber dropper bottle with a white label beside its tall carton |
| `design-skincare-packaging-design-5` | /packaging-design/skincare-packaging-design | 4/3 | 2400×1800 | Photo | Skincare Packaging, in use or on shelf | Two amber dropper bottles and a jar with orange labels in front of a red curtain |
| `design-skincare-packaging-design-6` | /packaging-design/skincare-packaging-design | 4/3 | 2400×1800 | Photo | Skincare Packaging, flat dieline and artwork | Teal and white skincare cartons with pumice stones on green |
| `design-sleeve-wrap-design-1` | /packaging-design/sleeve-wrap-design | 4/3 | 2400×1800 | Photo | Sleeve & Wrap, hero pack on a Pale Silver background | Kraft mailer box wrapped in a printed paper sleeve with a handwritten-style message |
| `design-sleeve-wrap-design-2` | /packaging-design/sleeve-wrap-design | 4/3 | 2400×1800 | Photo | Sleeve & Wrap, range lined up together | Chocolate bar in an illustrated wrap on cocoa beans |
| `design-sleeve-wrap-design-3` | /packaging-design/sleeve-wrap-design | 4/3 | 2400×1800 | Photo | Sleeve & Wrap, detail: finish and print close-up | Colourful illustrated protein bar wrappers in printed flexible film, fanned out on white |
| `design-sleeve-wrap-design-4` | /packaging-design/sleeve-wrap-design | 4/3 | 2400×1800 | Photo | Sleeve & Wrap, open, product in pack | Wrapped soap and body wash bottle tied with a pink ribbon |
| `design-sleeve-wrap-design-5` | /packaging-design/sleeve-wrap-design | 4/3 | 2400×1800 | Photo | Sleeve & Wrap, in use or on shelf | Mint chocolate bar wrap with a bird illustration on a leaf |
| `design-sleeve-wrap-design-6` | /packaging-design/sleeve-wrap-design | 4/3 | 2400×1800 | Illustration | Sleeve & Wrap, flat dieline and artwork | Sleeve & Wrap Design: flat dieline and artwork |
| `design-snack-packaging-design-1` | /packaging-design/snack-packaging-design | 4/3 | 2400×1800 | Photo | Snack Packaging, hero pack on a Pale Silver background | Printed foil snack bag for potato sticks on a grey-green background |
| `design-snack-packaging-design-2` | /packaging-design/snack-packaging-design | 4/3 | 2400×1800 | Photo | Snack Packaging, range lined up together | Colourful illustrated protein bar wrappers in printed flexible film, fanned out on white |
| `design-snack-packaging-design-3` | /packaging-design/snack-packaging-design | 4/3 | 2400×1800 | Photo | Snack Packaging, detail: finish and print close-up | Red printed snack pouches on a market stall |
| `design-snack-packaging-design-4` | /packaging-design/snack-packaging-design | 4/3 | 2400×1800 | Photo | Snack Packaging, open, product in pack | Orange, green and pink printed stand-up pouches for a gummy kit |
| `design-snack-packaging-design-5` | /packaging-design/snack-packaging-design | 4/3 | 2400×1800 | Photo | Snack Packaging, in use or on shelf | Yellow printed counter display box filled with wrapped chocolate bars |
| `design-snack-packaging-design-6` | /packaging-design/snack-packaging-design | 4/3 | 2400×1800 | Illustration | Snack Packaging, flat dieline and artwork | Snack Packaging Design: flat dieline and artwork |
| `design-soap-bath-packaging-design-1` | /packaging-design/soap-bath-packaging-design | 4/3 | 2400×1800 | Photo | Soap & Bath Product Packaging, hero pack on a Pale Silver background | Pink and green soap folding cartons with leaf-shaped die-cut windows showing the bars inside |
| `design-soap-bath-packaging-design-2` | /packaging-design/soap-bath-packaging-design | 4/3 | 2400×1800 | Photo | Soap & Bath Product Packaging, range lined up together | Handmade soap set: printed soap cartons, a kraft drawer box, carrier box and tall gift carton |
| `design-soap-bath-packaging-design-3` | /packaging-design/soap-bath-packaging-design | 4/3 | 2400×1800 | Photo | Soap & Bath Product Packaging, detail: finish and print close-up | Wrapped soap and body wash bottle tied with a pink ribbon |
| `design-soap-bath-packaging-design-4` | /packaging-design/soap-bath-packaging-design | 4/3 | 2400×1800 | Illustration | Soap & Bath Product Packaging, open, product in pack | Soap & Bath Product Packaging Design: open, product in pack |
| `design-soap-bath-packaging-design-5` | /packaging-design/soap-bath-packaging-design | 4/3 | 2400×1800 | Illustration | Soap & Bath Product Packaging, in use or on shelf | Soap & Bath Product Packaging Design: in use or on shelf |
| `design-soap-bath-packaging-design-6` | /packaging-design/soap-bath-packaging-design | 4/3 | 2400×1800 | Illustration | Soap & Bath Product Packaging, flat dieline and artwork | Soap & Bath Product Packaging Design: flat dieline and artwork |
| `design-structural-dieline-design-1` | /packaging-design/structural-dieline-design | 4/3 | 2400×1800 | Photo | Structural & Dieline, hero pack on a Pale Silver background | Flat printed film box carton laid out on its dieline, with turquoise and orange artwork |
| `design-structural-dieline-design-2` | /packaging-design/structural-dieline-design | 4/3 | 2400×1800 | Photo | Structural & Dieline, range lined up together | Flat illustrated carton laid out on its dieline, with bold hand-drawn artwork in orange and blue |
| `design-structural-dieline-design-3` | /packaging-design/structural-dieline-design | 4/3 | 2400×1800 | Photo | Structural & Dieline, detail: finish and print close-up | Open white printed folding carton filled with individually wrapped sweets |
| `design-structural-dieline-design-4` | /packaging-design/structural-dieline-design | 4/3 | 2400×1800 | Photo | Structural & Dieline, open, product in pack | Pink and green soap folding cartons with leaf-shaped die-cut windows showing the bars inside |
| `design-structural-dieline-design-5` | /packaging-design/structural-dieline-design | 4/3 | 2400×1800 | Illustration | Structural & Dieline, in use or on shelf | Structural & Dieline Design: in use or on shelf |
| `design-structural-dieline-design-6` | /packaging-design/structural-dieline-design | 4/3 | 2400×1800 | Illustration | Structural & Dieline, flat dieline and artwork | Structural & Dieline Design: flat dieline and artwork |
| `design-subscription-box-design-1` | /packaging-design/subscription-box-design | 4/3 | 2400×1800 | Photo | Subscription Box, hero pack on a Pale Silver background | E-commerce unboxing: printed kraft wrap, striped mailer and insert cards laid out flat |
| `design-subscription-box-design-2` | /packaging-design/subscription-box-design | 4/3 | 2400×1800 | Photo | Subscription Box, range lined up together | Teal printed mailer box with a wave pattern and a white address label |
| `design-subscription-box-design-3` | /packaging-design/subscription-box-design | 4/3 | 2400×1800 | Photo | Subscription Box, detail: finish and print close-up | Kraft mailer box with an illustrated front label on dark stone |
| `design-subscription-box-design-4` | /packaging-design/subscription-box-design | 4/3 | 2400×1800 | Photo | Subscription Box, open, product in pack | Floral printed corrugated mailer box with a pink label resting in long grass |
| `design-subscription-box-design-5` | /packaging-design/subscription-box-design | 4/3 | 2400×1800 | Illustration | Subscription Box, in use or on shelf | Subscription Box Design: in use or on shelf |
| `design-subscription-box-design-6` | /packaging-design/subscription-box-design | 4/3 | 2400×1800 | Illustration | Subscription Box, flat dieline and artwork | Subscription Box Design: flat dieline and artwork |
| `design-supplement-label-design-1` | /packaging-design/supplement-label-design | 4/3 | 2400×1800 | Photo | Supplement & Nutrition Packaging, hero pack on a Pale Silver background | Three flat-bottom pouches for a nutrition shake with bold product illustrations |
| `design-supplement-label-design-2` | /packaging-design/supplement-label-design | 4/3 | 2400×1800 | Photo | Supplement & Nutrition Packaging, range lined up together | Five colour-coded printed capsule sachets standing on white blocks on a marble surface |
| `design-supplement-label-design-3` | /packaging-design/supplement-label-design | 4/3 | 2400×1800 | Illustration | Supplement & Nutrition Packaging, detail: finish and print close-up | Supplement & Nutrition Packaging Design: detail: finish and print close-up |
| `design-supplement-label-design-4` | /packaging-design/supplement-label-design | 4/3 | 2400×1800 | Illustration | Supplement & Nutrition Packaging, open, product in pack | Supplement & Nutrition Packaging Design: open, product in pack |
| `design-supplement-label-design-5` | /packaging-design/supplement-label-design | 4/3 | 2400×1800 | Illustration | Supplement & Nutrition Packaging, in use or on shelf | Supplement & Nutrition Packaging Design: in use or on shelf |
| `design-supplement-label-design-6` | /packaging-design/supplement-label-design | 4/3 | 2400×1800 | Illustration | Supplement & Nutrition Packaging, flat dieline and artwork | Supplement & Nutrition Packaging Design: flat dieline and artwork |
| `design-sustainable-packaging-design-1` | /packaging-design/sustainable-packaging-design | 4/3 | 2400×1800 | Photo | Sustainable Packaging, hero pack on a Pale Silver background | Kraft paper tube for an aroma candle with a printed label in sage and blush tones |
| `design-sustainable-packaging-design-2` | /packaging-design/sustainable-packaging-design | 4/3 | 2400×1800 | Photo | Sustainable Packaging, range lined up together | Three kraft paper coffee sachets with printed flavour labels beside a pink vase |
| `design-sustainable-packaging-design-3` | /packaging-design/sustainable-packaging-design | 4/3 | 2400×1800 | Photo | Sustainable Packaging, detail: finish and print close-up | Long kraft tea box with a printed label and kraft tea pouches with white labels |
| `design-sustainable-packaging-design-4` | /packaging-design/sustainable-packaging-design | 4/3 | 2400×1800 | Photo | Sustainable Packaging, open, product in pack | Kraft mailer box with an illustrated front label on dark stone |
| `design-sustainable-packaging-design-5` | /packaging-design/sustainable-packaging-design | 4/3 | 2400×1800 | Photo | Sustainable Packaging, in use or on shelf | Kraft mailer box wrapped in a printed paper sleeve with a handwritten-style message |
| `design-sustainable-packaging-design-6` | /packaging-design/sustainable-packaging-design | 4/3 | 2400×1800 | Illustration | Sustainable Packaging, flat dieline and artwork | Sustainable Packaging Design: flat dieline and artwork |
| `design-toy-game-packaging-design-1` | /packaging-design/toy-game-packaging-design | 4/3 | 2400×1800 | Photo | Toy & Game Packaging, hero pack on a Pale Silver background | Two stacked folding cartons printed with a wave illustration |
| `design-toy-game-packaging-design-2` | /packaging-design/toy-game-packaging-design | 4/3 | 2400×1800 | Photo | Toy & Game Packaging, range lined up together | Colourful illustrated protein bar wrappers in printed flexible film, fanned out on white |
| `design-toy-game-packaging-design-3` | /packaging-design/toy-game-packaging-design | 4/3 | 2400×1800 | Photo | Toy & Game Packaging, detail: finish and print close-up | Floral printed corrugated mailer box with a pink label resting in long grass |
| `design-toy-game-packaging-design-4` | /packaging-design/toy-game-packaging-design | 4/3 | 2400×1800 | Illustration | Toy & Game Packaging, open, product in pack | Toy & Game Packaging Design: open, product in pack |
| `design-toy-game-packaging-design-5` | /packaging-design/toy-game-packaging-design | 4/3 | 2400×1800 | Illustration | Toy & Game Packaging, in use or on shelf | Toy & Game Packaging Design: in use or on shelf |
| `design-toy-game-packaging-design-6` | /packaging-design/toy-game-packaging-design | 4/3 | 2400×1800 | Photo | Toy & Game Packaging, flat dieline and artwork | Illustrated board game boxes with a rulebook and cards |
| `design-tube-packaging-design-1` | /packaging-design/tube-packaging-design | 4/3 | 2400×1800 | Photo | Tube Packaging, hero pack on a Pale Silver background | Cream squeeze tube for a facial cleanser held in a lab stand |
| `design-tube-packaging-design-2` | /packaging-design/tube-packaging-design | 4/3 | 2400×1800 | Photo | Tube Packaging, range lined up together | Four printed cosmetic squeeze tubes on a cork background |
| `design-tube-packaging-design-3` | /packaging-design/tube-packaging-design | 4/3 | 2400×1800 | Photo | Tube Packaging, detail: finish and print close-up | Two green paper tubes for matcha latte powder with a printed gradient wrap |
| `design-tube-packaging-design-4` | /packaging-design/tube-packaging-design | 4/3 | 2400×1800 | Photo | Tube Packaging, open, product in pack | Kraft paper tube for an aroma candle with a printed label in sage and blush tones |
| `design-tube-packaging-design-5` | /packaging-design/tube-packaging-design | 4/3 | 2400×1800 | Illustration | Tube Packaging, in use or on shelf | Tube Packaging Design: in use or on shelf |
| `design-tube-packaging-design-6` | /packaging-design/tube-packaging-design | 4/3 | 2400×1800 | Illustration | Tube Packaging, flat dieline and artwork | Tube Packaging Design: flat dieline and artwork |
| `design-unboxing-packaging-design-1` | /packaging-design/unboxing-packaging-design | 4/3 | 2400×1800 | Photo | Unboxing Packaging, hero pack on a Pale Silver background | Kraft mailer box wrapped in a printed paper sleeve with a handwritten-style message |
| `design-unboxing-packaging-design-2` | /packaging-design/unboxing-packaging-design | 4/3 | 2400×1800 | Photo | Unboxing Packaging, range lined up together | Printed poly mailer bag with custom printed packing tapes and a sleeved box |
| `design-unboxing-packaging-design-3` | /packaging-design/unboxing-packaging-design | 4/3 | 2400×1800 | Photo | Unboxing Packaging, detail: finish and print close-up | Floral printed corrugated mailer box with a pink label resting in long grass |
| `design-unboxing-packaging-design-4` | /packaging-design/unboxing-packaging-design | 4/3 | 2400×1800 | Illustration | Unboxing Packaging, open, product in pack | Unboxing Packaging Design: open, product in pack |
| `design-unboxing-packaging-design-5` | /packaging-design/unboxing-packaging-design | 4/3 | 2400×1800 | Illustration | Unboxing Packaging, in use or on shelf | Unboxing Packaging Design: in use or on shelf |
| `design-unboxing-packaging-design-6` | /packaging-design/unboxing-packaging-design | 4/3 | 2400×1800 | Illustration | Unboxing Packaging, flat dieline and artwork | Unboxing Packaging Design: flat dieline and artwork |
| `design-watch-packaging-design-1` | /packaging-design/watch-packaging-design | 4/3 | 2400×1800 | Photo | Watch Packaging, hero pack on a Pale Silver background | Black chronograph watch in a black gift box |
| `design-watch-packaging-design-2` | /packaging-design/watch-packaging-design | 4/3 | 2400×1800 | Photo | Watch Packaging, range lined up together | Gold chronograph watch in an open navy gift box |
| `design-watch-packaging-design-3` | /packaging-design/watch-packaging-design | 4/3 | 2400×1800 | Photo | Watch Packaging, detail: finish and print close-up | Black gift boxes and sleeves for bow ties and ties with gold foil logos |
| `design-watch-packaging-design-4` | /packaging-design/watch-packaging-design | 4/3 | 2400×1800 | Illustration | Watch Packaging, open, product in pack | Watch Packaging Design: open, product in pack |
| `design-watch-packaging-design-5` | /packaging-design/watch-packaging-design | 4/3 | 2400×1800 | Illustration | Watch Packaging, in use or on shelf | Watch Packaging Design: in use or on shelf |
| `design-watch-packaging-design-6` | /packaging-design/watch-packaging-design | 4/3 | 2400×1800 | Illustration | Watch Packaging, flat dieline and artwork | Watch Packaging Design: flat dieline and artwork |
| `design-wine-spirits-label-design-1` | /packaging-design/wine-spirits-label-design | 4/3 | 2400×1800 | Photo | Wine, Spirits & Beer Label, hero pack on a Pale Silver background | Gin bottle with a printed label in a water splash |
| `design-wine-spirits-label-design-2` | /packaging-design/wine-spirits-label-design | 4/3 | 2400×1800 | Illustration | Wine, Spirits & Beer Label, range lined up together | Wine, Spirits & Beer Label Design: range lined up together |
| `design-wine-spirits-label-design-3` | /packaging-design/wine-spirits-label-design | 4/3 | 2400×1800 | Illustration | Wine, Spirits & Beer Label, detail: finish and print close-up | Wine, Spirits & Beer Label Design: detail: finish and print close-up |
| `design-wine-spirits-label-design-4` | /packaging-design/wine-spirits-label-design | 4/3 | 2400×1800 | Illustration | Wine, Spirits & Beer Label, open, product in pack | Wine, Spirits & Beer Label Design: open, product in pack |
| `design-wine-spirits-label-design-5` | /packaging-design/wine-spirits-label-design | 4/3 | 2400×1800 | Illustration | Wine, Spirits & Beer Label, in use or on shelf | Wine, Spirits & Beer Label Design: in use or on shelf |
| `design-wine-spirits-label-design-6` | /packaging-design/wine-spirits-label-design | 4/3 | 2400×1800 | Illustration | Wine, Spirits & Beer Label, flat dieline and artwork | Wine, Spirits & Beer Label Design: flat dieline and artwork |
| `finish-custom-inserts` | / | 4/3 | 2000×1500 | Photo | Open rigid box with a fitted EVA or card insert holding the product | Dark green magnetic closure gift box with a gold foil eagle logo, shown open and closed |
| `finish-embossing` | / | 1/1 | 1600×1600 | Photo | Macro of a blind-embossed logo on a white or pale lid, raking side light so the relief casts a shadow | White cover with a blind embossed title and emblem |
| `finish-foil-stamping` | / | 1/1 | 2000×2000 | Photo | Close-up of a gold foil logo on a dark rigid box | Navy magnetic closure rigid box with a gold foil logo, shown open and closed |
| `finish-soft-touch` | / | 1/1 | 1600×1600 | Photo | Soft-touch laminated cosmetic cartons, low angle light showing the velvet matte surface | Small printed cosmetic cartons laid on white fabric |
| `finish-spot-uv` | / | 1/1 | 1600×1600 | Illustration | Macro of spot UV gloss over matte or soft-touch lamination, angled so the gloss catches the light | Close-up of glossy spot UV pattern on a matte dark blue carton |
| `finish-window-patch` | / | 1/1 | 1600×1600 | Photo | Folding cartons with die-cut windows showing the product inside | Pink and green soap folding cartons with leaf-shaped die-cut windows showing the bars inside |
| `mega-menu-feature` | Header mega-menu | 4/3 | 1200×900 | Photo | Magnetic rigid box open, product in insert, dark set, three-quarter view | Dark green magnetic closure gift box with a gold foil eagle logo, shown open and closed |
| `packaging-design-hub` | /packaging-design | 4/3 | 2400×1800 | Photo | Printed carton artwork shown flat on its dieline | Flat illustrated carton laid out on its dieline, with bold hand-drawn artwork in orange and blue |
