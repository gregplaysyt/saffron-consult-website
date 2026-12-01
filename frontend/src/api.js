// Fetch helpers for the Saffron Consult API, with local fallback data so the
// pages still render when the backend is offline.

const API_BASE = import.meta.env.VITE_API_BASE || '/api'

// Fallback data mirrors the seed values in SPEC.md and backend/api/fixtures.
const FALLBACK_DESTINATIONS = [
  {
    id: 1,
    name: 'Kyoto and Nara',
    country: 'Japan',
    nights: '10 nights',
    price: 'from ₦6,800,000',
    region: 'Asia',
    image_url: '',
    slug: 'kyoto-and-nara',
    description: 'Temples, tea houses and the old capital at a pace that leaves room for both.',
  },
  {
    id: 2,
    name: 'Marrakech to the Atlas',
    country: 'Morocco',
    nights: '6 nights',
    price: 'from ₦3,100,000',
    region: 'Africa',
    image_url: '',
    slug: 'marrakech-to-the-atlas',
    description: 'Souks, riads and the High Atlas in a loop that mixes the city with the mountains.',
  },
  {
    id: 3,
    name: 'Lisbon and the Alentejo',
    country: 'Portugal',
    nights: '5 nights',
    price: 'from ₦2,350,000',
    region: 'Europe',
    image_url: '',
    slug: 'lisbon-and-the-alentejo',
    description: 'Tram lines, coastline and slow countryside across five unhurried nights.',
  },
  {
    id: 4,
    name: 'Cape Town and the Winelands',
    country: 'South Africa',
    nights: '9 nights',
    price: 'from ₦5,650,000',
    region: 'Africa',
    image_url: '',
    slug: 'cape-town-and-the-winelands',
    description: 'Table Mountain, the Cape Peninsula and a few days among the vineyards.',
  },
  {
    id: 5,
    name: 'Rajasthan by rail',
    country: 'India',
    nights: '12 nights',
    price: 'from ₦6,000,000',
    region: 'Asia',
    image_url: '',
    slug: 'rajasthan-by-rail',
    description: 'Palaces and forts stitched together by sleeper trains and short hops.',
  },
  {
    id: 6,
    name: 'Ring Road drive',
    country: 'Iceland',
    nights: '7 nights',
    price: 'from ₦4,300,000',
    region: 'Europe',
    image_url: '',
    slug: 'ring-road-drive',
    description: 'A full circuit of waterfalls, glaciers and black-sand beaches.',
  },
]

const FALLBACK_NEWS = [
  {
    id: 1,
    category: 'Border rules',
    title: 'The EU entry and exit system: what changes at the border, and when',
    excerpt:
      'Biometric registration starts at the first crossing, not at the embassy. We walk through what travellers should expect at the desk and which documents still matter.',
    date: '2025-02-18',
    read_time: '6 min read',
    author: 'Nadia Aziz, Senior Consultant',
  },
  {
    id: 2,
    category: 'Visas',
    title: 'Visa-free to e-visa: the countries that quietly changed their rules',
    excerpt:
      'Three destinations in our programme moved from visa-free to e-visa this year. Here is the paperwork that now has to happen before you fly.',
    date: '2025-02-12',
    read_time: '4 min read',
    author: 'Nadia Aziz, Senior Consultant',
  },
  {
    id: 3,
    category: 'Air travel',
    title: 'Why airlines want your passport details before you confirm a booking',
    excerpt:
      'Advance passenger information is being collected earlier. It is not a problem, as long as the name on the ticket matches the passport exactly.',
    date: '2025-02-08',
    read_time: '5 min read',
    author: 'Tunde Okafor, Consultant',
  },
  {
    id: 4,
    category: 'Rail',
    title: 'The night trains that now replace a short-haul flight across Europe',
    excerpt:
      'Sleeper services have returned on six corridors we book often. We compare them with the short-haul flights they are replacing.',
    date: '2025-02-02',
    read_time: '7 min read',
    author: 'Hannah Price, Consultant',
  },
  {
    id: 5,
    category: 'Insurance',
    title: 'The policy exclusions that catch travellers out in monsoon season',
    excerpt:
      'Cancellation cover rarely includes weather that was forecast when you booked. Here is what to check before you pay a deposit.',
    date: '2025-01-28',
    read_time: '4 min read',
    author: 'Ravi Kapoor, Consultant',
  },
]

const FALLBACK_THREADS = [
  {
    id: 1,
    category: 'Borders and visas',
    title: 'Do I need a visa if I only change planes in Doha?',
    author_name: 'Jonas Dahl',
    author_initials: 'JD',
    replies_count: 14,
    last_activity: '2 hours ago',
  },
  {
    id: 2,
    category: 'Families',
    title: 'Two weeks in Portugal with a six-year-old: is the Alentejo too slow?',
    author_name: 'Priya Thakur',
    author_initials: 'PT',
    replies_count: 9,
    last_activity: '5 hours ago',
  },
  {
    id: 3,
    category: 'Itineraries',
    title: 'Best month for Rajasthan without the 40-degree heat?',
    author_name: 'Marcus Otieno',
    author_initials: 'MO',
    replies_count: 21,
    last_activity: 'Yesterday',
  },
  {
    id: 4,
    category: 'Budget',
    title: 'How much should we set aside for food in Japan for two weeks?',
    author_name: 'Elena Rossi',
    author_initials: 'ER',
    replies_count: 12,
    last_activity: '2 days ago',
  },
  {
    id: 5,
    category: 'Gear',
    title: 'Carry-on only for a three-week trip: is it actually doable?',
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
    role: 'Senior Consultant',
    focus: 'Borders, North Africa, Middle East',
    languages: 'English, Arabic, French',
    initials: 'NA',
  },
  {
    id: 2,
    name: 'Tunde Okafor',
    role: 'Consultant',
    focus: 'West and Southern Africa',
    languages: 'English, Yoruba',
    initials: 'TO',
  },
  {
    id: 3,
    name: 'Hannah Price',
    role: 'Consultant',
    focus: 'Japan, Iberia, rail in Europe',
    languages: 'English, Japanese',
    initials: 'HP',
  },
  {
    id: 4,
    name: 'Ravi Kapoor',
    role: 'Consultant',
    focus: 'South Asia, family travel',
    languages: 'English, Hindi',
    initials: 'RK',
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
