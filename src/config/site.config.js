/**
 * SITE CONFIGURATION
 * Everything the client may want to change lives in this file.
 * Values set to null are unconfirmed: the site hides or softens them until they are filled in.
 */

export const business = {
  name: 'Shri Ranganatha Swamy Tours and Travels',
  nameLine1: 'Shri Ranganatha Swamy',
  nameLine2: 'Tours and Travels',
  city: 'Bengaluru',
  state: 'Karnataka',
  country: 'IN',

  // Digits only, with country code. Example: '919876543210'
  // While null, WhatsApp opens with the message ready and the visitor picks the contact.
  whatsapp: null,

  // Example: '+91 98765 43210'. Click-to-call buttons appear once this is set.
  phone: null,

  // Example: 'info@example.com'
  email: null,

  // Example: { street: '12, 1st Main Road, Jayanagar', postalCode: '560011' }
  address: null,

  // Text shown to visitors, and the machine-readable version for Google.
  // Example: { label: 'Monday to Saturday, 9 am to 8 pm', schema: 'Mo-Sa 09:00-20:00' }
  hours: null,

  // Search text or coordinates for the Google map. Replace with the full office address.
  mapQuery: 'Bengaluru, Karnataka, India',

  // Social links appear as plain text until a URL is added.
  social: [
    { label: 'Instagram', url: null },
    { label: 'Facebook', url: null },
    { label: 'YouTube', url: null },
  ],
};

export const site = {
  // Final domain, without a trailing slash. Example: 'https://www.example.com'
  // While null, Vercel's production domain is used automatically.
  url: null,
  title: 'Shri Ranganatha Swamy Tours and Travels | Bengaluru',
  description:
    'Bengaluru travel agency for Kerala holidays, pilgrimage tours, hotel booking and chauffeur-driven trips across South India. Send your trip plan on WhatsApp.',

  // Shows the small "sample" notes on destinations and vehicles.
  // Set each to true once the client has approved the list.
  destinationsApproved: false,
  fleetApproved: false,
};

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Destinations', href: '#destinations' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Contact', href: '#contact' },
];

/**
 * PHOTOS
 * All photos are stored in /public/photos, so the site does not depend on any image service.
 * They are samples from Unsplash (free for commercial use).
 * `focus` is the point kept in view when a photo is cropped: [x, y], 0 to 1.
 * To use the client's own photo, put it in /public/photos and write:
 *   innova: { src: '/photos/our-innova.jpg', alt: 'Our white Innova Crysta' },
 */
export const photos = {
  heroMunnar: { file: 'hero-munnar', widths: [640, 960, 1280, 1920], width: 1920, height: 1200, alt: 'Sunrise over tea gardens and a misty lake in Munnar, Kerala', credit: 'anjithpaul', focus: [0.55, 0.7], tall: true },
  heroBackwaters: { file: 'hero-backwaters', widths: [640, 960, 1280, 1920], width: 1920, height: 1200, alt: 'Traditional houseboat on the palm-lined Kerala backwaters', credit: 'pavi_thra_', focus: [0.6, 0.7], tall: true },
  heroMysuru: { file: 'hero-mysuru', widths: [640, 960, 1280, 1920], width: 1920, height: 1200, alt: 'Mysuru Palace under an evening sky', credit: 'syedmohdali121', focus: [0.6, 0.5], tall: true },
  road: { file: 'road', widths: [640, 960], width: 960, height: 1280, alt: 'Aerial view of a road winding through tea gardens in Munnar', credit: 'navi_photography' },
  bengaluru: { file: 'vidhana-soudha', widths: [640, 960, 1198], width: 1198, height: 798, alt: 'Auto-rickshaws passing Vidhana Soudha in Bengaluru', credit: 'clippit' },
  resort: { file: 'resort', widths: [638], width: 638, height: 798, alt: 'Resort pool and tiled cottages in the hills of Sakleshpur, Karnataka', credit: 'alka_jha' },
  houseboat: { file: 'houseboat', widths: [638], width: 638, height: 798, alt: 'Kerala houseboat moored beside coconut palms at dusk', credit: '_ethereel' },
  gopuram: { file: 'gopuram', widths: [638], width: 638, height: 798, alt: 'Temple gopuram in Rameswaram, Tamil Nadu', credit: 'nitinsaxena1991' },
  hairpin: { file: 'hairpin', widths: [638], width: 638, height: 798, alt: 'Vehicle taking a hairpin bend through green tea slopes', credit: null },
  hairpinWide: { file: 'hairpin-wide', widths: [640, 960, 1280], width: 1280, height: 800, alt: 'Hairpin bend through green tea slopes', credit: null },
  highway: { file: 'highway', widths: [638], width: 638, height: 398, alt: 'Open highway between green hillsides', credit: 'badshah05' },
  airport: { file: 'airport', widths: [638], width: 638, height: 398, alt: 'Kempegowda International Airport in Bengaluru at night', credit: 'kartabya' },
  boatFamily: { file: 'boat-family', widths: [640, 880], width: 880, height: 550, alt: 'Group relaxing on a Kerala houseboat', credit: 'pavi_thra_' },
  teaSlope: { file: 'tea-slope', widths: [638], width: 638, height: 398, alt: 'Tea garden on a misty slope near Ooty', credit: 'thevijayragav' },
  coorg: { file: 'coorg', widths: [640, 960, 1280], width: 1280, height: 718, alt: 'Abbey Falls surrounded by forest in Coorg, Karnataka', credit: 'benstan', focus: [0.35, 0.6] },
  ooty: { file: 'ooty', widths: [638], width: 638, height: 798, alt: 'Nilgiri mountain train curving past terraced fields in Ooty', credit: 'arpansharma' },
  mysuru: { file: 'mysuru', widths: [638], width: 638, height: 798, alt: 'Red domes of Mysuru Palace against a blue sky', credit: 'jay_5' },
  munnar: { file: 'munnar', widths: [640, 960, 1280], width: 1280, height: 718, alt: 'Rolling tea plantations and blue hills in Munnar', credit: 'sd4ssm' },
  tirupati: { file: 'tirupati', widths: [600], width: 600, height: 750, alt: 'White temple gopuram against the green Tirumala hills', credit: 'theushakiran' },
  rameswaram: { file: 'rameswaram', widths: [638], width: 638, height: 798, alt: 'Pamban railway bridge crossing the sea at Rameswaram', credit: 'ash110' },
  kerala: { file: 'kerala', widths: [640, 960, 1280], width: 1280, height: 718, alt: 'Houseboat cruising the Alappuzha backwaters in Kerala', credit: 'whatsabhidoing' },
  dosa: { file: 'dosa', widths: [638], width: 638, height: 798, alt: 'Masala dosa served with sambar and chutneys', credit: 'paul19977' },
  bananaLeaf: { file: 'banana-leaf', widths: [638], width: 638, height: 798, alt: 'South Indian meal served on a banana leaf', credit: 'saktheeswaran_g' },
  kathakali: { file: 'kathakali', widths: [638], width: 638, height: 798, alt: 'Kathakali performer in full costume and headdress', credit: 'itsananthakrishnan' },
  coffee: { file: 'coffee', widths: [638], width: 638, height: 798, alt: 'Coffee plants growing under shade trees in Coorg', credit: 'soorajshankar' },
  beach: { file: 'beach', widths: [638], width: 638, height: 798, alt: 'Quiet sandy beach lined with palms in Kerala', credit: 'roshmohd' },
  hampi: { file: 'hampi', widths: [638], width: 638, height: 798, alt: 'Stone chariot at the Vittala Temple in Hampi, Karnataka', credit: 'lensfables' },
  palmLane: { file: 'palm-lane', widths: [638], width: 638, height: 798, alt: 'Village lane between tall palms in Kerala', credit: 'sir_vp' },
  plantation: { file: 'plantation', widths: [638], width: 638, height: 798, alt: 'Tiled cottage hidden among plantation trees', credit: 'notsoaakash' },
  forestWalk: { file: 'forest-walk', widths: [638], width: 638, height: 798, alt: 'Two people walking down a misty forest road in Coorg', credit: 'colourbinge', focus: [0.5, 0.8] },
  sedan: { file: 'sedan', widths: [640, 960, 1198], width: 1198, height: 798, alt: 'White sedan parked at the roadside', credit: 'sahejbrar_' },
  suv: { file: 'suv', widths: [640, 960, 1198], width: 1198, height: 798, alt: 'White SUV on a tree-lined track', credit: 'devanmnn' },
  innova: { file: 'innova', widths: [640, 960, 1198], width: 1198, height: 798, alt: 'Dark grey Innova Crysta on a highway', credit: 'jaykasana1' },
  traveller: { file: 'traveller', widths: [640, 960, 1198], width: 1198, height: 798, alt: 'White Tempo Traveller on a mountain road', credit: 'rutpratheep' },
  roadside: { file: 'roadside', widths: [640, 960, 1280, 1920], width: 1920, height: 800, alt: 'Car stopped under a tree beside a quiet country road', credit: 'zoshuacolah', focus: [0.6, 0.5] },
  mistyHills: { file: 'misty-hills', widths: [640, 960, 1280, 1920], width: 1920, height: 800, alt: 'Mist lifting off tea-covered hills in Munnar', credit: 'nandhukumarndd', focus: [0.5, 0.6] },
};

export const hero = {
  headline: ['Every Journey', 'Begins Here.'],
  text: 'Holidays, temple tours and chauffeur-driven trips across South India, planned from Bengaluru.',
  slides: [
    { photo: 'heroMunnar', place: 'Munnar, Kerala' },
    { photo: 'heroBackwaters', place: 'Kerala backwaters' },
    { photo: 'heroMysuru', place: 'Mysuru Palace, Karnataka' },
  ],
};

export const about = {
  photo: 'road',
  secondPhoto: 'bengaluru',
  secondCaption: 'Vidhana Soudha, Bengaluru',
  heading: 'Your trip, planned by people who know the road',
  paragraphs: [
    'Shri Ranganatha Swamy Tours and Travels is a travel agency in Bengaluru. We help families, friends and pilgrims travel across South India without having to juggle hotels, drivers and directions on their own.',
    'Tell us where you want to go, when, and who is coming along. We will talk it through with you, suggest a sensible route, and arrange the stay and the vehicle around your plan.',
  ],
};

// tripType must match one of the values in `tripTypes` below.
export const services = [
  {
    id: 'hotel',
    title: 'Hotel booking',
    text: 'Share your destination, dates and the kind of stay you like. We look for rooms that suit your group and your route.',
    photo: 'resort',
    tripType: 'Hotel booking',
  },
  {
    id: 'kerala',
    title: 'Kerala holiday packages',
    text: 'Tea hills in Munnar, houseboats in Alappuzha, beaches further south. Choose the places, and we put the days in order.',
    photo: 'houseboat',
    tripType: 'Holiday package',
    destination: 'Kerala',
  },
  {
    id: 'pilgrimage',
    title: 'Pilgrimage tours',
    text: 'Temple journeys planned around darshan timings, rest stops and the comfort of elders travelling with you.',
    photo: 'gopuram',
    tripType: 'Pilgrimage tour',
  },
  {
    id: 'chauffeur',
    title: 'Chauffeur-driven travel',
    text: 'A car with a driver for the day or for the whole trip, so everyone in the family gets to enjoy the view.',
    photo: 'hairpin',
    tripType: 'Chauffeur-driven travel',
  },
];

// Awaiting client confirmation. Set enabled: false to remove one from the site.
export const optionalServices = [
  { id: 'outstation', title: 'Outstation cabs', text: 'One-way or round trips from Bengaluru.', photo: 'highway', tripType: 'Outstation cab', enabled: true },
  { id: 'airport', title: 'Airport transfers', text: 'Pickup and drop for Bengaluru airport.', photo: 'airport', tripType: 'Airport transfer', enabled: true },
  { id: 'family', title: 'Family tours', text: 'An easy pace, with room for everyone.', photo: 'boatFamily', tripType: 'Family tour', enabled: true },
  { id: 'custom', title: 'Customized packages', text: 'Your own list of places, in one plan.', photo: 'teaSlope', tripType: 'Customized package', enabled: true },
];

export const tripTypes = [
  'Holiday package',
  'Pilgrimage tour',
  'Chauffeur-driven travel',
  'Hotel booking',
  ...optionalServices.filter((s) => s.enabled).map((s) => s.tripType),
];

// `wide: true` spans the full gallery width. `location` is [latitude, longitude].
export const destinations = [
  { id: 'coorg', name: 'Coorg', state: 'Karnataka', text: 'Coffee estates, forest roads and waterfalls.', photo: 'coorg', location: [12.4244, 75.7382], labelSide: 'left', wide: true },
  { id: 'ooty', name: 'Ooty', state: 'Tamil Nadu', text: 'A Nilgiri hill town of tea gardens and the mountain railway.', photo: 'ooty', location: [11.4102, 76.695], labelSide: 'right' },
  { id: 'mysuru', name: 'Mysuru', state: 'Karnataka', text: 'The palace, Chamundi Hill and old city markets.', photo: 'mysuru', location: [12.2958, 76.6394], labelSide: 'right' },
  { id: 'munnar', name: 'Munnar', state: 'Kerala', text: 'Tea-covered slopes and cool air in the Western Ghats.', photo: 'munnar', location: [10.0889, 77.0595], labelSide: 'right', wide: true },
  { id: 'tirupati', name: 'Tirupati', state: 'Andhra Pradesh', text: 'Sri Venkateswara Temple in the Tirumala hills.', photo: 'tirupati', location: [13.6288, 79.4192], labelSide: 'left' },
  { id: 'rameswaram', name: 'Rameswaram', state: 'Tamil Nadu', text: 'Ramanathaswamy Temple, reached over the sea at Pamban.', photo: 'rameswaram', location: [9.2876, 79.3129], labelSide: 'left' },
  { id: 'kerala', name: 'Kerala', state: 'Backwaters and coast', text: 'Slow days on the water around Alappuzha.', photo: 'kerala', location: [9.4981, 76.3388], labelSide: 'left', wide: true },
];

// Photo strip of things to see and eat on the way.
export const alongTheWay = {
  heading: 'Half the fun is on the way',
  text: 'Breakfast stops, temple towns, coffee country and the coast. Tell us what you would like to see, and we will plan the route around it.',
  items: [
    { photo: 'dosa', caption: 'Crisp dosas for breakfast' },
    { photo: 'hampi', caption: 'The stone chariot at Hampi' },
    { photo: 'coffee', caption: 'Coffee country in Coorg' },
    { photo: 'kathakali', caption: 'Kathakali in full costume' },
    { photo: 'beach', caption: 'Palm-lined beaches in Kerala' },
    { photo: 'bananaLeaf', caption: 'Meals on a banana leaf' },
    { photo: 'palmLane', caption: 'Quiet lanes between the palms' },
    { photo: 'plantation', caption: 'Cottages among the trees' },
  ],
};

// `passengers` excludes the driver.
export const fleet = [
  { id: 'sedan', name: 'Sedan', passengers: 4, text: 'City runs, airport trips and short getaways.', photo: 'sedan' },
  { id: 'suv', name: 'SUV', passengers: 6, text: 'Extra height and space for hill roads.', photo: 'suv' },
  { id: 'innova', name: 'Innova Crysta', passengers: 7, text: 'Long family drives with room to stretch.', photo: 'innova' },
  { id: 'tempo', name: 'Tempo Traveller', passengers: 12, text: 'One vehicle for the whole group.', photo: 'traveller' },
];

export const whyChooseUs = {
  heading: 'Why travel with us',
  photo: 'roadside',
  points: [
    { title: 'Comfortable journeys', text: 'Routes with sensible driving hours and time to stop for a meal or a view.' },
    { title: 'Clean vehicles', text: 'A tidy cabin matters when you will be spending the day in it.' },
    { title: 'Courteous drivers', text: 'Polite, patient company on the road, for children and elders too.' },
    { title: 'Personal assistance', text: 'You talk to a person about your trip, before it starts and along the way.' },
  ],
};

export const planPhoto = 'hairpinWide';
export const testimonialsPhoto = 'forestWalk';

export const closing = {
  photo: 'mistyHills',
  heading: 'Where shall we go first?',
  text: 'Send us a place and a date. We will help with the rest.',
};

/**
 * TESTIMONIALS
 * Add only genuine reviews from real customers, with their permission.
 * A review is shown only when verified is true.
 * Format: { quote: '', name: '', trip: '', source: 'Google review', url: null, verified: true }
 */
export const testimonials = [];
