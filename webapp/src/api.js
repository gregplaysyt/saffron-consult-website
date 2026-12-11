// Fetch helpers for the Saffron API, with local fallback data so the
// pages still render when the backend is offline.

import RETREATS from './fallbackRetreats.js'

// The live backend runs on Railway. Production builds call it directly;
// local development still uses /api (proxied to http://localhost:8000).
const API_BASE =
  import.meta.env.VITE_API_BASE ||
  (import.meta.env.PROD
    ? 'https://saffron-consult-website-production.up.railway.app/api'
    : '/api')

// Fallback data mirrors the seed values in SPEC.md and backend/api/fixtures.
const FALLBACK_DESTINATIONS = [
  {
    id: 1,
    name: 'Ubud, Bali',
    country: 'Indonesia',
    nights: '7 nights',
    price: 'from ₦4,900,000',
    region: 'Asia',
    image_url: 'images/ubud.jpg',
    slug: 'ubud-bali',
    description: 'Jungle hideaways, rice-terrace walks and morning yoga above the treetops.',
  },
  {
    id: 2,
    name: 'Kerala backwaters',
    country: 'India',
    nights: '6 nights',
    price: 'from ₦3,400,000',
    region: 'Asia',
    image_url: 'images/kerala.jpg',
    slug: 'kerala-backwaters',
    description: 'Ayurveda, houseboat mornings and the slowest waters you will ever drift on.',
  },
  {
    id: 3,
    name: 'Santorini',
    country: 'Greece',
    nights: '5 nights',
    price: 'from ₦2,700,000',
    region: 'Europe',
    image_url: 'images/santorini.jpg',
    slug: 'santorini',
    description: 'Cliff-top sunsets, volcanic hot springs and long lunches with the sea below.',
  },
  {
    id: 4,
    name: 'Blue Lagoon',
    country: 'Iceland',
    nights: '4 nights',
    price: 'from ₦3,100,000',
    region: 'Europe',
    image_url: 'images/iceland.jpg',
    slug: 'blue-lagoon',
    description: 'Geothermal lagoons, saunas and northern-light skies far from the rush.',
  },
  {
    id: 5,
    name: 'Sedona',
    country: 'United States',
    nights: '5 nights',
    price: 'from ₦3,900,000',
    region: 'Americas',
    image_url: 'images/sedona.jpg',
    slug: 'sedona',
    description: 'Red-rock calm, spa days and the kind of desert silence that resets you.',
  },
  {
    id: 6,
    name: 'Marrakech hammams',
    country: 'Morocco',
    nights: '5 nights',
    price: 'from ₦2,200,000',
    region: 'Africa',
    image_url: 'images/marrakech.jpg',
    slug: 'marrakech-hammams',
    description: 'Riad gardens, hammam rituals and rooftop evenings that slow the clock.',
  },
]

const FALLBACK_NEWS = [
  {
    id: 1,
    category: 'Wellness trends',
    slug: 'quiet-travel',
    body: [
      'Quiet travel is exactly what it sounds like: a trip where the point is to rest, not to tick off a list. Bookings for do-nothing holidays have grown sharply over the past two years, and the people choosing them are often busy professionals who have realised that a packed itinerary leaves them more tired than the week they were escaping.',
      'A slow itinerary is not empty. It usually keeps to one or two places, builds in long mornings with no alarm, and treats meals and a swim as the main events rather than gaps between sights. The difference is in what gets cut: early starts, internal flights and the pressure to see it all.',
      'If you want to try it, start by halving the number of places you planned to visit. Leave at least one full day with nothing booked. The hardest part is usually giving yourself permission to do nothing, but that is also the part that does the most good.',
    ],
    title: 'Quiet travel: why "do nothing" holidays are now the fastest-growing trip',
    excerpt:
      'More travellers are booking to rest rather than to see. We look at what a slow itinerary actually contains, and how to make space for it.',
    date: '2025-02-18',
    image_url: 'images/news-quiet.jpg',
    read_time: '6 min read',
    author: 'Nadia Aziz, Senior Retreat Designer',
  },
  {
    id: 2,
    category: 'Retreats',
    slug: 'forest-bathing',
    body: [
      'Forest bathing began in Japan as shinrin-yoku, a practice of walking slowly in woodland with no goal beyond noticing the trees. Retreat designers now build it into itineraries alongside slow breakfasts and unplanned afternoons, and guests consistently rank these as the moments they remember most.',
      'The science is encouraging, but the point is simpler: being in nature, without a screen or a schedule, lowers the noise in your head. You do not need a guided walk to feel it. A quiet hour under trees before lunch changes the shape of the rest of the day.',
      'What used to sit in the spa brochure has moved into the main plan because it costs nothing and works for almost everyone. The only real requirement is time, which is exactly what a retreat is meant to give you.',
    ],
    title: 'Forest bathing and slow mornings: the rituals now built into itineraries',
    excerpt:
      'Guided nature walks, long breakfasts and unplanned afternoons are moving from the spa brochure into the main plan.',
    date: '2025-02-12',
    image_url: 'images/news-forest.jpg',
    read_time: '4 min read',
    author: 'Nadia Aziz, Senior Retreat Designer',
  },
  {
    id: 3,
    category: 'Spa',
    slug: 'thermal-springs',
    body: [
      'Hot water has drawn travellers for centuries, and the best springs pair a soak with somewhere genuinely quiet to stay. The Blue Lagoon in Iceland and the onsen towns of Japan sit at opposite ends of the spectrum, but both understand the same idea: warm water, still air, nowhere to be.',
      'The key is choosing a spring that matches the pace you want. Busy lagoons near airports are easy but rarely restful. Smaller onsen towns, where the bath is part of daily life rather than a day trip, tend to slow you down more completely.',
      'Build a restful week around two or three soaks rather than a sprint between them. Pair each with a long meal and an early night, and the benefit compounds in a way a single visit never does.',
    ],
    title: 'Thermal springs worth the journey, from Iceland to Japan',
    excerpt:
      'Hot water has drawn travellers for centuries. We pick the lagoons and onsen that pair best with a truly restful week.',
    date: '2025-02-08',
    image_url: 'images/news-thermal.jpg',
    read_time: '5 min read',
    author: 'Tunde Okafor, Retreat Designer',
  },
  {
    id: 4,
    category: 'Sleep',
    slug: 'sleep-tourism',
    body: [
      'Sleep tourism treats a full night of rest as the entire point of the trip. These stays use blackout rooms, cool temperatures, low or no Wi-Fi and sometimes a sleep coach to help guests reset habits they have been fighting for years.',
      'The most effective retreats keep the days quiet and early, so the body can actually keep the new rhythm. A dark room is only half the answer. The other half is what happens between waking and sleeping.',
      'It sounds extreme until you try it. Most guests report they have not slept that deeply in years, and the habit of an early night often outlasts the holiday itself.',
    ],
    title: 'Sleep tourism: the retreats designed around a full night of rest',
    excerpt:
      'From blackout rooms to sleep coaches, some stays now treat deep rest as the whole point of the trip.',
    date: '2025-02-02',
    image_url: 'images/news-sleep.jpg',
    read_time: '7 min read',
    author: 'Hannah Price, Retreat Designer',
  },
  {
    id: 5,
    category: 'Digital detox',
    slug: 'digital-detox',
    body: [
      'The destinations that actually make you switch off have one thing in common: it is easier to leave the phone behind. Places with no signal, or a culture that treats the screen as rude, do the work for you so you do not have to rely on willpower.',
      'The trick is to front-load the decision. Check in, put the phone in the safe or leave it in the room, and tell the people who matter that you will be offline. Once the first evening passes without it, the habit loosens quickly.',
      'Most people find the first day uncomfortable and the third day freeing. By the end of a week, going back to the phone feels like an interruption rather than a relief, which is usually the sign that the trip worked.',
    ],
    title: 'The destinations that actually make you switch off',
    excerpt:
      'No signal, no screens, no guilt. These are the places where leaving your phone in the room finally feels natural.',
    date: '2025-01-28',
    image_url: 'images/news-detox.jpg',
    read_time: '4 min read',
    author: 'Ravi Kapoor, Retreat Designer',
  },
]

const FALLBACK_THREADS = [
  {
    id: 1,
    category: 'Retreats',
    title: 'Which is calmer for a first retreat, Bali or Kerala?',
    author_name: 'Jonas Dahl',
    author_initials: 'JD',
    replies_count: 14,
    last_activity: '2 hours ago',
  },
  {
    id: 2,
    category: 'Solo travel',
    title: 'A week at a spa resort alone: is it strange or exactly the point?',
    author_name: 'Priya Thakur',
    author_initials: 'PT',
    replies_count: 9,
    last_activity: '5 hours ago',
  },
  {
    id: 3,
    category: 'Spa and wellness',
    title: 'Best thermal baths in Europe without flying far?',
    author_name: 'Marcus Otieno',
    author_initials: 'MO',
    replies_count: 21,
    last_activity: 'Yesterday',
  },
  {
    id: 4,
    category: 'Budget',
    title: 'How much should a yoga retreat realistically cost?',
    author_name: 'Elena Rossi',
    author_initials: 'ER',
    replies_count: 12,
    last_activity: '2 days ago',
  },
  {
    id: 5,
    category: 'Digital detox',
    title: 'How do you actually switch off your phone on a digital detox?',
    author_name: 'Sam Whitfield',
    author_initials: 'SW',
    replies_count: 18,
    last_activity: '3 days ago',
  },
]

const FALLBACK_STATS = {
  members: 1840,
  threads: 6214,
  replies_today: 34,
  consultants: 11,
}

const FALLBACK_TEAM = [
  {
    id: 1,
    name: 'Nadia Aziz',
    role: 'Senior Retreat Designer',
    focus: 'Spa and thermal escapes, Europe and Middle East',
    languages: 'English, Arabic, French',
    initials: 'NA',
    avatar_url: 'images/team-nadia.svg',
  },
  {
    id: 2,
    name: 'Tunde Okafor',
    role: 'Retreat Designer',
    focus: 'West Africa, beach and slow travel',
    languages: 'English, Yoruba',
    initials: 'TO',
    avatar_url: 'images/team-tunde.svg',
  },
  {
    id: 3,
    name: 'Hannah Price',
    role: 'Retreat Designer',
    focus: 'Bali, India and yoga retreats',
    languages: 'English, Japanese',
    initials: 'HP',
    avatar_url: 'images/team-hannah.svg',
  },
  {
    id: 4,
    name: 'Ravi Kapoor',
    role: 'Retreat Designer',
    focus: 'Kerala, ayurveda and solo rest',
    languages: 'English, Hindi',
    initials: 'RK',
    avatar_url: 'images/team-ravi.svg',
  },
]

const FALLBACK_FLIGHTS = [
  { id: 1, carrier: 'Air Peace', flight_number: 'P4 7100', departure_airport: 'LOS', arrival_airport: 'CBQ', departure_time: '07:30', arrival_time: '08:45', price_per_person: 58000 },
  { id: 2, carrier: 'Air Peace', flight_number: 'P4 7101', departure_airport: 'CBQ', arrival_airport: 'LOS', departure_time: '09:30', arrival_time: '10:45', price_per_person: 58000 },
  { id: 3, carrier: 'Ibom Air', flight_number: 'QI 520', departure_airport: 'LOS', arrival_airport: 'CBQ', departure_time: '14:10', arrival_time: '15:25', price_per_person: 64000 },
  { id: 4, carrier: 'Ibom Air', flight_number: 'QI 521', departure_airport: 'CBQ', arrival_airport: 'LOS', departure_time: '16:10', arrival_time: '17:25', price_per_person: 64000 },
  { id: 5, carrier: 'Air Peace', flight_number: 'P4 7020', departure_airport: 'LOS', arrival_airport: 'ABV', departure_time: '06:50', arrival_time: '08:05', price_per_person: 52000 },
  { id: 6, carrier: 'Air Peace', flight_number: 'P4 7021', departure_airport: 'ABV', arrival_airport: 'LOS', departure_time: '09:00', arrival_time: '10:15', price_per_person: 52000 },
  { id: 7, carrier: 'Dana Air', flight_number: '9J 352', departure_airport: 'LOS', arrival_airport: 'ABV', departure_time: '16:20', arrival_time: '17:35', price_per_person: 47000 },
  { id: 8, carrier: 'Dana Air', flight_number: '9J 353', departure_airport: 'ABV', arrival_airport: 'LOS', departure_time: '18:30', arrival_time: '19:45', price_per_person: 47000 },
  { id: 9, carrier: 'Overland Airways', flight_number: 'OF 1190', departure_airport: 'LOS', arrival_airport: 'IBA', departure_time: '08:00', arrival_time: '08:40', price_per_person: 41000 },
  { id: 10, carrier: 'Overland Airways', flight_number: 'OF 1191', departure_airport: 'IBA', arrival_airport: 'LOS', departure_time: '09:20', arrival_time: '10:00', price_per_person: 41000 },
  { id: 11, carrier: 'Overland Airways', flight_number: 'OF 1194', departure_airport: 'ABV', arrival_airport: 'IBA', departure_time: '13:40', arrival_time: '15:00', price_per_person: 45000 },
  { id: 12, carrier: 'Overland Airways', flight_number: 'OF 1195', departure_airport: 'IBA', arrival_airport: 'ABV', departure_time: '15:40', arrival_time: '17:00', price_per_person: 45000 },
  { id: 13, carrier: 'Max Air', flight_number: 'VM 1620', departure_airport: 'ABV', arrival_airport: 'JOS', departure_time: '10:30', arrival_time: '11:10', price_per_person: 36000 },
  { id: 14, carrier: 'Max Air', flight_number: 'VM 1621', departure_airport: 'JOS', arrival_airport: 'ABV', departure_time: '11:50', arrival_time: '12:30', price_per_person: 36000 },
  { id: 15, carrier: 'Air Peace', flight_number: 'P4 7240', departure_airport: 'LOS', arrival_airport: 'AKR', departure_time: '07:10', arrival_time: '08:00', price_per_person: 49000 },
  { id: 16, carrier: 'Air Peace', flight_number: 'P4 7241', departure_airport: 'AKR', arrival_airport: 'LOS', departure_time: '08:40', arrival_time: '09:30', price_per_person: 49000 },
]

async function fetchJson(path, fallback) {
  try {
    const res = await fetch(`${API_BASE}${path}`)
    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`)
    }
    return await res.json()
  } catch (err) {
    console.warn(`[api] ${path} is unreachable, using fallback data.`, err)
    return fallback
  }
}

export function getDestinations() {
  return fetchJson('/destinations/', FALLBACK_DESTINATIONS).then((data) =>
    Array.isArray(data) && data.length ? data : FALLBACK_DESTINATIONS,
  )
}

export function getNews() {
  return fetchJson('/news/', FALLBACK_NEWS)
}

export function getForumThreads() {
  return fetchJson('/forum/threads/', FALLBACK_THREADS)
}

export function getForumStats() {
  return fetchJson('/forum/stats/', FALLBACK_STATS)
}

export function getTeam() {
  return fetchJson('/team/', FALLBACK_TEAM)
}

export function getRetreats() {
  return fetchJson('/retreats/', RETREATS)
}

export function getRetreatBySlug(slug) {
  return fetchJson(`/retreats/${slug}/`, null).then((data) => {
    if (data) return data
    // Backend offline: resolve from the local catalog.
    const match = RETREATS.find((r) => r.slug === slug)
    if (!match) throw new Error('That retreat was not found.')
    return match
  })
}

export function getFlights() {
  return fetchJson('/flights/', FALLBACK_FLIGHTS)
}

// The inbox that receives enquiry emails. FormSubmit (see below) forwards
// submissions to this address; it needs no signup or API key, only the email.
const ENQUIRY_EMAIL = 'info@saffronconsult.com'

// Send the enquiry to the free FormSubmit service, which emails it onward.
// Used as a fallback on GitHub Pages, where there is no backend to save it.
async function submitViaFormSubmit(payload) {
  const res = await fetch(`https://formsubmit.co/ajax/${ENQUIRY_EMAIL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      _subject: `New enquiry from ${payload.name || 'the Saffron website'}`,
      _template: 'table',
      _captcha: 'false',
    }),
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.success !== 'true') {
    const error = new Error(data.message || 'The enquiry could not be sent.')
    error.status = res.status
    throw error
  }
  return data
}

export async function submitEnquiry(payload) {
  // Prefer the Django backend when it is running (local development saves to
  // the database and admin). On GitHub Pages it does not exist, so the
  // request fails and we fall back to emailing the enquiry instead.
  try {
    const res = await fetch(`${API_BASE}/enquiries/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.ok) {
      return await res.json()
    }
  } catch {
    // Backend unreachable; fall through to the email fallback.
  }

  return submitViaFormSubmit(payload)
}

// --- Auth ---

const TOKEN_KEY = 'saffron_token'

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function setStoredToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

// Marker token for the guest/demo mode. On GitHub Pages there is no backend
// to authenticate against, so this lets a visitor view the client area.
export const DEMO_TOKEN = 'demo'

const DEMO_USER_KEY = 'saffron_demo_user'

export function getStoredDemoUser() {
  try {
    return JSON.parse(localStorage.getItem(DEMO_USER_KEY))
  } catch {
    return null
  }
}

export function setStoredDemoUser(user) {
  if (user) localStorage.setItem(DEMO_USER_KEY, JSON.stringify(user))
  else localStorage.removeItem(DEMO_USER_KEY)
}

// Personalisation settings survive in localStorage so they work with no
// backend (demo mode) and carry over between visits.
const SETTINGS_KEY = 'saffron_settings'

const DEFAULT_SETTINGS = {
  phone: '',
  activity: 'gentle',
  diet: 'none',
  contactTime: 'morning',
  emailUpdates: true,
  tripReminders: true,
  offers: false,
}

export function getStoredSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY)) }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function setStoredSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

// Turn a DRF error object into the first human-readable message.
function firstError(data, fallback) {
  if (!data) return fallback
  if (typeof data.detail === 'string') return data.detail
  for (const key of ['email', 'password', 'name', 'non_field_errors']) {
    const v = data[key]
    if (Array.isArray(v) && v.length) return v[0]
    if (typeof v === 'string' && v) return v
  }
  return fallback
}

export async function registerRequest({ name, email, password }) {
  let res
  try {
    res = await fetch(`${API_BASE}/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    })
  } catch {
    throw new Error('The app server is not running right now. Try again later.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(firstError(data, 'Could not create your account.'))
  return data
}

export async function loginRequest({ email, password }) {
  let res
  try {
    res = await fetch(`${API_BASE}/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
  } catch {
    throw new Error('The app server is not running right now. Try again later.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(firstError(data, 'Incorrect email or password.'))
  return data
}

export async function getMe(token) {
  const res = await fetch(`${API_BASE}/auth/me/`, {
    headers: { Authorization: `Token ${token}` },
  })
  if (!res.ok) throw new Error('Session expired.')
  return await res.json()
}

// --- Bookings & payment (mocked) ---

const BOOKINGS_KEY = 'saffron_bookings'

function readLocalBookings() {
  try {
    return JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || {}
  } catch {
    return {}
  }
}

function writeLocalBooking(booking) {
  const map = readLocalBookings()
  map[booking.reference] = booking
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(map))
  } catch {
    // Storage unavailable (private mode); the returned value still works.
  }
}

function makeLocalReference() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let ref = 'SFN-'
  for (let i = 0; i < 6; i += 1) {
    ref += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return ref
}

function bookingTotal(p) {
  const flights = p.flights || []
  const flightsPerPerson = flights.reduce(
    (sum, f) => sum + (Number(f.price_per_person) || 0),
    0,
  )
  return p.party_size * p.price_per_person + p.party_size * flightsPerPerson
}

// Bookings and chat live in the browser for demo mode and guest checkout, and
// on the server only for a real signed-in account. Every read and write must
// use the same decision, otherwise a trip booked in one place never shows in
// the other (the bug where a new trip seemed to disappear).
function useLocalStore() {
  const token = getStoredToken()
  return !token || token === DEMO_TOKEN
}

function makeLocalBooking(payload) {
  return {
    reference: makeLocalReference(),
    retreat_slug: payload.retreat_slug,
    retreat_name: payload.retreat_name,
    check_in: payload.check_in,
    party_size: payload.party_size,
    price_per_person: payload.price_per_person,
    flights: payload.flights || [],
    total: bookingTotal(payload),
    contact_name: payload.contact_name,
    contact_email: payload.contact_email,
    status: 'pending',
    consultation_status: 'not_submitted',
    consultation_forms: [],
  }
}

export async function createBooking(payload) {
  if (useLocalStore()) {
    const booking = makeLocalBooking(payload)
    writeLocalBooking(booking)
    return booking
  }

  const token = getStoredToken()
  let res
  try {
    res = await fetch(`${API_BASE}/bookings/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
      body: JSON.stringify(payload),
    })
  } catch {
    // Server unreachable: keep the flow working with a local booking.
    const booking = makeLocalBooking(payload)
    writeLocalBooking(booking)
    return booking
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(firstError(data, 'Could not create the booking.'))
  return data
}

// A custom retreat is a planning request rather than a priced booking, so it is
// always kept in the browser and appears in "My trips" as a pending trip awaiting
// a quote from a consultant.
export async function createCustomRequest(payload) {
  const booking = {
    reference: makeLocalReference(),
    retreat_slug: 'custom-retreat',
    retreat_name: payload.retreat_name || 'Custom retreat',
    check_in: payload.check_in || '',
    party_size: payload.party_size || 1,
    price_per_person: 0,
    flights: [],
    total: 0,
    contact_name: payload.contact_name || '',
    contact_email: payload.contact_email || '',
    status: 'pending',
    consultation_status: 'not_submitted',
    consultation_forms: [],
    custom: true,
    duration_nights: payload.duration_nights || null,
    notes: payload.notes || '',
  }
  writeLocalBooking(booking)
  return booking
}

export async function payBooking(reference) {
  if (useLocalStore()) {
    const booking = readLocalBookings()[reference]
    if (!booking) throw new Error('Booking not found.')
    booking.status = 'confirmed'
    writeLocalBooking(booking)
    return booking
  }

  const token = getStoredToken()
  let res
  try {
    res = await fetch(`${API_BASE}/bookings/${reference}/pay/`, {
      method: 'POST',
      headers: { Authorization: `Token ${token}` },
    })
  } catch {
    const booking = readLocalBookings()[reference]
    if (!booking) throw new Error('Booking not found.')
    booking.status = 'confirmed'
    writeLocalBooking(booking)
    return booking
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.detail || 'Payment could not be completed.')
  return data
}

export async function getBooking(reference) {
  if (useLocalStore()) {
    const booking = readLocalBookings()[reference]
    if (booking) return booking
    throw new Error('Booking not found.')
  }

  const token = getStoredToken()
  let res
  try {
    res = await fetch(`${API_BASE}/bookings/${reference}/`, {
      headers: { Authorization: `Token ${token}` },
    })
  } catch {
    const booking = readLocalBookings()[reference]
    if (booking) return booking
    throw new Error('Booking not found.')
  }
  if (!res.ok) {
    const booking = readLocalBookings()[reference]
    if (booking) return booking
    throw new Error('Booking not found.')
  }
  return await res.json()
}

// --- My bookings & consultation forms ---

export async function getMyBookings() {
  // Always include what is saved in this browser so locally-created trips
  // (demo bookings, guest checkouts and custom retreat requests) never vanish.
  const local = Object.values(readLocalBookings())
  const token = getStoredToken()

  if (token === DEMO_TOKEN || !token) return local

  let remote = []
  try {
    const res = await fetch(`${API_BASE}/bookings/mine/`, {
      headers: { Authorization: `Token ${token}` },
    })
    if (res.ok) remote = await res.json()
  } catch {
    // Server unreachable: local bookings still work on their own.
  }

  const merged = [...local]
  for (const booking of remote) {
    if (!merged.some((b) => b.reference === booking.reference)) merged.push(booking)
  }
  return merged
}

export async function submitConsultation(reference, forms) {
  if (useLocalStore()) {
    const booking = readLocalBookings()[reference]
    if (!booking) throw new Error('Booking not found.')
    booking.consultation_status = 'submitted'
    booking.consultation_forms = forms
    writeLocalBooking(booking)
    return booking
  }

  const token = getStoredToken()
  let res
  try {
    res = await fetch(`${API_BASE}/bookings/${reference}/consultation/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
      body: JSON.stringify({ forms }),
    })
  } catch {
    const booking = readLocalBookings()[reference]
    if (!booking) throw new Error('Booking not found.')
    booking.consultation_status = 'submitted'
    booking.consultation_forms = forms
    writeLocalBooking(booking)
    return booking
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(firstError(data, 'Could not save the consultation.'))
  return data
}

// --- Chat with consultants ---

const MESSAGES_KEY = 'saffron_messages'

function readLocalMessages() {
  try {
    return JSON.parse(localStorage.getItem(MESSAGES_KEY)) || {}
  } catch {
    return {}
  }
}

function writeLocalMessage(reference, message) {
  const map = readLocalMessages()
  if (!map[reference]) map[reference] = []
  map[reference].push(message)
  try {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(map))
  } catch {
    // Storage unavailable (private mode); the in-memory return still works.
  }
}

const CONSULTANT_REPLIES = [
  'Thanks for reaching out. I will look into that and get back to you shortly.',
  'Good question. I have noted it and will confirm the details with our team.',
  'I am on it. Expect a follow-up message from me later today.',
  'That sounds lovely. I will make sure it is arranged for your stay.',
]

export async function getMessages(reference) {
  if (useLocalStore()) return readLocalMessages()[reference] || []

  const token = getStoredToken()
  let res
  try {
    res = await fetch(`${API_BASE}/bookings/${reference}/messages/`, {
      headers: { Authorization: `Token ${token}` },
    })
  } catch {
    return readLocalMessages()[reference] || []
  }
  if (!res.ok) return readLocalMessages()[reference] || []
  return await res.json()
}

export async function sendMessage(reference, text) {
  const saveLocal = () => {
    // No server in demo mode: save the customer message and simulate a
    // consultant reply so the chat feels like a real conversation.
    const message = {
      id: `local-${Date.now()}`,
      sender_role: 'customer',
      text,
      created_at: new Date().toISOString(),
    }
    writeLocalMessage(reference, message)
    writeLocalMessage(reference, {
      id: `local-${Date.now()}-reply`,
      sender_role: 'staff',
      text: CONSULTANT_REPLIES[Math.floor(Math.random() * CONSULTANT_REPLIES.length)],
      created_at: new Date(Date.now() + 1000).toISOString(),
    })
    return message
  }

  if (useLocalStore()) return saveLocal()

  const token = getStoredToken()
  let res
  try {
    res = await fetch(`${API_BASE}/bookings/${reference}/messages/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Token ${token}` },
      body: JSON.stringify({ text }),
    })
  } catch {
    return saveLocal()
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(firstError(data, 'Could not send the message.'))
  return data
}

// Seed a sample booking and conversation so the demo traveller sees a working
// chat the moment they open the Messages page (no backend required).
const DEMO_BOOKING_REF = 'SFN-DEMO01'

export function seedDemoConversation() {
  if (Object.keys(readLocalBookings()).length > 0) return

  writeLocalBooking({
    reference: DEMO_BOOKING_REF,
    retreat_slug: 'ocean-calm-retreat',
    retreat_name: 'Ocean Calm Retreat',
    check_in: '2026-11-06',
    party_size: 1,
    price_per_person: 185000,
    flights: [],
    total: 185000,
    contact_name: 'Demo Traveller',
    contact_email: 'demo@saffron.test',
    status: 'confirmed',
    consultation_status: 'submitted',
    consultation_forms: [],
  })

  const map = readLocalMessages()
  map[DEMO_BOOKING_REF] = [
    {
      id: 'demo-1',
      sender_role: 'staff',
      text: 'Hi there, and welcome to Saffron. I am your wellness consultant - how can I help you prepare for your retreat?',
      created_at: new Date(Date.now() - 7200000).toISOString(),
    },
    {
      id: 'demo-2',
      sender_role: 'customer',
      text: 'Hi! I was wondering what I should pack for the morning beach yoga sessions.',
      created_at: new Date(Date.now() - 7100000).toISOString(),
    },
    {
      id: 'demo-3',
      sender_role: 'staff',
      text: 'Great question. Bring light, breathable clothing and sunscreen - we provide the mats, water and towels.',
      created_at: new Date(Date.now() - 7000000).toISOString(),
    },
  ]
  try {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(map))
  } catch {
    // Storage unavailable; the seed still works for the current session.
  }
}
