// Product catalogue + business info. Edit prices/stock here – the website updates automatically.
// NOTE: prices marked on boxes in the shop photos are used where visible; others are indicative – confirm with the owner.
const business = {
  name: 'RAK Trading Co.',
  tagline: 'Gypsum product supplier',
  address: 'E/7, 8-3-229, Venkatgiri Rd, Hylam Colony, Jubilee Hills, Hyderabad, Telangana 500045',
  plusCode: 'CCMC+QR Hyderabad, Telangana',
  phone: '099897 95786',
  phoneIntl: '919989795786',
  hours: 'Opens 7 AM, Monday to Saturday',
  mapQuery: 'RAK Trading Co, Venkatgiri Rd, Jubilee Hills, Hyderabad 500045',
  rating: 5.0,
  reviewCount: 13,
  reviews: [
    { name: 'Bombay Interior', when: '7 months ago', text: 'Excellent hardware shop! They have a wide range of tools and False Ceiling Materials at very reasonable prices. The staff is knowledgeable and helped me find exactly what I needed. Highly recommended!', reply: 'We appreciate your feedback! Providing excellent service.' },
    { name: 'Abdul Wajid', badge: 'Local Guide', when: '3 years ago', text: 'Price is good and best in Hyderabad' },
    { name: 'JAYAN SUZUKI', badge: 'Local Guide', when: '3 years ago', text: 'All Pop Materials Available with immediate Delivery very Nice' },
    { name: 'Mohd Arkan', when: '3 years ago', text: 'Power tools hardware gypsum pop sheet all metrails ect available good', reply: 'Thanks visit again' },
    { name: 'Sarvagya Astik', when: '3 years ago', text: 'Niice Power tools hardware pop gypsum all ceilling material avilable ect', reply: 'Thank you visit again' },
    { name: 'Shuhail Khan', when: '3 years ago', text: 'Nice hardware power toool all mertial available', reply: 'Thanks visit again' },
    { name: 'Ahmed Alam', when: '3 years ago', text: 'Excellent service 👌' },
    { name: 'Javed Salmani', when: '3 years ago', text: 'Nice' },
    { name: 'Waseem Khan', when: '3 years ago', text: 'Nice' }
  ],
  gallery: ['board-stack', 'store-aisle', 'gyproc-plaster', 'tool-wall', 'adhesive-rack', 'gi-channels', 'cornice-borders', 'hardware-wall', 'ceiling-material', 'power-tools-shelf', 'gypsum-boards', 'fevicol-drums']
};

const categories = [
  { id: 'ceiling', name: 'Gypsum & false ceiling', image: 'gypboard-plain', blurb: 'Gypsum boards, plaster, GI channels, cornices and tape.' },
  { id: 'power-tools', name: 'Power tools', image: 'tool-wall', blurb: 'Drills, grinders, rotary and demolition hammers.' },
  { id: 'adhesives', name: 'Adhesives', image: 'adhesive-rack', blurb: 'Fevicol, Araldite and contact adhesives in every size.' },
  { id: 'hardware', name: 'Hardware', image: 'hardware-wall', blurb: 'Drywall screws, hammers, cutting wheels and hand tools.' }
];

const p = (id, category, name, brand, price, unit, image, desc, specs = {}) => ({ id, category, name, brand, price, unit, image, desc, specs, inStock: true });
const products = [
  p('gyproc-gypboard-plain', 'ceiling', 'Gyproc Gypboard Plain 12.5 mm', 'Gyproc', 495, 'sheet', 'gypboard-plain', 'Saint-Gobain Gyproc plain gypsum board for false ceilings and drywall partitions. Smooth face, easy to cut and screw.', { Thickness: '12.5 mm', Size: '6 ft × 4 ft', Use: 'Ceilings, partitions' }),
  p('gypsum-board-regular', 'ceiling', 'Gypsum Board Regular 12.5 mm', 'Gyproc', 460, 'sheet', 'gypsum-boards', 'Regular-grade gypsum board stocked in bulk for large ceiling jobs. Ask for project pricing on 50+ sheets.', { Thickness: '12.5 mm', Size: '6 ft × 4 ft' }),
  p('gyproc-xpert-plus', 'ceiling', 'Gyproc Xpert+ Stucco Gypsum Plaster 25 kg', 'Gyproc', 420, 'bag', 'gyproc-plaster', 'Stucco gypsum plaster for smooth wall and ceiling finishes. Faster setting and fewer cracks than POP.', { Weight: '25 kg', Finish: 'Smooth white' }),
  p('gi-ceiling-channel', 'ceiling', 'GI Ceiling Channel Section', 'Gyproc', 95, 'piece', 'gi-channels', 'Galvanised iron ceiling section for gypsum false ceiling framing. Sold per piece; bundles available.', { Material: 'Galvanised iron', Length: '12 ft' }),
  p('gi-perimeter-stud', 'ceiling', 'GI Perimeter Channel & Stud', 'Gyproc', 140, 'piece', 'ceiling-material', 'Perimeter channels, studs and intermediate sections for drywall and ceiling grids.', { Material: 'Galvanised iron', Length: '10–12 ft' }),
  p('armstrong-main-beam', 'ceiling', 'Armstrong Prelude 32 Main Beam', 'Armstrong', 210, 'piece', 'ceiling-material', 'Armstrong Prelude 32 system main beam for grid (tile) ceilings.', { System: 'Prelude 32', Length: '12 ft' }),
  p('pop-cornice-border', 'ceiling', 'POP Cornice Border (design)', 'Sri Sai', 180, 'piece', 'cornice-borders', 'Ready-made plaster cornice borders in floral and plain designs. Visit the shop to see all patterns.', { Material: 'Plaster of Paris', Designs: 'Floral, beaded, plain' }),
  p('fibreglass-tape', 'ceiling', 'Fibreglass Self-Adhesive Joint Tape', 'Generic', 160, 'roll', 'power-tools-shelf', 'Self-adhesive mesh tape for gypsum board joints. Prevents cracks at seams.', { Width: '48 mm', Length: '90 m' }),
  p('makita-m0600b', 'power-tools', 'Makita M0600B 10 mm Drill', 'Makita', 2100, 'piece', 'tool-wall', 'Compact 350 W electric drill for wood and metal. Light and reliable for daily site work.', { Power: '350 W', Chuck: '10 mm' }),
  p('powerbilt-cid21', 'power-tools', 'Powerbilt 21V Cordless Impact Drill PBT-CL-CID21', 'Powerbilt', 3200, 'piece', 'cordless-tools', 'Cordless impact drill with fast charger and soft-grip handle. Ideal for screwing gypsum boards.', { Voltage: '21 V', Type: 'Cordless impact' }),
  p('powerbilt-cd12es', 'power-tools', 'Powerbilt 12V Cordless Drill PBT-CL-CD12ES', 'Powerbilt', 2600, 'piece', 'cordless-tools', 'Light 12 V cordless drill-driver for ceiling and furniture work.', { Voltage: '12 V' }),
  p('checkmate-ckt-rh-26', 'power-tools', 'Checkmate Rotary Hammer CKT-RH-26', 'Checkmate', 3900, 'piece', 'cordless-tools', '3-function rotary hammer: drilling, hammer drilling and chipping.', { Power: '1500 W', Modes: 'Drill, hammer, chisel' }),
  p('powermatic-ag-801', 'power-tools', 'Powermatic Angle Grinder PTC-AG-801', 'Powermatic', 2200, 'piece', 'cordless-tools', '950 W angle grinder for cutting and grinding metal, tile and stone.', { Power: '950 W', Disc: '100 mm' }),
  p('bosch-gws-670', 'power-tools', 'Bosch Professional Angle Grinder 670 W', 'Bosch', 2900, 'piece', 'tool-wall', 'Bosch Professional 100 mm angle grinder built for continuous use.', { Power: '670 W', Disc: '100 mm' }),
  p('hikoki-g10ss2', 'power-tools', 'HiKOKI G10SS2 Disc Grinder', 'HiKOKI', 2700, 'piece', 'tool-wall', 'Durable 4" disc grinder from HiKOKI (formerly Hitachi).', { Disc: '100 mm' }),
  p('ironking-dh6-810', 'power-tools', 'Iron King Demolition Hammer IK-DH6-810', 'Iron King', 4800, 'piece', 'demolition-hammers', 'Heavy-duty 1600 W demolition hammer for breaking concrete and tiles.', { Power: '1600 W', Chuck: '17 mm hex' }),
  p('powermatic-demolition', 'power-tools', 'Powermatic Demolition Hammer', 'Powermatic', 4200, 'piece', 'demolition-hammers', 'Strong demolition hammer at a budget price, with carry case.', { Type: 'Demolition hammer' }),
  p('powerbilt-dhb-2000', 'power-tools', 'Powerbilt Demolition Breaker PBT-DHB-2000', 'Powerbilt', 6500, 'piece', 'power-tools-shelf', '2000 W demolition breaker for heavy concrete work.', { Power: '2000 W' }),
  p('fevicol-sr998', 'adhesives', 'Fevicol SR 998 Synthetic Rubber Adhesive', 'Pidilite', 410, '1 L tin', 'adhesive-rack', 'Multipurpose contact adhesive for laminates, foam, rubber and leather.', { Pack: '1 litre' }),
  p('fevicol-sr505-25l', 'adhesives', 'Fevicol SR 505 Adhesive 25 L Drum', 'Pidilite', 9040, 'drum', 'fevicol-drums', 'No harmful benzene. For flooring, upholstery and contact bonding. Bulk drum for contractors.', { Pack: '25 litre' }),
  p('fevicol-marine', 'adhesives', 'Fevicol Marine Waterproof Adhesive 5 kg', 'Pidilite', 2250, 'bucket', 'adhesive-rack', 'Waterproof wood adhesive for kitchens, bathrooms and exterior furniture.', { Pack: '5 kg' }),
  p('araldite-standard', 'adhesives', 'Araldite Standard Epoxy (Resin + Hardener)', 'Araldite', 560, 'set', 'cordless-tools', 'Strong two-part epoxy for metal, wood, ceramic and stone.', { Pack: 'Resin + hardener' }),
  p('drywall-screws', 'hardware', 'Drywall Screws M4.2 (box)', 'SFS', 350, 'box', 'demolition-hammers', 'Black phosphate drywall screws for fixing gypsum boards to GI sections.', { Size: 'M4.2 × 25 mm', Qty: '1000 pcs' }),
  p('hammer-500g', 'hardware', 'Ball-Pein Hammer 500 g', 'Emson / SIR', 280, 'piece', 'demolition-hammers', 'Forged hammer with comfortable grip.', { Weight: '500 g' }),
  p('cutting-wheels', 'hardware', 'Metal Cutting Wheels 4" (pack of 10)', 'Powerbilt', 250, 'pack', 'hardware-wall', 'Thin cutting discs for angle grinders. Clean, fast cuts on GI sections.', { Size: '100 mm' })
];

module.exports = { business, categories, products };
