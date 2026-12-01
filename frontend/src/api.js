// Fetch helpers for the Saffron API, with local fallback data so the
// pages still render when the backend is offline.

const API_BASE = import.meta.env.VITE_API_BASE || '/api'

// Fallback data mirrors the seed values in SPEC.md and backend/api/fixtures.
const FALLBACK_DESTINATIONS = [
  {
    id: 1,
    name: 'Ubud, Bali',
    country: 'Indonesia',
    nights: '7 nights',
    price: 'from ₦4,900,000',
    region: 'Asia',
    image_url: 'images/ubud.svg',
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
    image_url: 'images/kerala.svg',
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
    image_url: 'images/santorini.svg',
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
    image_url: 'images/iceland.svg',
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
    image_url: 'images/sedona.svg',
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
    image_url: 'images/marrakech.svg',
    slug: 'marrakech-hammams',
    description: 'Riad gardens, hammam rituals and rooftop evenings that slow the clock.',
  },
]

const FALLBACK_NEWS = [
  {
    id: 1,
    category: 'Wellness trends',
    title: 'Quiet travel: why "do nothing" holidays are now the fastest-growing trip',
    excerpt:
      'More travellers are booking to rest rather than to see. We look at what a slow itinerary actually contains, and how to make space for it.',
    date: '2025-02-18',
    image_url: 'images/news-quiet.svg',
    read_time: '6 min read',
    author: 'Nadia Aziz, Senior Retreat Designer',
  },
  {
    id: 2,
    category: 'Retreats',
    title: 'Forest bathing and slow mornings: the rituals now built into itineraries',
    excerpt:
      'Guided nature walks, long breakfasts and unplanned afternoons are moving from the spa brochure into the main plan.',
    date: '2025-02-12',
    image_url: 'images/news-forest.svg',
    read_time: '4 min read',
    author: 'Nadia Aziz, Senior Retreat Designer',
  },
  {
    id: 3,
    category: 'Spa',
    title: 'Thermal springs worth the journey, from Iceland to Japan',
    excerpt:
      'Hot water has drawn travellers for centuries. We pick the lagoons and onsen that pair best with a truly restful week.',
    date: '2025-02-08',
    image_url: 'images/news-thermal.svg',
    read_time: '5 min read',
    author: 'Tunde Okafor, Retreat Designer',
  },
  {
    id: 4,
    category: 'Sleep',
    title: 'Sleep tourism: the retreats designed around a full night of rest',
    excerpt:
      'From blackout rooms to sleep coaches, some stays now treat deep rest as the whole point of the trip.',
    date: '2025-02-02',
    image_url: 'images/news-sleep.svg',
    read_time: '7 min read',
    author: 'Hannah Price, Retreat Designer',
  },
  {
    id: 5,
    category: 'Digital detox',
    title: 'The destinations that actually make you switch off',
    excerpt:
      'No signal, no screens, no guilt. These are the places where leaving your phone in the room finally feels natural.',
    date: '2025-01-28',
    image_url: 'images/news-detox.svg',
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
  return fetchJson('/destinations/', FALLBACK_DESTINATIONS)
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

export async function submitEnquiry(payload) {
  const res = await fetch(`${API_BASE}/enquiries/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  let data = {}
  try {
    data = await res.json()
  } catch {
    // Non-JSON error responses are handled below with a generic message.
  }

  if (!res.ok) {
    const error = new Error('The enquiry could not be sent.')
    error.status = res.status
    error.fieldErrors = data
    throw error
  }

  return data
}
