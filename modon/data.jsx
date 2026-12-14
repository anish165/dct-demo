// data.jsx — content for the Authentically Modon CX Academy prototype
// All names, roles and assets below come from Modon's CX Architecture deck (V20) and the
// Role Categorisation workbook (V10). People, points, rewards and feed items are illustrative.

const PERSONAS = {
  leila: {
    id: 'leila',
    name: 'Leila Haddad',
    role: 'Guest Relations Officer',
    venue: 'Dune & Palm Hotel',
    area: 'Hospitality',
    roleCategory: 'Customer Service',
    roleLevel: 'Frontliner: In-house',
    avatar: 'LH',
    tier: 'Dependable',
    points: 3420,
    xp: 640,
    xpNext: 1000,
    nextTier: 'Owned',
    rank: 6,
    badges: 5,
  },
};

// Photography is lifted from the CX Architecture deck (Modon's own imagery)
const IMG = {
  villa:   'assets/villa.jpg',
  skyline: 'assets/skyline.jpg',
  desert:  'assets/desert.jpg',
  island:  'assets/island.jpg',
  overwater: 'assets/overwater.jpg',
  dunes:   'assets/dunes.jpg',
  capital: 'assets/capital.jpg',
  hotel:   'assets/hotel.jpg',
  aerial:  'assets/aerial.jpg',
  olympia: 'assets/olympia.jpg',
};

// Feed item types: announcement | lesson | shoutout | alert | course | badge
// pillars: comms | learning | recognition
const FEED = [
  {
    id: 'f1',
    type: 'alert',
    pillar: 'comms',
    priority: true,
    author: 'Hospitality Ops',
    authorBadge: 'OFFICIAL',
    time: '2m',
    title: 'Eid arrivals: front office briefing moves to 15:30 today',
    body: 'Expect a surge between 16:00 and 19:00. Early check-in requests: answer yes, then confirm the time before the guest asks again.',
    tag: 'Priority alert',
  },
  {
    id: 'f2',
    type: 'announcement',
    pillar: 'comms',
    author: 'MODON Minute',
    time: '1h',
    title: 'Today’s MODON Minute: Greet first, with warmth',
    body: 'Two minutes in the pre-shift huddle. Who is the first guest you will meet today, and how will you greet them by name?',
    image: 'villa',
    scene: 'villa',
    saved: false,
    tag: 'Daily ritual',
  },
  {
    id: 'f3',
    type: 'lesson',
    pillar: 'learning',
    author: 'CX Academy',
    time: '3h',
    title: 'Weekly Modon Challenge: what would you say?',
    body: 'A guest asks for something you cannot deliver today. Pick the response that sounds like Modon. Instant feedback.',
    reward: { points: 25, xp: 10 },
    duration: '30 sec',
    tag: 'Modon Code',
  },
  {
    id: 'f4',
    type: 'shoutout',
    pillar: 'recognition',
    author: 'Spotted card',
    time: '5h',
    title: 'Hamad spotted you: Owned',
    body: '"Leila stayed with a lost-luggage case until the bag was in the guest’s room at 1am. She never passed it on." 23 colleagues cheered.',
    tag: 'Recognition',
  },
  {
    id: 'f5',
    type: 'course',
    pillar: 'learning',
    author: 'CX Academy',
    time: '1d',
    title: 'New course: The Modon Code',
    body: '5 values, 3 rituals. Complete it to earn the Authentically Modon badge and 150 points.',
    scene: 'skyline',
    cta: 'Start course',
    tag: 'Course · New',
  },
  {
    id: 'f6',
    type: 'announcement',
    pillar: 'comms',
    author: 'Authentically Modon moment',
    time: '1d',
    title: 'This week’s best story, shared by the General Manager',
    body: 'A front-office team turned a missed connection into a family’s favourite holiday memory. Read how they kept every promise.',
    image: 'skyline',
    scene: 'skyline',
    tag: 'Weekly ritual',
  },
  {
    id: 'f7',
    type: 'badge',
    pillar: 'recognition',
    author: 'Recognition',
    time: '2d',
    title: 'You earned the “Mindful” badge',
    body: 'Spotted three times this quarter for anticipating what a guest needed before they asked. +200 points.',
    tag: 'Badge unlocked',
  },
];

// One badge per letter of MODON, plus ritual and learning badges
const BADGES = [
  { id: 'b1', name: 'Mindful',          earned: true,  icon: 'M', desc: 'Spotted for anticipating a need' },
  { id: 'b2', name: 'Open',             earned: true,  icon: 'O', desc: 'Spotted for clear, honest words' },
  { id: 'b3', name: 'Dependable',       earned: true,  icon: 'D', desc: '10 promises kept on the date given' },
  { id: 'b4', name: 'Owned',            earned: false, icon: 'O', desc: 'See 5 cases through to closed' },
  { id: 'b5', name: 'Nurturing',        earned: false, icon: 'N', desc: 'A guest asks for you by name' },
  { id: 'b6', name: 'Greet First',      earned: true,  icon: '✦', desc: '30 days of warm first greetings' },
  { id: 'b7', name: 'Lesson Streak 7',  earned: true,  icon: '◈', desc: '7 days of micro-lessons' },
  { id: 'b8', name: 'Modon Roots',      earned: false, icon: '◊', desc: 'Complete the local culture course' },
];

const LEADERBOARD = [
  { rank: 1, name: 'Fatima Al Mansoori', venue: 'Saffron Desert Resort',          points: 5120, delta: '+210', avatar: 'FA' },
  { rank: 2, name: 'Daniel Okafor',      venue: 'Dune & Palm Hotel',   points: 4480, delta: '+160', avatar: 'DO' },
  { rank: 3, name: 'Priya Sharma',       venue: 'Island Sands Resort',  points: 3960, delta: '+120', avatar: 'PS' },
  { rank: 4, name: 'Ahmed Saleh',        venue: 'Dune & Palm Hotel',   points: 3610, delta: '+95',  avatar: 'AS' },
  { rank: 5, name: 'Grace Mensah',       venue: 'Saffron Desert Resort',          points: 3500, delta: '+110', avatar: 'GM' },
];

// ─── Learning modules & units ──────────────────────────────────────────────────────────
// Module 1 is the first course to go live (per the brief). Module content is placeholder
// until Modon and the CX Academy team finalise the standards and behaviours.
const LEARNING_MODULES = [
  {
    id: 'code',
    name: 'The Modon Code',
    desc: 'Mindful · Open · Dependable · Owned · Nurturing',
    totalUnits: 10,
    completedUnits: 4,
    icon: '◔',
    color: '#2C4536',
    units: [
      { id: 'c1',  name: 'Authentically Modon: why it matters',    duration: '2:10', points: 15, completed: true },
      { id: 'c2',  name: 'M · Mindful: notice before they ask', duration: '2:40', points: 20, completed: true },
      { id: 'c3',  name: 'O · Open: plain, honest words',       duration: '2:30', points: 20, completed: true },
      { id: 'c4',  name: 'D · Dependable: keep the date you gave', duration: '2:50', points: 20, completed: true },
      { id: 'c5',  name: 'O · Owned: see it through',           duration: '2:45', points: 20, completed: false },
      { id: 'c6',  name: 'N · Nurturing: build the relationship', duration: '2:35', points: 20, completed: false },
      { id: 'c7',  name: 'Ritual 1: Greet first, with warmth',      duration: '2:15', points: 15, completed: false },
      { id: 'c8',  name: 'Ritual 2: The answer is yes. What’s next?', duration: '2:55', points: 25, completed: false },
      { id: 'c9',  name: 'Ritual 3: Every promise gets a deadline', duration: '2:40', points: 20, completed: false },
      { id: 'c10', name: 'Your Modon Minute: lead one huddle',      duration: '3:00', points: 25, completed: false },
    ],
  },
  {
    id: 'roots',
    name: 'Modon Roots',
    desc: 'Emirati hospitality, local culture, grooming, language',
    totalUnits: 8,
    completedUnits: 2,
    icon: '◈',
    color: '#7A5C3E',
    units: [
      { id: 'r1', name: 'What Emirati hospitality means',        duration: '2:30', points: 15, completed: true },
      { id: 'r2', name: 'Majlis etiquette and welcome rituals',  duration: '2:45', points: 20, completed: true },
      { id: 'r3', name: 'Arabic greetings that open doors',      duration: '2:20', points: 15, completed: false },
      { id: 'r4', name: 'Dress and grooming standards',          duration: '2:15', points: 15, completed: false },
      { id: 'r5', name: 'Serving guests during Ramadan and Eid', duration: '2:50', points: 20, completed: false },
      { id: 'r6', name: 'Coffee and dates: the first welcome',   duration: '2:10', points: 15, completed: false },
      { id: 'r7', name: 'Respecting prayer times and privacy',   duration: '2:25', points: 15, completed: false },
      { id: 'r8', name: 'Gifts, gestures and what to avoid',     duration: '2:40', points: 20, completed: false },
    ],
  },
  {
    id: 'inclusion',
    name: 'Welcoming People of Determination',
    desc: 'Inclusive service for every guest and colleague',
    totalUnits: 6,
    completedUnits: 0,
    icon: '✦',
    color: '#4F6B5B',
    units: [
      { id: 'i1', name: 'Language that includes',                 duration: '2:20', points: 15, completed: false },
      { id: 'i2', name: 'Ask first, then help',                   duration: '2:35', points: 20, completed: false },
      { id: 'i3', name: 'Accessible arrival: from car to room',   duration: '2:50', points: 20, completed: false },
      { id: 'i4', name: 'Hidden needs: noticing without asking',  duration: '2:30', points: 20, completed: false },
      { id: 'i5', name: 'Working alongside colleagues of determination', duration: '2:40', points: 20, completed: false },
      { id: 'i6', name: 'When it goes wrong: recover with respect', duration: '2:55', points: 25, completed: false },
    ],
  },
  {
    id: 'role',
    name: 'Guest Relations Essentials',
    desc: 'Assigned for your role: Customer Service, Frontliner',
    totalUnits: 8,
    completedUnits: 1,
    icon: '◎',
    color: '#8C6A3F',
    units: [
      { id: 'g1', name: 'First five minutes at the desk',         duration: '2:30', points: 15, completed: true },
      { id: 'g2', name: 'Know the guest: using notes and history', duration: '2:45', points: 20, completed: false },
      { id: 'g3', name: 'Escalation: when to say yes yourself',   duration: '3:00', points: 25, completed: false },
      { id: 'g4', name: 'Service recovery in three steps',        duration: '3:10', points: 25, completed: false },
      { id: 'g5', name: 'Handing over a case without dropping it', duration: '2:40', points: 20, completed: false },
      { id: 'g6', name: 'Phone and message etiquette',            duration: '2:25', points: 15, completed: false },
      { id: 'g7', name: 'Closing the loop: call the guest back',  duration: '2:35', points: 20, completed: false },
      { id: 'g8', name: 'Shift handover that keeps promises',     duration: '2:50', points: 20, completed: false },
    ],
  },
];

const COURSES = [
  { id: 'cr1', name: 'Welcome to Modon: your first week',     mods: 3, progress: 1,    reward: '50 pts',          status: 'complete',    duration: '8 min' },
  { id: 'cr2', name: 'Service recovery for guest-facing teams', mods: 4, progress: 0.5,  reward: '100 pts',         status: 'in-progress', duration: '14 min' },
  { id: 'cr3', name: 'Health, safety and fire awareness',     mods: 5, progress: 0,    reward: '100 pts + Badge', status: 'new',         duration: '20 min' },
  { id: 'cr4', name: 'Guest data and privacy at Modon',       mods: 3, progress: 0,    reward: '60 pts',          status: 'new',         duration: '10 min' },
];

// ─── Rewards catalog (illustrative, to be agreed with Modon) ──────────────────────
// kind: 'modon'     → experiences across Modon's own destinations
//       'partner'   → everyday brands
//       'exclusive' → free frontliner benefits
// audience: ['leila']
const COUPONS = [
  // ── MODON DESTINATIONS ──
  { id: 'mo1', kind: 'modon', category: 'Hotel',   brand: 'Saffron Desert Resort',          title: 'One-night desert stay · weekday',   cost: 3200, expires: 'Mar 31', color: '#7A5C3E', audience: ['leila'], scene: 'desert' },
  { id: 'mo2', kind: 'modon', category: 'Hotel',   brand: 'Dune & Palm Hotel',   title: 'Sunday brunch for two',                  cost: 1400, expires: 'Feb 28', color: '#2C4536', audience: ['leila'], scene: 'hotel' },
  { id: 'mo3', kind: 'modon', category: 'Resort',  brand: 'Island Sands Resort', title: 'Wildlife safari for two',          cost: 2600, expires: 'Mar 15', color: '#4F6B5B', audience: ['leila'], scene: 'island' },
  { id: 'mo4', kind: 'modon', category: 'Leisure', brand: 'Wave House',         title: 'Beginner surf session',                  cost: 700,  expires: 'Feb 28', color: '#1c6b8c', audience: ['leila'], scene: 'olympia' },
  { id: 'mo5', kind: 'modon', category: 'Leisure', brand: 'Coral Beach Club',          title: 'Beach day pass · weekdays',         cost: 450,  expires: 'Jan 31', color: '#C28A4A', audience: ['leila'], scene: 'overwater' },
  { id: 'mo6', kind: 'modon', category: 'Leisure', brand: 'Velo Track',    title: 'Track taster session',                   cost: 380,  expires: 'Jan 15', color: '#2C4536', audience: ['leila'], scene: 'dunes' },
  { id: 'mo7', kind: 'modon', category: 'F&B',     brand: 'Shoreline Beach Cafe',       title: 'Lunch for two',                          cost: 900,  expires: 'Feb 15', color: '#8C6A3F', audience: ['leila'], scene: 'aerial' },

  // ── EVERYDAY PARTNERS ──
  { id: 'pt1', kind: 'partner', category: 'Groceries', brand: 'Carrefour',      title: 'AED 50 off groceries over 200', cost: 180, expires: 'Dec 31', color: '#0057a6', audience: ['leila'] },
  { id: 'pt2', kind: 'partner', category: 'Telecom',   brand: 'e&',             title: 'AED 40 mobile recharge',        cost: 160, expires: 'Jan 20', color: '#C8253A', audience: ['leila'] },
  { id: 'pt3', kind: 'partner', category: 'Ride',      brand: 'Careem',         title: 'AED 25 ride credit',            cost: 130, expires: 'Dec 25', color: '#0e7a4b', audience: ['leila'] },
  { id: 'pt4', kind: 'partner', category: 'F&B',       brand: 'Noon Food',      title: 'AED 40 off your next order',    cost: 160, expires: 'Jan 15', color: '#2c2c2c', audience: ['leila'] },

  // ── EXCLUSIVE FRONTLINER OFFERS (free) ──
  { id: 'ex1', kind: 'exclusive', category: 'Coffee',   brand: 'Staff café',      title: 'Free coffee on your birthday week', cost: 0, expires: 'Ongoing', color: '#4A3A2A', audience: ['leila'] },
  { id: 'ex2', kind: 'exclusive', category: 'Wellness', brand: 'Modon Wellbeing',  title: 'Free spa taster for team members',  cost: 0, expires: 'Mar 31',  color: '#4F6B5B', audience: ['leila'] },
  { id: 'ex3', kind: 'exclusive', category: 'Family',   brand: 'Modon destinations', title: 'Friends & family rate on stays',  cost: 0, expires: 'Ongoing', color: '#2C4536', audience: ['leila'] },
];

Object.assign(window, { PERSONAS, FEED, BADGES, LEADERBOARD, COURSES, LEARNING_MODULES, COUPONS, IMG });
