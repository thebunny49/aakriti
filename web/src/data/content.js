export const img = (name) => `/images/${name}.jpg`;

export const brandTones = ['red', 'orange', 'sky', 'blue'];

export const navLinks = [
  { label: 'Homes', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const searchChips = ['G+1 family home on a 30×50 plot', 'villa with a pool and courtyard', 'adding a floor to my house'];

export const categories = [
  { label: 'family homes', count: 96 },
  { label: 'villas', count: 34 },
  { label: 'farmhouses', count: 12 },
  { label: 'duplexes', count: 27 },
  { label: 'interiors', count: 41 },
  { label: 'renovations', count: 38 },
];

export const marquee = ['Homes, designed and built', 'Drawn for families', 'Engineered to last generations', 'From plot to keys'];

export const stats = [
  { value: 18, suffix: '', label: 'Years building homes', tone: 'red' },
  { value: 180, suffix: '+', label: 'Families moved in', tone: 'orange' },
  { value: 2.4, suffix: 'M', decimals: 1, label: 'Sq ft of living space', tone: 'sky' },
];

export const stages = [
  {
    index: 'The plot',
    title: 'A bare piece of land',
    body: 'Every Aakriti home starts here: a measured plot, a budget, and a family telling us how they want to live.',
    meta: 'Day 0 · First site visit',
    image: 'survey',
  },
  {
    index: '01',
    title: 'Survey & soil',
    body: 'Total-station survey, levels and a bore-hole soil test, so your home starts from what the ground can actually carry.',
    meta: 'Topography · SBC report · 2–3 weeks',
    image: 'survey',
  },
  {
    index: '02',
    title: 'Drawings',
    body: 'Plans, elevations and 3D views of your home, drawn alongside the structural model. Every beam is checked against IS 456 and IS 1893.',
    meta: 'Plans · 3D views · BOQ · 4–8 weeks',
    image: 'drawing',
  },
  {
    index: '03',
    title: 'Foundation',
    body: 'Footings sized from the soil report. An Aakriti engineer is present for every pour, checking steel, cover and concrete.',
    meta: 'Footings · plinth beam · 3–5 weeks',
    image: 'foundation',
  },
  {
    index: '04',
    title: 'Frame',
    body: 'Columns, beams and slabs, one floor at a time. Shuttering, steel and cube tests are inspected and logged floor by floor.',
    meta: 'RCC frame · 3–4 weeks per floor',
    image: 'rebar',
  },
  {
    index: '05',
    title: 'Services',
    body: 'Plumbing, wiring and AC routes planned on paper first, so nothing gets cut through a beam once the walls are up.',
    meta: 'Plumbing · electrical · HVAC',
    image: 'site-engineers',
  },
  {
    index: '06',
    title: 'Walls & finishes',
    body: 'Masonry, plaster, windows, flooring and colour. The snag list is walked room by room before your family moves in.',
    meta: 'Finishes · snagging · 10–16 weeks',
    image: 'fitout-worker',
  },
  {
    index: 'Handover',
    title: 'Keys to your home',
    body: 'Keys, as-built drawings, test certificates and a structural stability report. One folder with everything your home needs.',
    meta: 'Completion certificate · as-built set',
    image: 'house-garden',
  },
];

export const services = [
  {
    title: 'Home design & planning',
    body: 'Plans drawn around how your family lives: where the morning light falls, where guests sit, where the children study.',
    meta: 'Plans · elevations · 3D views',
    image: 'villa-peach',
  },
  {
    title: 'Structural design',
    body: 'Every column, beam and footing of your home designed in ETABS and checked against Indian codes before it is built.',
    meta: 'RCC · steel · design report',
    image: 'drawing',
  },
  {
    title: 'Interiors & finishes',
    body: 'Kitchens, wardrobes, flooring and lighting drawn as one set, so the inside of the house matches the outside.',
    meta: 'Kitchens · wardrobes · lighting',
    image: 'living-beams',
  },
  {
    title: 'Estimation & BOQ',
    body: 'An item-wise cost of your home before work starts, so contractor quotes can be compared line by line.',
    meta: 'Item-wise BOQ · rate analysis',
    image: 'site-aerial',
  },
  {
    title: 'Site supervision',
    body: 'An engineer at every pour and every critical stage, with photographs sent to you each week.',
    meta: 'Weekly reports · pour approvals',
    image: 'crane-tower',
  },
  {
    title: 'Renovation & extensions',
    body: 'Adding a floor, opening up a wall or fixing cracks in an older house, always with a structural check first.',
    meta: 'Extra floors · repairs · retrofits',
    image: 'house-palms',
  },
];

export const projects = [
  {
    place: 'Udaipur',
    title: 'Lake-side pool villa',
    meta: 'G+1 · 5 bedrooms · 6,800 sq ft · 16 months',
    image: 'villa-peach',
    dot: [44, 46],
    card: [58, 18],
  },
  {
    place: 'Jaipur',
    title: 'Timber-clad family home',
    meta: 'G+1 · 4 bedrooms · 4,200 sq ft · 13 months',
    image: 'house-dusk',
    dot: [40, 52],
    card: [56, 20],
  },
  {
    place: 'Ahmedabad',
    title: 'White courtyard villa',
    meta: 'G+2 · rooftop terrace · 14 months',
    image: 'villa-white-pool',
    dot: [52, 40],
    card: [62, 56],
  },
  {
    place: 'Pune',
    title: 'Double-height living room',
    meta: 'Interiors · exposed beams · 6 months',
    image: 'living-beams',
    dot: [42, 56],
    card: [58, 18],
  },
  {
    place: 'Indore',
    title: 'Garden house under a neem tree',
    meta: 'G+1 · 3 bedrooms · 3,100 sq ft · 11 months',
    image: 'house-garden',
    dot: [36, 48],
    card: [54, 16],
  },
  {
    place: 'Jaipur',
    title: 'Pool house with a deck',
    meta: 'G+1 · 4 bedrooms · 5,400 sq ft · 15 months',
    image: 'villa-courtyard',
    dot: [46, 38],
    card: [60, 54],
  },
];

export const places = [
  { city: 'Jaipur', count: 54, kind: 'Family homes, villas', image: 'house-dusk', tone: 'red' },
  { city: 'Udaipur', count: 16, kind: 'Lake-side villas', image: 'villa-peach', tone: 'orange' },
  { city: 'Ahmedabad', count: 21, kind: 'Courtyard houses', image: 'villa-white-pool', tone: 'sky' },
  { city: 'Pune', count: 24, kind: 'Duplexes, interiors', image: 'living-stairs', tone: 'blue' },
  { city: 'Indore', count: 29, kind: 'Garden houses', image: 'house-garden', tone: 'red' },
  { city: 'Ajmer', count: 18, kind: 'Farmhouses', image: 'villa-terrace', tone: 'orange' },
  { city: 'Jodhpur', count: 19, kind: 'Family homes', image: 'villa-courtyard', tone: 'sky' },
];

export const recentWork = [
  { place: 'Udaipur', kind: 'Villa', image: 'villa-lake' },
  { place: 'Jaipur', kind: 'Living room', image: 'living-stairs' },
  { place: 'Ajmer', kind: 'Farmhouse', image: 'villa-terrace' },
  { place: 'Pune', kind: 'Kitchen', image: 'kitchen' },
  { place: 'Indore', kind: 'Family home', image: 'house-palms' },
  { place: 'Jaipur', kind: 'Bedroom', image: 'bedroom' },
  { place: 'Jodhpur', kind: 'Duplex', image: 'townhouse-dusk' },
  { place: 'Ahmedabad', kind: 'Lounge', image: 'lounge' },
  { place: 'Jaipur', kind: 'Villa', image: 'white-villa' },
  { place: 'Pune', kind: 'Staircase', image: 'glass-stair' },
  { place: 'Udaipur', kind: 'Living room', image: 'living-warm' },
  { place: 'Jaipur', kind: 'Pool house', image: 'pool-house' },
];

export const contact = {
  email: 'hello@aakritiengineering.in',
  phone: '+91 98290 00000',
  city: 'Jaipur',
  timeZone: 'Asia/Kolkata',
};
