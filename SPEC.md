# Saffron Consult — build spec

Source design: the "Saffron Website" document in OpenPencilMod. This spec is the single source of truth for the copy, design tokens, and API contract shared between the Django backend and the React frontend.

## Brand

Independent travel consultancy. Based in Lagos, Nigeria. Works with travellers and small teams since 2011.

Contact: phone 0703 839 2522, email info@saffronconsult.com, office Lagos, Nigeria, Monday to Friday 08:00–18:00 GMT.

## Design tokens

Colors:
- --navy: #1E2A5A (dark navy: hero/header backgrounds, footer, headings)
- --navy-2: #2C3868
- --orange: #F68B3C (accent: primary buttons, active nav link, eyebrows on dark)
- --orange-tint: #FDEEE2 (light orange icon-tile background)
- --white: #FFFFFF
- --light: #F6F7FA (alternate section background)
- --page: #EDEFF4 (page background)
- --ink: #111827 (dark body text on light)
- --muted: #767474 (muted body text on light)
- --muted-2: #6B7280
- --lavender: #C9CFE4 (body text on navy)
- --lavender-2: #A7AFCC
- --border: #E5E7F0
- --navy-tile: #E8EAF3 (navy icon-tile background)

Fonts: Poppins (weights 500, 600, 700) for headings and buttons; Lato (weights 400, 700) for body. Load from Google Fonts.

Shape: buttons pill (border-radius 999px); cards 16px; icon tiles 12px; inputs 8px. Max content width 1200px centered.

Buttons: primary = orange background + navy text; ghost on dark = transparent + 1px white border + white text. Eyebrows are uppercase, letter-spaced, 12px bold.

## Navigation (shared on every page)

Links: Home, Destinations, Services, Travel news, Forum, About, Contact. Active link is orange. Right side pill button "Book a consultation".

## Footer (shared, dark navy background)

Brand blurb: "Independent travel consultancy working with travellers and small teams since 2011."

Columns:
- Consultancy: Trip planning, Visas and paperwork, Groups and business, Honeymoons
- Destinations: Europe, Asia, Africa, Americas, Middle East
- Company: About, Contact, Travel news, Forum

Bottom: "© 2025 Saffron Consult".

## Page copy

### Home (/)
Hero (navy):
- eyebrow "SAFFRON CONSULT"
- H1 "Travel that is planned with care, not chance."
- body "We are an independent travel consultancy. Tell us where you want to go and our consultants handle the route, the paperwork and the details in between, so the journey is ready before you leave."
- buttons "Plan my trip" (orange) and "Explore destinations" (ghost)
- enquiry bar (white rounded card): fields Destination "Where would you like to go?", Travel dates "Add dates", Travellers "2 adults", button "Start enquiry".

Services (white):
- eyebrow "CONSULTANCY SERVICES"
- H2 "Everything between the idea and the departure gate."
- line "One consultant stays with your itinerary from the first call to the return flight, so you never repeat yourself."
- cards: "Trip planning" / "Route design built around how long you can travel and what you actually want to see." ; "Visas and paperwork" / "Entry requirements, application timelines and document checks, handled before they become urgent." ; "Groups and business travel" / "Family groups, school trips and small teams, with one point of contact and one clear itinerary per traveller." Each has "Learn more".

Destinations section (light):
- eyebrow "DESTINATIONS"
- H2 "Itineraries we know street by street."
- button "View all destinations". Show first 3 destination cards.

CTA band (navy):
- "Start here" / "Tell us where you are going. We will demystify the rest." / "A 30-minute consultation is free, and you leave it with a route outline whether or not you book." + "Book a consultation" + "Or call 0703 839 2522".

### Destinations (/destinations)
Header (navy):
- eyebrow "DESTINATIONS"
- H1 "Places we know well, and where we would send you first."
- sub "Every itinerary below is one we have run ourselves. Choose a starting point and your consultant will shape it around your dates, your pace and your budget."

Filter chips: All destinations, Europe, Asia, Africa, Americas, Middle East. Client-side filter over the destination list.

### News (/travel-news)
Header (navy):
- eyebrow "NEWSROOM"
- H1 "Travel news, explained by the people who book it."
- sub "Border rules, airline policy and rail changes, read and summarised by our consultants. What it actually means for a trip you are planning."

Weekly digest strip: "Weekly digest" / "Every Thursday, three updates that affect real itineraries. No noise." + email input + "Subscribe".

List of articles, then "Showing 5 of 48 updates" with page numbers 1 2 3.

### Forum (/forum)
Header (navy):
- eyebrow "COMMUNITY"
- H1 "Ask people who have actually been there."
- sub "Travellers and our consultants, answering each other. Border questions, routes, budgets and the small things nobody puts in a guidebook."

Search "Search threads and replies" + "Start a thread" button.

Stats: 1,840 members / 6,214 threads / 34 replies today / 11 consultants answering.

Category tabs: All threads, Borders and visas, Itineraries, Budget, Families, Gear.

### About (/about)
Header (navy):
- eyebrow "ABOUT SAFFRON CONSULT"
- H1 "A small consultancy that would rather over-plan than improvise."

Stats: 14 years / 38 countries / 4.9/5 rating.

"How we work", H2 "Three things we do differently.":
1. "One consultant, start to finish" / "The person who takes your first call plans the route, checks the paperwork and answers the phone while you are away. No handovers."
2. "Paperwork before it is urgent" / "Visas and entry rules are checked against your passport at the outline stage, not three weeks before departure."
3. "We say no when a trip does not work" / "If the season, the budget or the pace is wrong, we say so and propose something else. A bad itinerary costs us both."

"The team", H2 "Four consultants, one shared map.", intro "Between us we have lived in six of the countries we sell and travelled most of the rest."

CTA: "Talk to one of the four." + "Book a consultation".

### Contact (/contact)
Header (navy):
- eyebrow "CONTACT"
- H1 "Start with a conversation."
- sub "Tell our consultants where you would like to go and what matters to you. A 30-minute call is free, and you leave it with a route outline whether or not you book."

Typical response cards: "Enquiry by email" / "same working day" ; "Route outline" / "within 2 working days" ; "Visa document check" / "within 1 working day". Note: "Booked clients reach their consultant on the emergency number in their itinerary, at any hour."

Form fields (labels + placeholder): Full name ("Amara Mensah"), Email ("you@example.com"), Destination and rough dates ("Japan, late October, about 10 nights"), Travellers ("2 adults"), Budget per person ("₦4,200,000 to 7,300,000"), "What should we know?" ("Two adults, a slow pace, and we would rather take the train between cities than fly."). Consent: "Happy for Saffron Consult to reply by email. We never add you to a mailing list." Submit "Send enquiry". Privacy note: "We reply within one working day. No mailing list, and we never resell your details."

Office: "Saffron Consult office" / "Lagos, Nigeria" / "0703 839 2522" / "info@saffronconsult.com" / "Monday to Friday, 08:00 to 18:00 GMT" / "Consultations are by appointment, so our diary stays clear for the people on the other side of the desk."

## Data (seed values)

### Destinations (6)
1. "Kyoto and Nara" / Japan / "10 nights" / "from ₦6,800,000" / Asia / slug kyoto-and-nara
2. "Marrakech to the Atlas" / Morocco / "6 nights" / "from ₦3,100,000" / Africa / slug marrakech-to-the-atlas
3. "Lisbon and the Alentejo" / Portugal / "5 nights" / "from ₦2,350,000" / Europe / slug lisbon-and-the-alentejo
4. "Cape Town and the Winelands" / South Africa / "9 nights" / "from ₦5,650,000" / Africa / slug cape-town-and-the-winelands
5. "Rajasthan by rail" / India / "12 nights" / "from ₦6,000,000" / Asia / slug rajasthan-by-rail
6. "Ring Road drive" / Iceland / "7 nights" / "from ₦4,300,000" / Europe / slug ring-road-drive

### News (5)
1. Border rules / "The EU entry and exit system: what changes at the border, and when" / 2025-02-18 / "6 min read" / "Nadia Aziz, Senior Consultant" / "Biometric registration starts at the first crossing, not at the embassy. We walk through what travellers should expect at the desk and which documents still matter."
2. Visas / "Visa-free to e-visa: the countries that quietly changed their rules" / 2025-02-12 / "4 min read" / "Nadia Aziz, Senior Consultant" / "Three destinations in our programme moved from visa-free to e-visa this year. Here is the paperwork that now has to happen before you fly."
3. Air travel / "Why airlines want your passport details before you confirm a booking" / 2025-02-08 / "5 min read" / "Tunde Okafor, Consultant" / "Advance passenger information is being collected earlier. It is not a problem, as long as the name on the ticket matches the passport exactly."
4. Rail / "The night trains that now replace a short-haul flight across Europe" / 2025-02-02 / "7 min read" / "Hannah Price, Consultant" / "Sleeper services have returned on six corridors we book often. We compare them with the short-haul flights they are replacing."
5. Insurance / "The policy exclusions that catch travellers out in monsoon season" / 2025-01-28 / "4 min read" / "Ravi Kapoor, Consultant" / "Cancellation cover rarely includes weather that was forecast when you booked. Here is what to check before you pay a deposit."

### Forum threads (5, in order)
1. Borders and visas / "Do I need a visa if I only change planes in Doha?" / Jonas Dahl / JD / 14 replies / "2 hours ago"
2. Families / "Two weeks in Portugal with a six-year-old: is the Alentejo too slow?" / Priya Thakur / PT / 9 replies / "5 hours ago"
3. Itineraries / "Best month for Rajasthan without the 40-degree heat?" / Marcus Otieno / MO / 21 replies / "Yesterday"
4. Budget / "How much should we set aside for food in Japan for two weeks?" / Elena Rossi / ER / 12 replies / "2 days ago"
5. Gear / "Carry-on only for a three-week trip: is it actually doable?" / Sam Whitfield / SW / 18 replies / "3 days ago"

Forum stats: members 1840, threads 6214, replies_today 34, consultants 11.

### Team (4)
1. Nadia Aziz / Senior Consultant / "Borders, North Africa, Middle East" / "English, Arabic, French" / NA
2. Tunde Okafor / Consultant / "West and Southern Africa" / "English, Yoruba" / TO
3. Hannah Price / Consultant / "Japan, Iberia, rail in Europe" / "English, Japanese" / HP
4. Ravi Kapoor / Consultant / "South Asia, family travel" / "English, Hindi" / RK

## API contract

Base: Django on http://localhost:8000, all routes under /api/.

- GET /api/destinations/ -> [{ id, name, country, nights, price, region, image_url, slug, description }]
- GET /api/news/ -> [{ id, category, title, excerpt, date (ISO), read_time, author }]
- GET /api/forum/threads/ -> [{ id, category, title, author_name, author_initials, replies_count, last_activity }]
- GET /api/forum/stats/ -> { members, threads, replies_today, consultants }
- GET /api/team/ -> [{ id, name, role, focus, languages, initials }]
- POST /api/enquiries/ -> body { name, email, destination, travellers, budget, message }; returns { id, status: "received" } with 201, or 400 with field errors.
- GET /api/health/ -> { status: "ok" }
