/* Realmeco catalogue — every fact here comes from realmeco.com (fetched 7 Dec 2026):
   prices, stock, product copy, and the ingredient lists read off Realmeco's own product infographics.
   Images are served from Realmeco's existing Wix media library. */

const WIX = (id, w = 1200, h = 1200, mode = 'fill') =>
  `https://static.wixstatic.com/media/4576a2_${id}/v1/${mode}/w_${w},h_${h},al_c,q_85,enc_auto/img.jpg`;

const IMG = {
  logo: 'https://static.wixstatic.com/media/4576a2_a0ff16c24e5844129fd218b54abceb29~mv2.png',
  heroCurls: 'https://static.wixstatic.com/media/4576a2_755f36c5b49841a580c7d35b17dfb847~mv2.jpg',
  kids: '10fc32eaf9db4ddaa31d55193687edb2~mv2.jpg',
  blonde: 'c218641790a44fcab053d4790dbbdbe7~mv2.jpg',
  nest: '3fe162243f8e43a8a6bca53967816a39~mv2.jpg',
  hills: '4d68854ae8844eb9ab9d58a044ebb35b~mv2.jpg',
  pair: 'ff31e2d4eed949ec90bff92a7a120d06~mv2.jpg',
};

const INGREDIENTS = {
  'Sweet Almond': 'Rich in vitamins A, B and E. A good moisturiser and natural hair-growth stimulator.',
  'Wheatgerm Oil': 'Long-chain fatty acids; an excellent moisturiser that relieves dryness and softens hair.',
  'Coconut Oil': 'Keeps hair moisturised, shiny and soft.',
  'Vitamin E': 'A strong antioxidant for elasticity and shine.',
  'Panthenol B5': 'Helps keep hair healthy.',
  'French Green Clay': 'A gentle cleanser that lifts dirt and excess oil without drying skin or hair.',
  'Bentonite Clay': 'A detoxifier and gentle cleanser that helps restore hair balance.',
  'Clary Sage Oil': 'Keeps follicles healthy; naturally anti-inflammatory and anti-bacterial.',
  'Cedarwood Oil': 'Stimulates circulation at the scalp and balances oil glands.',
  'Peppermint Oil': 'Helps fight dandruff and wakes up the scalp.',
  'Rosemary Oil': 'One of the most regarded oils for growth and thickness.',
  'Lavender Oil': 'Known for promoting growth; anti-microbial and anti-fungal.',
  'Rosehip Oil': 'Widely used to repair and moisturise damaged skin and hair.',
  'Cocoa Butter': 'A rich moisturiser for skin and hair, full of antioxidants.',
  'White Kaolin Clay': 'A very gentle clay that cleans even the most sensitive, dry skin and hair.',
  'German Chamomile': 'A true chamomile, valued for its soothing and healing properties.',
  'Broccoli Oil': 'Omega-9, vitamins C and B6: smooth, glossy hair without silicones.',
  'Quinoa Protein': 'Strengthening, anti-irritant and repairing.',
  'Amla Powder': 'A natural conditioner, rich in phyto-nutrients; adds length and volume.',
  'Rhassoul Clay': 'A gentle cleanser and softener that detangles and soothes.',
  'Shikakai Powder': 'Rich in antioxidants and vitamins; antiseptic and soothing.',
  'Bergamot Oil': 'Stimulates the scalp and supports oxygen supply to the follicle.',
  'Grapefruit Oil': 'Rich in antioxidants; helps keep hair healthy.',
};

const PRODUCTS = [
  {
    id: 'reflex', name: 'REflex', kind: 'Solid Shampoo Bar', cat: 'shampoo', price: 10, inStock: true,
    tone: '#BDB8AE', toneDark: '#6E6A62', img: 'f1dee7f846bf419bb0da02891650ef8b~mv2.jpg', info: '93d83dbe923e412b831cf480d9fd63eb~mv2.jpg',
    line: 'Two clays and five essential oils for a clean, balanced scalp.',
    ingredients: ['Sweet Almond', 'Wheatgerm Oil', 'Coconut Oil', 'Vitamin E', 'Panthenol B5', 'French Green Clay', 'Bentonite Clay', 'Clary Sage Oil', 'Cedarwood Oil', 'Peppermint Oil', 'Rosemary Oil', 'Lavender Oil'],
  },
  {
    id: 'reboot', name: 'REboot Babini', kind: 'Hair & Body Bar', cat: 'shampoo', price: 11, inStock: true,
    tone: '#EFE7D8', toneDark: '#8C826F', img: '35713546600e4c5db9fff7433f3475ff~mv2.jpg', info: '54e724f06bec433fa4d7266629b97b1a~mv2.jpg',
    line: 'Natural, gentle, safe. The bathing companion for babies, kids and sensitive skin.',
    ingredients: ['Rosehip Oil', 'Coconut Oil', 'Cocoa Butter', 'Panthenol B5', 'White Kaolin Clay', 'Vitamin E', 'German Chamomile', 'Lavender Oil'],
  },
  {
    id: 'reborn', name: 'REborn', kind: 'Solid Shampoo Bar', cat: 'shampoo', price: 12, inStock: true,
    tone: '#9C7656', toneDark: '#6B4D35', img: '0fec003817d44f2cb6b025a58a89f4f4~mv2.jpg', info: '97ece9d0869c43248007b710a1619211~mv2.jpg',
    line: 'Quinoa protein and broccoli oil for curly, damaged or dyed hair.',
    ingredients: ['Broccoli Oil', 'Sweet Almond', 'Coconut Oil', 'Quinoa Protein', 'Vitamin E', 'Amla Powder', 'Rhassoul Clay', 'Shikakai Powder', 'Panthenol B5', 'Bergamot Oil', 'Lavender Oil', 'Peppermint Oil', 'Grapefruit Oil', 'Rosemary Oil'],
  },
  {
    id: 'revive', name: 'REvive', kind: 'Solid Conditioner Bar', cat: 'conditioner', price: 12, inStock: false, badge: 'New',
    tone: '#6E9A3A', toneDark: '#3F6420', img: '9c94604499dc470da1f12ace0ef14003~mv2.jpg', info: '6d6125f2a0b74d4385dabe27ca44063a~mv2.jpg',
    line: 'Luxury butters and oils for hair that is naturally silky, smooth and shiny.',
    ingredients: [],
  },
  { id: 'set-reflex', name: 'REflex + REvive', kind: 'Shampoo & Conditioner Set', cat: 'set', price: 22, sale: 20.9, inStock: false,
    tone: '#BDB8AE', toneDark: '#6E6A62', img: '2b34739b57844326adcda18bb0427937~mv2.jpg', line: 'The everyday pair.' },
  { id: 'set-reboot', name: 'REboot + REvive', kind: 'Shampoo & Conditioner Set', cat: 'set', price: 23, sale: 21.85, inStock: false,
    tone: '#EFE7D8', toneDark: '#8C826F', img: 'ff31e2d4eed949ec90bff92a7a120d06~mv2.jpg', line: 'Gentle wash, soft finish.' },
  { id: 'set-reborn', name: 'REborn + REvive', kind: 'Shampoo & Conditioner Set', cat: 'set', price: 24, sale: 22.8, inStock: false,
    tone: '#9C7656', toneDark: '#6B4D35', img: '16dd291f407e487192525523dbfc6354~mv2.jpg', line: 'Super-conditions, replenishes and revives curly, damaged or dyed hair.' },
  { id: 'hand-towel', name: 'Hand Towel', kind: 'RE Linen Towel', cat: 'towel', price: 14, sale: 11.2, inStock: false, badge: 'Clearance',
    tone: '#BFD8CB', toneDark: '#4F6B5E', img: '859c96673e2e497694fab2a0630183ba~mv2.jpg', line: 'Linen/cotton. Softer with every wash.' },
  { id: 'bath-sheet', name: 'Bath Sheet', kind: 'RE Linen Towel', cat: 'towel', price: 32, sale: 25.6, inStock: false, badge: 'Clearance',
    tone: '#3B4456', toneDark: '#2A3140', img: '4b0365ba80f44da687bc5c717595cf00~mv2.jpg', line: 'Highly absorbent linen, kind to sensitive skin.' },
];

const byId = id => PRODUCTS.find(p => p.id === id);
const money = n => '£' + n.toFixed(2);
