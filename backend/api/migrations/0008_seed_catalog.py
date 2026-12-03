"""Seed the bookable retreats and flights once, so a fresh deployment (e.g.
Railway) has a working catalog. Uses get_or_create so it is safe to re-run and
never duplicates rows."""

from django.db import migrations


def seed(apps, schema_editor):
    Retreat = apps.get_model('api', 'Retreat')
    Flight = apps.get_model('api', 'Flight')

    retreats = [
        {
            'slug': 'ocean-calm-retreat',
            'name': 'Ocean Calm Retreat',
            'location': 'Lekki, Lagos',
            'region': 'South West',
            'duration_nights': 4,
            'price_per_person': 185000,
            'short_description': 'Four nights of beachfront spa, sunrise yoga, and guided meditation on the Atlantic coast.',
            'focus_areas': ['spa', 'yoga', 'meditation'],
            'thumbnail_path': 'images/retreats/ocean-calm.jpg',
            'full_description': 'Unwind at a beachfront sanctuary where the sound of the Atlantic sets the pace of your day. Mornings open with sunrise yoga on the sand, afternoons are reserved for spa therapies using local botanicals, and evenings close with guided meditation under the stars. The retreat balances deep rest with gentle movement so you leave feeling restored, not exhausted.',
            'included_services': [
                'Daily 60-minute spa treatment',
                'Sunrise and sunset yoga sessions',
                'Guided meditation each evening',
                'Beach access and pool use',
                'Wellness welcome kit',
            ],
            'meal_plan': 'Full board, plant-forward with local seafood options',
            'accommodation_type': 'Beachfront villa, private room',
            'offered_dates': [
                {'date': '2026-11-06', 'maxAvailability': 12, 'pricePerPerson': 185000},
                {'date': '2026-12-04', 'maxAvailability': 12, 'pricePerPerson': 195000},
                {'date': '2027-01-08', 'maxAvailability': 12, 'pricePerPerson': 185000},
            ],
        },
        {
            'slug': 'misty-hills-yoga-retreat',
            'name': 'Misty Hills Yoga Retreat',
            'location': 'Obudu, Cross River',
            'region': 'South South',
            'duration_nights': 7,
            'price_per_person': 320000,
            'short_description': 'A full week of mountain yoga, meditation and spa recovery in the cool Obudu highlands.',
            'focus_areas': ['yoga', 'meditation', 'spa'],
            'thumbnail_path': 'images/retreats/misty-hills.jpg',
            'full_description': 'Escape the heat and reconnect with yourself in the cool, misty highlands of Obudu. This week-long retreat combines twice-daily yoga with breathing work, silent nature walks, and restorative spa treatments. With a slower pace and cooler air, it is ideal for anyone who wants to reset their nervous system and build a sustainable practice.',
            'included_services': [
                'Twice-daily yoga classes',
                'Breathwork and meditation workshops',
                'Three spa treatments',
                'Guided nature walks',
                'Wellness welcome kit',
            ],
            'meal_plan': 'Full board, organic and locally sourced',
            'accommodation_type': 'Mountain lodge, private chalet',
            'offered_dates': [
                {'date': '2026-11-15', 'maxAvailability': 10, 'pricePerPerson': 320000},
                {'date': '2026-12-13', 'maxAvailability': 10, 'pricePerPerson': 340000},
                {'date': '2027-02-07', 'maxAvailability': 10, 'pricePerPerson': 320000},
            ],
        },
        {
            'slug': 'serenity-springs-spa',
            'name': 'Serenity Springs Spa Retreat',
            'location': 'Abuja',
            'region': 'North Central',
            'duration_nights': 5,
            'price_per_person': 260000,
            'short_description': "Five nights of thermal spa, meditation and family-friendly rest in the capital's green belt.",
            'focus_areas': ['spa', 'meditation', 'family'],
            'thumbnail_path': 'images/retreats/serenity-springs.jpg',
            'full_description': 'Set in a quiet green estate on the edge of Abuja, Serenity Springs pairs a full thermal spa circuit with daily meditation and gentle movement. A dedicated family wing means parents can rest while children enjoy supervised nature activities, making it one of the few retreats that truly serves both solo seekers and families.',
            'included_services': [
                'Daily spa circuit access',
                'Meditation and sound healing',
                'Family nature activities',
                'Fitness and movement studio',
                'Wellness welcome kit',
            ],
            'meal_plan': 'Full board, family-friendly and dietary-flexible',
            'accommodation_type': 'Estate hotel, family suite',
            'offered_dates': [
                {'date': '2026-11-20', 'maxAvailability': 16, 'pricePerPerson': 260000},
                {'date': '2026-12-18', 'maxAvailability': 16, 'pricePerPerson': 280000},
                {'date': '2027-03-05', 'maxAvailability': 16, 'pricePerPerson': 260000},
            ],
        },
        {
            'slug': 'palm-grove-family-retreat',
            'name': 'Palm Grove Family Retreat',
            'location': 'Ibadan, Oyo',
            'region': 'South West',
            'duration_nights': 6,
            'price_per_person': 210000,
            'short_description': 'Six nights of family yoga, spa and play, designed so every generation leaves lighter.',
            'focus_areas': ['family', 'spa', 'yoga'],
            'thumbnail_path': 'images/retreats/palm-grove.jpg',
            'full_description': "Palm Grove is built around the idea that wellness is for the whole family. Days weave together family yoga, parent spa sessions, and supervised children's programming, so adults get real recovery time while kids stay engaged. Evenings bring shared meals and calm group activities that bring everyone together.",
            'included_services': [
                'Daily family yoga',
                'Parent spa sessions',
                "Supervised children's activities",
                'Evening group gatherings',
                'Wellness welcome kit',
            ],
            'meal_plan': 'Full board, child-friendly menu',
            'accommodation_type': 'Garden cottages, family rooms',
            'offered_dates': [
                {'date': '2026-11-27', 'maxAvailability': 14, 'pricePerPerson': 210000},
                {'date': '2026-12-26', 'maxAvailability': 14, 'pricePerPerson': 230000},
                {'date': '2027-04-02', 'maxAvailability': 14, 'pricePerPerson': 210000},
            ],
        },
        {
            'slug': 'coastal-breeze-detox',
            'name': 'Coastal Breeze Detox',
            'location': 'Calabar, Cross River',
            'region': 'South South',
            'duration_nights': 3,
            'price_per_person': 150000,
            'short_description': 'A short, focused three-night detox of spa, yoga and meditation by the water.',
            'focus_areas': ['spa', 'yoga', 'meditation'],
            'thumbnail_path': 'images/retreats/coastal-breeze.jpg',
            'full_description': 'For those who need a reset but cannot step away for long, Coastal Breeze compresses a full wellness experience into three focused nights. Expect daily detox spa rituals, energising morning yoga, and guided evening meditation, all by the Calabar waterfront.',
            'included_services': [
                'Daily detox spa ritual',
                'Morning yoga',
                'Evening meditation',
                'Waterfront access',
                'Wellness welcome kit',
            ],
            'meal_plan': 'Full board, detox-focused',
            'accommodation_type': 'Waterfront lodge, private room',
            'offered_dates': [
                {'date': '2026-11-13', 'maxAvailability': 12, 'pricePerPerson': 150000},
                {'date': '2026-12-11', 'maxAvailability': 12, 'pricePerPerson': 160000},
                {'date': '2027-01-22', 'maxAvailability': 12, 'pricePerPerson': 150000},
            ],
        },
        {
            'slug': 'summit-stillness',
            'name': 'Summit Stillness Retreat',
            'location': 'Idanre, Ondo',
            'region': 'South West',
            'duration_nights': 8,
            'price_per_person': 340000,
            'short_description': 'Eight nights of deep meditation, yoga and family rest beneath the Idanre hills.',
            'focus_areas': ['meditation', 'yoga', 'family'],
            'thumbnail_path': 'images/retreats/summit-stillness.jpg',
            'full_description': 'Summit Stillness offers the longest, deepest reset in the catalogue. Eight nights at the foot of the Idanre hills allow time for genuine transformation: extended meditation sits, progressive yoga, nature immersions, and a family-friendly schedule that keeps every member of your group comfortable.',
            'included_services': [
                'Extended meditation sits',
                'Progressive yoga series',
                'Nature immersion walks',
                'Four spa treatments',
                'Wellness welcome kit',
            ],
            'meal_plan': 'Full board, vegetarian-forward',
            'accommodation_type': 'Hill cottage, private room',
            'offered_dates': [
                {'date': '2026-12-01', 'maxAvailability': 10, 'pricePerPerson': 340000},
                {'date': '2027-01-15', 'maxAvailability': 10, 'pricePerPerson': 360000},
                {'date': '2027-03-12', 'maxAvailability': 10, 'pricePerPerson': 340000},
            ],
        },
        {
            'slug': 'lagoon-wellness-escape',
            'name': 'Lagos Lagoon Wellness Escape',
            'location': 'Victoria Island, Lagos',
            'region': 'South West',
            'duration_nights': 2,
            'price_per_person': 120000,
            'short_description': 'A two-night city-side escape with spa, yoga and meditation, perfect for a weekend reset.',
            'focus_areas': ['spa', 'yoga', 'meditation'],
            'thumbnail_path': 'images/retreats/lagoon-escape.jpg',
            'full_description': 'The shortest getaway in the catalogue, the Lagoon Wellness Escape fits a full reset into a weekend. Two nights of city-side calm with morning yoga overlooking the lagoon, a signature spa day, and guided meditation each evening. Ideal for busy professionals who need recovery without leaving Lagos.',
            'included_services': [
                'Signature spa day',
                'Morning yoga',
                'Evening meditation',
                'Lagoon-view lounge',
                'Wellness welcome kit',
            ],
            'meal_plan': 'Full board',
            'accommodation_type': 'Boutique hotel, lagoon-view room',
            'offered_dates': [
                {'date': '2026-11-07', 'maxAvailability': 12, 'pricePerPerson': 120000},
                {'date': '2026-11-21', 'maxAvailability': 12, 'pricePerPerson': 125000},
                {'date': '2026-12-12', 'maxAvailability': 12, 'pricePerPerson': 120000},
            ],
        },
        {
            'slug': 'savanna-soul-reset',
            'name': 'Savanna Soul Reset',
            'location': 'Jos, Plateau',
            'region': 'North Central',
            'duration_nights': 10,
            'price_per_person': 420000,
            'short_description': 'Ten nights of meditation, family wellness, spa and yoga in the cool Jos highlands.',
            'focus_areas': ['meditation', 'family', 'spa', 'yoga'],
            'thumbnail_path': 'images/retreats/savanna-reset.jpg',
            'full_description': 'The most immersive offering in the catalogue, Savanna Soul Reset uses ten nights in the cool Jos highlands for a full-body and mind reset. Extended meditation practice, a complete yoga curriculum, generous spa time, and family-friendly programming combine into a retreat designed for lasting change rather than a quick escape.',
            'included_services': [
                'Extended meditation program',
                'Complete yoga curriculum',
                'Five spa treatments',
                'Family wellness activities',
                'Wellness welcome kit',
            ],
            'meal_plan': 'Full board, whole-food menu',
            'accommodation_type': 'Highland resort, private suite',
            'offered_dates': [
                {'date': '2027-01-10', 'maxAvailability': 12, 'pricePerPerson': 420000},
                {'date': '2027-02-14', 'maxAvailability': 12, 'pricePerPerson': 440000},
                {'date': '2027-04-18', 'maxAvailability': 12, 'pricePerPerson': 420000},
            ],
        },
    ]

    flights = [
        {'carrier': 'Air Peace', 'flight_number': 'P4 7100', 'departure_airport': 'LOS', 'arrival_airport': 'CBQ', 'departure_time': '07:30', 'arrival_time': '08:45', 'price_per_person': 58000},
        {'carrier': 'Air Peace', 'flight_number': 'P4 7101', 'departure_airport': 'CBQ', 'arrival_airport': 'LOS', 'departure_time': '09:30', 'arrival_time': '10:45', 'price_per_person': 58000},
        {'carrier': 'Ibom Air', 'flight_number': 'QI 520', 'departure_airport': 'LOS', 'arrival_airport': 'CBQ', 'departure_time': '14:10', 'arrival_time': '15:25', 'price_per_person': 64000},
        {'carrier': 'Ibom Air', 'flight_number': 'QI 521', 'departure_airport': 'CBQ', 'arrival_airport': 'LOS', 'departure_time': '16:10', 'arrival_time': '17:25', 'price_per_person': 64000},
        {'carrier': 'Air Peace', 'flight_number': 'P4 7020', 'departure_airport': 'LOS', 'arrival_airport': 'ABV', 'departure_time': '06:50', 'arrival_time': '08:05', 'price_per_person': 52000},
        {'carrier': 'Air Peace', 'flight_number': 'P4 7021', 'departure_airport': 'ABV', 'arrival_airport': 'LOS', 'departure_time': '09:00', 'arrival_time': '10:15', 'price_per_person': 52000},
        {'carrier': 'Dana Air', 'flight_number': '9J 352', 'departure_airport': 'LOS', 'arrival_airport': 'ABV', 'departure_time': '16:20', 'arrival_time': '17:35', 'price_per_person': 47000},
        {'carrier': 'Dana Air', 'flight_number': '9J 353', 'departure_airport': 'ABV', 'arrival_airport': 'LOS', 'departure_time': '18:30', 'arrival_time': '19:45', 'price_per_person': 47000},
        {'carrier': 'Overland Airways', 'flight_number': 'OF 1190', 'departure_airport': 'LOS', 'arrival_airport': 'IBA', 'departure_time': '08:00', 'arrival_time': '08:40', 'price_per_person': 41000},
        {'carrier': 'Overland Airways', 'flight_number': 'OF 1191', 'departure_airport': 'IBA', 'arrival_airport': 'LOS', 'departure_time': '09:20', 'arrival_time': '10:00', 'price_per_person': 41000},
        {'carrier': 'Overland Airways', 'flight_number': 'OF 1194', 'departure_airport': 'ABV', 'arrival_airport': 'IBA', 'departure_time': '13:40', 'arrival_time': '15:00', 'price_per_person': 45000},
        {'carrier': 'Overland Airways', 'flight_number': 'OF 1195', 'departure_airport': 'IBA', 'arrival_airport': 'ABV', 'departure_time': '15:40', 'arrival_time': '17:00', 'price_per_person': 45000},
        {'carrier': 'Max Air', 'flight_number': 'VM 1620', 'departure_airport': 'ABV', 'arrival_airport': 'JOS', 'departure_time': '10:30', 'arrival_time': '11:10', 'price_per_person': 36000},
        {'carrier': 'Max Air', 'flight_number': 'VM 1621', 'departure_airport': 'JOS', 'arrival_airport': 'ABV', 'departure_time': '11:50', 'arrival_time': '12:30', 'price_per_person': 36000},
        {'carrier': 'Air Peace', 'flight_number': 'P4 7240', 'departure_airport': 'LOS', 'arrival_airport': 'AKR', 'departure_time': '07:10', 'arrival_time': '08:00', 'price_per_person': 49000},
        {'carrier': 'Air Peace', 'flight_number': 'P4 7241', 'departure_airport': 'AKR', 'arrival_airport': 'LOS', 'departure_time': '08:40', 'arrival_time': '09:30', 'price_per_person': 49000},
    ]

    for r in retreats:
        slug = r['slug']
        Retreat.objects.get_or_create(slug=slug, defaults={k: v for k, v in r.items() if k != 'slug'})

    for f in flights:
        number = f['flight_number']
        Flight.objects.get_or_create(flight_number=number, defaults={k: v for k, v in f.items() if k != 'flight_number'})


class Migration(migrations.Migration):
    dependencies = [
        ('api', '0007_threadmessage'),
    ]

    operations = [
        migrations.RunPython(seed, migrations.RunPython.noop),
    ]
